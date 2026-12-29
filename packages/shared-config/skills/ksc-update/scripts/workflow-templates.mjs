/**
 * Merges changes made to the starter workflows in `@kitschpatrol/repo-config`
 * into the copies that `ksc-repo init` placed in this repository. Updating the
 * package does not update those copies, and running the init command again
 * would overwrite local edits.
 *
 * Each file gets a three-way `git merge-file`: the template saved before the
 * update is the base, the installed template is the incoming side, and the
 * repository's workflow is the current side. Action pins are ignored, because
 * Actions Up manages them; only an action that is new to the repository keeps
 * the template's pin.
 *
 * Statuses:
 *
 * - `merged`: the template changed and the workflow was updated.
 * - `conflict`: a local edit overlaps the template change. The workflow is
 *   untouched, and the merge with conflict markers is saved to `<run
 *   directory>/workflow-conflicts/`.
 * - `current`: the workflow already has the template's changes.
 * - `unchanged`: the template did not change, apart from pins.
 * - `absent`: the repository does not have this workflow. It is not created.
 * - `no-base`: the template is new, but the repository already has a workflow
 *   with that name, so there is nothing to merge from.
 * - `removed`: the template no longer exists. The workflow is untouched.
 *
 * Usage, from the workspace root, after the update is installed:
 *
 * ```
 * node workflow-templates.mjs [--base <directory>]
 * ```
 *
 * `--base` defaults to `<run directory>/workflow-templates`, saved during
 * Setup. Output is JSON on stdout with a summary on stderr. Conflicts do not
 * change the exit code.
 */
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'
import { runDirectory } from './lib.mjs'

const INSTALLED_TEMPLATES = 'node_modules/@kitschpatrol/repo-config/init/.github/workflows'
const WORKFLOWS = '.github/workflows'
const WORKFLOW_FILE_PATTERN = /\.ya?ml$/v
const USES_PATTERN = /^(?<prefix>\s*(?:-\s+)?uses:\s*)(?<action>[^\s#@]+)@(?<pin>.+)$/gmv
// Exit codes above this are errors from git rather than a conflict count
const MAX_CONFLICTS = 127

const args = process.argv.slice(2)
if (args.length > 0 && (args.length !== 2 || args[0] !== '--base')) {
	throw new Error('Usage: node workflow-templates.mjs [--base <directory>]')
}

const run = runDirectory()
const baseTemplates = args[1] ?? join(run, 'workflow-templates')
for (const [directory, fix] of [
	[baseTemplates, 'Save the templates during Setup or pass --base.'],
	[INSTALLED_TEMPLATES, 'Run this from the workspace root after installing.'],
	[WORKFLOWS, 'This repository has no workflows to merge into.'],
]) {
	if (directory === undefined || !existsSync(directory)) {
		throw new Error(`Directory not found: ${directory}. ${fix}`)
	}
}

/**
 * Lists the workflow files in a directory.
 *
 * @param {string} directory - Directory to read.
 *
 * @returns {Set<string>} File names.
 */
function workflowNames(directory) {
	return new Set(readdirSync(directory).filter((name) => WORKFLOW_FILE_PATTERN.test(name)))
}

/**
 * Maps each action to its first pin, including any version comment. When texts
 * share an action, the earliest text wins.
 *
 * @param {string[]} texts - Workflow sources in order of precedence.
 *
 * @returns {Map<string, string>} Action name to pin.
 */
function actionPins(texts) {
	/** @type {Map<string, string>} */
	const pins = new Map()
	for (const text of texts) {
		for (const { groups = {} } of text.matchAll(USES_PATTERN)) {
			const { action = '', pin = '' } = groups
			if (!pins.has(action)) {
				pins.set(action, pin)
			}
		}
	}

	return pins
}

/**
 * Rewrites every known action to the given pin.
 *
 * @param {string} text - Workflow source.
 * @param {Map<string, string>} pins - Action name to pin.
 *
 * @returns {string} The source with replaced pins.
 */
function withPins(text, pins) {
	return text.replaceAll(
		USES_PATTERN,
		(_, /** @type {string} */ prefix, /** @type {string} */ action, /** @type {string} */ pin) =>
			`${prefix}${action}@${pins.get(action) ?? pin}`,
	)
}

/**
 * Merges one template's changes into the repository's workflow.
 *
 * @param {string} name - Workflow file name.
 *
 * @returns {string} The resulting status.
 */
function mergeWorkflow(name) {
	const workflowPath = join(WORKFLOWS, name)
	const workflow = readFileSync(workflowPath, 'utf8')
	const before = readFileSync(join(baseTemplates, name), 'utf8')
	const after = readFileSync(join(INSTALLED_TEMPLATES, name), 'utf8')
	const pins = actionPins([workflow, before, after])
	const base = withPins(before, pins)
	const incoming = withPins(after, pins)
	if (base === incoming) {
		return 'unchanged'
	}

	const scratch = join(run, 'workflow-merge')
	mkdirSync(scratch, { recursive: true })
	const basePath = join(scratch, `base-${name}`)
	const incomingPath = join(scratch, `incoming-${name}`)
	writeFileSync(basePath, base)
	writeFileSync(incomingPath, incoming)
	const labels = ['repository', 'previous template', 'new template'].flatMap((label) => [
		'-L',
		label,
	])
	const merge = spawnSync(
		'git',
		['merge-file', '--stdout', '--quiet', ...labels, workflowPath, basePath, incomingPath],
		{ encoding: 'utf8' },
	)
	if (merge.status === null || merge.status > MAX_CONFLICTS) {
		throw new Error(`git merge-file failed for ${name}: ${merge.stderr}`, { cause: merge.error })
	}

	if (merge.status > 0) {
		const conflicts = join(run, 'workflow-conflicts')
		mkdirSync(conflicts, { recursive: true })
		writeFileSync(join(conflicts, name), merge.stdout)
		return 'conflict'
	}

	if (merge.stdout === workflow) {
		return 'current'
	}

	writeFileSync(workflowPath, merge.stdout)
	return 'merged'
}

const previous = workflowNames(baseTemplates)
const installed = workflowNames(INSTALLED_TEMPLATES)
const repository = workflowNames(WORKFLOWS)
const rows = [...previous.union(installed)].toSorted().map((name) => {
	if (!repository.has(name)) {
		return { name, status: 'absent' }
	}

	if (!installed.has(name)) {
		return { name, status: 'removed' }
	}

	return { name, status: previous.has(name) ? mergeWorkflow(name) : 'no-base' }
})
process.stdout.write(`${JSON.stringify(rows, undefined, 2)}\n`)
for (const { name, status } of rows) {
	process.stderr.write(`${name}: ${status}\n`)
}

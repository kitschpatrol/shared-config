import { execa } from 'execa'
import fse from 'fs-extra'
import { mkdtemp } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

const SCRIPT = path.resolve(
	import.meta.dirname,
	'../skills/ksc-update/scripts/workflow-templates.mjs',
)
const OLD_PIN = '1111111111111111111111111111111111111111 # v1.0.0'
const TEMPLATE_PIN = '2222222222222222222222222222222222222222 # v1.1.0'
const REPOSITORY_PIN = '3333333333333333333333333333333333333333 # v1.2.0'

let repository: string
let runDirectory: string

function workflow({
	check = 'old-check',
	extra = '',
	node = '24',
	pin = OLD_PIN,
}: { check?: string; extra?: string; node?: string; pin?: string } = {}): string {
	return `name: Release
on: push
jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@${pin}

      - name: Setup
        run: setup --node ${node}

      - name: Check
        run: ${check}

      - name: Publish
        run: publish
${extra}`
}

async function write(location: 'base' | 'installed' | 'repository', name: string, content: string) {
	const directory = {
		base: path.join(runDirectory, 'workflow-templates'),
		installed: path.join(
			repository,
			'node_modules/@kitschpatrol/repo-config/init/.github/workflows',
		),
		repository: path.join(repository, '.github/workflows'),
	}[location]
	await fse.outputFile(path.join(directory, name), content)
}

async function readWorkflow(name: string) {
	return fse.readFile(path.join(repository, '.github/workflows', name), 'utf8')
}

async function run(...args: string[]) {
	return execa('node', [SCRIPT, ...args], {
		cwd: repository,
		// eslint-disable-next-line ts/naming-convention -- Environment variable name
		env: { KSC_UPDATE_RUN_DIR: runDirectory },
		reject: false,
	})
}

async function runStatuses(...args: string[]): Promise<Record<string, string>> {
	const { exitCode, stderr, stdout } = await run(...args)
	expect({ exitCode, stderr }).toMatchObject({ exitCode: 0 })
	const rows = JSON.parse(stdout) as Array<{ name: string; status: string }>
	return Object.fromEntries(rows.map(({ name, status }) => [name, status]))
}

beforeEach(async () => {
	const directory = await mkdtemp(path.join(os.tmpdir(), 'ksc-workflow-templates-'))
	repository = path.join(directory, 'repository')
	runDirectory = path.join(directory, 'run')
	await fse.ensureDir(repository)
})

afterEach(async () => {
	await fse.remove(path.dirname(repository))
})

describe('workflow template merge', () => {
	it('applies template changes and keeps local edits and pins', async () => {
		const extra = '\n      - name: Local step\n        run: local\n'
		await write('base', 'release.yml', workflow())
		await write('installed', 'release.yml', workflow({ check: 'new-check', pin: TEMPLATE_PIN }))
		await write('repository', 'release.yml', workflow({ extra, pin: REPOSITORY_PIN }))

		expect(await runStatuses()).toEqual({ 'release.yml': 'merged' })
		expect(await readWorkflow('release.yml')).toBe(
			workflow({ check: 'new-check', extra, pin: REPOSITORY_PIN }),
		)
	})

	it('keeps the template pin for an action the repository does not use yet', async () => {
		const extra = `\n      - name: New action\n        uses: example/new@${TEMPLATE_PIN}\n`
		await write('base', 'release.yml', workflow())
		await write('installed', 'release.yml', workflow({ extra, pin: TEMPLATE_PIN }))
		await write('repository', 'release.yml', workflow({ pin: REPOSITORY_PIN }))

		expect(await runStatuses()).toEqual({ 'release.yml': 'merged' })
		expect(await readWorkflow('release.yml')).toBe(workflow({ extra, pin: REPOSITORY_PIN }))
	})

	it('uses the repository pin in new steps for actions it already uses', async () => {
		const step = (pin: string) =>
			`\n      - name: Checkout again\n        uses: actions/checkout@${pin}\n`
		await write('base', 'release.yml', workflow())
		await write(
			'installed',
			'release.yml',
			workflow({ extra: step(TEMPLATE_PIN), pin: TEMPLATE_PIN }),
		)
		await write('repository', 'release.yml', workflow({ pin: REPOSITORY_PIN }))

		expect(await runStatuses()).toEqual({ 'release.yml': 'merged' })
		expect(await readWorkflow('release.yml')).toBe(
			workflow({ extra: step(REPOSITORY_PIN), pin: REPOSITORY_PIN }),
		)
	})

	it('ignores template updates that only change pins', async () => {
		const local = workflow({ node: '26' })
		await write('base', 'release.yml', workflow())
		await write('installed', 'release.yml', workflow({ pin: TEMPLATE_PIN }))
		await write('repository', 'release.yml', local)

		expect(await runStatuses()).toEqual({ 'release.yml': 'unchanged' })
		expect(await readWorkflow('release.yml')).toBe(local)
	})

	it('reports a workflow that already has the change as current', async () => {
		await write('base', 'release.yml', workflow())
		await write('installed', 'release.yml', workflow({ check: 'new-check' }))
		await write('repository', 'release.yml', workflow({ check: 'new-check', node: '26' }))

		expect(await runStatuses()).toEqual({ 'release.yml': 'current' })
	})

	it('leaves the workflow alone on conflict and saves the attempted merge', async () => {
		const local = workflow({ check: 'local-check' })
		await write('base', 'release.yml', workflow())
		await write('installed', 'release.yml', workflow({ check: 'new-check' }))
		await write('repository', 'release.yml', local)

		expect(await runStatuses()).toEqual({ 'release.yml': 'conflict' })
		expect(await readWorkflow('release.yml')).toBe(local)
		const saved = await fse.readFile(
			path.join(runDirectory, 'workflow-conflicts/release.yml'),
			'utf8',
		)
		expect(saved).toContain('<<<<<<< repository')
		expect(saved).toContain('local-check')
		expect(saved).toContain('new-check')
	})

	it('never adds, deletes, or overwrites workflows it cannot merge', async () => {
		await write('base', 'declined.yml', workflow())
		await write('installed', 'declined.yml', workflow({ check: 'new-check' }))
		await write('base', 'retired.yml', workflow())
		await write('repository', 'retired.yml', workflow())
		await write('installed', 'same-name.yml', workflow({ check: 'new-check' }))
		await write('repository', 'same-name.yml', workflow({ check: 'unrelated' }))

		expect(await runStatuses()).toEqual({
			'declined.yml': 'absent',
			'retired.yml': 'removed',
			'same-name.yml': 'no-base',
		})
		expect(await fse.readdir(path.join(repository, '.github/workflows'))).toEqual([
			'retired.yml',
			'same-name.yml',
		])
		expect(await readWorkflow('same-name.yml')).toBe(workflow({ check: 'unrelated' }))
	})

	it('accepts another base directory', async () => {
		await write('installed', 'release.yml', workflow({ check: 'new-check' }))
		await write('repository', 'release.yml', workflow())
		const base = path.join(runDirectory, 'older-templates')
		await fse.outputFile(path.join(base, 'release.yml'), workflow())

		expect(await runStatuses('--base', base)).toEqual({ 'release.yml': 'merged' })
		expect(await readWorkflow('release.yml')).toBe(workflow({ check: 'new-check' }))
	})

	it('fails with the missing directory when templates were not saved', async () => {
		await write('installed', 'release.yml', workflow())
		await write('repository', 'release.yml', workflow())

		const { exitCode, stderr } = await run()
		expect(exitCode).not.toBe(0)
		expect(stderr).toContain(path.join(runDirectory, 'workflow-templates'))
		expect(stderr).toContain('Save the templates during Setup or pass --base.')
	})

	it('rejects unknown arguments', async () => {
		const { exitCode, stderr } = await run('--bases', 'x')
		expect(exitCode).not.toBe(0)
		expect(stderr).toContain('Usage: node workflow-templates.mjs')
	})
})

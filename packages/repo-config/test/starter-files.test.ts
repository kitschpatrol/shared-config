import { globSync } from 'node:fs'
import fs from 'node:fs/promises'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const repositoryRoot = path.resolve(import.meta.dirname, '../../..')
const templateWorkflowsDirectory = 'packages/repo-config/init/.github/workflows'

const templateWorkflows = await fs.readdir(path.join(repositoryRoot, templateWorkflowsDirectory))
const templateTaskFiles = globSync('packages/*/init/.vscode/tasks.json', { cwd: repositoryRoot })

// The multi-line `instructions` input only applies to this repository
const LOCAL_INSTRUCTIONS_REGEX = /^ {10}instructions: \|\n(?:(?: {12}.*)?\n)+/mv

async function readRepositoryFile(...segments: string[]): Promise<string> {
	return fs.readFile(path.join(repositoryRoot, ...segments), 'utf8')
}

async function readTasks(file: string): Promise<Array<{ label: string }>> {
	const { tasks } = JSON.parse(await readRepositoryFile(file)) as {
		tasks: Array<{ label: string }>
	}
	return tasks
}

describe('starter files', () => {
	it.each(templateWorkflows)('match the workflow this repository runs: %s', async (name) => {
		const template = await readRepositoryFile(templateWorkflowsDirectory, name)
		const workflow = await readRepositoryFile('.github/workflows', name)

		expect(template).toBe(workflow.replace(LOCAL_INSTRUCTIONS_REGEX, ''))
	})

	it.each(templateTaskFiles)('match the VS Code tasks this repository uses: %s', async (file) => {
		const tasks = await readTasks('.vscode/tasks.json')

		expect(tasks).toEqual(expect.arrayContaining(await readTasks(file)))
	})
})

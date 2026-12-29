import { execa } from 'execa'
import fse from 'fs-extra'
import { parse } from 'jsonc-parser'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import process from 'node:process'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { findInitDirectory } from '../src/init-utilities.js'

describe('CLI package ownership', () => {
	it.each(['eslint-config', 'shared-config'])(
		'finds the %s init directory from its built CLI directory',
		async (packageName) => {
			const packageDirectory = path.join(process.cwd(), 'packages', packageName)

			expect(await findInitDirectory(path.join(packageDirectory, 'bin'))).toBe(
				path.join(packageDirectory, 'init'),
			)
		},
	)
})

describe('init', () => {
	let projectDirectory: string

	beforeEach(async () => {
		projectDirectory = await fs.mkdtemp(path.join(os.tmpdir(), 'ksc-init-'))
		await writeProjectFile('package.json', '{ "name": "init-test" }')
	})

	afterEach(async () => {
		await fs.rm(projectDirectory, { force: true, recursive: true })
	})

	async function writeProjectFile(file: string, content: string): Promise<void> {
		await fse.outputFile(path.join(projectDirectory, file), content)
	}

	async function readProjectFile(file: string): Promise<string> {
		return fs.readFile(path.join(projectDirectory, file), 'utf8')
	}

	async function runInit(packageName: string, ...args: string[]) {
		return execa(
			process.execPath,
			[path.resolve('packages', packageName, 'bin', 'cli.js'), 'init', ...args],
			{ cwd: projectDirectory, reject: false },
		)
	}

	async function readTemplates(packageName: string): Promise<Array<[string, string]>> {
		const directory = path.resolve('packages', packageName, 'init')
		const entries = await fs.readdir(directory, { recursive: true, withFileTypes: true })
		return Promise.all(
			entries
				.filter((entry) => entry.isFile())
				.map(async (entry): Promise<[string, string]> => {
					const file = path.join(entry.parentPath, entry.name)
					return [path.relative(directory, file), await fs.readFile(file, 'utf8')]
				}),
		)
	}

	it('copies every starter file into an empty project unchanged', async () => {
		const templates = await readTemplates('repo-config')
		expect(templates.length).toBeGreaterThan(0)

		const { exitCode, stderr } = await runInit('repo-config')

		expect({ exitCode, stderr }).toEqual({ exitCode: 0, stderr: '' })
		for (const [file, content] of templates) {
			expect(await readProjectFile(file)).toBe(content)
		}
	})

	it("formats copied and merged files with the project's Prettier config", async () => {
		await writeProjectFile('.prettierrc.json', '{ "tabWidth": 3, "semi": true }')
		await writeProjectFile('.vscode/settings.json', '{"window.title":"Mine" /* Keep me */}')

		const { exitCode, stderr } = await runInit('cspell-config')

		expect({ exitCode, stderr }).toEqual({ exitCode: 0, stderr: '' })
		expect(await readProjectFile('cspell.config.ts')).toContain(';\n')
		expect(await readProjectFile('.vscode/tasks.json')).toContain('{\n   "version"')
		expect(await readProjectFile('.vscode/settings.json')).toContain(
			'{\n   "window.title": "Mine" /* Keep me */,\n',
		)
	})

	it('warns with the reason when a file cannot be formatted', async () => {
		await writeProjectFile('.prettierrc.json', '{ "plugins": ["ksc-test-missing-plugin"] }')

		const { exitCode, stderr } = await runInit('knip-config')

		expect(exitCode).toBe(0)
		expect(stderr).toContain('Skipped formatting')
		expect(stderr).toContain('ksc-test-missing-plugin')
	})

	it('overwrites files that cannot be merged', async () => {
		await writeProjectFile('.gitattributes', 'mine\n')

		const { exitCode, stdout } = await runInit('repo-config')

		expect(exitCode).toBe(0)
		expect(stdout).toContain('Overwriting:')
		expect(await readProjectFile('.gitattributes')).not.toContain('mine')
	})

	it('merges into VS Code settings that contain comments, and only once', async () => {
		const template = JSON.parse(
			await fs.readFile(path.resolve('packages/repo-config/init/.vscode/settings.json'), 'utf8'),
		) as Record<string, unknown>
		await writeProjectFile(
			'.vscode/settings.json',
			'{\n\t// Keep me\n\t"window.title": "Mine", // Me too\n}\n',
		)

		const { exitCode, stdout } = await runInit('repo-config')
		const merged = await readProjectFile('.vscode/settings.json')

		expect(exitCode).toBe(0)
		expect(stdout).toContain('Merging:')
		expect(merged).toContain('// Keep me')
		expect(merged).toContain('// Me too')
		expect(parse(merged)).toEqual({ 'window.title': 'Mine', ...template })

		await runInit('repo-config')
		expect(await readProjectFile('.vscode/settings.json')).toBe(merged)
	})

	it('merges VS Code tasks by label', async () => {
		const ownTask = { command: 'deploy', label: 'deploy', type: 'shell' }
		const outdatedTask = { command: 'outdated', label: 'ksc-eslint fix', type: 'shell' }
		await writeProjectFile(
			'.vscode/tasks.json',
			JSON.stringify({ tasks: [ownTask, outdatedTask], version: '2.0.0' }),
		)
		const template = JSON.parse(
			await fs.readFile(path.resolve('packages/eslint-config/init/.vscode/tasks.json'), 'utf8'),
		) as { tasks: Array<{ label: string }> }

		const { exitCode } = await runInit('eslint-config')

		expect(exitCode).toBe(0)
		const { tasks } = parse(await readProjectFile('.vscode/tasks.json')) as { tasks: unknown[] }
		expect(tasks).toEqual([
			ownTask,
			template.tasks.find(({ label }) => label === 'ksc-eslint fix'),
			template.tasks.find(({ label }) => label === 'ksc-eslint lint'),
		])
	})

	it('leaves malformed VS Code settings alone and names the file', async () => {
		const malformed = '{\n\t"window.title": \n}\n'
		await writeProjectFile('.vscode/settings.json', malformed)

		const { exitCode, stderr } = await runInit('repo-config')

		expect(exitCode).toBe(1)
		expect(stderr).toContain(path.join('.vscode', 'settings.json'))
		expect(stderr).toContain('ValueExpected on line 3')
		expect(await readProjectFile('.vscode/settings.json')).toBe(malformed)
	})

	it('moves configuration into package.json with --location package', async () => {
		await writeProjectFile('cspell.config.ts', 'export default {}\n')

		const { exitCode } = await runInit('cspell-config', '--location', 'package')

		expect(exitCode).toBe(0)
		expect(await fse.pathExists(path.join(projectDirectory, 'cspell.config.ts'))).toBe(false)
		expect(JSON.parse(await readProjectFile('package.json'))).toMatchObject({
			cspell: expect.anything() as unknown,
			name: 'init-test',
		})
	})
})

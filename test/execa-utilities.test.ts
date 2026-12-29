import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { isWindowsCommandAvailable } from '../src/execa-utilities.js'

describe('isWindowsCommandAvailable', () => {
	let root: string
	let cwd: string
	let pathDirectory: string

	beforeEach(async () => {
		root = await fs.mkdtemp(path.join(os.tmpdir(), 'ksc-command-lookup-'))
		cwd = path.join(root, 'workspace', 'package')
		pathDirectory = path.join(root, 'path directory')
		await fs.mkdir(cwd, { recursive: true })
		await fs.mkdir(pathDirectory)
		vi.stubEnv('PATH', pathDirectory)
		vi.stubEnv('PATHEXT', '.EXE;.CMD')
	})

	afterEach(async () => {
		vi.unstubAllEnvs()
		await fs.rm(root, { force: true, recursive: true })
	})

	async function createFile(...segments: string[]): Promise<string> {
		const file = path.join(...segments)
		await fs.mkdir(path.dirname(file), { recursive: true })
		await fs.writeFile(file, '')
		return file
	}

	it('rejects a command that does not exist', () => {
		expect(isWindowsCommandAvailable('tool', cwd)).toBe(false)
	})

	it('finds a command in the working directory', async () => {
		await createFile(cwd, 'tool.CMD')
		expect(isWindowsCommandAvailable('tool', cwd)).toBe(true)
	})

	it('finds a command in a parent node_modules/.bin', async () => {
		await createFile(root, 'workspace', 'node_modules', '.bin', 'tool.CMD')
		expect(isWindowsCommandAvailable('tool', cwd)).toBe(true)
	})

	it('finds a command on PATH', async () => {
		await createFile(pathDirectory, 'tool.EXE')
		expect(isWindowsCommandAvailable('tool', cwd)).toBe(true)
	})

	it('finds a command in a quoted PATH entry', async () => {
		vi.stubEnv('PATH', ['', `"${pathDirectory}"`].join(path.delimiter))
		await createFile(pathDirectory, 'tool.EXE')
		expect(isWindowsCommandAvailable('tool', cwd)).toBe(true)
	})

	it.each(['', undefined])('uses the default extensions when PATHEXT is %j', async (value) => {
		vi.stubEnv('PATHEXT', value)
		await createFile(pathDirectory, 'tool.CMD')
		expect(isWindowsCommandAvailable('tool', cwd)).toBe(true)
	})

	it('finds an absolute path with an extension', async () => {
		const file = await createFile(root, 'elsewhere', 'tool.exe')
		expect(isWindowsCommandAvailable(file, cwd)).toBe(true)
		expect(isWindowsCommandAvailable(path.join(root, 'missing.exe'), cwd)).toBe(false)
	})

	it('ignores folders and shell scripts that share the name of a command', async () => {
		await fs.mkdir(path.join(cwd, 'tool'))
		await createFile(pathDirectory, 'tool')
		expect(isWindowsCommandAvailable('tool', cwd)).toBe(false)
	})
})

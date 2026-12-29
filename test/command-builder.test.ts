import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import process from 'node:process'
import { PassThrough } from 'node:stream'
import { stripVTControlCharacters } from 'node:util'
import { describe, expect, it } from 'vitest'
import type { Command, CommandFunction, CommandGroup } from '../src/command-builder.js'
import { commandDefinition as sharedCommandDefinition } from '../packages/shared-config/src/command.js'
import { executeCommands } from '../src/command-builder.js'

function createLogStream(): PassThrough {
	const stream = new PassThrough()
	stream.resume()
	return stream
}

function createCapturedLogStream(): { output: () => string; stream: PassThrough } {
	let output = ''
	const stream = new PassThrough()
	stream.on('data', (chunk: string | Uint8Array) => {
		output += chunk.toString()
	})
	return { output: () => output, stream }
}

async function delay(milliseconds: number): Promise<void> {
	await new Promise((resolve) => {
		setTimeout(resolve, milliseconds)
	})
}

function createTrackedCommand(
	name: string,
	run: () => Promise<number>,
	stage?: number,
): CommandFunction {
	return {
		async execute() {
			return run()
		},
		name,
		stage,
	}
}

function createGroup(name: string, commands: Command[]): CommandGroup {
	return {
		commands,
		kind: 'group',
		name,
		parallel: true,
		positionalArgumentMode: 'none',
		subcommand: 'lint',
	}
}

function createCollectedCommand(
	name: string,
	milliseconds: number,
	exitCode: number,
): CommandFunction {
	return {
		async collect() {
			await delay(milliseconds)
			return { diagnostics: [], exitCode, unparsed: [] }
		},
		async execute() {
			await delay(0)
			return exitCode
		},
		name,
	}
}

describe('command scheduler', () => {
	it('declares strict fixer stages and a shared final read-only stage', () => {
		const fixCommands = sharedCommandDefinition.commands.fix?.commands
		expect(Array.isArray(fixCommands)).toBe(true)
		const groups = fixCommands as CommandGroup[]

		expect(groups.map(({ name, stage }) => [name, stage])).toEqual([
			['ksc-repo', 0],
			['ksc-mdat', 1],
			['ksc-eslint', 2],
			['ksc-stylelint', 3],
			['ksc-cspell', 4],
			['ksc-prettier', 5],
			['ksc-typescript', 6],
			['ksc-knip', 6],
		])
		expect(groups.find(({ name }) => name === 'ksc-mdat')?.parallel).toBe(true)
		expect(groups.find(({ name }) => name === 'ksc-typescript')?.showResolvedCommands).toBe(true)
		expect(
			groups.filter(({ stage }) => stage !== 6).every(({ stage }, index) => stage === index),
		).toBe(true)
	})

	it('enforces one global worker cap across nested groups', async () => {
		let active = 0
		let maximumActive = 0
		const tracked = (name: string) =>
			createTrackedCommand(name, async () => {
				active += 1
				maximumActive = Math.max(maximumActive, active)
				await delay(15)
				active -= 1
				return 0
			})

		const groups = [
			createGroup('group-a', [tracked('a1'), tracked('a2'), tracked('a3')]),
			createGroup('group-b', [tracked('b1'), tracked('b2'), tracked('b3')]),
		]

		const result = await executeCommands(
			createLogStream(),
			[],
			[],
			groups,
			undefined,
			undefined,
			undefined,
			{ concurrency: 2, format: 'native', parallel: true },
		)

		expect(result.exitCode).toBe(0)
		expect(maximumActive).toBe(2)
	})

	it('gives sibling groups a worker before queueing a wide parallel backlog', async () => {
		const starts: string[] = []
		const tracked = (name: string) =>
			createTrackedCommand(name, async () => {
				starts.push(name)
				await delay(10)
				return 0
			})
		const serialGroup: CommandGroup = {
			commands: [tracked('eslint')],
			kind: 'group',
			name: 'eslint-group',
			positionalArgumentMode: 'none',
			subcommand: 'lint',
		}

		await executeCommands(
			createLogStream(),
			[],
			[],
			[
				createGroup('mdat-group', [tracked('mdat-1'), tracked('mdat-2'), tracked('mdat-3')]),
				serialGroup,
			],
			undefined,
			undefined,
			undefined,
			{ concurrency: 2, format: 'native', parallel: true },
		)

		expect(starts.slice(0, 2).toSorted()).toEqual(['eslint', 'mdat-1'])
	})

	it('honors stage barriers while allowing same-stage read-only work', async () => {
		const events: string[] = []
		const tracked = (name: string, stage: number, milliseconds: number) =>
			createTrackedCommand(
				name,
				async () => {
					events.push(`${name}:start`)
					await delay(milliseconds)
					events.push(`${name}:end`)
					return 0
				},
				stage,
			)

		await executeCommands(
			createLogStream(),
			[],
			[],
			[
				tracked('metadata', 0, 10),
				tracked('source-fixer', 1, 10),
				tracked('typescript', 2, 15),
				tracked('knip', 2, 15),
			],
			undefined,
			undefined,
			undefined,
			{ concurrency: 4, format: 'native', parallel: true },
		)

		expect(events.indexOf('source-fixer:start')).toBeGreaterThan(events.indexOf('metadata:end'))
		expect(events.indexOf('typescript:start')).toBeGreaterThan(events.indexOf('source-fixer:end'))
		expect(events.slice(4, 6).toSorted()).toEqual(['knip:start', 'typescript:start'])
	})

	it('uses wholly serial declaration order when concurrency is one', async () => {
		const starts: string[] = []
		const tracked = (name: string) =>
			createTrackedCommand(name, async () => {
				starts.push(name)
				await delay(1)
				return 0
			})

		await executeCommands(
			createLogStream(),
			[],
			[],
			[
				createGroup('group-a', [tracked('a1'), tracked('a2')]),
				createGroup('group-b', [tracked('b1'), tracked('b2')]),
			],
			undefined,
			undefined,
			undefined,
			{ concurrency: 1, format: 'native', parallel: true },
		)

		expect(starts).toEqual(['a1', 'a2', 'b1', 'b2'])
	})

	it.each([
		[['svelte-check'], 'svelte-check'],
		[['astro check'], 'astro check'],
		[['astro check', 'svelte-check'], 'astro check, svelte-check'],
		[['tsc'], 'tsc'],
	])('annotates a group with its resolved commands: %s', async (commandNames, annotation) => {
		const { output, stream } = createCapturedLogStream()
		const group: CommandGroup = {
			...createGroup('ksc-typescript', []),
			commands: commandNames.map((name) =>
				createTrackedCommand(name, async () => {
					await delay(0)
					return 0
				}),
			),
			showResolvedCommands: true,
		}

		await executeCommands(stream, [], [], [group], true)

		expect(output()).toContain(`Running: "ksc-typescript lint" (${annotation})\n`)
	})

	it('aggregates failures and keeps JSON tool ordering deterministic', async () => {
		const result = await executeCommands(
			createLogStream(),
			[],
			[],
			[
				createCollectedCommand('slow-success', 20, 0),
				createCollectedCommand('fast-failure', 1, 1),
				createCollectedCommand('last', 1, 0),
			],
			undefined,
			undefined,
			undefined,
			{ concurrency: 3, format: 'json', parallel: true },
		)

		expect(result.exitCode).toBe(1)
		expect(result.report?.success).toBe(false)
		expect(result.report?.tools.map(({ name }) => name)).toEqual([
			'slow-success',
			'fast-failure',
			'last',
		])
	})

	it('treats parsed errors as failures even when a tool exits zero', async () => {
		const command: CommandFunction = {
			async collect() {
				await delay(0)
				return {
					diagnostics: [
						{ message: 'Checker error', severity: 'error' as const, tool: 'test-checker' },
					],
					exitCode: 0,
					unparsed: [],
				}
			},
			async execute() {
				await delay(0)
				return 0
			},
			name: 'test-checker',
		}

		const result = await executeCommands(
			createLogStream(),
			[],
			[],
			[command],
			undefined,
			undefined,
			undefined,
			{ format: 'json' },
		)

		expect(result.exitCode).toBe(1)
		expect(result.report?.success).toBe(false)
		expect(result.report?.summary.errors).toBe(1)
		expect(result.report?.tools[0]?.exitCode).toBe(1)
	})

	it.each<[showSummary: 'on-failure' | boolean, exitCode: number, expected: string]>([
		[true, 0, '✅ 2 / 2 Commands Succeeded: first, second\n'],
		[true, 1, '✅ 1 / 2 Command Succeeded: first\n❌ 1 / 2 Command Failed: second\n'],
		['on-failure', 0, ''],
		['on-failure', 1, '✅ 1 / 2 Command Succeeded: first\n❌ 1 / 2 Command Failed: second\n'],
		[false, 1, ''],
	])('with showSummary %j and exit code %i prints %j', async (showSummary, exitCode, expected) => {
		const { output, stream } = createCapturedLogStream()

		await executeCommands(
			stream,
			[],
			[],
			[
				createTrackedCommand('first', async () => {
					await delay(0)
					return 0
				}),
				createTrackedCommand('second', async () => {
					await delay(0)
					return exitCode
				}),
			],
			undefined,
			showSummary,
		)

		expect(stripVTControlCharacters(output())).toBe(expected)
	})

	it('skips a nested tool group without starting its leaves', async () => {
		const starts: string[] = []
		const tracked = (name: string) =>
			createTrackedCommand(name, async () => {
				starts.push(name)
				await delay(0)
				return 0
			})

		const result = await executeCommands(
			createLogStream(),
			[],
			[],
			[
				createGroup('ksc-eslint', [tracked('eslint')]),
				createGroup('ksc-prettier', [tracked('prettier')]),
			],
			undefined,
			true,
			['eslint'],
			{ concurrency: 2, format: 'native', parallel: true },
		)

		expect(result.exitCode).toBe(0)
		expect(starts).toEqual(['prettier'])
	})
})

describe('positional argument extensions', () => {
	function createRecordingCommand(received: string[][]): CommandFunction {
		return {
			async execute(_logStream, positionalArguments) {
				received.push(positionalArguments)
				await delay(0)
				return 0
			},
			name: 'stylelint',
		}
	}

	function createFilteringGroup(received: string[][]): CommandGroup {
		return {
			...createGroup('ksc-stylelint', [createRecordingCommand(received)]),
			positionalArgumentDefault: '**/*.{css,scss}',
			positionalArgumentExtensions: ['css', 'scss'],
			positionalArgumentMode: 'optional',
		}
	}

	it('narrows explicit file arguments to the extensions a group handles', async () => {
		const received: string[][] = []

		const result = await executeCommands(
			createLogStream(),
			['a.json', 'b.css', 'C.SCSS', 'src', 'lib/**/*.ts', 'LICENSE'],
			[],
			[createFilteringGroup(received)],
			undefined,
			undefined,
			undefined,
			{ concurrency: 1, format: 'native' },
		)

		expect(result.exitCode).toBe(0)
		expect(received).toEqual([['b.css', 'C.SCSS', 'src/**/*.{css,scss}', 'lib/**/*.ts']])
	})

	it('limits directory arguments to the extensions a group handles', async () => {
		const received: string[][] = []
		const temporaryDirectory = await fs.mkdtemp(path.join(os.tmpdir(), 'ksc-positional-'))
		const routeDirectory = path.join(temporaryDirectory, '[slug]')
		await fs.mkdir(routeDirectory)

		try {
			await executeCommands(
				createLogStream(),
				[`${temporaryDirectory}/`, routeDirectory],
				[],
				[createFilteringGroup(received)],
				undefined,
				undefined,
				undefined,
				{ concurrency: 1, format: 'native' },
			)
		} finally {
			await fs.rm(temporaryDirectory, { force: true, recursive: true })
		}

		const globDirectory = temporaryDirectory.split(path.sep).join('/')
		expect(received).toEqual([
			[`${globDirectory}/**/*.{css,scss}`, String.raw`${globDirectory}/\[slug\]/**/*.{css,scss}`],
		])
	})

	it.skipIf(process.platform === 'win32')(
		'escapes backslashes in POSIX directory names',
		async () => {
			const received: string[][] = []
			const temporaryDirectory = await fs.mkdtemp(path.join(os.tmpdir(), 'ksc-positional-'))
			const backslashDirectory = path.join(temporaryDirectory, String.raw`back\slash`)
			await fs.mkdir(backslashDirectory)

			try {
				await executeCommands(
					createLogStream(),
					[backslashDirectory],
					[],
					[createFilteringGroup(received)],
					undefined,
					undefined,
					undefined,
					{ concurrency: 1, format: 'native' },
				)
			} finally {
				await fs.rm(temporaryDirectory, { force: true, recursive: true })
			}

			expect(received).toEqual([[String.raw`${temporaryDirectory}/back\\slash/**/*.{css,scss}`]])
		},
	)

	it('falls back to the default glob when no file arguments are given', async () => {
		const received: string[][] = []

		await executeCommands(
			createLogStream(),
			[],
			[],
			[createFilteringGroup(received)],
			undefined,
			undefined,
			undefined,
			{ concurrency: 1, format: 'native' },
		)

		expect(received).toEqual([['**/*.{css,scss}']])
	})

	it('skips a group when no file arguments apply', async () => {
		const received: string[][] = []
		const { output, stream } = createCapturedLogStream()

		const result = await executeCommands(
			stream,
			['a.json', 'LICENSE'],
			[],
			[createFilteringGroup(received)],
			undefined,
			undefined,
			undefined,
			{ concurrency: 1, format: 'native' },
		)

		expect(result.exitCode).toBe(0)
		expect(received).toEqual([])
		expect(output()).toContain('1 / 1 Command Skipped:')
		expect(output()).toContain('ksc-stylelint')
	})

	it('narrows file arguments for a stand-alone tool', async () => {
		const received: string[][] = []

		const result = await executeCommands(
			createLogStream(),
			['a.json', 'b.css', 'src'],
			[],
			[createRecordingCommand(received)],
			undefined,
			undefined,
			undefined,
			{ concurrency: 1, format: 'native', positionalArgumentExtensions: ['css'] },
		)

		expect(result.exitCode).toBe(0)
		expect(received).toEqual([['b.css', 'src/**/*.css']])
	})

	it('skips every command when no file arguments apply to a stand-alone tool', async () => {
		const received: string[][] = []

		const result = await executeCommands(
			createLogStream(),
			['a.json'],
			[],
			[createRecordingCommand(received)],
			undefined,
			undefined,
			undefined,
			{ concurrency: 1, format: 'native', positionalArgumentExtensions: ['css'] },
		)

		expect(result.exitCode).toBe(0)
		expect(received).toEqual([])
	})
})

describe('tool-native cache arguments', () => {
	const printArgumentsScript = 'process.stdout.write(JSON.stringify(process.argv.slice(1)))'
	const cacheCommand: Command = {
		cache: { flags: ['--cache', '--cache-strategy', 'content'], name: 'test-tool' },
		name: process.execPath,
		optionFlags: ['-e', printArgumentsScript, '--'],
	}

	it('adds the shared workspace cache location when enabled', async () => {
		const result = await executeCommands(
			createLogStream(),
			[],
			[],
			[cacheCommand],
			undefined,
			undefined,
			undefined,
			{ cache: true, format: 'json' },
		)

		expect(result.report?.tools[0]?.unparsed).toEqual([
			JSON.stringify([
				'--cache',
				'--cache-strategy',
				'content',
				'--cache-location',
				path.join(process.cwd(), 'node_modules', '.cache', 'ksc', 'test-tool'),
			]),
		])
	})

	it('passes no cache arguments when disabled', async () => {
		const result = await executeCommands(
			createLogStream(),
			[],
			[],
			[cacheCommand],
			undefined,
			undefined,
			undefined,
			{ cache: false, format: 'json' },
		)

		expect(result.report?.tools[0]?.unparsed).toEqual(['[]'])
	})
})

describe('tools that cannot run to completion', () => {
	const missingTool: Command = { name: 'ksc-test-missing-tool' }
	const missingToolMessage =
		'Could not run "ksc-test-missing-tool" (spawn ksc-test-missing-tool ENOENT). Check that it is installed.'

	it.each<[string, Command]>([
		['a plain tool', missingTool],
		['a tool with pretty-printed JSON output', { ...missingTool, prettyJsonOutput: true }],
	])('names %s that is missing in native output', async (_, command) => {
		const { output, stream } = createCapturedLogStream()

		const { exitCode } = await executeCommands(stream, [], [], [command])

		expect(exitCode).toBe(1)
		expect(output()).toBe(`${missingToolMessage}\n`)
	})

	it.each<[string, Command]>([
		['without an adapter', missingTool],
		[
			'with an adapter',
			{ ...missingTool, collect: { parse: () => ({ diagnostics: [], unparsed: [] }) } },
		],
		[
			'with an adapter that throws',
			{
				...missingTool,
				collect: {
					parse() {
						throw new Error('Unexpected end of JSON input')
					},
				},
			},
		],
		['that reports its own format', { ...missingTool, outputFormatAware: true }],
	])('names a missing tool %s in JSON output', async (_, command) => {
		const { exitCode, report } = await executeCommands(
			createLogStream(),
			[],
			[],
			[command],
			undefined,
			undefined,
			undefined,
			'json',
		)

		expect(exitCode).toBe(1)
		expect(report?.success).toBe(false)
		expect(report?.tools[0]?.unparsed).toContain(missingToolMessage)
	})

	it('names a missing tool in machine output', async () => {
		const { output, stream } = createCapturedLogStream()

		const { exitCode } = await executeCommands(
			stream,
			[],
			[],
			[missingTool],
			undefined,
			undefined,
			undefined,
			'machine',
		)

		expect(exitCode).toBe(1)
		expect(output()).toBe(`${missingToolMessage}\n`)
	})

	it.skipIf(process.platform === 'win32')('names the signal that killed a tool', async () => {
		const { output, stream } = createCapturedLogStream()

		const { exitCode } = await executeCommands(
			stream,
			[],
			[],
			[{ name: process.execPath, optionFlags: ['-e', 'process.kill(process.pid)'] }],
		)

		expect(exitCode).toBe(1)
		expect(output()).toBe(`"${process.execPath}" was killed by SIGTERM.\n`)
	})

	it('adds nothing when a tool runs and fails', async () => {
		const { output, stream } = createCapturedLogStream()

		const { exitCode } = await executeCommands(
			stream,
			[],
			[],
			[{ name: process.execPath, optionFlags: ['-e', 'process.exit(3)'] }],
		)

		expect(exitCode).toBe(1)
		expect(output()).toBe('')
	})
})

describe('JSON output', () => {
	it('pretty-prints captured JSON without widening the capture stream type', async () => {
		const { output, stream } = createCapturedLogStream()
		const command: Command = {
			name: process.execPath,
			optionFlags: [
				'-e',
				'process.stdout.write(JSON.stringify({nested:{value:true},status:"ok"}))',
			],
			prettyJsonOutput: true,
		}

		const result = await executeCommands(
			stream,
			[],
			[],
			[command],
			undefined,
			undefined,
			undefined,
			{
				format: 'native',
			},
		)

		expect(result.exitCode).toBe(0)
		expect(JSON.parse(output())).toEqual({ nested: { value: true }, status: 'ok' })
	})
})

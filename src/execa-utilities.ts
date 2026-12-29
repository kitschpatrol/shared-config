import type { ExecaError } from 'execa'
import fs from 'node:fs'
import path from 'node:path'

/**
 * Returns true if the error is an ExecaError.
 */
export function isErrorExecaError(error: unknown): error is ExecaError {
	return (
		error instanceof Error &&
		'exitCode' in error &&
		typeof (error as ExecaError).exitCode === 'number'
	)
}

/**
 * Explains a subprocess result that has no exit code: the tool never started
 * (e.g. it isn't installed) or a signal killed it. Neither produces any output
 * of its own. Returns undefined for tools that ran to completion.
 */
export function describeAbnormalExit(
	commandName: string,
	result: { code?: string; exitCode?: number; originalMessage?: string; signal?: string },
): string | undefined {
	if (result.exitCode !== undefined) {
		return undefined
	}

	if (result.signal !== undefined) {
		return `"${commandName}" was killed by ${result.signal}.`
	}

	const hint = result.code === 'ENOENT' ? ' Check that it is installed.' : ''
	return `Could not run "${commandName}" (${result.originalMessage ?? 'unknown error'}).${hint}`
}

/** The executable extensions to try when `PATHEXT` is not set. */
const DEFAULT_PATHEXT = '.COM;.EXE;.BAT;.CMD'

/** The `node_modules/.bin` directories execa's `preferLocal` searches. */
function getLocalBinDirectories(directory: string): string[] {
	const parent = path.dirname(directory)
	const binDirectory = path.join(directory, 'node_modules', '.bin')
	return parent === directory ? [binDirectory] : [binDirectory, ...getLocalBinDirectories(parent)]
}

/**
 * True if execa can find the command under Windows lookup rules: the working
 * directory, then local `node_modules/.bin` directories, then `PATH`, trying
 * each `PATHEXT` extension.
 */
export function isWindowsCommandAvailable(commandName: string, cwd: string): boolean {
	const directory = path.resolve(cwd)
	const pathDirectories = (process.env.PATH ?? '')
		.split(path.delimiter)
		.map((entry) => entry.replaceAll('"', ''))
		.filter((entry) => entry !== '')
	const pathExtensions = process.env.PATHEXT ?? ''
	const extensions = (pathExtensions === '' ? DEFAULT_PATHEXT : pathExtensions).split(';')

	if (path.extname(commandName) !== '') {
		extensions.unshift('')
	}

	return [directory, ...getLocalBinDirectories(directory), ...pathDirectories].some(
		(searchDirectory) =>
			extensions.some((extension) =>
				fs.existsSync(path.resolve(directory, searchDirectory, `${commandName}${extension}`)),
			),
	)
}

/**
 * Explains a tool that can't be found on Windows. Execa runs unknown commands
 * through `cmd.exe` there, which starts successfully and then fails with an
 * ordinary exit code and a localized message, so `describeAbnormalExit` can't
 * recognize them afterwards. Check before running the tool instead. Returns
 * undefined for tools that exist, and on other platforms.
 */
export function describeMissingWindowsCommand(
	commandName: string,
	cwd: string,
): string | undefined {
	return process.platform !== 'win32' || isWindowsCommandAvailable(commandName, cwd)
		? undefined
		: describeAbnormalExit(commandName, {
				code: 'ENOENT',
				originalMessage: `spawn ${commandName} ENOENT`,
			})
}

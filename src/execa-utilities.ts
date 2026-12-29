import type { ExecaError } from 'execa'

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

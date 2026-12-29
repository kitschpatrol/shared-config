import fs from 'node:fs'
import path from 'node:path'
import type {
	CollectContext,
	CollectResult,
	CommandDefinition,
} from '../../../src/command-builder.js'
import type { Diagnostic } from '../../../src/diagnostics.js'
import { DESCRIPTION, getCosmiconfigCommand } from '../../../src/command-builder.js'
import { normalizeDiagnosticPath, toOutputLines } from '../../../src/diagnostics.js'
import { getFilePathAtProjectRoot } from '../../../src/path-utilities.js'

// "[warn] src/foo.ts"
const PRETTIER_WARN_REGEX = /^\[warn\] (?<text>.+)$/v
const WHITESPACE_REGEX = /\s/v
const PRETTIER_ERROR_REGEX = /^\[error\] (?<message>.+)$/v

/**
 * Prettier logs unformatted files and general warnings alike. Text with spaces
 * could be either, so it only counts as a path if the file exists.
 */
function isWarnedFile(text: string, cwd: string): boolean {
	return !WHITESPACE_REGEX.test(text) || fs.existsSync(path.resolve(cwd, text))
}

/** Parses `prettier --check --log-level=warn` text output into diagnostics. */
export function parsePrettierOutput(context: CollectContext): CollectResult {
	const diagnostics: Diagnostic[] = []
	const unparsed: string[] = []

	for (const line of toOutputLines(`${context.stdout}\n${context.stderr}`)) {
		const warning = PRETTIER_WARN_REGEX.exec(line)?.groups?.text
		if (warning !== undefined && isWarnedFile(warning, context.cwd)) {
			diagnostics.push({
				file: normalizeDiagnosticPath(warning, context.cwd),
				message: 'File is not formatted with Prettier',
				severity: 'warning',
				tool: 'prettier',
			})
			continue
		}

		if (line.startsWith('[warn] Code style issues found')) {
			continue
		}

		const errorMatch = PRETTIER_ERROR_REGEX.exec(line)
		if (errorMatch?.groups?.message !== undefined) {
			diagnostics.push({
				message: errorMatch.groups.message,
				severity: 'error',
				tool: 'prettier',
			})
			continue
		}

		unparsed.push(line)
	}

	return { diagnostics, unparsed }
}

// Plugins are also listed in the shared prettier config, so passing them via
// CLI is redundant when prettier finds the config. We pass them anyway as
// defense in depth:
//   - CLI plugin resolution starts from prettier's own install location, which
//     reliably sees hoisted deps (incl. transitive deps of this package) across
//     pnpm/yarn/npm topologies. Config-based resolution starts from the config
//     file's directory and can miss deps in stricter setups.
//   - When invoked on a path outside any project (orphan files, ad-hoc CI runs)
//     prettier finds no config and loads no plugins. CLI flags ensure non-builtin
//     parsers (svelte, astro, sh, …) still work.
const sharedOptions = [
	'--log-level=warn',
	// Explicit file arguments prettier has no parser for are skipped instead of
	// erroring, so aggregate ksc runs can hand every file to every tool
	'--ignore-unknown',
	'--plugin=prettier-plugin-astro',
	'--plugin=@prettier/plugin-php',
	'--plugin=@prettier/plugin-ruby',
	'--plugin=@prettier/plugin-xml',
	'--plugin=prettier-plugin-jsdoc',
	'--plugin=prettier-plugin-packagejson',
	'--plugin=prettier-plugin-sh',
	'--plugin=prettier-plugin-svelte',
	'--plugin=prettier-plugin-toml',
	// Disabled because it is huge
	// '--plugin=prettier-plugin-sql',
	// Must load last to compose with other plugins, including prettier-plugin-jsdoc
	'--plugin=prettier-plugin-tailwindcss',
]

/**
 * Ignore paths must be resolved at the project root for prettier to honor them
 * when invoked from a subdirectory.
 */
function getIgnorePathOptions(): string[] {
	return ['.gitignore', '.prettierignore'].map(
		(fileName) => `--ignore-path=${getFilePathAtProjectRoot(fileName) ?? fileName}`,
	)
}

export const commandDefinition: CommandDefinition = {
	commands: {
		fix: {
			// Resolved lazily so project detection happens at execution time
			commands: () => [
				{
					cache: { flags: ['--cache', '--cache-strategy', 'content'], name: 'prettier' },
					// At --log-level=warn a successful --write run is silent, so the
					// parser only sees [error] lines from files prettier can't process
					collect: {
						parse: parsePrettierOutput,
					},
					name: 'prettier',
					optionFlags: [...sharedOptions, ...getIgnorePathOptions(), '--write'],
					receivePositionalArguments: true,
				},
			],
			description: `Format files according to your Prettier configuration. ${DESCRIPTION.fileRun}`,
			positionalArgumentDefault: '.',
			positionalArgumentMode: 'optional',
		},
		init: {
			configFile: 'prettier.config.ts',
			configPackageJson: {
				prettier: '@kitschpatrol/prettier-config',
			},
			locationOptionFlag: true,
		},
		lint: {
			// Resolved lazily so project detection happens at execution time
			commands: () => [
				{
					cache: { flags: ['--cache', '--cache-strategy', 'content'], name: 'prettier' },
					collect: {
						parse: parsePrettierOutput,
					},
					name: 'prettier',
					optionFlags: [...sharedOptions, ...getIgnorePathOptions(), '--check'],
					receivePositionalArguments: true,
				},
			],
			description: `Check that files are formatted according to your Prettier configuration. ${DESCRIPTION.fileRun}`,
			positionalArgumentDefault: '.',
			positionalArgumentMode: 'optional',
		},
		printConfig: {
			// See also --find-config-path and --file-info options for fancier per-file approaches...
			commands: [getCosmiconfigCommand('prettier')],
			description: `Print the effective Prettier configuration. ${DESCRIPTION.packageSearch}. ${DESCRIPTION.monorepoSearch}.`,
			positionalArgumentMode: 'none',
		},
	},
	description: "Kitschpatrol's Prettier shared configuration tools.",
	logColor: 'blue',
	logPrefix: '[Prettier]',
	name: 'ksc-prettier',
	order: 9,
}

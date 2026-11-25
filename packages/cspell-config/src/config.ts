import type { CSpellUserSettings } from '@cspell/cspell-types'

/** CSpell settings with the `ksc-cspell` extension for Case Police. */
export type CspellConfig = CSpellUserSettings & {
	/** Package-wide Case Police options for `ksc-cspell lint` and `fix`. */
	casePolice?: {
		/**
		 * Case-insensitive names to skip during case checks. Entries from imported
		 * configurations and the local configuration are combined.
		 */
		ignoreWords?: readonly string[]
	}
}

export const sharedCspellConfig: CspellConfig = {
	allowCompoundWords: false,
	caseSensitive: false,
	dictionaries: [
		'lorem-ipsum',
		'git',
		'gaming-terms',
		'npm',
		'data-science',
		'fullstack',
		'kp-acronyms',
		'kp-brands',
		'kp-eslint',
		'kp-files',
		'kp-misc',
		'kp-names',
		'kp-tech',
	],
	dictionaryDefinitions: [
		{
			addWords: true,
			name: 'kp-acronyms',
			path: '../dictionaries/kp-acronyms.txt',
		},
		{
			addWords: true,
			name: 'kp-brands',
			path: '../dictionaries/kp-brands.txt',
		},
		{
			addWords: true,
			name: 'kp-eslint',
			path: '../dictionaries/kp-eslint.txt',
		},
		{
			addWords: true,
			name: 'kp-files',
			path: '../dictionaries/kp-files.txt',
		},
		{
			addWords: true,
			name: 'kp-misc',
			path: '../dictionaries/kp-misc.txt',
		},
		{
			addWords: true,
			name: 'kp-names',
			path: '../dictionaries/kp-names.txt',
		},
		{
			addWords: true,
			name: 'kp-tech',
			path: '../dictionaries/kp-tech.txt',
		},
	],
	enabled: true,
	enableFiletypes: ['astro', 'md', 'mdx', 'patch', 'svelte'],
	enableGlobDot: false,
	// eslint-disable-next-line no-template-curly-in-string
	globRoot: '${cwd}',
	ignorePaths: [
		'__snapshots__',
		'*.3gp',
		'*.aac',
		'*.app',
		'*.avi',
		'*.avif',
		'*.flac',
		'*.flv',
		'*.m4a',
		'*.m4v',
		'*.mkv',
		'*.mp3',
		'*.mp4',
		'*.mpeg',
		'*.oga',
		'*.ogg',
		'*.ogv',
		'*.ogx',
		'*.opus',
		'*.patch',
		'*.scpt',
		'*.spx',
		'*.svg',
		'*.swf',
		'*.tif',
		'*.tldr',
		'*.wav',
		'**/.agents/**',
		'**/.claude/**',
		'**/.vitest/**',
		'**/.worktrees/**',
		'**/CHANGELOG*.md',
		'**/changelog.md',
		'**/coverage/**',
		'*/*package.json',
		'package-lock.json',
		'package.json',
		'patches/',
		'pnpm-lock.yaml',
		'skills-lock.json',
		// Vite deletes these temporary config bundles while other tools may still be scanning.
		'vite.config.*.timestamp-*',
	],
	ignoreRegExpList: ['tp-.+', 'tweakpane-plugin-.+', String.raw`v2_c_\w{21}`],
	language: 'en,en-US',
	languageSettings: [
		{
			ignoreRegExpList: [
				'/^```[\\s\\S]+?^```/m', // Code fences; CSpell adds the required global flag
				String.raw`\$\$.*?\$\$`, // Ignore display MathJax $$...$$
				String.raw`\$[^$\n]*\$`, // Ignore inline MathJax $...$
				// False negatives...
				// String.raw`[A-Z\d\-]{8,}`, // Probable IDs or model names, e.g. AK-68-S7KA-0004
			],
			languageId: 'markdown,mdx,json',
		},
	],
	useGitignore: true,
	version: '0.2',
}

/**
 * **@Kitschpatrol's Shared [CSpell](https://cspell.org) Configuration**
 *
 * @example
 * 	export default cspellConfig({
 * 		ignorePaths: ['/test/fixtures/input'],
 * 	})
 *
 * @see [@kitschpatrol/cspell-config](https://github.com/kitschpatrol/shared-config/tree/main/packages/cspell-config)
 * @see [@kitschpatrol/shared-config](https://github.com/kitschpatrol/shared-config)
 */
export function cspellConfig(config?: CspellConfig): CspellConfig {
	return {
		import: '@kitschpatrol/cspell-config',
		...config,
	}
}

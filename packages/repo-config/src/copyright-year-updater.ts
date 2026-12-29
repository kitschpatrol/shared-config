// eslint-disable-next-line depend/ban-dependencies
import { globby } from 'globby'
import fs from 'node:fs/promises'
import path from 'node:path'
import type { CollectResult } from '../../../src/command-builder.js'
import { normalizeDiagnosticPath } from '../../../src/diagnostics.js'
import { getPackageDirectory } from '../../../src/path-utilities'
import { pluralize } from '../../../src/string-utilities'

/**
 * Patterns matching date-containing strings in standard open source license
 * texts. These dates are part of the license boilerplate and should not be
 * treated as the project's copyright year.
 */
const licenseBoilerplateDatePatterns: RegExp[] = [
	// Apache License 2.0
	/Version 2\.0,?\s*January 2004/gv,
	// GPL v1
	/Version 1,?\s*February 1989/gv,
	// GPL v2 / LGPL v2
	/Version 2,?\s*June 1991/gv,
	// GPL v3 / LGPL v3
	/Version 3,?\s*29 June 2007/gv,
	// LGPL v2.1
	/Version 2\.1,?\s*February 1999/gv,
	// AGPL v3
	/Version 3,?\s*19 November 2007/gv,
	// Boost Software License 1.0
	/Version 1\.0\s*-\s*August 17th,?\s*2003/gv,
	// GFDL v1.1
	/Version 1\.1,?\s*March 2000/gv,
	// GFDL v1.2
	/Version 1\.2,?\s*November 2002/gv,
	// GFDL v1.3
	/Version 1\.3,?\s*3 November 2008/gv,
	// SIL Open Font License 1.0
	/Version 1\.0\s*-\s*22 November 2005/gv,
	// SIL Open Font License 1.1
	/Version 1\.1\s*-\s*26 February 2007/gv,
	// WTFPL v2
	/Version 2,?\s*December 2004/gv,
	// WIPO copyright treaty reference (GPL v3, AGPL v3, CC 4.0)
	/20 December 1996/gv,
	/December 20,?\s*1996/gv,
	// EU directive reference (CC 4.0, CC0)
	/11 March 1996/gv,
	// GPL v3 / AGPL v3 patent clause date
	/28 March 2007/gv,
	// GFDL v1.3 specific dates
	/November 1,?\s*2008/gv,
	/August 1,?\s*2009/gv,
	// GPL appendix example signature dates
	/1 April 19\d{2}/gv,
	// Artistic License 2.0 copyright
	/Copyright \(c\) 2000-2006,?\s*The Perl Foundation/giv,
	// FSF copyright lines in license texts
	/Copyright \(C\) (?:\d{4},?\s*)+Free Software Foundation/gv,
]

/**
 * Files to ignore when searching for license files. .gitignore style patterns.
 */
const IGNORE_PATTERNS = ['node_modules/**', 'test/**']

/**
 * Mask digits in known license boilerplate date strings with 'X', preserving
 * string length so character indices remain stable for replacement.
 */
function maskLicenseBoilerplateDates(content: string): string {
	let masked = content
	for (const pattern of licenseBoilerplateDatePatterns) {
		pattern.lastIndex = 0
		masked = masked.replace(pattern, (match) => match.replaceAll(/\d/gv, 'X'))
	}

	return masked
}

const YEAR_RANGE_REGEX = /(\d{4})\s*-\s*(\d{4})/v
const YEAR_REGEX = /(\d{4})/v
const COPYRIGHT_REGEX = /\bcopyright\b|©/iv

/**
 * Character span of the last copyright line containing a year, or the whole
 * content if there is none. Forks conventionally keep upstream notices verbatim
 * and append the maintainer's own line last, so only that line should track the
 * current year.
 */
function getCopyrightYearSpan(maskedContent: string): { start: number; end: number } {
	let span = { start: 0, end: maskedContent.length }
	let lineStart = 0
	for (const line of maskedContent.split('\n')) {
		if (COPYRIGHT_REGEX.test(line) && YEAR_REGEX.test(line)) {
			span = { start: lineStart, end: lineStart + line.length }
		}

		lineStart += line.length + 1
	}

	return span
}

/**
 * Update the copyright year in license file content to include the current
 * year. Only the last copyright line with a year is considered, leaving any
 * earlier notices (e.g. preserved upstream notices in a fork) untouched.
 */
export function updateLicenseContent(content: string, currentYear: number): string {
	const { start, end } = getCopyrightYearSpan(maskLicenseBoilerplateDates(content))
	const updatedSpan = updateYearInSpan(content.slice(start, end), currentYear)
	return content.slice(0, start) + updatedSpan + content.slice(end)
}

function updateYearInSpan(content: string, currentYear: number): string {
	const maskedContent = maskLicenseBoilerplateDates(content)

	// Match a four-digit range with optional spaces around the dash.
	const rangeRegex = YEAR_RANGE_REGEX
	const rangeMatch = rangeRegex.exec(maskedContent)

	if (rangeMatch) {
		const [, startYear, endYear] = rangeMatch
		if (Number(endYear) !== currentYear) {
			const newRange = `${startYear}-${currentYear}`
			const before = content.slice(0, rangeMatch.index)
			const after = content.slice(rangeMatch.index)
			return before + after.replace(rangeRegex, () => newRange)
		}

		return content
	}

	// If no range was found, try matching a single four-digit year.
	const singleYearRegex = YEAR_REGEX
	const singleMatch = singleYearRegex.exec(maskedContent)
	if (singleMatch) {
		const [, year] = singleMatch
		if (Number(year) !== currentYear) {
			const newRange = `${year}-${currentYear}`
			const before = content.slice(0, singleMatch.index)
			const after = content.slice(singleMatch.index)
			return before + after.replace(singleYearRegex, () => newRange)
		}

		return content
	}

	// Return original content if no year was found.
	return content
}

/**
 * Finds license files with an outdated copyright year, optionally updating
 * them. Returned paths are relative to the package directory.
 */
async function findOutdatedLicenseFiles(fix: boolean): Promise<string[]> {
	const currentYear = new Date().getFullYear()
	const packageDirectory = getPackageDirectory()

	// Use multiple glob patterns to cover different casings for "license.txt"
	const patterns = ['**/license.txt', '**/license', ...IGNORE_PATTERNS.map((p) => `!${p}`)]

	const licenseFiles = await globby(patterns, {
		caseSensitiveMatch: false,
		cwd: packageDirectory,
		followSymbolicLinks: false, // Avoid infinite loops
		gitignore: true,
	})

	const outdatedLicenseFiles: string[] = []

	for (const licenseFile of licenseFiles) {
		const filePath = path.join(packageDirectory, licenseFile)
		const originalContent = await fs.readFile(filePath, 'utf8')
		const updatedContent = updateLicenseContent(originalContent, currentYear)

		if (updatedContent === originalContent) {
			continue
		}

		outdatedLicenseFiles.push(licenseFile)
		if (fix) {
			await fs.writeFile(filePath, updatedContent, 'utf8')
		}
	}

	return outdatedLicenseFiles
}

async function copyrightYear(logStream: NodeJS.WritableStream, fix = false): Promise<number> {
	const outdatedLicenseFiles = await findOutdatedLicenseFiles(fix)

	if (outdatedLicenseFiles.length > 0) {
		logStream.write(
			`${fix ? 'Fixed' : 'Found'} ${outdatedLicenseFiles.length} license ${pluralize('file', outdatedLicenseFiles.length)} with outdated copyright year:\n`,
		)
		for (const outdatedLicenseFile of outdatedLicenseFiles) {
			logStream.write(`  - ${outdatedLicenseFile}\n`)
		}

		return fix ? 0 : 1
	}

	return 0
}

/**
 * Linter for the year in license files.
 */
export async function copyrightYearLinterCommand(logStream: NodeJS.WritableStream) {
	return copyrightYear(logStream, false)
}

/**
 * Structured counterpart to `copyrightYearLinterCommand` for machine and JSON
 * output modes.
 */
export async function copyrightYearLinterCollect(): Promise<CollectResult & { exitCode: number }> {
	const outdatedLicenseFiles = await findOutdatedLicenseFiles(false)

	return {
		diagnostics: outdatedLicenseFiles.map((filePath) => ({
			file: normalizeDiagnosticPath(filePath, getPackageDirectory()),
			message: 'License file has an outdated copyright year',
			severity: 'error' as const,
			tool: 'copyright-year',
		})),
		exitCode: outdatedLicenseFiles.length > 0 ? 1 : 0,
		unparsed: [],
	}
}

/**
 * Fixer for the year in license files.
 */
export async function copyrightYearFixerCommand(logStream: NodeJS.WritableStream) {
	return copyrightYear(logStream, true)
}

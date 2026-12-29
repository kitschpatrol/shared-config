import fs from 'node:fs/promises'

type FormatOptions = {
	/**
	 * Leave the file alone unless the project has its own Prettier configuration,
	 * instead of falling back to Prettier's defaults.
	 */
	requireConfig?: boolean
}

/**
 * Formats a file in place using Prettier. Files Prettier has no parser for are
 * left alone. Formatting is best effort, so failures only log a warning.
 */
export async function formatFileInPlace(
	filePath: string,
	{ requireConfig = false }: FormatOptions = {},
): Promise<void> {
	try {
		const { default: prettier } = await import('prettier')
		const prettierConfig = await prettier.resolveConfig(filePath)
		if (requireConfig && prettierConfig === null) {
			return
		}

		const { inferredParser } = await prettier.getFileInfo(filePath, {
			plugins: prettierConfig?.plugins,
		})
		if (inferredParser === null) {
			return
		}

		const content = await fs.readFile(filePath, 'utf8')
		const formattedContent = await prettier.format(content, {
			filepath: filePath,
			...prettierConfig,
		})

		if (formattedContent !== content) {
			await fs.writeFile(filePath, formattedContent, 'utf8')
		}
	} catch (error) {
		console.warn(`Skipped formatting ${filePath}: ${String(error)}`)
	}
}

import fse from 'fs-extra'
import fs from 'node:fs'
import path from 'node:path'
import { packageUp } from 'package-up'
import { merge, mergeVsCodeTasks, updateJsonc } from './json-utilities.js'
import { formatFileInPlace } from './prettier-utilities.js'

/** Find the init directory belonging to the package that contains a built CLI. */
export async function findInitDirectory(moduleDirectory: string): Promise<string | undefined> {
	const sourcePackage = await packageUp({ cwd: moduleDirectory })
	return sourcePackage === undefined ? undefined : path.join(path.dirname(sourcePackage), 'init')
}

function isVsCodeJsonFile(relativePath: string): boolean {
	return relativePath.split(path.sep)[0] === '.vscode' && path.extname(relativePath) === '.json'
}

function mergeVsCodeJsonFile(sourcePath: string, destinationPath: string): void {
	const sourceJson = fse.readJSONSync(sourcePath) as Record<string, unknown>
	// Tasks are merged by label to avoid splicing unrelated tasks together
	const mergeJson = path.basename(destinationPath) === 'tasks.json' ? mergeVsCodeTasks : merge

	try {
		const mergedText = updateJsonc(fs.readFileSync(destinationPath, 'utf8'), (destinationJson) =>
			mergeJson(destinationJson, sourceJson),
		)
		fs.writeFileSync(destinationPath, mergedText)
	} catch (error) {
		const reason = error instanceof Error ? error.message : String(error)
		throw new Error(
			`Could not merge into "${destinationPath}": ${reason}. Fix or remove the file, then run init again.`,
			{ cause: error },
		)
	}
}

/**
 * Copies the calling package's starter files into the project root, merging
 * `.vscode` JSON files instead of overwriting them. Returns a process exit
 * code.
 */
export async function copyAndMergeInitFiles(
	logStream: NodeJS.WritableStream,
	location: string | undefined,
	configFile: string | undefined,
	configPackageJson: Record<string, unknown> | undefined,
): Promise<number> {
	// By default, copies files in script package's /init directory to the root of the package it's called from
	// For files in .vscode, if both the source and destination files are json, then merge them instead of overwriting

	// Copy files
	const destinationPackage = await packageUp()
	if (destinationPackage === undefined) {
		throw new Error('The `init` command must be used in a directory with a package.json file')
	}

	const source = await findInitDirectory(import.meta.dirname)
	if (source === undefined) {
		logStream.write('Error: Could not locate the package containing this CLI.\n')
		return 1
	}

	const destination = path.dirname(destinationPackage)

	const hasConfigLocationOption =
		(location === 'file' || location === 'package') &&
		configFile !== undefined &&
		configPackageJson !== undefined

	try {
		if (hasConfigLocationOption) {
			const configKey = Object.keys(configPackageJson)[0]

			const destinationPackageJson = fse.readJsonSync(destinationPackage) as Record<string, unknown>

			if (location === 'package') {
				// Merge json into package.json
				logStream.write(
					`Merging: \nPackage config key "${configKey}" → "${destination}" (Because --location is set to "package")\n`,
				)
				const mergedPackageJson = merge(destinationPackageJson, configPackageJson)
				fse.writeJSONSync(destinationPackage, mergedPackageJson, { spaces: '\t' })
				await formatFileInPlace(destinationPackage)
			} else if (
				configKey !== undefined &&
				Object.keys(destinationPackageJson).includes(configKey)
			) {
				// Removing configuration key from package.json
				logStream.write(
					`Deleting: \nPackage config key "${configKey}" in "${destination}" (Because --location is set to "file")\n`,
				)
				// eslint-disable-next-line ts/no-dynamic-delete
				delete destinationPackageJson[configKey]
				fse.writeJSONSync(destinationPackage, destinationPackageJson, { spaces: '\t' })
				await formatFileInPlace(destinationPackage)
			}
		}

		// Make sure there's stuff to copy from init before proceeding
		const sourceExists = await fse.pathExists(source)
		if (!sourceExists) {
			return 0
		}

		const sourceFiles = await fse.readdir(source)
		if (sourceFiles.length === 0) {
			logStream.write(`Source directory "${source}" is empty.\n`)
			return 0
		}

		logStream.write(`Adding initial configuration files from:\n"${source}" → "${destination}"\n`)

		const writtenFiles: string[] = []
		await fse.copy(source, destination, {
			filter(sourcePath, destinationPath) {
				const isFile = fs.statSync(sourcePath).isFile()
				const destinationExists = fs.existsSync(destinationPath)

				if (isFile) {
					// Special case to skip copying config files to root if --location is set to package
					if (
						hasConfigLocationOption &&
						location === 'package' &&
						sourcePath.includes(configFile)
					) {
						if (destinationExists) {
							logStream.write(
								`Deleting: \n"${sourcePath}" → "${destinationPath}" (Because --location is set to "package")\n`,
							)

							fse.removeSync(destinationPath)
						} else {
							logStream.write(
								`Skipping: \n"${sourcePath}" → "${destinationPath}" (Because --location is set to "package")\n`,
							)
						}

						return false
					}

					// Special case to merge .vscode json settings files
					if (destinationExists && isVsCodeJsonFile(path.relative(destination, destinationPath))) {
						// Merge
						logStream.write(`Merging: \n"${sourcePath}" → "${destinationPath}"\n`)
						mergeVsCodeJsonFile(sourcePath, destinationPath)
						writtenFiles.push(destinationPath)

						return false
					}

					const action = destinationExists ? 'Overwriting' : 'Copying'
					logStream.write(`${action}: \n"${sourcePath}" → "${destinationPath}"\n`)
					writtenFiles.push(destinationPath)
					return true
				}

				// Don't log directory copy
				return true
			},
			overwrite: true,
		})

		// The starter files already have the shared style, so without a Prettier
		// config to follow (as on a project's first init) they are left as is
		for (const file of writtenFiles) {
			await formatFileInPlace(file, { requireConfig: true })
		}
	} catch (error) {
		console.error(String(error))
		return 1
	}

	return 0
}

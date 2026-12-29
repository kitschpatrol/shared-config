import path from 'node:path'
import process from 'node:process'
import { describe, expect, it } from 'vitest'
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

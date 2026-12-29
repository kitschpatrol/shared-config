import fse from 'fs-extra'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { getMinimumNodeVersions } from '../src/node-version-finder.js'

const LOCKFILE = `lockfileVersion: '9.0'

importers:

  .:
    devDependencies:
      root-tool:
        specifier: 1.0.0
        version: 1.0.0

  packages/nested:
    dependencies:
      direct:
        specifier: 1.0.0
        version: 1.0.0
      linked:
        specifier: workspace:*
        version: link:../linked
      unconstrained:
        specifier: 1.0.0
        version: 1.0.0
    devDependencies:
      nested-tool:
        specifier: 1.0.0
        version: 1.0.0

packages:

  direct@1.0.0:
    resolution: {integrity: sha512-direct}
    engines: {node: '>=18'}

  nested-tool@1.0.0:
    resolution: {integrity: sha512-nested-tool}
    engines: {node: ^22.13.0 || >=24}

  root-tool@1.0.0:
    resolution: {integrity: sha512-root-tool}
    engines: {node: '>=24.1.0'}

  transitive@2.0.0:
    resolution: {integrity: sha512-transitive}
    engines: {node: '>=20.19'}

  unconstrained@1.0.0:
    resolution: {integrity: sha512-unconstrained}

snapshots:

  direct@1.0.0:
    dependencies:
      transitive: 2.0.0

  nested-tool@1.0.0: {}

  root-tool@1.0.0: {}

  transitive@2.0.0: {}

  unconstrained@1.0.0: {}
`

let workspaceDirectory: string

beforeEach(async () => {
	workspaceDirectory = await fs.mkdtemp(path.join(os.tmpdir(), 'ksc-node-version-'))
	await fse.outputFile(path.join(workspaceDirectory, 'pnpm-lock.yaml'), LOCKFILE)
	await fse.ensureDir(path.join(workspaceDirectory, 'packages', 'nested'))
})

afterEach(async () => {
	await fs.rm(workspaceDirectory, { force: true, recursive: true })
})

describe('getMinimumNodeVersions', () => {
	it('reads the constraints of a nested workspace package', async () => {
		expect(
			await getMinimumNodeVersions(path.join(workspaceDirectory, 'packages', 'nested')),
		).toEqual({
			dependencies: { topLevelCauses: ['direct'], version: '>=20.19.0' },
			devDependencies: { topLevelCauses: ['nested-tool'], version: '>=22.13.0' },
			lockfile: path.join(workspaceDirectory, 'pnpm-lock.yaml'),
			version: '>=22.13.0',
		})
	})

	it('keeps the workspace root separate from its packages', async () => {
		expect(await getMinimumNodeVersions(workspaceDirectory)).toEqual({
			dependencies: undefined,
			devDependencies: { topLevelCauses: ['root-tool'], version: '>=24.1.0' },
			lockfile: path.join(workspaceDirectory, 'pnpm-lock.yaml'),
			version: '>=24.1.0',
		})
	})

	it('reports no constraints for a directory missing from the lockfile', async () => {
		expect(
			await getMinimumNodeVersions(path.join(workspaceDirectory, 'packages', 'unlisted')),
		).toMatchObject({ dependencies: undefined, devDependencies: undefined, version: undefined })
	})

	it('explains a missing lockfile', async () => {
		await fs.rm(path.join(workspaceDirectory, 'pnpm-lock.yaml'))

		await expect(getMinimumNodeVersions(workspaceDirectory)).rejects.toThrow(
			`pnpm-lock.yaml not found at or above "${workspaceDirectory}".`,
		)
	})
})

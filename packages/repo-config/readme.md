<!-- title -->

# @kitschpatrol/repo-config

<!-- /title -->

<!-- badges -->

[![NPM Package @kitschpatrol/repo-config](https://img.shields.io/npm/v/@kitschpatrol/repo-config.svg)](https://www.npmjs.com/package/@kitschpatrol/repo-config)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/license/mit)

<!-- /badges -->

<!-- description -->

**Repository configuration and GitHub workflows for @kitschpatrol/shared-config.**

<!-- /description -->

## Overview

It's a `pnpm`-flavored shared config with some essential files for a fresh repo, plus automated linting and fixing via a bundled CLI tool named `ksc-repo`.

The `lint` and `fix` commands check and correct:

- **License year.** Checks `LICENSE` and `license.txt` files case-insensitively. In files with multiple dated copyright notices, the fixer updates the last notice to cover the current year.
- **Node.js version.** Uses the pnpm lockfile to add or raise the minimum in `engines.node` when production dependencies require it. A stricter project minimum is preserved. The fixer manages a separate `devEngines.runtime` entry for Node.js when development requires a higher minimum.

This includes the following:

- [`pnpm-workspace.yaml`](https://pnpm.io/settings) with hoisting patterns for `ksc` tool access and trusted dependency installation scripts.
- `.gitignore` with typical patterns
- `.gitattributes` with LF line endings for text files
- `.vscode` extension recommendations (additional settings and recommendations come from other `@kitschpatrol/shared-config` packages)
- `.vscode/tasks.json` with `ksc-repo lint` and `ksc-repo fix` [tasks](https://code.visualstudio.com/docs/debugtest/tasks) that run the checks above in `--format machine` mode and feed reported issues into VS Code's Problems panel via a problem matcher. (The other `@kitschpatrol/shared-config` packages contribute tasks for their own tools the same way.) If a `tasks.json` already exists, `init` merges by task label, leaving your own tasks untouched.
- `.github` folder with workflows:
  - `github-release.yml` Creates GitHub releases with changelogs for version tags such as `1.2.3` or `v1.2.3` whose commits are on the default branch
  - `set-github-metadata.yml` Populates GitHub repo metadata from package.json
  - `ci.yml` Runs the project's `build`, `lint`, and `test` scripts on Linux, macOS, and Windows
  - `check-links.yml` Checks Markdown links and the project's external website on pushes to `main`, on pull requests, weekly, and on demand
  - `update-dependencies.yml` Runs the `ksc-update` skill with Claude Code monthly or on demand. When files change, it opens or updates a pull request with the changes and report (see [Dependency updates](#dependency-updates))

Run `ksc-repo init` from a project with a `package.json` before installing the other shared-config packages so pnpm uses the starter's hoisting settings. In an existing project, review your changes first. The initializer overwrites files such as `pnpm-workspace.yaml` and `.gitignore`.

<!-- recommendation -->

> [!IMPORTANT]
>
> **You can use this package on its own, but it's recommended to use [`@kitschpatrol/shared-config`](https://www.npmjs.com/package/@kitschpatrol/shared-config) instead for a single-dependency and single-package approach to linting and fixing your project.**
>
> This package is included as a dependency in [`@kitschpatrol/shared-config`](https://www.npmjs.com/package/@kitschpatrol/shared-config), which also automatically invokes the command line functionality in this package via its `ksc` command

<!-- /recommendation -->

## Setup

### Run-once approach

If you just need to set up your basic repository configuration files in anticipation of installing another `@kitschpatrol` shared configuration dependency, you can run the script via `dlx` to copy them to your project's root:

```sh
pnpm --package=@kitschpatrol/repo-config dlx ksc-repo init
```

### Installation approach

Optionally, you can install the package if you think you'll ever want to regenerate the repo config files.

1. Add the package:

   ```sh
   pnpm add -D @kitschpatrol/repo-config
   ```

2. If / when you need to regenerate the repo config files, you can run the bundled script:

   ```sh
   pnpm exec ksc-repo init
   ```

### GitHub Configuration

There are two options for authenticating the release workflow action:

#### GitHub Token

The release workflow requests `contents: write` and uses the automatic `GITHUB_TOKEN` when the repository has no `PERSONAL_ACCESS_TOKEN` secret.

#### Personal Access token

Use a personal access token to release under your own account. The metadata and dependency update workflows also use this secret.

1. Create a [fine-grained personal access token](https://github.com/settings/personal-access-tokens) in your GitHub account with the following permissions:

   | Permission     | Access         |
   | -------------- | -------------- |
   | Administration | Read and write |
   | Contents       | Read and write |
   | Metadata       | Read-only      |
   | Pull requests  | Read and write |
   | Workflows      | Read and write |

   _Administration_ access is for repository metadata. _Pull requests_ and _Workflows_ access are for the dependency update workflow described below.

2. Add the token as a secret to your new GitHub repository.

   You can do this through the GitHub website under the _Settings → Secrets and variables → Actions_ page under the key `PERSONAL_ACCESS_TOKEN`.

   Alternately, you can do this locally with the [GitHub CLI](https://cli.github.com) and a credential manager like [1Password CLI](https://www.1password.dev/cli/get-started):

   ```sh
   gh secret set PERSONAL_ACCESS_TOKEN --app actions --body $(op read 'op://Personal/GitHub Mika/PERSONAL_ACCESS_TOKEN')
   ```

#### Dependency updates

The `update-dependencies.yml` workflow runs the [`ksc-update`](https://github.com/kitschpatrol/shared-config/blob/main/packages/shared-config/skills/ksc-update/SKILL.md) skill through [Claude Code](https://code.claude.com/docs/en/github-actions) on the first of each month, or on demand from the repository's _Actions_ tab. When files change, the workflow creates or updates a pull request with the changes and the skill's report. The skill ships with `@kitschpatrol/shared-config`, and pnpm links it into `.agents/skills` and `.claude/skills` during install because the starter `pnpm-workspace.yaml` approves the package's [agent skills](https://pnpm.io/agent-skills). The workflow fails if no `ksc-update` skill is found.

The skill also merges later changes to these starter workflows into your copies, and keeps your local edits. It doesn't add workflows your repository doesn't have.

The pull request is titled `Update dependencies.`, so GitHub's _Default to pull request title_ squash merge setting produces commits like `Update dependencies. (#12)` without the report in the body. Enable it once per repository:

```sh
gh api -X PATCH repos/{owner}/{repo} -f squash_merge_commit_title=PR_TITLE -f squash_merge_commit_message=BLANK
```

Claude runs with the read-only `GITHUB_TOKEN` and can't push, so the workflow needs two secrets:

1. `CLAUDE_CODE_OAUTH_TOKEN`, a long-lived token for your Claude subscription. Generate it with the Claude Code CLI, which opens a browser to authorize and then prints the token:

   ```sh
   claude setup-token
   ```

   Then add it to the repository. You'll be prompted to paste the token:

   ```sh
   gh secret set CLAUDE_CODE_OAUTH_TOKEN --app actions
   ```

   Or, with a credential manager:

   ```sh
   gh secret set CLAUDE_CODE_OAUTH_TOKEN --app actions --body $(op read 'op://Personal/Claude Code OAuth Token/credential')
   ```

2. `PERSONAL_ACCESS_TOKEN` as described above, including _Pull requests_ and _Workflows_ access. It's used only to push the branch and open the pull request, which also lets the pull request trigger your CI workflows. _Workflows_ access is required because the skill updates the action pins in `.github/workflows`, and GitHub rejects pushes that change workflow files from a token without it.

Scheduled workflows run from the default branch. In public repositories, GitHub disables them after 60 days without repository activity. [GitHub Actions documentation](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/disable-and-enable-workflows).

### GitHub Actions

The release and repository metadata workflows use these forks.

| Original                                                                                      | Fork                                                                                                            | Modifications |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------- |
| [bullrich/generate-release-changelog](https://github.com/bullrich/generate-release-changelog) | [kitschpatrol/github-action-release-changelog](https://github.com/kitschpatrol/github-action-release-changelog) | ✅            |
| [softprops/action-gh-release](https://github.com/softprops/action-gh-release)                 | [kitschpatrol/github-action-release](https://github.com/kitschpatrol/github-action-release)                     | ❌            |
| [kbrashears5/github-action-repo-sync](https://github.com/kbrashears5/github-action-repo-sync) | [kitschpatrol/github-action-repo-sync](https://github.com/kitschpatrol/github-action-repo-sync)                 | ✅            |

## Usage

### CLI

<!-- cli-help({ heading: false, headingLevel: 3 }) -->

#### Command: `ksc-repo`

Kitschpatrol's repository-related shared configuration tools.

This section lists top-level commands for `ksc-repo`.

Usage:

```txt
ksc-repo <command>
```

| Command        | Description                                                                                                                                                            |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `init`         | Initialize by copying starter config files to your project root.                                                                                                       |
| `lint`         | Check the repo for common issues. Package-scoped. In a monorepo, it will also run in all packages below the current working directory.                                 |
| `fix`          | Fix common issues like outdated copyright years in license files. Package-scoped. In a monorepo, it will also run in all packages below the current working directory. |
| `print-config` | Print minimum Node.js version constraints from the pnpm lockfile.                                                                                                      |

| Option              | Description         | Type      |
| ------------------- | ------------------- | --------- |
| `--help`<br>`-h`    | Show help           | `boolean` |
| `--version`<br>`-v` | Show version number | `boolean` |

_See the sections below for more information on each subcommand._

#### Subcommand: `ksc-repo init`

Initialize by copying starter config files to your project root.

Usage:

```txt
ksc-repo init
```

| Option              | Description         | Type      |
| ------------------- | ------------------- | --------- |
| `--help`<br>`-h`    | Show help           | `boolean` |
| `--version`<br>`-v` | Show version number | `boolean` |

#### Subcommand: `ksc-repo lint`

Check the repo for common issues. Package-scoped. In a monorepo, it will also run in all packages below the current working directory.

Usage:

```txt
ksc-repo lint
```

| Option              | Description                                                                                                                                                           | Type                            | Default    |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- | ---------- |
| `--format`          | Output format: "native" streams each tool's own output, "machine" prints one parseable line per issue for editor problem matchers, "json" prints an aggregate report. | `"json"` `"machine"` `"native"` | `"native"` |
| `--cache`           | Use tool-native caches stored below node_modules/.cache/ksc at the workspace root. Disable with --no-cache.                                                           | `boolean`                       | `true`     |
| `--help`<br>`-h`    | Show help                                                                                                                                                             | `boolean`                       |            |
| `--version`<br>`-v` | Show version number                                                                                                                                                   | `boolean`                       |            |

#### Subcommand: `ksc-repo fix`

Fix common issues like outdated copyright years in license files. Package-scoped. In a monorepo, it will also run in all packages below the current working directory.

Usage:

```txt
ksc-repo fix
```

| Option              | Description                                                                                                                                                           | Type                            | Default    |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- | ---------- |
| `--format`          | Output format: "native" streams each tool's own output, "machine" prints one parseable line per issue for editor problem matchers, "json" prints an aggregate report. | `"json"` `"machine"` `"native"` | `"native"` |
| `--cache`           | Use tool-native caches stored below node_modules/.cache/ksc at the workspace root. Disable with --no-cache.                                                           | `boolean`                       | `true`     |
| `--help`<br>`-h`    | Show help                                                                                                                                                             | `boolean`                       |            |
| `--version`<br>`-v` | Show version number                                                                                                                                                   | `boolean`                       |            |

#### Subcommand: `ksc-repo print-config`

Print minimum Node.js version constraints from the pnpm lockfile.

Usage:

```txt
ksc-repo print-config
```

| Option              | Description         | Type      |
| ------------------- | ------------------- | --------- |
| `--help`<br>`-h`    | Show help           | `boolean` |
| `--version`<br>`-v` | Show version number | `boolean` |

<!-- /cli-help -->

### VS Code tasks

`ksc-repo init` adds a `.vscode/tasks.json` with two tasks:

- **`ksc-repo lint`** runs `ksc-repo lint --format machine` across the whole project
- **`ksc-repo fix`** runs `ksc-repo fix --format machine`, applying auto-fixes and reporting whatever couldn't be fixed

If you're using the complete [@kitschpatrol/shared-config](https://github.com/kitschpatrol/shared-config) package, you'd more likely want to run:

- **`ksc lint`** runs `ksc lint --format machine`, which runs all `ksc lint` tools across the whole project
- **`ksc fix`** runs `ksc fix --format machine`, which applies all `ksc fix` auto-fixes and reports anything unfixable

Run them via the _Tasks: Run Task_ command (or the _Terminal → Run Task…_ menu item).

The task problem matcher sends diagnostics with file locations to the [VS Code Problems panel](https://code.visualstudio.com/docs/editing/editingevolved#_errors-warnings). Project-level messages and unparsed tool output appear in the task terminal.

The tasks share a problem matcher owner with the other `@kitschpatrol/shared-config` tasks, so the panel reflects the most recent run rather than stacking duplicates.

If your project already has a `.vscode/tasks.json`, `init` merges by task label: your own tasks are left alone, and same-label tasks are replaced with the latest definitions.

<!-- license -->

## License

[MIT](license.txt) © [Eric Mika](https://ericmika.com)

<!-- /license -->

/* eslint-disable ts/no-unsafe-argument */
/* eslint-disable ts/no-unsafe-assignment */
/* eslint-disable ts/no-explicit-any */

import type { ArrayMergeOptions, Options } from 'deepmerge'
import type { JSONPath, ParseError } from 'jsonc-parser'
import jsonColorizer from '@pinojs/json-colorizer'
import decircular from 'decircular'
import deepmerge from 'deepmerge'
import jsonStringifyPrettyCompact from 'json-stringify-pretty-compact'
import {
	applyEdits,
	findNodeAtLocation,
	modify,
	parse,
	parseTree,
	printParseErrorCode,
	stripComments,
} from 'jsonc-parser'
import { isDeepStrictEqual } from 'node:util'
import { shouldColorStream } from './color-utilities.js'

/** Serialize an object to a colorized, compact JSON string for terminal output. */
export function stringify(object: any): string {
	// No CI color: JSON output on CI is typically captured and parsed, not read
	return shouldColorStream(process.stdout, { ciColor: false })
		? stringifyColorized(object)
		: stringifyHelper(object)
}

function stringifyHelper(object: any): string {
	return jsonStringifyPrettyCompact(decircular(object), {
		indent: 2,
		replacer(_, value: unknown) {
			return typeof value === 'function' ? value.name : value
		},
	})
}

function stringifyColorized(object: any): string {
	return jsonColorizer(stringifyHelper(object), {
		colors: {
			// eslint-disable-next-line ts/naming-convention
			BRACKET: 'gray',
		},
	})
}

// https://www.npmjs.com/package/deepmerge#arraymerge-example-combine-arrays
const combineMerge = (target: any[], source: any[], options: ArrayMergeOptions): any[] => {
	const destination = [...target]

	for (const [index, item] of source.entries()) {
		if (destination[index] === undefined) {
			destination[index] = options.cloneUnlessOtherwiseSpecified(item, options)
		} else if (options.isMergeableObject(item)) {
			destination[index] = merge(target[index], item, options)
		} else if (!target.includes(item)) {
			destination.push(item)
		}
	}

	return destination
}

/** Deep-merge two objects, combining arrays by appending unique elements. */
export function merge(
	destination: any,
	source: any,
	// eslint-disable-next-line unicorn/no-object-as-default-parameter
	options: Options = { arrayMerge: combineMerge },
): unknown {
	return deepmerge(destination, source, options)
}

type VsCodeTask = Record<string, unknown>

function getVsCodeTasks(json: Record<string, unknown>): VsCodeTask[] {
	const { tasks } = json
	return Array.isArray(tasks) ? (tasks as VsCodeTask[]) : []
}

/**
 * Merge VS Code tasks.json files. Top-level keys are shallow-merged, and the
 * `tasks` array is merged by task `label`: a source task replaces a destination
 * task with the same label, otherwise it's appended. Index-based deep merging
 * would splice unrelated tasks together.
 */
export function mergeVsCodeTasks(
	destination: Record<string, unknown>,
	source: Record<string, unknown>,
): Record<string, unknown> {
	const mergedTasks = [...getVsCodeTasks(destination)]
	for (const sourceTask of getVsCodeTasks(source)) {
		const index = mergedTasks.findIndex(
			(task) => task.label !== undefined && task.label === sourceTask.label,
		)
		if (index === -1) {
			mergedTasks.push(sourceTask)
		} else {
			mergedTasks[index] = sourceTask
		}
	}

	return { ...destination, ...source, tasks: mergedTasks }
}

function isJsonObject(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
}

const BYTE_ORDER_MARK_REGEX = /^\u{FEFF}/v
const FIRST_INDENT_REGEX = /^[\[\{]\r?\n(?<indent>[\t ]+)/mv
const LEADING_WHITESPACE_REGEX = /^[\t ]*/v

type JsonStyle = { eol: string; indent: string }

function detectJsonStyle(text: string): JsonStyle {
	return {
		eol: text.includes('\r\n') ? '\r\n' : '\n',
		indent: FIRST_INDENT_REGEX.exec(text)?.groups?.indent ?? '\t',
	}
}

/**
 * Adds entries to the end of an object or array. Unlike `modify`, which inserts
 * directly after the last value, this leaves a comment that trails the last
 * entry attached to it.
 */
function appendJsonEntries(
	text: string,
	jsonPath: JSONPath,
	entries: Array<[key: string, value: unknown]>,
	{ eol, indent }: JsonStyle,
): string {
	const root = parseTree(text, [], { allowTrailingComma: true })
	const parent = root === undefined ? undefined : findNodeAtLocation(root, jsonPath)
	if (parent === undefined) {
		throw new Error(`No value at "${jsonPath.join('.')}"`)
	}

	const lastEntry = parent.children?.at(-1)
	const lastEntryEnd =
		lastEntry === undefined ? parent.offset + 1 : lastEntry.offset + lastEntry.length
	const closingOffset = parent.offset + parent.length - 1
	const trailingText = text.slice(lastEntryEnd, closingOffset).trimEnd()
	const hasTrailingComma = stripComments(trailingText).includes(',')

	const parentLine = text.slice(text.lastIndexOf('\n', parent.offset) + 1)
	const parentIndent = LEADING_WHITESPACE_REGEX.exec(parentLine)?.[0] ?? ''
	const entryStart = `${eol}${parentIndent}${indent}`
	const newEntries = entries.map(([key, value]) => {
		const name = parent.type === 'object' ? `${JSON.stringify(key)}: ` : ''
		const valueLines = JSON.stringify(value, undefined, indent).split('\n')
		return `${entryStart}${name}${valueLines.join(entryStart)}`
	})

	return [
		text.slice(0, lastEntryEnd),
		lastEntry === undefined || hasTrailingComma ? '' : ',',
		trailingText,
		newEntries.join(','),
		hasTrailingComma ? ',' : '',
		eol,
		parentIndent,
		text.slice(closingOffset),
	].join('')
}

/**
 * Edits only the values that differ, so the comments around everything else
 * survive.
 */
function applyJsonChanges(
	text: string,
	before: unknown,
	after: unknown,
	style: JsonStyle,
	jsonPath: JSONPath = [],
): string {
	if (isDeepStrictEqual(before, after)) {
		return text
	}

	const isObjectUpdate =
		isJsonObject(before) &&
		isJsonObject(after) &&
		Object.keys(before).every((key) => Object.hasOwn(after, key))
	const isArrayUpdate =
		Array.isArray(before) && Array.isArray(after) && after.length >= before.length

	if (!isObjectUpdate && !isArrayUpdate) {
		const formattingOptions = {
			eol: style.eol,
			insertSpaces: !style.indent.startsWith('\t'),
			tabSize: style.indent.length,
		}
		return applyEdits(text, modify(text, jsonPath, after, { formattingOptions }))
	}

	let updatedText = text
	for (const [key, value] of Object.entries(before)) {
		updatedText = applyJsonChanges(
			updatedText,
			value,
			(after as Record<string, unknown>)[key],
			style,
			[...jsonPath, isArrayUpdate ? Number(key) : key],
		)
	}

	const newEntries = Object.entries(after).filter(([key]) => !Object.hasOwn(before, key))
	return newEntries.length === 0
		? updatedText
		: appendJsonEntries(updatedText, jsonPath, newEntries, style)
}

/**
 * Updates an object in JSON text that may contain comments and trailing commas,
 * as VS Code's configuration files do. Comments and formatting are kept
 * everywhere except inside values that are replaced outright. Empty text is
 * treated as an empty object.
 *
 * @throws {Error} If the text is not a valid JSONC object.
 */
export function updateJsonc(
	text: string,
	update: (json: Record<string, unknown>) => unknown,
): string {
	const textWithoutBom = text.replace(BYTE_ORDER_MARK_REGEX, '')
	const source = textWithoutBom.trim() === '' ? '{}\n' : textWithoutBom
	const errors: ParseError[] = []
	const json: unknown = parse(source, errors, { allowTrailingComma: true })

	const [firstError] = errors
	if (firstError !== undefined) {
		const line = source.slice(0, firstError.offset).split('\n').length
		throw new Error(`${printParseErrorCode(firstError.error)} on line ${line}`)
	}

	if (!isJsonObject(json)) {
		throw new Error('Expected a JSON object')
	}

	return applyJsonChanges(source, json, update(json), detectJsonStyle(source))
}

import { parse } from 'jsonc-parser'
import { describe, expect, it } from 'vitest'
import { merge, mergeVsCodeTasks, updateJsonc } from '../src/json-utilities.js'

const BYTE_ORDER_MARK = '\u{FEFF}'

describe('updateJsonc', () => {
	it('keeps comments, trailing commas and formatting around changed values', () => {
		const text = `{
  // Personal preference
  "editor.tabSize": 3, // Not two
  /* Languages */
  "[markdown]": {
    // Wrap prose
    "editor.wordWrap": "on",
  },
}
`

		expect(
			updateJsonc(text, (json) =>
				merge(json, {
					'[markdown]': { 'editor.formatOnSave': true },
					'editor.tabSize': 2,
					'files.eol': '\n',
				}),
			),
		).toBe(`{
  // Personal preference
  "editor.tabSize": 2, // Not two
  /* Languages */
  "[markdown]": {
    // Wrap prose
    "editor.wordWrap": "on",
    "editor.formatOnSave": true,
  },
  "files.eol": "\\n",
}
`)
	})

	it.each([
		[
			'a line comment',
			'{\n\t"a": 1 // About a\n}\n',
			'{\n\t"a": 1, // About a\n\t"b": [\n\t\t2\n\t]\n}\n',
		],
		[
			'a trailing comma',
			'{\n\t"a": 1, // About a\n}\n',
			'{\n\t"a": 1, // About a\n\t"b": [\n\t\t2\n\t],\n}\n',
		],
		[
			'a comma in a comment',
			'{\n\t"a": 1 // One, a\n}\n',
			'{\n\t"a": 1, // One, a\n\t"b": [\n\t\t2\n\t]\n}\n',
		],
		[
			'a comment on its own line',
			'{\n\t"a": 1\n\t// Done\n}\n',
			'{\n\t"a": 1,\n\t// Done\n\t"b": [\n\t\t2\n\t]\n}\n',
		],
		[
			'only a comment',
			'{\n\t// Nothing yet\n}\n',
			'{\n\t// Nothing yet\n\t"a": 1,\n\t"b": [\n\t\t2\n\t]\n}\n',
		],
		['a single line', '{ "a": 1 }', '{ "a": 1,\n\t"b": [\n\t\t2\n\t]\n}'],
	])('appends after %s', (_, text, expected) => {
		expect(updateJsonc(text, (json) => merge(json, { a: 1, b: [2] }))).toBe(expected)
	})

	it('keeps comments attached to array entries', () => {
		const text = '{\n  "recommendations": [\n    "a.a", // First\n    "b.b" // Second\n  ]\n}\n'
		expect(updateJsonc(text, (json) => merge(json, { recommendations: ['c.c', 'b.b'] }))).toBe(
			'{\n  "recommendations": [\n    "a.a", // First\n    "b.b", // Second\n    "c.c"\n  ]\n}\n',
		)
	})

	it('returns the text untouched when nothing changes', () => {
		const text = '{"a":1,   /* spaced */ "b":[1,2]}'
		expect(updateJsonc(text, (json) => merge(json, { a: 1, b: [2] }))).toBe(text)
	})

	it('keeps comments on tasks that are not replaced', () => {
		const text = `{
	"tasks": [
		// Mine
		{ "label": "deploy", "command": "deploy" },
		{ "label": "ksc lint", "command": "old", "group": "build" }
	]
}
`
		const updated = updateJsonc(text, (json) =>
			mergeVsCodeTasks(json, {
				tasks: [
					{ command: 'new', label: 'ksc lint' },
					{ command: 'fix', label: 'ksc fix' },
				],
				version: '2.0.0',
			}),
		)

		expect(updated).toContain('// Mine')
		expect(parse(updated)).toEqual({
			tasks: [
				{ command: 'deploy', label: 'deploy' },
				{ command: 'new', label: 'ksc lint' },
				{ command: 'fix', label: 'ksc fix' },
			],
			version: '2.0.0',
		})
	})

	it.each([
		['removed keys', { a: { b: 1, c: 2 } }, { a: { c: 2 } }],
		['shorter arrays', { a: [1, 2, 3] }, { a: [3] }],
		['longer arrays', { a: [1] }, { a: [0, 1, 2] }],
		['type changes', { a: [1], b: {}, c: 1 }, { a: { 0: 1 }, b: [], c: false }],
		['numeric keys', { a: { 1: 'x' } }, { a: { 1: 'y', 2: 'z' } }],
	])('writes %s', (_, before, after) => {
		expect(parse(updateJsonc(JSON.stringify(before, undefined, '\t'), () => after))).toEqual(after)
	})

	it('keeps Windows line endings', () => {
		const updated = updateJsonc('{\r\n    "a": 1\r\n}\r\n', (json) => ({ ...json, b: { c: 2 } }))
		expect(updated).toBe('{\r\n    "a": 1,\r\n    "b": {\r\n        "c": 2\r\n    }\r\n}\r\n')
	})

	it.each([
		['empty text', ''],
		['blank text', ' \n'],
		['a byte order mark', `${BYTE_ORDER_MARK}{}`],
	])('accepts %s', (_, text) => {
		expect(parse(updateJsonc(text, () => ({ a: 1 })))).toEqual({ a: 1 })
	})

	it.each([
		['{\n\t"a": 1,\n\t"b": \n}\n', 'ValueExpected on line 4'],
		['[1]', 'Expected a JSON object'],
	])('rejects %j', (text, message) => {
		expect(() => updateJsonc(text, (json) => json)).toThrow(message)
	})
})

import type { Linter } from 'eslint'

export interface RuleOptions {
	/**
	 * Enforce getter and setter pairs in objects and classes
	 *
	 * @see https://eslint.org/docs/latest/rules/accessor-pairs
	 */
	'accessor-pairs'?: Linter.RuleEntry<AccessorPairs>
	/**
	 * Enforce linebreaks after opening and before closing array brackets
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/array-bracket-newline
	 */
	'array-bracket-newline'?: Linter.RuleEntry<ArrayBracketNewline>
	/**
	 * Enforce consistent spacing inside array brackets
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/array-bracket-spacing
	 */
	'array-bracket-spacing'?: Linter.RuleEntry<ArrayBracketSpacing>
	/**
	 * Enforce `return` statements in callbacks of array methods
	 *
	 * @see https://eslint.org/docs/latest/rules/array-callback-return
	 */
	'array-callback-return'?: Linter.RuleEntry<ArrayCallbackReturn>
	/**
	 * Enforce line breaks after each array element
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/array-element-newline
	 */
	'array-element-newline'?: Linter.RuleEntry<ArrayElementNewline>
	/**
	 * Require braces around arrow function bodies
	 *
	 * @see https://eslint.org/docs/latest/rules/arrow-body-style
	 */
	'arrow-body-style'?: Linter.RuleEntry<ArrowBodyStyle>
	/**
	 * Require parentheses around arrow function arguments
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/arrow-parens
	 */
	'arrow-parens'?: Linter.RuleEntry<ArrowParens>
	/**
	 * Enforce consistent spacing before and after the arrow in arrow functions
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/arrow-spacing
	 */
	'arrow-spacing'?: Linter.RuleEntry<ArrowSpacing>
	/**
	 * Apply `jsx-a11y/alt-text` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/alt-text/
	 */
	'astro/jsx-a11y/alt-text'?: Linter.RuleEntry<AstroJsxA11YAltText>
	/**
	 * Apply `jsx-a11y/anchor-ambiguous-text` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/anchor-ambiguous-text/
	 */
	'astro/jsx-a11y/anchor-ambiguous-text'?: Linter.RuleEntry<AstroJsxA11YAnchorAmbiguousText>
	/**
	 * Apply `jsx-a11y/anchor-has-content` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/anchor-has-content/
	 */
	'astro/jsx-a11y/anchor-has-content'?: Linter.RuleEntry<AstroJsxA11YAnchorHasContent>
	/**
	 * Apply `jsx-a11y/anchor-is-valid` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/anchor-is-valid/
	 */
	'astro/jsx-a11y/anchor-is-valid'?: Linter.RuleEntry<AstroJsxA11YAnchorIsValid>
	/**
	 * Apply `jsx-a11y/aria-activedescendant-has-tabindex` rule to Astro
	 * components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/aria-activedescendant-has-tabindex/
	 */
	'astro/jsx-a11y/aria-activedescendant-has-tabindex'?: Linter.RuleEntry<AstroJsxA11YAriaActivedescendantHasTabindex>
	/**
	 * Apply `jsx-a11y/aria-props` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/aria-props/
	 */
	'astro/jsx-a11y/aria-props'?: Linter.RuleEntry<AstroJsxA11YAriaProps>
	/**
	 * Apply `jsx-a11y/aria-proptypes` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/aria-proptypes/
	 */
	'astro/jsx-a11y/aria-proptypes'?: Linter.RuleEntry<AstroJsxA11YAriaProptypes>
	/**
	 * Apply `jsx-a11y/aria-role` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/aria-role/
	 */
	'astro/jsx-a11y/aria-role'?: Linter.RuleEntry<AstroJsxA11YAriaRole>
	/**
	 * Apply `jsx-a11y/aria-unsupported-elements` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/aria-unsupported-elements/
	 */
	'astro/jsx-a11y/aria-unsupported-elements'?: Linter.RuleEntry<AstroJsxA11YAriaUnsupportedElements>
	/**
	 * Apply `jsx-a11y/autocomplete-valid` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/autocomplete-valid/
	 */
	'astro/jsx-a11y/autocomplete-valid'?: Linter.RuleEntry<AstroJsxA11YAutocompleteValid>
	/**
	 * Apply `jsx-a11y/click-events-have-key-events` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/click-events-have-key-events/
	 */
	'astro/jsx-a11y/click-events-have-key-events'?: Linter.RuleEntry<AstroJsxA11YClickEventsHaveKeyEvents>
	/**
	 * Apply `jsx-a11y/control-has-associated-label` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/control-has-associated-label/
	 */
	'astro/jsx-a11y/control-has-associated-label'?: Linter.RuleEntry<AstroJsxA11YControlHasAssociatedLabel>
	/**
	 * Apply `jsx-a11y/heading-has-content` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/heading-has-content/
	 */
	'astro/jsx-a11y/heading-has-content'?: Linter.RuleEntry<AstroJsxA11YHeadingHasContent>
	/**
	 * Apply `jsx-a11y/html-has-lang` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/html-has-lang/
	 */
	'astro/jsx-a11y/html-has-lang'?: Linter.RuleEntry<AstroJsxA11YHtmlHasLang>
	/**
	 * Apply `jsx-a11y/iframe-has-title` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/iframe-has-title/
	 */
	'astro/jsx-a11y/iframe-has-title'?: Linter.RuleEntry<AstroJsxA11YIframeHasTitle>
	/**
	 * Apply `jsx-a11y/img-redundant-alt` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/img-redundant-alt/
	 */
	'astro/jsx-a11y/img-redundant-alt'?: Linter.RuleEntry<AstroJsxA11YImgRedundantAlt>
	/**
	 * Apply `jsx-a11y/interactive-supports-focus` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/interactive-supports-focus/
	 */
	'astro/jsx-a11y/interactive-supports-focus'?: Linter.RuleEntry<AstroJsxA11YInteractiveSupportsFocus>
	/**
	 * Apply `jsx-a11y/label-has-associated-control` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/label-has-associated-control/
	 */
	'astro/jsx-a11y/label-has-associated-control'?: Linter.RuleEntry<AstroJsxA11YLabelHasAssociatedControl>
	/**
	 * Apply `jsx-a11y/lang` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/lang/
	 */
	'astro/jsx-a11y/lang'?: Linter.RuleEntry<AstroJsxA11YLang>
	/**
	 * Apply `jsx-a11y/media-has-caption` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/media-has-caption/
	 */
	'astro/jsx-a11y/media-has-caption'?: Linter.RuleEntry<AstroJsxA11YMediaHasCaption>
	/**
	 * Apply `jsx-a11y/mouse-events-have-key-events` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/mouse-events-have-key-events/
	 */
	'astro/jsx-a11y/mouse-events-have-key-events'?: Linter.RuleEntry<AstroJsxA11YMouseEventsHaveKeyEvents>
	/**
	 * Apply `jsx-a11y/no-access-key` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/no-access-key/
	 */
	'astro/jsx-a11y/no-access-key'?: Linter.RuleEntry<AstroJsxA11YNoAccessKey>
	/**
	 * Apply `jsx-a11y/no-aria-hidden-on-focusable` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/no-aria-hidden-on-focusable/
	 */
	'astro/jsx-a11y/no-aria-hidden-on-focusable'?: Linter.RuleEntry<AstroJsxA11YNoAriaHiddenOnFocusable>
	/**
	 * Apply `jsx-a11y/no-autofocus` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/no-autofocus/
	 */
	'astro/jsx-a11y/no-autofocus'?: Linter.RuleEntry<AstroJsxA11YNoAutofocus>
	/**
	 * Apply `jsx-a11y/no-distracting-elements` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/no-distracting-elements/
	 */
	'astro/jsx-a11y/no-distracting-elements'?: Linter.RuleEntry<AstroJsxA11YNoDistractingElements>
	/**
	 * Apply `jsx-a11y/no-interactive-element-to-noninteractive-role` rule to
	 * Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/no-interactive-element-to-noninteractive-role/
	 */
	'astro/jsx-a11y/no-interactive-element-to-noninteractive-role'?: Linter.RuleEntry<AstroJsxA11YNoInteractiveElementToNoninteractiveRole>
	/**
	 * Apply `jsx-a11y/no-noninteractive-element-interactions` rule to Astro
	 * components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/no-noninteractive-element-interactions/
	 */
	'astro/jsx-a11y/no-noninteractive-element-interactions'?: Linter.RuleEntry<AstroJsxA11YNoNoninteractiveElementInteractions>
	/**
	 * Apply `jsx-a11y/no-noninteractive-element-to-interactive-role` rule to
	 * Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/no-noninteractive-element-to-interactive-role/
	 */
	'astro/jsx-a11y/no-noninteractive-element-to-interactive-role'?: Linter.RuleEntry<AstroJsxA11YNoNoninteractiveElementToInteractiveRole>
	/**
	 * Apply `jsx-a11y/no-noninteractive-tabindex` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/no-noninteractive-tabindex/
	 */
	'astro/jsx-a11y/no-noninteractive-tabindex'?: Linter.RuleEntry<AstroJsxA11YNoNoninteractiveTabindex>
	/**
	 * Apply `jsx-a11y/no-redundant-roles` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/no-redundant-roles/
	 */
	'astro/jsx-a11y/no-redundant-roles'?: Linter.RuleEntry<AstroJsxA11YNoRedundantRoles>
	/**
	 * Apply `jsx-a11y/no-static-element-interactions` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/no-static-element-interactions/
	 */
	'astro/jsx-a11y/no-static-element-interactions'?: Linter.RuleEntry<AstroJsxA11YNoStaticElementInteractions>
	/**
	 * Apply `jsx-a11y/prefer-tag-over-role` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/prefer-tag-over-role/
	 */
	'astro/jsx-a11y/prefer-tag-over-role'?: Linter.RuleEntry<AstroJsxA11YPreferTagOverRole>
	/**
	 * Apply `jsx-a11y/role-has-required-aria-props` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/role-has-required-aria-props/
	 */
	'astro/jsx-a11y/role-has-required-aria-props'?: Linter.RuleEntry<AstroJsxA11YRoleHasRequiredAriaProps>
	/**
	 * Apply `jsx-a11y/role-supports-aria-props` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/role-supports-aria-props/
	 */
	'astro/jsx-a11y/role-supports-aria-props'?: Linter.RuleEntry<AstroJsxA11YRoleSupportsAriaProps>
	/**
	 * Apply `jsx-a11y/scope` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/scope/
	 */
	'astro/jsx-a11y/scope'?: Linter.RuleEntry<AstroJsxA11YScope>
	/**
	 * Apply `jsx-a11y/tabindex-no-positive` rule to Astro components
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/jsx-a11y/tabindex-no-positive/
	 */
	'astro/jsx-a11y/tabindex-no-positive'?: Linter.RuleEntry<AstroJsxA11YTabindexNoPositive>
	/**
	 * The client:only directive is missing the correct component's framework
	 * value
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/missing-client-only-directive-value/
	 */
	'astro/missing-client-only-directive-value'?: Linter.RuleEntry<[]>
	/**
	 * Disallow conflicting set directives and child contents
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/no-conflict-set-directives/
	 */
	'astro/no-conflict-set-directives'?: Linter.RuleEntry<[]>
	/**
	 * Disallow using deprecated `Astro.canonicalURL`
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/no-deprecated-astro-canonicalurl/
	 */
	'astro/no-deprecated-astro-canonicalurl'?: Linter.RuleEntry<[]>
	/**
	 * Disallow using deprecated `Astro.fetchContent()`
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/no-deprecated-astro-fetchcontent/
	 */
	'astro/no-deprecated-astro-fetchcontent'?: Linter.RuleEntry<[]>
	/**
	 * Disallow using deprecated `Astro.resolve()`
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/no-deprecated-astro-resolve/
	 */
	'astro/no-deprecated-astro-resolve'?: Linter.RuleEntry<[]>
	/**
	 * Disallow using deprecated `getEntryBySlug()`
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/no-deprecated-getentrybyslug/
	 */
	'astro/no-deprecated-getentrybyslug'?: Linter.RuleEntry<[]>
	/**
	 * Disallow value export
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/no-exports-from-components/
	 */
	'astro/no-exports-from-components'?: Linter.RuleEntry<[]>
	/**
	 * Disallow omitted end tags
	 *
	 * @deprecated
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/no-omitted-end-tags/
	 */
	'astro/no-omitted-end-tags'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `prerender` export outside of pages/ directory
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/no-prerender-export-outside-pages/
	 */
	'astro/no-prerender-export-outside-pages'?: Linter.RuleEntry<[]>
	/**
	 * Disallow use of `set:html` to prevent XSS attack
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/no-set-html-directive/
	 */
	'astro/no-set-html-directive'?: Linter.RuleEntry<[]>
	/**
	 * Disallow use of `set:text`
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/no-set-text-directive/
	 */
	'astro/no-set-text-directive'?: Linter.RuleEntry<[]>
	/**
	 * Disallow inline `<script>` without `src` to encourage CSP-safe patterns
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/no-unsafe-inline-scripts/
	 */
	'astro/no-unsafe-inline-scripts'?: Linter.RuleEntry<AstroNoUnsafeInlineScripts>
	/**
	 * Disallow selectors defined in `style` tag that don't use in HTML
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/no-unused-css-selector/
	 */
	'astro/no-unused-css-selector'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unused `define:vars={...}` in `style` tag
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/no-unused-define-vars-in-style/
	 */
	'astro/no-unused-define-vars-in-style'?: Linter.RuleEntry<[]>
	/**
	 * Require `class:list` directives instead of `class` with expressions
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/prefer-class-list-directive/
	 */
	'astro/prefer-class-list-directive'?: Linter.RuleEntry<[]>
	/**
	 * Require use object instead of ternary expression in `class:list`
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/prefer-object-class-list/
	 */
	'astro/prefer-object-class-list'?: Linter.RuleEntry<[]>
	/**
	 * Require use split array elements in `class:list`
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/prefer-split-class-list/
	 */
	'astro/prefer-split-class-list'?: Linter.RuleEntry<AstroPreferSplitClassList>
	/**
	 * Require or disallow semicolons instead of ASI
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/semi/
	 */
	'astro/semi'?: Linter.RuleEntry<AstroSemi>
	/**
	 * Enforce sorting of attributes
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/sort-attributes/
	 */
	'astro/sort-attributes'?: Linter.RuleEntry<AstroSortAttributes>
	/**
	 * Disallow warnings when compiling.
	 *
	 * @deprecated
	 * @see https://ota-meshi.github.io/eslint-plugin-astro/rules/valid-compile/
	 */
	'astro/valid-compile'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of variables within the scope they are defined
	 *
	 * @see https://eslint.org/docs/latest/rules/block-scoped-var
	 */
	'block-scoped-var'?: Linter.RuleEntry<[]>
	/**
	 * Disallow or enforce spaces inside of blocks after opening block and before
	 * closing block
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/block-spacing
	 */
	'block-spacing'?: Linter.RuleEntry<BlockSpacing>
	/**
	 * Enforce consistent brace style for blocks
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/brace-style
	 */
	'brace-style'?: Linter.RuleEntry<BraceStyle>
	/**
	 * Require `return` statements after callbacks
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/callback-return
	 */
	'callback-return'?: Linter.RuleEntry<CallbackReturn>
	/**
	 * Enforce camelcase naming convention
	 *
	 * @see https://eslint.org/docs/latest/rules/camelcase
	 */
	camelcase?: Linter.RuleEntry<Camelcase>
	/**
	 * Enforce or disallow capitalization of the first letter of a comment
	 *
	 * @see https://eslint.org/docs/latest/rules/capitalized-comments
	 */
	'capitalized-comments'?: Linter.RuleEntry<CapitalizedComments>
	/**
	 * Enforce that class methods utilize `this`
	 *
	 * @see https://eslint.org/docs/latest/rules/class-methods-use-this
	 */
	'class-methods-use-this'?: Linter.RuleEntry<ClassMethodsUseThis>
	/**
	 * Require or disallow trailing commas
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/comma-dangle
	 */
	'comma-dangle'?: Linter.RuleEntry<CommaDangle>
	/**
	 * Enforce consistent spacing before and after commas
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/comma-spacing
	 */
	'comma-spacing'?: Linter.RuleEntry<CommaSpacing>
	/**
	 * Enforce consistent comma style
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/comma-style
	 */
	'comma-style'?: Linter.RuleEntry<CommaStyle>
	/**
	 * Enforce a maximum cyclomatic complexity allowed in a program
	 *
	 * @see https://eslint.org/docs/latest/rules/complexity
	 */
	complexity?: Linter.RuleEntry<Complexity>
	/**
	 * Enforce consistent spacing inside computed property brackets
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/computed-property-spacing
	 */
	'computed-property-spacing'?: Linter.RuleEntry<ComputedPropertySpacing>
	/**
	 * Require `return` statements to either always or never specify values
	 *
	 * @see https://eslint.org/docs/latest/rules/consistent-return
	 */
	'consistent-return'?: Linter.RuleEntry<ConsistentReturn>
	/**
	 * Enforce consistent naming when capturing the current execution context
	 *
	 * @see https://eslint.org/docs/latest/rules/consistent-this
	 */
	'consistent-this'?: Linter.RuleEntry<ConsistentThis>
	/**
	 * Require `super()` calls in constructors
	 *
	 * @see https://eslint.org/docs/latest/rules/constructor-super
	 */
	'constructor-super'?: Linter.RuleEntry<[]>
	/**
	 * Enforce consistent brace style for all control statements
	 *
	 * @see https://eslint.org/docs/latest/rules/curly
	 */
	curly?: Linter.RuleEntry<Curly>
	/**
	 * Transforms the negation of a conjunction !(A && B) into the equivalent !A
	 *
	 * || !B according to De Morgan’s law
	 *
	 * @see https://github.com/azat-io/eslint-plugin-de-morgan/blob/main/docs/no-negated-conjunction.md
	 */
	'de-morgan/no-negated-conjunction'?: Linter.RuleEntry<[]>
	/**
	 * Transforms the negation of a disjunction !(A || B) into the equivalent !A
	 * && !B according to De Morgan’s law
	 *
	 * @see https://github.com/azat-io/eslint-plugin-de-morgan/blob/main/docs/no-negated-disjunction.md
	 */
	'de-morgan/no-negated-disjunction'?: Linter.RuleEntry<DeMorganNoNegatedDisjunction>
	/**
	 * Require `default` cases in `switch` statements
	 *
	 * @see https://eslint.org/docs/latest/rules/default-case
	 */
	'default-case'?: Linter.RuleEntry<DefaultCase>
	/**
	 * Enforce `default` clauses in `switch` statements to be last
	 *
	 * @see https://eslint.org/docs/latest/rules/default-case-last
	 */
	'default-case-last'?: Linter.RuleEntry<[]>
	/**
	 * Enforce default parameters to be last
	 *
	 * @see https://eslint.org/docs/latest/rules/default-param-last
	 */
	'default-param-last'?: Linter.RuleEntry<[]>
	/**
	 * Bans a list of dependencies from being used
	 *
	 * @see https://github.com/es-tooling/eslint-plugin-depend/blob/main/docs/rules/ban-dependencies.md
	 */
	'depend/ban-dependencies'?: Linter.RuleEntry<DependBanDependencies>
	/**
	 * Enforce consistent newlines before and after dots
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/dot-location
	 */
	'dot-location'?: Linter.RuleEntry<DotLocation>
	/**
	 * Enforce dot notation whenever possible
	 *
	 * @see https://eslint.org/docs/latest/rules/dot-notation
	 */
	'dot-notation'?: Linter.RuleEntry<DotNotation>
	/**
	 * Disallow dependencies in favor of more performant or secure alternatives
	 */
	'e18e/ban-dependencies'?: Linter.RuleEntry<E18EBanDependencies>
	/**
	 * Disallow `delete` on properties — V8 deoptimizes the object to dictionary
	 * mode
	 */
	'e18e/no-delete-property'?: Linter.RuleEntry<[]>
	/**
	 * Prefer optimized alternatives to `indexOf()` equality checks
	 */
	'e18e/no-indexof-equality'?: Linter.RuleEntry<[]>
	/**
	 * Disallow spreading the accumulator inside a `reduce` callback (O(N²)
	 * growth)
	 */
	'e18e/no-spread-in-reduce'?: Linter.RuleEntry<[]>
	/**
	 * Prefer Array.prototype.at() over length-based indexing
	 */
	'e18e/prefer-array-at'?: Linter.RuleEntry<[]>
	/**
	 * Prefer Array.prototype.fill() over Array.from or map with constant values
	 */
	'e18e/prefer-array-fill'?: Linter.RuleEntry<[]>
	/**
	 * Prefer Array.from(iterable, mapper) over [...iterable].map(mapper) to avoid
	 * intermediate array allocation
	 */
	'e18e/prefer-array-from-map'?: Linter.RuleEntry<[]>
	/**
	 * Prefer Array.some() over Array.find() and Array.filter().length checks when
	 * checking for element existence
	 */
	'e18e/prefer-array-some'?: Linter.RuleEntry<[]>
	/**
	 * Prefer Array.prototype.toReversed() over copying and reversing arrays
	 */
	'e18e/prefer-array-to-reversed'?: Linter.RuleEntry<[]>
	/**
	 * Prefer Array.prototype.toSorted() over copying and sorting arrays
	 */
	'e18e/prefer-array-to-sorted'?: Linter.RuleEntry<[]>
	/**
	 * Prefer Array.prototype.toSpliced() over copying and splicing arrays
	 */
	'e18e/prefer-array-to-spliced'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `charCodeAt()` over indexed string access for single-character
	 * comparisons inside loops
	 */
	'e18e/prefer-charcode-at-in-loop'?: Linter.RuleEntry<[]>
	/**
	 * Prefer Date.now() over new Date().getTime() and +new Date()
	 */
	'e18e/prefer-date-now'?: Linter.RuleEntry<[]>
	/**
	 * Prefer the exponentiation operator ** over Math.pow()
	 */
	'e18e/prefer-exponentiation-operator'?: Linter.RuleEntry<[]>
	/**
	 * Prefer Array.prototype.flatMap() over .map(fn).flat() to avoid the
	 * intermediate array
	 */
	'e18e/prefer-flatmap-over-map-flat'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Map.prototype.getOrInsert()` over reading an entry with a default
	 * and writing it back
	 */
	'e18e/prefer-get-or-insert'?: Linter.RuleEntry<[]>
	/**
	 * Prefer .includes() over indexOf() comparisons for arrays and strings
	 */
	'e18e/prefer-includes'?: Linter.RuleEntry<[]>
	/**
	 * Prefer String.prototype.{includes,startsWith,endsWith} over equivalent
	 * regex.test() calls
	 */
	'e18e/prefer-includes-over-regex-test'?: Linter.RuleEntry<[]>
	/**
	 * Prefer inline equality checks over temporary object creation for simple
	 * comparisons
	 */
	'e18e/prefer-inline-equality'?: Linter.RuleEntry<[]>
	/**
	 * Prefer nullish coalescing operator (?? and ??=) over verbose null checks
	 */
	'e18e/prefer-nullish-coalescing'?: Linter.RuleEntry<[]>
	/**
	 * Prefer Object.hasOwn() over Object.prototype.hasOwnProperty.call() and
	 * obj.hasOwnProperty()
	 */
	'e18e/prefer-object-has-own'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `RegExp.test()` over `String.match()` and `RegExp.exec()` when only
	 * checking for match existence
	 */
	'e18e/prefer-regex-test'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `indexOf(needle)` and `slice(...)` over `split()[N]` when splitting
	 * a string into two pieces.
	 */
	'e18e/prefer-slice-over-split-index'?: Linter.RuleEntry<[]>
	/**
	 * Prefer spread syntax over Array.concat(), Array.from(), Object.assign({},
	 * ...), and Function.apply()
	 */
	'e18e/prefer-spread-syntax'?: Linter.RuleEntry<[]>
	/**
	 * Prefer hoisting an `Intl.Collator` instance over calling localeCompare in a
	 * sort callback
	 */
	'e18e/prefer-static-collator'?: Linter.RuleEntry<[]>
	/**
	 * Prefer defining regular expressions at module scope to avoid re-compilation
	 * on every function call
	 */
	'e18e/prefer-static-regex'?: Linter.RuleEntry<[]>
	/**
	 * Prefer String.fromCharCode() over String.fromCodePoint() for code points
	 * below 0x10000
	 */
	'e18e/prefer-string-fromcharcode'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `{throwIfNoEntry: false}` over relying on a thrown error for missing
	 * fs entries from sync stat calls
	 */
	'e18e/prefer-throw-if-no-entry'?: Linter.RuleEntry<[]>
	/**
	 * Prefer passing function and arguments directly to setTimeout/setInterval
	 * instead of wrapping in an arrow function or using bind
	 */
	'e18e/prefer-timer-args'?: Linter.RuleEntry<[]>
	/**
	 * Prefer URL.canParse() over try-catch blocks for URL validation
	 */
	'e18e/prefer-url-canparse'?: Linter.RuleEntry<[]>
	/**
	 * Require or disallow newline at the end of files
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/eol-last
	 */
	'eol-last'?: Linter.RuleEntry<EolLast>
	/**
	 * Require the use of `===` and `!==`
	 *
	 * @see https://eslint.org/docs/latest/rules/eqeqeq
	 */
	eqeqeq?: Linter.RuleEntry<Eqeqeq>
	/**
	 * Require a `eslint-enable` comment for every `eslint-disable` comment
	 *
	 * @see https://eslint-community.github.io/eslint-plugin-eslint-comments/rules/disable-enable-pair.html
	 */
	'eslint-comments/disable-enable-pair'?: Linter.RuleEntry<EslintCommentsDisableEnablePair>
	/**
	 * Disallow a `eslint-enable` comment for multiple `eslint-disable` comments
	 *
	 * @see https://eslint-community.github.io/eslint-plugin-eslint-comments/rules/no-aggregating-enable.html
	 */
	'eslint-comments/no-aggregating-enable'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate `eslint-disable` comments
	 *
	 * @see https://eslint-community.github.io/eslint-plugin-eslint-comments/rules/no-duplicate-disable.html
	 */
	'eslint-comments/no-duplicate-disable'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `eslint-disable` comments about specific rules
	 *
	 * @see https://eslint-community.github.io/eslint-plugin-eslint-comments/rules/no-restricted-disable.html
	 */
	'eslint-comments/no-restricted-disable'?: Linter.RuleEntry<EslintCommentsNoRestrictedDisable>
	/**
	 * Disallow `eslint-disable` comments without rule names
	 *
	 * @see https://eslint-community.github.io/eslint-plugin-eslint-comments/rules/no-unlimited-disable.html
	 */
	'eslint-comments/no-unlimited-disable'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unused `eslint-disable` comments
	 *
	 * @deprecated
	 * @see https://eslint-community.github.io/eslint-plugin-eslint-comments/rules/no-unused-disable.html
	 */
	'eslint-comments/no-unused-disable'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unused `eslint-enable` comments
	 *
	 * @see https://eslint-community.github.io/eslint-plugin-eslint-comments/rules/no-unused-enable.html
	 */
	'eslint-comments/no-unused-enable'?: Linter.RuleEntry<[]>
	/**
	 * Disallow ESLint directive-comments
	 *
	 * @see https://eslint-community.github.io/eslint-plugin-eslint-comments/rules/no-use.html
	 */
	'eslint-comments/no-use'?: Linter.RuleEntry<EslintCommentsNoUse>
	/**
	 * Require include descriptions in ESLint directive-comments
	 *
	 * @see https://eslint-community.github.io/eslint-plugin-eslint-comments/rules/require-description.html
	 */
	'eslint-comments/require-description'?: Linter.RuleEntry<EslintCommentsRequireDescription>
	/**
	 * Enforce `for` loop update clause moving the counter in the right direction
	 *
	 * @see https://eslint.org/docs/latest/rules/for-direction
	 */
	'for-direction'?: Linter.RuleEntry<[]>
	/**
	 * Require or disallow spacing between function identifiers and their
	 * invocations
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/func-call-spacing
	 */
	'func-call-spacing'?: Linter.RuleEntry<FuncCallSpacing>
	/**
	 * Require function names to match the name of the variable or property to
	 * which they are assigned
	 *
	 * @see https://eslint.org/docs/latest/rules/func-name-matching
	 */
	'func-name-matching'?: Linter.RuleEntry<FuncNameMatching>
	/**
	 * Require or disallow named `function` expressions
	 *
	 * @see https://eslint.org/docs/latest/rules/func-names
	 */
	'func-names'?: Linter.RuleEntry<FuncNames>
	/**
	 * Enforce the consistent use of either `function` declarations or expressions
	 * assigned to variables
	 *
	 * @see https://eslint.org/docs/latest/rules/func-style
	 */
	'func-style'?: Linter.RuleEntry<FuncStyle>
	/**
	 * Enforce line breaks between arguments of a function call
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/function-call-argument-newline
	 */
	'function-call-argument-newline'?: Linter.RuleEntry<FunctionCallArgumentNewline>
	/**
	 * Enforce consistent line breaks inside function parentheses
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/function-paren-newline
	 */
	'function-paren-newline'?: Linter.RuleEntry<FunctionParenNewline>
	/**
	 * Enforce consistent spacing around `*` operators in generator functions
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/generator-star-spacing
	 */
	'generator-star-spacing'?: Linter.RuleEntry<GeneratorStarSpacing>
	/**
	 * Enforce `return` statements in getters
	 *
	 * @see https://eslint.org/docs/latest/rules/getter-return
	 */
	'getter-return'?: Linter.RuleEntry<GetterReturn>
	/**
	 * Require `require()` calls to be placed at top-level module scope
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/global-require
	 */
	'global-require'?: Linter.RuleEntry<[]>
	/**
	 * Require grouped accessor pairs in object literals and classes
	 *
	 * @see https://eslint.org/docs/latest/rules/grouped-accessor-pairs
	 */
	'grouped-accessor-pairs'?: Linter.RuleEntry<GroupedAccessorPairs>
	/**
	 * Require `for-in` loops to include an `if` statement
	 *
	 * @see https://eslint.org/docs/latest/rules/guard-for-in
	 */
	'guard-for-in'?: Linter.RuleEntry<[]>
	/**
	 * Require error handling in callbacks
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/handle-callback-err
	 */
	'handle-callback-err'?: Linter.RuleEntry<HandleCallbackErr>
	/**
	 * Enforce newline between attributes
	 *
	 * @see https://html-eslint.org/docs/rules/attrs-newline
	 */
	'html/attrs-newline'?: Linter.RuleEntry<HtmlAttrsNewline>
	/**
	 * Disallow extra spacing in class attribute values
	 *
	 * @see https://html-eslint.org/docs/rules/class-spacing
	 */
	'html/class-spacing'?: Linter.RuleEntry<[]>
	/**
	 * Disallows empty CSS blocks in `<style>` tags.
	 */
	'html/css-no-empty-blocks'?: Linter.RuleEntry<[]>
	/**
	 * Enforce newline between elements.
	 *
	 * @see https://html-eslint.org/docs/rules/element-newline
	 */
	'html/element-newline'?: Linter.RuleEntry<HtmlElementNewline>
	/**
	 * Enforce optimal ordering of elements in `<head>`
	 *
	 * @see https://html-eslint.org/docs/rules/head-order
	 */
	'html/head-order'?: Linter.RuleEntry<HtmlHeadOrder>
	/**
	 * Enforce consistent naming of id attributes
	 *
	 * @see https://html-eslint.org/docs/rules/id-naming-convention
	 */
	'html/id-naming-convention'?: Linter.RuleEntry<HtmlIdNamingConvention>
	/**
	 * Enforce consistent indentation
	 */
	'html/indent'?: Linter.RuleEntry<HtmlIndent>
	/**
	 * Enforce use of lowercase for tag and attribute names.
	 *
	 * @see https://html-eslint.org/docs/rules/lowercase
	 */
	'html/lowercase'?: Linter.RuleEntry<[]>
	/**
	 * Enforce maximum element depth
	 *
	 * @see https://html-eslint.org/docs/rules/max-element-depth
	 */
	'html/max-element-depth'?: Linter.RuleEntry<HtmlMaxElementDepth>
	/**
	 * Disallow use of abstract roles
	 *
	 * @see https://html-eslint.org/docs/rules/no-abstract-roles
	 */
	'html/no-abstract-roles'?: Linter.RuleEntry<[]>
	/**
	 * Disallow use of accesskey attribute
	 *
	 * @see https://html-eslint.org/docs/rules/no-accesskey-attrs
	 */
	'html/no-accesskey-attrs'?: Linter.RuleEntry<[]>
	/**
	 * Disallow use of aria-hidden attributes on the `body` element.
	 *
	 * @see https://html-eslint.org/docs/rules/no-aria-hidden-body
	 */
	'html/no-aria-hidden-body'?: Linter.RuleEntry<[]>
	/**
	 * Disallow aria-hidden="true" on focusable elements
	 *
	 * @see https://html-eslint.org/docs/rules/no-aria-hidden-on-focusable
	 */
	'html/no-aria-hidden-on-focusable'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate attributes
	 *
	 * @see https://html-eslint.org/docs/rules/no-duplicate-attrs
	 */
	'html/no-duplicate-attrs'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate class names
	 *
	 * @see https://html-eslint.org/docs/rules/no-duplicate-class
	 */
	'html/no-duplicate-class'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate id attributes
	 *
	 * @see https://html-eslint.org/docs/rules/no-duplicate-id
	 */
	'html/no-duplicate-id'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate tags in `<head>`
	 *
	 * @see https://html-eslint.org/docs/rules/no-duplicate-in-head
	 */
	'html/no-duplicate-in-head'?: Linter.RuleEntry<[]>
	/**
	 * Disallow empty or inaccessible headings.
	 *
	 * @see https://html-eslint.org/docs/rules/no-empty-headings
	 */
	'html/no-empty-headings'?: Linter.RuleEntry<[]>
	/**
	 * Disallow extra spacing around attributes
	 *
	 * @deprecated
	 * @see https://html-eslint.org/docs/rules/no-extra-spacing-attrs
	 */
	'html/no-extra-spacing-attrs'?: Linter.RuleEntry<HtmlNoExtraSpacingAttrs>
	/**
	 * Disallow extra spacing inside tags
	 *
	 * @see https://html-eslint.org/docs/rules/no-extra-spacing-tags
	 */
	'html/no-extra-spacing-tags'?: Linter.RuleEntry<HtmlNoExtraSpacingTags>
	/**
	 * Disallow unnecessary consecutive spaces
	 *
	 * @see https://html-eslint.org/docs/rules/no-extra-spacing-text
	 */
	'html/no-extra-spacing-text'?: Linter.RuleEntry<HtmlNoExtraSpacingText>
	/**
	 * Disallows the use of heading elements inside <button>.
	 *
	 * @see https://html-eslint.org/docs/rules/no-heading-inside-button
	 */
	'html/no-heading-inside-button'?: Linter.RuleEntry<[]>
	/**
	 * Disallow HTML attributes that have no effect in their context
	 *
	 * @see https://html-eslint.org/docs/rules/no-ineffective-attrs
	 */
	'html/no-ineffective-attrs'?: Linter.RuleEntry<[]>
	/**
	 * Disallow using inline style
	 *
	 * @see https://html-eslint.org/docs/rules/no-inline-styles
	 */
	'html/no-inline-styles'?: Linter.RuleEntry<HtmlNoInlineStyles>
	/**
	 * Disallow invalid attribute values according to HTML standards
	 *
	 * @see https://html-eslint.org/docs/rules/no-invalid-attr-value
	 */
	'html/no-invalid-attr-value'?: Linter.RuleEntry<HtmlNoInvalidAttrValue>
	/**
	 * Disallows the use of invalid HTML entities
	 *
	 * @see https://html-eslint.org/docs/rules/no-invalid-entity
	 */
	'html/no-invalid-entity'?: Linter.RuleEntry<[]>
	/**
	 * Disallows use of invalid role.
	 *
	 * @see https://html-eslint.org/docs/rules/no-invalid-role
	 */
	'html/no-invalid-role'?: Linter.RuleEntry<[]>
	/**
	 * Disallow multiple empty lines
	 *
	 * @see https://html-eslint.org/docs/rules/no-multiple-empty-lines
	 */
	'html/no-multiple-empty-lines'?: Linter.RuleEntry<HtmlNoMultipleEmptyLines>
	/**
	 * Disallow multiple `<h1></h1>`.
	 *
	 * @see https://html-eslint.org/docs/rules/no-multiple-h1
	 */
	'html/no-multiple-h1'?: Linter.RuleEntry<[]>
	/**
	 * Disallows nested interactive elements
	 *
	 * @see https://html-eslint.org/docs/rules/no-nested-interactive
	 */
	'html/no-nested-interactive'?: Linter.RuleEntry<[]>
	/**
	 * Disallow use of `user-scalable=no` in `<meta name="viewport">`.
	 *
	 * @see https://html-eslint.org/docs/rules/no-non-scalable-viewport
	 */
	'html/no-non-scalable-viewport'?: Linter.RuleEntry<[]>
	/**
	 * Disallow use of obsolete attributes in HTML5
	 *
	 * @see https://html-eslint.org/docs/rules/no-obsolete-attrs
	 */
	'html/no-obsolete-attrs'?: Linter.RuleEntry<[]>
	/**
	 * Disallow use of obsolete elements in HTML5
	 *
	 * @see https://html-eslint.org/docs/rules/no-obsolete-tags
	 */
	'html/no-obsolete-tags'?: Linter.RuleEntry<[]>
	/**
	 * Disallow use of positive `tabindex`.
	 *
	 * @see https://html-eslint.org/docs/rules/no-positive-tabindex
	 */
	'html/no-positive-tabindex'?: Linter.RuleEntry<[]>
	/**
	 * Disallow redundant role attributes that match the element's implicit role
	 *
	 * @see https://html-eslint.org/docs/rules/no-redundant-role
	 */
	'html/no-redundant-role'?: Linter.RuleEntry<[]>
	/**
	 * Disallow specified attribute values
	 *
	 * @see https://html-eslint.org/docs/rules/no-restricted-attr-values
	 */
	'html/no-restricted-attr-values'?: Linter.RuleEntry<HtmlNoRestrictedAttrValues>
	/**
	 * Disallow specified attributes
	 *
	 * @see https://html-eslint.org/docs/rules/no-restricted-attrs
	 */
	'html/no-restricted-attrs'?: Linter.RuleEntry<HtmlNoRestrictedAttrs>
	/**
	 * Disallow specified tags
	 *
	 * @see https://html-eslint.org/docs/rules/no-restricted-tags
	 */
	'html/no-restricted-tags'?: Linter.RuleEntry<HtmlNoRestrictedTags>
	/**
	 * Enforce to omit type attributes for style sheets and scripts
	 *
	 * @see https://html-eslint.org/docs/rules/no-script-style-type
	 */
	'html/no-script-style-type'?: Linter.RuleEntry<[]>
	/**
	 * Disallow skipping heading levels
	 *
	 * @see https://html-eslint.org/docs/rules/no-skip-heading-levels
	 */
	'html/no-skip-heading-levels'?: Linter.RuleEntry<[]>
	/**
	 * Disallow usage of unsafe `target='_blank'`
	 *
	 * @see https://html-eslint.org/docs/rules/no-target-blank
	 */
	'html/no-target-blank'?: Linter.RuleEntry<[]>
	/**
	 * Disallow trailing whitespace at the end of lines
	 *
	 * @see https://html-eslint.org/docs/rules/no-trailing-spaces
	 */
	'html/no-trailing-spaces'?: Linter.RuleEntry<[]>
	/**
	 * Disallow tags with only whitespace children.
	 *
	 * @see https://html-eslint.org/docs/rules/no-whitespace-only-children
	 */
	'html/no-whitespace-only-children'?: Linter.RuleEntry<HtmlNoWhitespaceOnlyChildren>
	/**
	 * Prefer to use HTTPS for embedded resources
	 *
	 * @see https://html-eslint.org/docs/rules/prefer-https
	 */
	'html/prefer-https'?: Linter.RuleEntry<[]>
	/**
	 * Enforce consistent quoting attributes with double(") or single(')
	 *
	 * @see https://html-eslint.org/docs/rules/quotes
	 */
	'html/quotes'?: Linter.RuleEntry<HtmlQuotes>
	/**
	 * Require specified attributes
	 *
	 * @see https://html-eslint.org/docs/rules/require-attrs
	 */
	'html/require-attrs'?: Linter.RuleEntry<HtmlRequireAttrs>
	/**
	 * Require use of the button element with a valid type attribute.
	 *
	 * @see https://html-eslint.org/docs/rules/require-button-type
	 */
	'html/require-button-type'?: Linter.RuleEntry<[]>
	/**
	 * Require closing tags.
	 *
	 * @see https://html-eslint.org/docs/rules/require-closing-tags
	 */
	'html/require-closing-tags'?: Linter.RuleEntry<HtmlRequireClosingTags>
	/**
	 * Require that certain elements have meaningful content.
	 *
	 * @see https://html-eslint.org/docs/rules/require-content
	 */
	'html/require-content'?: Linter.RuleEntry<[]>
	/**
	 * Require `<details>` elements to have a `<summary>` as their first child
	 * element.
	 *
	 * @see https://html-eslint.org/docs/rules/require-details-summary
	 */
	'html/require-details-summary'?: Linter.RuleEntry<[]>
	/**
	 * Require `<!DOCTYPE HTML>` in HTML
	 *
	 * @see https://html-eslint.org/docs/rules/require-doctype
	 */
	'html/require-doctype'?: Linter.RuleEntry<[]>
	/**
	 * Enforces that some elements (img, iframe) have explicitly defined width and
	 * height attributes.
	 *
	 * @see https://html-eslint.org/docs/rules/require-explicit-size
	 */
	'html/require-explicit-size'?: Linter.RuleEntry<HtmlRequireExplicitSize>
	/**
	 * Require `method` attribute in `<form>`
	 *
	 * @see https://html-eslint.org/docs/rules/require-form-method
	 */
	'html/require-form-method'?: Linter.RuleEntry<[]>
	/**
	 * Require `title` in `<frame>`, `<iframe>`
	 *
	 * @see https://html-eslint.org/docs/rules/require-frame-title
	 */
	'html/require-frame-title'?: Linter.RuleEntry<[]>
	/**
	 * Require `alt` attribute on `<img>` tag
	 *
	 * @see https://html-eslint.org/docs/rules/require-img-alt
	 */
	'html/require-img-alt'?: Linter.RuleEntry<HtmlRequireImgAlt>
	/**
	 * Enforces use of label for form elements(`input`, `textarea`, `select`)
	 *
	 * @see https://html-eslint.org/docs/rules/require-input-label
	 */
	'html/require-input-label'?: Linter.RuleEntry<[]>
	/**
	 * Require `lang` attribute on `<html>` tag
	 *
	 * @see https://html-eslint.org/docs/rules/require-lang
	 */
	'html/require-lang'?: Linter.RuleEntry<[]>
	/**
	 * Enforce `<li>` to be in `<ul>`, `<ol>` or `<menu>`.
	 *
	 * @see https://html-eslint.org/docs/rules/require-li-container
	 */
	'html/require-li-container'?: Linter.RuleEntry<[]>
	/**
	 * Enforce use of `<meta charset="...">` in `<head>`
	 *
	 * @see https://html-eslint.org/docs/rules/require-meta-charset
	 */
	'html/require-meta-charset'?: Linter.RuleEntry<[]>
	/**
	 * Require use of `<meta name="description">` in `<head>`
	 *
	 * @see https://html-eslint.org/docs/rules/require-meta-description
	 */
	'html/require-meta-description'?: Linter.RuleEntry<[]>
	/**
	 * Enforce use of `<meta name="viewport">` in `<head>`
	 *
	 * @see https://html-eslint.org/docs/rules/require-meta-viewport
	 */
	'html/require-meta-viewport'?: Linter.RuleEntry<[]>
	/**
	 * Enforce use of specified meta tags for open graph protocol.
	 *
	 * @see https://html-eslint.org/docs/rules/require-open-graph-protocol
	 */
	'html/require-open-graph-protocol'?: Linter.RuleEntry<HtmlRequireOpenGraphProtocol>
	/**
	 * Require `<title>` in the `<head>`
	 *
	 * @see https://html-eslint.org/docs/rules/require-title
	 */
	'html/require-title'?: Linter.RuleEntry<[]>
	/**
	 * Enforce priority and alphabetical sorting of attributes
	 *
	 * @see https://html-eslint.org/docs/rules/sort-attrs
	 */
	'html/sort-attrs'?: Linter.RuleEntry<HtmlSortAttrs>
	/**
	 * Require `viewBox` attribute on `<svg>` elements
	 *
	 * @see https://html-eslint.org/docs/rules/svg-require-viewbox
	 */
	'html/svg-require-viewbox'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of baseline features.
	 *
	 * @see https://html-eslint.org/docs/rules/use-baseline
	 */
	'html/use-baseline'?: Linter.RuleEntry<HtmlUseBaseline>
	/**
	 * Disallow specified identifiers
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/id-blacklist
	 */
	'id-blacklist'?: Linter.RuleEntry<IdBlacklist>
	/**
	 * Disallow specified identifiers
	 *
	 * @see https://eslint.org/docs/latest/rules/id-denylist
	 */
	'id-denylist'?: Linter.RuleEntry<IdDenylist>
	/**
	 * Enforce minimum and maximum identifier lengths
	 *
	 * @see https://eslint.org/docs/latest/rules/id-length
	 */
	'id-length'?: Linter.RuleEntry<IdLength>
	/**
	 * Require identifiers to match a specified regular expression
	 *
	 * @see https://eslint.org/docs/latest/rules/id-match
	 */
	'id-match'?: Linter.RuleEntry<IdMatch>
	/**
	 * Enforce the location of arrow function bodies
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/implicit-arrow-linebreak
	 */
	'implicit-arrow-linebreak'?: Linter.RuleEntry<ImplicitArrowLinebreak>
	/**
	 * Forbid authoring of barrel files.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/avoid-barrel-files.md
	 */
	'import/avoid-barrel-files'?: Linter.RuleEntry<ImportAvoidBarrelFiles>
	/**
	 * Forbid importing barrel files.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/avoid-importing-barrel-files.md
	 */
	'import/avoid-importing-barrel-files'?: Linter.RuleEntry<ImportAvoidImportingBarrelFiles>
	/**
	 * Forbid namespace imports.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/avoid-namespace-import.md
	 */
	'import/avoid-namespace-import'?: Linter.RuleEntry<ImportAvoidNamespaceImport>
	/**
	 * Forbid re-exporting * from a module.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/avoid-re-export-all.md
	 */
	'import/avoid-re-export-all'?: Linter.RuleEntry<[]>
	/**
	 * Enforce or ban the use of inline type-only markers for named imports.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/consistent-type-specifier-style.md
	 */
	'import/consistent-type-specifier-style'?: Linter.RuleEntry<ImportConsistentTypeSpecifierStyle>
	/**
	 * Ensure a default export is present, given a default import.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/default.md
	 */
	'import/default'?: Linter.RuleEntry<[]>
	/**
	 * Enforce a leading comment with the webpackChunkName for dynamic imports.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/dynamic-import-chunkname.md
	 */
	'import/dynamic-import-chunkname'?: Linter.RuleEntry<ImportDynamicImportChunkname>
	/**
	 * Forbid any invalid exports, i.e. re-export of the same name or duplicate
	 * local exports.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/export.md
	 */
	'import/export'?: Linter.RuleEntry<[]>
	/**
	 * Ensure all exports appear after other statements.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/exports-last.md
	 */
	'import/exports-last'?: Linter.RuleEntry<[]>
	/**
	 * Ensure consistent use of file extension within the import path.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/extensions.md
	 */
	'import/extensions'?: Linter.RuleEntry<ImportExtensions>
	/**
	 * Ensure all imports appear before other statements.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/first.md
	 */
	'import/first'?: Linter.RuleEntry<ImportFirst>
	/**
	 * Prefer named exports to be grouped together in a single export declaration.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/group-exports.md
	 */
	'import/group-exports'?: Linter.RuleEntry<[]>
	/**
	 * Replaced by `import-x/first`.
	 *
	 * @deprecated
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/imports-first.md
	 */
	'import/imports-first'?: Linter.RuleEntry<ImportImportsFirst>
	/**
	 * Enforce the maximum number of dependencies a module can have.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/max-dependencies.md
	 */
	'import/max-dependencies'?: Linter.RuleEntry<ImportMaxDependencies>
	/**
	 * Ensure named imports correspond to a named export in the remote file.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/named.md
	 */
	'import/named'?: Linter.RuleEntry<ImportNamed>
	/**
	 * Ensure imported namespaces contain dereferenced properties as they are
	 * dereferenced.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/namespace.md
	 */
	'import/namespace'?: Linter.RuleEntry<ImportNamespace>
	/**
	 * Enforce a newline after import statements.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/newline-after-import.md
	 */
	'import/newline-after-import'?: Linter.RuleEntry<ImportNewlineAfterImport>
	/**
	 * Forbid import of modules using absolute paths.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-absolute-path.md
	 */
	'import/no-absolute-path'?: Linter.RuleEntry<ImportNoAbsolutePath>
	/**
	 * Forbid AMD `require` and `define` calls.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-amd.md
	 */
	'import/no-amd'?: Linter.RuleEntry<[]>
	/**
	 * Forbid anonymous values as default exports.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-anonymous-default-export.md
	 */
	'import/no-anonymous-default-export'?: Linter.RuleEntry<ImportNoAnonymousDefaultExport>
	/**
	 * Forbid CommonJS `require` calls and `module.exports` or `exports.*`.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-commonjs.md
	 */
	'import/no-commonjs'?: Linter.RuleEntry<ImportNoCommonjs>
	/**
	 * Forbid a module from importing a module with a dependency path back to
	 * itself.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-cycle.md
	 */
	'import/no-cycle'?: Linter.RuleEntry<ImportNoCycle>
	/**
	 * Forbid default exports.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-default-export.md
	 */
	'import/no-default-export'?: Linter.RuleEntry<[]>
	/**
	 * Forbid imported names marked with `@deprecated` documentation tag.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-deprecated.md
	 */
	'import/no-deprecated'?: Linter.RuleEntry<[]>
	/**
	 * Forbid repeated import of the same module in multiple places.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-duplicates.md
	 */
	'import/no-duplicates'?: Linter.RuleEntry<ImportNoDuplicates>
	/**
	 * Forbid `require()` calls with expressions.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-dynamic-require.md
	 */
	'import/no-dynamic-require'?: Linter.RuleEntry<ImportNoDynamicRequire>
	/**
	 * Forbid empty named import blocks.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-empty-named-blocks.md
	 */
	'import/no-empty-named-blocks'?: Linter.RuleEntry<[]>
	/**
	 * Forbid the use of extraneous packages.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-extraneous-dependencies.md
	 */
	'import/no-extraneous-dependencies'?: Linter.RuleEntry<ImportNoExtraneousDependencies>
	/**
	 * Forbid import statements with CommonJS module.exports.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-import-module-exports.md
	 */
	'import/no-import-module-exports'?: Linter.RuleEntry<ImportNoImportModuleExports>
	/**
	 * Forbid importing the submodules of other modules.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-internal-modules.md
	 */
	'import/no-internal-modules'?: Linter.RuleEntry<ImportNoInternalModules>
	/**
	 * Forbid the use of mutable exports with `var` or `let`.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-mutable-exports.md
	 */
	'import/no-mutable-exports'?: Linter.RuleEntry<[]>
	/**
	 * Forbid use of exported name as identifier of default export.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-named-as-default.md
	 */
	'import/no-named-as-default'?: Linter.RuleEntry<[]>
	/**
	 * Forbid use of exported name as property of default export.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-named-as-default-member.md
	 */
	'import/no-named-as-default-member'?: Linter.RuleEntry<[]>
	/**
	 * Forbid named imports of the default export.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-named-default.md
	 */
	'import/no-named-default'?: Linter.RuleEntry<[]>
	/**
	 * Forbid named exports.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-named-export.md
	 */
	'import/no-named-export'?: Linter.RuleEntry<[]>
	/**
	 * Forbid namespace (a.k.a. "wildcard" `*`) imports.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-namespace.md
	 */
	'import/no-namespace'?: Linter.RuleEntry<ImportNoNamespace>
	/**
	 * Forbid Node.js builtin modules.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-nodejs-modules.md
	 */
	'import/no-nodejs-modules'?: Linter.RuleEntry<ImportNoNodejsModules>
	/**
	 * Forbid importing packages through relative paths.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-relative-packages.md
	 */
	'import/no-relative-packages'?: Linter.RuleEntry<ImportNoRelativePackages>
	/**
	 * Forbid importing modules from parent directories.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-relative-parent-imports.md
	 */
	'import/no-relative-parent-imports'?: Linter.RuleEntry<ImportNoRelativeParentImports>
	/**
	 * Forbid importing a default export by a different name.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-rename-default.md
	 */
	'import/no-rename-default'?: Linter.RuleEntry<ImportNoRenameDefault>
	/**
	 * Enforce which files can be imported in a given folder.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-restricted-paths.md
	 */
	'import/no-restricted-paths'?: Linter.RuleEntry<ImportNoRestrictedPaths>
	/**
	 * Forbid a module from importing itself.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-self-import.md
	 */
	'import/no-self-import'?: Linter.RuleEntry<[]>
	/**
	 * Forbid a package from importing itself through its own `exports` map.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-self-package-import.md
	 */
	'import/no-self-package-import'?: Linter.RuleEntry<ImportNoSelfPackageImport>
	/**
	 * Forbid unassigned imports.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-unassigned-import.md
	 */
	'import/no-unassigned-import'?: Linter.RuleEntry<ImportNoUnassignedImport>
	/**
	 * Ensure imports point to a file/module that can be resolved.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-unresolved.md
	 */
	'import/no-unresolved'?: Linter.RuleEntry<ImportNoUnresolved>
	/**
	 * Forbid modules without exports, or exports without matching import in
	 * another module.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-unused-modules.md
	 */
	'import/no-unused-modules'?: Linter.RuleEntry<ImportNoUnusedModules>
	/**
	 * Forbid unnecessary path segments in import and require statements.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-useless-path-segments.md
	 */
	'import/no-useless-path-segments'?: Linter.RuleEntry<ImportNoUselessPathSegments>
	/**
	 * Forbid webpack loader syntax in imports.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/no-webpack-loader-syntax.md
	 */
	'import/no-webpack-loader-syntax'?: Linter.RuleEntry<[]>
	/**
	 * Enforce a convention in module import order.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/order.md
	 */
	'import/order'?: Linter.RuleEntry<ImportOrder>
	/**
	 * Prefer a default export if module exports a single name, or multiple names
	 * when using the `any` target.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/prefer-default-export.md
	 */
	'import/prefer-default-export'?: Linter.RuleEntry<ImportPreferDefaultExport>
	/**
	 * Enforce using namespace imports for specific modules, like
	 * `react`/`react-dom`, etc.
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/prefer-namespace-import.md
	 */
	'import/prefer-namespace-import'?: Linter.RuleEntry<ImportPreferNamespaceImport>
	/**
	 * Forbid potentially ambiguous parse goal (`script` vs. `module`).
	 *
	 * @see https://github.com/un-ts/eslint-plugin-import-x/blob/v4.20.5/docs/rules/unambiguous.md
	 */
	'import/unambiguous'?: Linter.RuleEntry<[]>
	/**
	 * Enforce consistent indentation
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/indent
	 */
	indent?: Linter.RuleEntry<Indent>
	/**
	 * Enforce consistent indentation
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/indent-legacy
	 */
	'indent-legacy'?: Linter.RuleEntry<IndentLegacy>
	/**
	 * Require or disallow initialization in variable declarations
	 *
	 * @see https://eslint.org/docs/latest/rules/init-declarations
	 */
	'init-declarations'?: Linter.RuleEntry<InitDeclarations>
	/**
	 * Checks that `@access` tags have a valid value.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/check-access.md#repos-sticky-header
	 */
	'jsdoc/check-access'?: Linter.RuleEntry<[]>
	/**
	 * Reports invalid alignment of JSDoc block asterisks.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/check-alignment.md#repos-sticky-header
	 */
	'jsdoc/check-alignment'?: Linter.RuleEntry<JsdocCheckAlignment>
	/**
	 * @deprecated - Use `getJsdocProcessorPlugin` processor; ensures that
	 *   (JavaScript) samples within `@example` tags adhere to ESLint rules.
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/check-examples.md#repos-sticky-header
	 */
	'jsdoc/check-examples'?: Linter.RuleEntry<JsdocCheckExamples>
	/**
	 * Reports invalid padding inside JSDoc blocks.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/check-indentation.md#repos-sticky-header
	 */
	'jsdoc/check-indentation'?: Linter.RuleEntry<JsdocCheckIndentation>
	/**
	 * Reports invalid alignment of JSDoc block lines.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/check-line-alignment.md#repos-sticky-header
	 */
	'jsdoc/check-line-alignment'?: Linter.RuleEntry<JsdocCheckLineAlignment>
	/**
	 * Checks for dupe `@param` names, that nested param names have roots, and
	 * that parameter names in function declarations match JSDoc param names.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/check-param-names.md#repos-sticky-header
	 */
	'jsdoc/check-param-names'?: Linter.RuleEntry<JsdocCheckParamNames>
	/**
	 * Ensures that property names in JSDoc are not duplicated on the same block
	 * and that nested properties have defined roots.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/check-property-names.md#repos-sticky-header
	 */
	'jsdoc/check-property-names'?: Linter.RuleEntry<JsdocCheckPropertyNames>
	/**
	 * Reports against syntax not valid for the mode (e.g., Google Closure
	 * Compiler in non-Closure mode).
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/check-syntax.md#repos-sticky-header
	 */
	'jsdoc/check-syntax'?: Linter.RuleEntry<JsdocCheckSyntax>
	/**
	 * Reports invalid block tag names.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/check-tag-names.md#repos-sticky-header
	 */
	'jsdoc/check-tag-names'?: Linter.RuleEntry<JsdocCheckTagNames>
	/**
	 * Checks that any `@template` names are actually used in the connected
	 * `@typedef` or type alias.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/check-template-names.md#repos-sticky-header
	 */
	'jsdoc/check-template-names'?: Linter.RuleEntry<[]>
	/**
	 * Reports types deemed invalid (customizable and with defaults, for
	 * preventing and/or recommending replacements).
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/check-types.md#repos-sticky-header
	 */
	'jsdoc/check-types'?: Linter.RuleEntry<JsdocCheckTypes>
	/**
	 * This rule checks the values for a handful of tags: `@version`, `@since`,
	 * `@license` and `@author`.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/check-values.md#repos-sticky-header
	 */
	'jsdoc/check-values'?: Linter.RuleEntry<JsdocCheckValues>
	/**
	 * Converts non-JSDoc comments preceding or following nodes into JSDoc ones
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/convert-to-jsdoc-comments.md#repos-sticky-header
	 */
	'jsdoc/convert-to-jsdoc-comments'?: Linter.RuleEntry<JsdocConvertToJsdocComments>
	/**
	 * Checks tags that are expected to be empty (e.g., `@abstract` or `@async`),
	 * reporting if they have content
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/empty-tags.md#repos-sticky-header
	 */
	'jsdoc/empty-tags'?: Linter.RuleEntry<JsdocEmptyTags>
	/**
	 * Reports use of JSDoc tags in non-tag positions (in the default "typescript"
	 * mode).
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/escape-inline-tags.md#repos-sticky-header
	 */
	'jsdoc/escape-inline-tags'?: Linter.RuleEntry<JsdocEscapeInlineTags>
	/**
	 * Prohibits use of `@implements` on non-constructor functions (to enforce the
	 * tag only being used on classes/constructors).
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/implements-on-classes.md#repos-sticky-header
	 */
	'jsdoc/implements-on-classes'?: Linter.RuleEntry<JsdocImplementsOnClasses>
	/**
	 * Reports if JSDoc `import()` statements or `@import` tags point to a package
	 * which is not listed in `dependencies` or `devDependencies`
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/imports-as-dependencies.md#repos-sticky-header
	 */
	'jsdoc/imports-as-dependencies'?: Linter.RuleEntry<JsdocImportsAsDependencies>
	/**
	 * This rule reports doc comments that only restate their attached name.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/informative-docs.md#repos-sticky-header
	 */
	'jsdoc/informative-docs'?: Linter.RuleEntry<JsdocInformativeDocs>
	/**
	 * Enforces minimum number of newlines before JSDoc comment blocks
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/lines-before-block.md#repos-sticky-header
	 */
	'jsdoc/lines-before-block'?: Linter.RuleEntry<JsdocLinesBeforeBlock>
	/**
	 * Enforces a regular expression pattern on descriptions.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/match-description.md#repos-sticky-header
	 */
	'jsdoc/match-description'?: Linter.RuleEntry<JsdocMatchDescription>
	/**
	 * Reports the name portion of a JSDoc tag if matching or not matching a given
	 * regular expression.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/match-name.md#repos-sticky-header
	 */
	'jsdoc/match-name'?: Linter.RuleEntry<JsdocMatchName>
	/**
	 * Controls how and whether JSDoc blocks can be expressed as single or
	 * multiple line blocks.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/multiline-blocks.md#repos-sticky-header
	 */
	'jsdoc/multiline-blocks'?: Linter.RuleEntry<JsdocMultilineBlocks>
	/**
	 * This rule checks for multi-line-style comments which fail to meet the
	 * criteria of a JSDoc block.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/no-bad-blocks.md#repos-sticky-header
	 */
	'jsdoc/no-bad-blocks'?: Linter.RuleEntry<JsdocNoBadBlocks>
	/**
	 * If tags are present, this rule will prevent empty lines in the block
	 * description. If no tags are present, this rule will prevent extra empty
	 * lines in the block description.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/no-blank-block-descriptions.md#repos-sticky-header
	 */
	'jsdoc/no-blank-block-descriptions'?: Linter.RuleEntry<[]>
	/**
	 * Removes empty blocks with nothing but possibly line breaks
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/no-blank-blocks.md#repos-sticky-header
	 */
	'jsdoc/no-blank-blocks'?: Linter.RuleEntry<JsdocNoBlankBlocks>
	/**
	 * This rule reports defaults being used on the relevant portion of `@param`
	 * or `@default`.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/no-defaults.md#repos-sticky-header
	 */
	'jsdoc/no-defaults'?: Linter.RuleEntry<JsdocNoDefaults>
	/**
	 * Reports when certain comment structures are always expected.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/no-missing-syntax.md#repos-sticky-header
	 */
	'jsdoc/no-missing-syntax'?: Linter.RuleEntry<JsdocNoMissingSyntax>
	/**
	 * Prevents use of multiple asterisks at the beginning of lines.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/no-multi-asterisks.md#repos-sticky-header
	 */
	'jsdoc/no-multi-asterisks'?: Linter.RuleEntry<JsdocNoMultiAsterisks>
	/**
	 * Reports when certain comment structures are present.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/no-restricted-syntax.md#repos-sticky-header
	 */
	'jsdoc/no-restricted-syntax'?: Linter.RuleEntry<JsdocNoRestrictedSyntax>
	/**
	 * This rule reports types being used on `@param` or `@returns` (redundant
	 * with TypeScript).
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/no-types.md#repos-sticky-header
	 */
	'jsdoc/no-types'?: Linter.RuleEntry<JsdocNoTypes>
	/**
	 * Besides some expected built-in types, prohibits any types not specified as
	 * globals or within `@typedef`.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/no-undefined-types.md#repos-sticky-header
	 */
	'jsdoc/no-undefined-types'?: Linter.RuleEntry<JsdocNoUndefinedTypes>
	/**
	 * Reports redundant @type tags that match or broaden the naturally inferred
	 * TypeScript type.
	 */
	'jsdoc/no-unnecessary-type-assertion'?: Linter.RuleEntry<JsdocNoUnnecessaryTypeAssertion>
	/**
	 * Normalizes labeled links in `@see` tags to a canonical `{@link}` form.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/normalize-see-links.md#repos-sticky-header
	 */
	'jsdoc/normalize-see-links'?: Linter.RuleEntry<JsdocNormalizeSeeLinks>
	/**
	 * Prefer `@import` tags to inline `import()` statements.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/prefer-import-tag.md#repos-sticky-header
	 */
	'jsdoc/prefer-import-tag'?: Linter.RuleEntry<JsdocPreferImportTag>
	/**
	 * Reports use of `any` or `*` type
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/reject-any-type.md#repos-sticky-header
	 */
	'jsdoc/reject-any-type'?: Linter.RuleEntry<[]>
	/**
	 * Reports use of `Function` type
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/reject-function-type.md#repos-sticky-header
	 */
	'jsdoc/reject-function-type'?: Linter.RuleEntry<[]>
	/**
	 * Requires that each JSDoc line starts with an `*`.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-asterisk-prefix.md#repos-sticky-header
	 */
	'jsdoc/require-asterisk-prefix'?: Linter.RuleEntry<JsdocRequireAsteriskPrefix>
	/**
	 * Requires that all functions (and potentially other contexts) have a
	 * description.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-description.md#repos-sticky-header
	 */
	'jsdoc/require-description'?: Linter.RuleEntry<JsdocRequireDescription>
	/**
	 * Requires that block description, explicit `@description`, and
	 * `@param`/`@returns` tag descriptions are written in complete sentences.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-description-complete-sentence.md#repos-sticky-header
	 */
	'jsdoc/require-description-complete-sentence'?: Linter.RuleEntry<JsdocRequireDescriptionCompleteSentence>
	/**
	 * Requires that all functions (and potentially other contexts) have examples.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-example.md#repos-sticky-header
	 */
	'jsdoc/require-example'?: Linter.RuleEntry<JsdocRequireExample>
	/**
	 * Checks that all files have one `@file`, `@fileoverview`, or `@overview` tag
	 * at the beginning of the file.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-file-overview.md#repos-sticky-header
	 */
	'jsdoc/require-file-overview'?: Linter.RuleEntry<JsdocRequireFileOverview>
	/**
	 * Requires a hyphen before the `@param` description (and optionally before
	 * `@property` descriptions).
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-hyphen-before-param-description.md#repos-sticky-header
	 */
	'jsdoc/require-hyphen-before-param-description'?: Linter.RuleEntry<JsdocRequireHyphenBeforeParamDescription>
	/**
	 * Checks for presence of JSDoc comments, on functions and potentially other
	 * contexts (optionally limited to exports).
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-jsdoc.md#repos-sticky-header
	 */
	'jsdoc/require-jsdoc'?: Linter.RuleEntry<JsdocRequireJsdoc>
	/**
	 * Requires a description for `@next` tags
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-next-description.md#repos-sticky-header
	 */
	'jsdoc/require-next-description'?: Linter.RuleEntry<[]>
	/**
	 * Requires a type for `@next` tags
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-next-type.md#repos-sticky-header
	 */
	'jsdoc/require-next-type'?: Linter.RuleEntry<[]>
	/**
	 * Requires that all function parameters are documented with a `@param` tag.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-param.md#repos-sticky-header
	 */
	'jsdoc/require-param'?: Linter.RuleEntry<JsdocRequireParam>
	/**
	 * Requires that each `@param` tag has a `description` value.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-param-description.md#repos-sticky-header
	 */
	'jsdoc/require-param-description'?: Linter.RuleEntry<JsdocRequireParamDescription>
	/**
	 * Requires that all `@param` tags have names.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-param-name.md#repos-sticky-header
	 */
	'jsdoc/require-param-name'?: Linter.RuleEntry<JsdocRequireParamName>
	/**
	 * Requires that each `@param` tag has a type value (in curly brackets).
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-param-type.md#repos-sticky-header
	 */
	'jsdoc/require-param-type'?: Linter.RuleEntry<JsdocRequireParamType>
	/**
	 * Requires that all `@typedef` and `@namespace` tags have `@property` when
	 * their type is a plain `object`, `Object`, or `PlainObject`.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-property.md#repos-sticky-header
	 */
	'jsdoc/require-property'?: Linter.RuleEntry<[]>
	/**
	 * Requires that each `@property` tag has a `description` value.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-property-description.md#repos-sticky-header
	 */
	'jsdoc/require-property-description'?: Linter.RuleEntry<[]>
	/**
	 * Requires that all `@property` tags have names.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-property-name.md#repos-sticky-header
	 */
	'jsdoc/require-property-name'?: Linter.RuleEntry<[]>
	/**
	 * Requires that each `@property` tag has a type value (in curly brackets).
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-property-type.md#repos-sticky-header
	 */
	'jsdoc/require-property-type'?: Linter.RuleEntry<[]>
	/**
	 * Requires that Promise rejections are documented with `@rejects` tags.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-rejects.md#repos-sticky-header
	 */
	'jsdoc/require-rejects'?: Linter.RuleEntry<JsdocRequireRejects>
	/**
	 * Requires that returns are documented with `@returns`.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-returns.md#repos-sticky-header
	 */
	'jsdoc/require-returns'?: Linter.RuleEntry<JsdocRequireReturns>
	/**
	 * Requires a return statement in function body if a `@returns` tag is
	 * specified in JSDoc comment(and reports if multiple `@returns` tags are
	 * present).
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-returns-check.md#repos-sticky-header
	 */
	'jsdoc/require-returns-check'?: Linter.RuleEntry<JsdocRequireReturnsCheck>
	/**
	 * Requires that the `@returns` tag has a `description` value (not including
	 * `void`/`undefined` type returns).
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-returns-description.md#repos-sticky-header
	 */
	'jsdoc/require-returns-description'?: Linter.RuleEntry<JsdocRequireReturnsDescription>
	/**
	 * Requires that `@returns` tag has type value (in curly brackets).
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-returns-type.md#repos-sticky-header
	 */
	'jsdoc/require-returns-type'?: Linter.RuleEntry<JsdocRequireReturnsType>
	/**
	 * Requires tags be present, optionally for specific contexts
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-tags.md#repos-sticky-header
	 */
	'jsdoc/require-tags'?: Linter.RuleEntry<JsdocRequireTags>
	/**
	 * Requires `@template` tags be present when type parameters are used.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-template.md#repos-sticky-header
	 */
	'jsdoc/require-template'?: Linter.RuleEntry<JsdocRequireTemplate>
	/**
	 * Requires a description for `@template` tags
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-template-description.md#repos-sticky-header
	 */
	'jsdoc/require-template-description'?: Linter.RuleEntry<[]>
	/**
	 * Requires that throw statements are documented with `@throws` tags.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-throws.md#repos-sticky-header
	 */
	'jsdoc/require-throws'?: Linter.RuleEntry<JsdocRequireThrows>
	/**
	 * Requires a description for `@throws` tags
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-throws-description.md#repos-sticky-header
	 */
	'jsdoc/require-throws-description'?: Linter.RuleEntry<[]>
	/**
	 * Requires a type for `@throws` tags
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-throws-type.md#repos-sticky-header
	 */
	'jsdoc/require-throws-type'?: Linter.RuleEntry<[]>
	/**
	 * Requires yields are documented with `@yields` tags.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-yields.md#repos-sticky-header
	 */
	'jsdoc/require-yields'?: Linter.RuleEntry<JsdocRequireYields>
	/**
	 * Ensures that if a `@yields` is present that a `yield` (or `yield` with a
	 * value) is present in the function body (or that if a `@next` is present
	 * that there is a yield with a return value present).
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-yields-check.md#repos-sticky-header
	 */
	'jsdoc/require-yields-check'?: Linter.RuleEntry<JsdocRequireYieldsCheck>
	/**
	 * Requires a description for `@yields` tags
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-yields-description.md#repos-sticky-header
	 */
	'jsdoc/require-yields-description'?: Linter.RuleEntry<[]>
	/**
	 * Requires a type for `@yields` tags
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-yields-type.md#repos-sticky-header
	 */
	'jsdoc/require-yields-type'?: Linter.RuleEntry<[]>
	/**
	 * Sorts tags by a specified sequence according to tag name, optionally adding
	 * line breaks between tag groups.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/sort-tags.md#repos-sticky-header
	 */
	'jsdoc/sort-tags'?: Linter.RuleEntry<JsdocSortTags>
	/**
	 * Enforces lines (or no lines) before, after, or between tags.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/tag-lines.md#repos-sticky-header
	 */
	'jsdoc/tag-lines'?: Linter.RuleEntry<JsdocTagLines>
	/**
	 * Auto-escape certain characters that are input within block and tag
	 * descriptions.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/text-escaping.md#repos-sticky-header
	 */
	'jsdoc/text-escaping'?: Linter.RuleEntry<JsdocTextEscaping>
	/**
	 * Disallows (or requires descriptions for) `@ts-<directive>` comments,
	 * mirroring `@typescript-eslint/ban-ts-comment`.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/ts-ban-ts-comment.md#repos-sticky-header
	 */
	'jsdoc/ts-ban-ts-comment'?: Linter.RuleEntry<JsdocTsBanTsComment>
	/**
	 * Prefers either function properties or method signatures
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/ts-method-signature-style.md#repos-sticky-header
	 */
	'jsdoc/ts-method-signature-style'?: Linter.RuleEntry<JsdocTsMethodSignatureStyle>
	/**
	 * Warns against use of the empty object type
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/ts-no-empty-object-type.md#repos-sticky-header
	 */
	'jsdoc/ts-no-empty-object-type'?: Linter.RuleEntry<[]>
	/**
	 * Catches unnecessary template expressions such as string expressions within
	 * a template literal.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/ts-no-unnecessary-template-expression.md#repos-sticky-header
	 */
	'jsdoc/ts-no-unnecessary-template-expression'?: Linter.RuleEntry<JsdocTsNoUnnecessaryTemplateExpression>
	/**
	 * Prefers function types over call signatures when there are no other
	 * properties.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/ts-prefer-function-type.md#repos-sticky-header
	 */
	'jsdoc/ts-prefer-function-type'?: Linter.RuleEntry<JsdocTsPreferFunctionType>
	/**
	 * Formats JSDoc type values.
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/type-formatting.md#repos-sticky-header
	 */
	'jsdoc/type-formatting'?: Linter.RuleEntry<JsdocTypeFormatting>
	/**
	 * Requires all types/namepaths to be valid JSDoc, Closure compiler, or
	 * TypeScript types (configurable in settings).
	 *
	 * @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/valid-types.md#repos-sticky-header
	 */
	'jsdoc/valid-types'?: Linter.RuleEntry<JsdocValidTypes>
	/**
	 * Enforce that names for bin properties are in kebab case.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/bin-name-casing/
	 */
	'json-package/bin-name-casing'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the package manager is declared in either `packageManager` or
	 * `devEngines.packageManager`.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/consistent-package-manager-declaration/
	 */
	'json-package/consistent-package-manager-declaration'?: Linter.RuleEntry<JsonPackageConsistentPackageManagerDeclaration>
	/**
	 * Enforce a consistent spelling for properties that have a well-known alias.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/consistent-property-aliases/
	 */
	'json-package/consistent-property-aliases'?: Linter.RuleEntry<JsonPackageConsistentPropertyAliases>
	/**
	 * Enforce consistent format for the exports field (implicit or explicit
	 * subpaths).
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/exports-subpaths-style/
	 */
	'json-package/exports-subpaths-style'?: Linter.RuleEntry<JsonPackageExportsSubpathsStyle>
	/**
	 * Reports on unnecessary empty arrays and objects.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/no-empty-fields/
	 */
	'json-package/no-empty-fields'?: Linter.RuleEntry<JsonPackageNoEmptyFields>
	/**
	 * Requires that dependencies do not use local file paths, which will likely
	 * result in errors when installing from a registry.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/no-local-dependencies/
	 */
	'json-package/no-local-dependencies'?: Linter.RuleEntry<JsonPackageNoLocalDependencies>
	/**
	 * Reports individual `scripts` that likely won't work on all platforms.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/no-nonportable-scripts/
	 */
	'json-package/no-nonportable-scripts'?: Linter.RuleEntry<JsonPackageNoNonportableScripts>
	/**
	 * Prevents adding unnecessary / redundant files.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/no-redundant-files/
	 */
	'json-package/no-redundant-files'?: Linter.RuleEntry<[]>
	/**
	 * Warns when publishConfig.access is used in unscoped packages.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/no-redundant-publishConfig/
	 */
	'json-package/no-redundant-publishConfig'?: Linter.RuleEntry<[]>
	/**
	 * Enforces that package properties are declared in a consistent order.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/order-properties/
	 */
	'json-package/order-properties'?: Linter.RuleEntry<JsonPackageOrderProperties>
	/**
	 * Require that dependencies declared with workspace protocol use a rolling
	 * workspace spec instead of a specific semver range.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/prefer-rolling-workspace-spec/
	 */
	'json-package/prefer-rolling-workspace-spec'?: Linter.RuleEntry<JsonPackagePreferRollingWorkspaceSpec>
	/**
	 * Enforce that package names use a specific scope or set of scopes.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/prefer-scoped-name/
	 */
	'json-package/prefer-scoped-name'?: Linter.RuleEntry<JsonPackagePreferScopedName>
	/**
	 * Enforce either object or shorthand declaration for repository.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/repository-shorthand/
	 */
	'json-package/repository-shorthand'?: Linter.RuleEntry<JsonPackageRepositoryShorthand>
	/**
	 * Ensures that proper attribution is included, requiring that either `author`
	 * or `contributors` is defined, and that if `contributors` is present, it
	 * should include at least one contributor.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-attribution/
	 */
	'json-package/require-attribution'?: Linter.RuleEntry<JsonPackageRequireAttribution>
	/**
	 * Requires the `author` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-author/
	 */
	'json-package/require-author'?: Linter.RuleEntry<JsonPackageRequireAuthor>
	/**
	 * Requires the `bin` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-bin/
	 */
	'json-package/require-bin'?: Linter.RuleEntry<JsonPackageRequireBin>
	/**
	 * Requires the `browser` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-browser/
	 */
	'json-package/require-browser'?: Linter.RuleEntry<JsonPackageRequireBrowser>
	/**
	 * Requires the `bugs` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-bugs/
	 */
	'json-package/require-bugs'?: Linter.RuleEntry<JsonPackageRequireBugs>
	/**
	 * Requires the `bundleDependencies` property (or its alias
	 * `bundledDependencies`) to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-bundleDependencies/
	 */
	'json-package/require-bundleDependencies'?: Linter.RuleEntry<JsonPackageRequireBundleDependencies>
	/**
	 * Requires the `config` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-config/
	 */
	'json-package/require-config'?: Linter.RuleEntry<JsonPackageRequireConfig>
	/**
	 * Requires the `contributors` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-contributors/
	 */
	'json-package/require-contributors'?: Linter.RuleEntry<JsonPackageRequireContributors>
	/**
	 * Requires the `cpu` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-cpu/
	 */
	'json-package/require-cpu'?: Linter.RuleEntry<JsonPackageRequireCpu>
	/**
	 * Requires the `dependencies` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-dependencies/
	 */
	'json-package/require-dependencies'?: Linter.RuleEntry<JsonPackageRequireDependencies>
	/**
	 * Requires the `description` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-description/
	 */
	'json-package/require-description'?: Linter.RuleEntry<JsonPackageRequireDescription>
	/**
	 * Requires the `devDependencies` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-devDependencies/
	 */
	'json-package/require-devDependencies'?: Linter.RuleEntry<JsonPackageRequireDevDependencies>
	/**
	 * Requires the `devEngines` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-devEngines/
	 */
	'json-package/require-devEngines'?: Linter.RuleEntry<JsonPackageRequireDevEngines>
	/**
	 * Requires the `directories` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-directories/
	 */
	'json-package/require-directories'?: Linter.RuleEntry<JsonPackageRequireDirectories>
	/**
	 * Requires the `engines` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-engines/
	 */
	'json-package/require-engines'?: Linter.RuleEntry<JsonPackageRequireEngines>
	/**
	 * Requires the `exports` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-exports/
	 */
	'json-package/require-exports'?: Linter.RuleEntry<JsonPackageRequireExports>
	/**
	 * Requires the `files` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-files/
	 */
	'json-package/require-files'?: Linter.RuleEntry<JsonPackageRequireFiles>
	/**
	 * Requires the `funding` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-funding/
	 */
	'json-package/require-funding'?: Linter.RuleEntry<JsonPackageRequireFunding>
	/**
	 * Requires the `gypfile` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-gypfile/
	 */
	'json-package/require-gypfile'?: Linter.RuleEntry<JsonPackageRequireGypfile>
	/**
	 * Requires the `homepage` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-homepage/
	 */
	'json-package/require-homepage'?: Linter.RuleEntry<JsonPackageRequireHomepage>
	/**
	 * Requires the `keywords` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-keywords/
	 */
	'json-package/require-keywords'?: Linter.RuleEntry<JsonPackageRequireKeywords>
	/**
	 * Requires the `libc` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-libc/
	 */
	'json-package/require-libc'?: Linter.RuleEntry<JsonPackageRequireLibc>
	/**
	 * Requires the `license` property (or its alias `licence`) to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-license/
	 */
	'json-package/require-license'?: Linter.RuleEntry<JsonPackageRequireLicense>
	/**
	 * Requires the `main` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-main/
	 */
	'json-package/require-main'?: Linter.RuleEntry<JsonPackageRequireMain>
	/**
	 * Requires the `man` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-man/
	 */
	'json-package/require-man'?: Linter.RuleEntry<JsonPackageRequireMan>
	/**
	 * Requires the `module` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-module/
	 */
	'json-package/require-module'?: Linter.RuleEntry<JsonPackageRequireModule>
	/**
	 * Requires the `name` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-name/
	 */
	'json-package/require-name'?: Linter.RuleEntry<JsonPackageRequireName>
	/**
	 * Requires the `optionalDependencies` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-optionalDependencies/
	 */
	'json-package/require-optionalDependencies'?: Linter.RuleEntry<JsonPackageRequireOptionalDependencies>
	/**
	 * Requires the `os` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-os/
	 */
	'json-package/require-os'?: Linter.RuleEntry<JsonPackageRequireOs>
	/**
	 * Reports unrestricted npm override selectors that can affect multiple
	 * dependency versions.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-override-restrictions/
	 */
	'json-package/require-override-restrictions'?: Linter.RuleEntry<[]>
	/**
	 * Ensures that if a package specifies `exports` (or `publishConfig.exports`),
	 * an explicit `package.json` export is included.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-package-json-export/
	 */
	'json-package/require-package-json-export'?: Linter.RuleEntry<[]>
	/**
	 * Requires the `packageManager` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-packageManager/
	 */
	'json-package/require-packageManager'?: Linter.RuleEntry<JsonPackageRequirePackageManager>
	/**
	 * Requires the `peerDependencies` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-peerDependencies/
	 */
	'json-package/require-peerDependencies'?: Linter.RuleEntry<JsonPackageRequirePeerDependencies>
	/**
	 * Requires the `peerDependenciesMeta` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-peerDependenciesMeta/
	 */
	'json-package/require-peerDependenciesMeta'?: Linter.RuleEntry<JsonPackageRequirePeerDependenciesMeta>
	/**
	 * Requires the `private` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-private/
	 */
	'json-package/require-private'?: Linter.RuleEntry<[]>
	/**
	 * Requires the `publishConfig` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-publishConfig/
	 */
	'json-package/require-publishConfig'?: Linter.RuleEntry<JsonPackageRequirePublishConfig>
	/**
	 * Requires the `repository` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-repository/
	 */
	'json-package/require-repository'?: Linter.RuleEntry<JsonPackageRequireRepository>
	/**
	 * Requires the `scripts` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-scripts/
	 */
	'json-package/require-scripts'?: Linter.RuleEntry<JsonPackageRequireScripts>
	/**
	 * Requires the `sideEffects` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-sideEffects/
	 */
	'json-package/require-sideEffects'?: Linter.RuleEntry<JsonPackageRequireSideEffects>
	/**
	 * Requires the `type` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-type/
	 */
	'json-package/require-type'?: Linter.RuleEntry<JsonPackageRequireType>
	/**
	 * Requires the `types` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-types/
	 */
	'json-package/require-types'?: Linter.RuleEntry<JsonPackageRequireTypes>
	/**
	 * Requires the `version` property to be present.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/require-properties/require-version/
	 */
	'json-package/require-version'?: Linter.RuleEntry<JsonPackageRequireVersion>
	/**
	 * Restricts the range of dependencies to allow or disallow specific types of
	 * ranges.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/restrict-dependency-ranges/
	 */
	'json-package/restrict-dependency-ranges'?: Linter.RuleEntry<JsonPackageRestrictDependencyRanges>
	/**
	 * Restricts dependency dist-tags to an allowed list and selected dependency
	 * types.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/restrict-dist-tags/
	 */
	'json-package/restrict-dist-tags'?: Linter.RuleEntry<JsonPackageRestrictDistTags>
	/**
	 * Disallows unnecessary properties in private packages.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/restrict-private-properties/
	 */
	'json-package/restrict-private-properties'?: Linter.RuleEntry<JsonPackageRestrictPrivateProperties>
	/**
	 * Disallows specified top-level properties in package.json.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/restrict-top-level-properties/
	 */
	'json-package/restrict-top-level-properties'?: Linter.RuleEntry<JsonPackageRestrictTopLevelProperties>
	/**
	 * Enforce that names for `scripts` are in kebab case (optionally separated by
	 * colons).
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/scripts-name-casing/
	 */
	'json-package/scripts-name-casing'?: Linter.RuleEntry<JsonPackageScriptsNameCasing>
	/**
	 * Selected collections must be in a consistent order (lexicographical for
	 * most; lifecycle-aware for scripts).
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/sort-collections/
	 */
	'json-package/sort-collections'?: Linter.RuleEntry<JsonPackageSortCollections>
	/**
	 * Requires that all peer dependencies are also declared as dev dependencies
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/specify-peers-locally/
	 */
	'json-package/specify-peers-locally'?: Linter.RuleEntry<[]>
	/**
	 * Checks a dependency isn't specified more than once (i.e. in `dependencies`
	 * and `devDependencies`)
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/unique-dependencies/
	 */
	'json-package/unique-dependencies'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `author` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-author/
	 */
	'json-package/valid-author'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `bin` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-bin/
	 */
	'json-package/valid-bin'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `browser` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-browser/
	 */
	'json-package/valid-browser'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `bugs` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-bugs/
	 */
	'json-package/valid-bugs'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `bundleDependencies` property (or its alias
	 * `bundledDependencies`) is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-bundleDependencies/
	 */
	'json-package/valid-bundleDependencies'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `config` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-config/
	 */
	'json-package/valid-config'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `contributors` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-contributors/
	 */
	'json-package/valid-contributors'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `cpu` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-cpu/
	 */
	'json-package/valid-cpu'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `dependencies` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-dependencies/
	 */
	'json-package/valid-dependencies'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `description` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-description/
	 */
	'json-package/valid-description'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `devDependencies` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-devDependencies/
	 */
	'json-package/valid-devDependencies'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `devEngines` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-devEngines/
	 */
	'json-package/valid-devEngines'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `directories` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-directories/
	 */
	'json-package/valid-directories'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `engines` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-engines/
	 */
	'json-package/valid-engines'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `exports` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-exports/
	 */
	'json-package/valid-exports'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `files` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-files/
	 */
	'json-package/valid-files'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `funding` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-funding/
	 */
	'json-package/valid-funding'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `gypfile` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-gypfile/
	 */
	'json-package/valid-gypfile'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `homepage` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-homepage/
	 */
	'json-package/valid-homepage'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `keywords` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-keywords/
	 */
	'json-package/valid-keywords'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `libc` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-libc/
	 */
	'json-package/valid-libc'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `license` property (or its alias `licence`) is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-license/
	 */
	'json-package/valid-license'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `main` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-main/
	 */
	'json-package/valid-main'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `man` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-man/
	 */
	'json-package/valid-man'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `module` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-module/
	 */
	'json-package/valid-module'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `name` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-name/
	 */
	'json-package/valid-name'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `optionalDependencies` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-optionalDependencies/
	 */
	'json-package/valid-optionalDependencies'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `os` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-os/
	 */
	'json-package/valid-os'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `packageManager` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-packageManager/
	 */
	'json-package/valid-packageManager'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `peerDependencies` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-peerDependencies/
	 */
	'json-package/valid-peerDependencies'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `peerDependenciesMeta` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-peerDependenciesMeta/
	 */
	'json-package/valid-peerDependenciesMeta'?: Linter.RuleEntry<[]>
	/**
	 * Enforces that any dependencies declared in `peerDependenciesMeta` are also
	 * defined in the package's `peerDependencies`.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-peerDependenciesMeta-relationship/
	 */
	'json-package/valid-peerDependenciesMeta-relationship'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `private` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-private/
	 */
	'json-package/valid-private'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `publishConfig` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-publishConfig/
	 */
	'json-package/valid-publishConfig'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `repository` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-repository/
	 */
	'json-package/valid-repository'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that if repository directory is specified, it matches the path to
	 * the package.json file
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-repository-directory/
	 */
	'json-package/valid-repository-directory'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `scripts` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-scripts/
	 */
	'json-package/valid-scripts'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `sideEffects` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-sideEffects/
	 */
	'json-package/valid-sideEffects'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `type` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-type/
	 */
	'json-package/valid-type'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `version` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-version/
	 */
	'json-package/valid-version'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that the `workspaces` property is valid.
	 *
	 * @see https://eslint-plugin-package-json.dev/rules/valid-properties/valid-workspaces/
	 */
	'json-package/valid-workspaces'?: Linter.RuleEntry<[]>
	/**
	 * Enforce line breaks after opening and before closing array brackets
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/array-bracket-newline.html
	 */
	'json/array-bracket-newline'?: Linter.RuleEntry<JsonArrayBracketNewline>
	/**
	 * Disallow or enforce spaces inside of brackets
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/array-bracket-spacing.html
	 */
	'json/array-bracket-spacing'?: Linter.RuleEntry<JsonArrayBracketSpacing>
	/**
	 * Enforce line breaks between array elements
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/array-element-newline.html
	 */
	'json/array-element-newline'?: Linter.RuleEntry<JsonArrayElementNewline>
	/**
	 * Apply jsonc rules similar to your configured ESLint core rules
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/auto.html
	 */
	'json/auto'?: Linter.RuleEntry<[]>
	/**
	 * Require or disallow trailing commas
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/comma-dangle.html
	 */
	'json/comma-dangle'?: Linter.RuleEntry<JsonCommaDangle>
	/**
	 * Enforce consistent comma style
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/comma-style.html
	 */
	'json/comma-style'?: Linter.RuleEntry<JsonCommaStyle>
	/**
	 * Enforce consistent indentation
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/indent.html
	 */
	'json/indent'?: Linter.RuleEntry<JsonIndent>
	/**
	 * Enforce naming convention to property key names
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/key-name-casing.html
	 */
	'json/key-name-casing'?: Linter.RuleEntry<JsonKeyNameCasing>
	/**
	 * Enforce consistent spacing between keys and values in object literal
	 * properties
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/key-spacing.html
	 */
	'json/key-spacing'?: Linter.RuleEntry<JsonKeySpacing>
	/**
	 * Disallow BigInt literals
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-bigint-literals.html
	 */
	'json/no-bigint-literals'?: Linter.RuleEntry<[]>
	/**
	 * Disallow binary expression
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-binary-expression.html
	 */
	'json/no-binary-expression'?: Linter.RuleEntry<[]>
	/**
	 * Disallow binary numeric literals
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-binary-numeric-literals.html
	 */
	'json/no-binary-numeric-literals'?: Linter.RuleEntry<[]>
	/**
	 * Disallow comments
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-comments.html
	 */
	'json/no-comments'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate keys in object literals
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-dupe-keys.html
	 */
	'json/no-dupe-keys'?: Linter.RuleEntry<[]>
	/**
	 * Disallow escape sequences in identifiers.
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-escape-sequence-in-identifier.html
	 */
	'json/no-escape-sequence-in-identifier'?: Linter.RuleEntry<[]>
	/**
	 * Disallow leading or trailing decimal points in numeric literals
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-floating-decimal.html
	 */
	'json/no-floating-decimal'?: Linter.RuleEntry<[]>
	/**
	 * Disallow hexadecimal numeric literals
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-hexadecimal-numeric-literals.html
	 */
	'json/no-hexadecimal-numeric-literals'?: Linter.RuleEntry<[]>
	/**
	 * Disallow Infinity
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-infinity.html
	 */
	'json/no-infinity'?: Linter.RuleEntry<[]>
	/**
	 * Disallow irregular whitespace
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-irregular-whitespace.html
	 */
	'json/no-irregular-whitespace'?: Linter.RuleEntry<JsonNoIrregularWhitespace>
	/**
	 * Disallow multiline strings
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-multi-str.html
	 */
	'json/no-multi-str'?: Linter.RuleEntry<[]>
	/**
	 * Disallow NaN
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-nan.html
	 */
	'json/no-nan'?: Linter.RuleEntry<[]>
	/**
	 * Disallow number property keys
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-number-props.html
	 */
	'json/no-number-props'?: Linter.RuleEntry<[]>
	/**
	 * Disallow numeric separators
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-numeric-separators.html
	 */
	'json/no-numeric-separators'?: Linter.RuleEntry<[]>
	/**
	 * Disallow legacy octal literals
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-octal.html
	 */
	'json/no-octal'?: Linter.RuleEntry<[]>
	/**
	 * Disallow octal escape sequences in string literals
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-octal-escape.html
	 */
	'json/no-octal-escape'?: Linter.RuleEntry<[]>
	/**
	 * Disallow octal numeric literals
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-octal-numeric-literals.html
	 */
	'json/no-octal-numeric-literals'?: Linter.RuleEntry<[]>
	/**
	 * Disallow parentheses around the expression
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-parenthesized.html
	 */
	'json/no-parenthesized'?: Linter.RuleEntry<[]>
	/**
	 * Disallow plus sign
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-plus-sign.html
	 */
	'json/no-plus-sign'?: Linter.RuleEntry<[]>
	/**
	 * Disallow RegExp literals
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-regexp-literals.html
	 */
	'json/no-regexp-literals'?: Linter.RuleEntry<[]>
	/**
	 * Disallow sparse arrays
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-sparse-arrays.html
	 */
	'json/no-sparse-arrays'?: Linter.RuleEntry<[]>
	/**
	 * Disallow template literals
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-template-literals.html
	 */
	'json/no-template-literals'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `undefined`
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-undefined-value.html
	 */
	'json/no-undefined-value'?: Linter.RuleEntry<[]>
	/**
	 * Disallow Unicode code point escape sequences.
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-unicode-codepoint-escapes.html
	 */
	'json/no-unicode-codepoint-escapes'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary escape usage
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/no-useless-escape.html
	 */
	'json/no-useless-escape'?: Linter.RuleEntry<JsonNoUselessEscape>
	/**
	 * Enforce consistent line breaks inside braces
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/object-curly-newline.html
	 */
	'json/object-curly-newline'?: Linter.RuleEntry<JsonObjectCurlyNewline>
	/**
	 * Enforce consistent spacing inside braces
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/object-curly-spacing.html
	 */
	'json/object-curly-spacing'?: Linter.RuleEntry<JsonObjectCurlySpacing>
	/**
	 * Enforce placing object properties on separate lines
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/object-property-newline.html
	 */
	'json/object-property-newline'?: Linter.RuleEntry<JsonObjectPropertyNewline>
	/**
	 * Require quotes around object literal property names
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/quote-props.html
	 */
	'json/quote-props'?: Linter.RuleEntry<JsonQuoteProps>
	/**
	 * Enforce use of double or single quotes
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/quotes.html
	 */
	'json/quotes'?: Linter.RuleEntry<JsonQuotes>
	/**
	 * Require array values to be sorted
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/sort-array-values.html
	 */
	'json/sort-array-values'?: Linter.RuleEntry<JsonSortArrayValues>
	/**
	 * Require object keys to be sorted
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/sort-keys.html
	 */
	'json/sort-keys'?: Linter.RuleEntry<JsonSortKeys>
	/**
	 * Disallow spaces after unary operators
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/space-unary-ops.html
	 */
	'json/space-unary-ops'?: Linter.RuleEntry<JsonSpaceUnaryOps>
	/**
	 * Disallow invalid number for JSON
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/valid-json-number.html
	 */
	'json/valid-json-number'?: Linter.RuleEntry<[]>
	/**
	 * Disallow parsing errors in Vue custom blocks
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-jsonc/rules/vue-custom-block/no-parsing-error.html
	 */
	'json/vue-custom-block/no-parsing-error'?: Linter.RuleEntry<[]>
	/**
	 * Enforce emojis are wrapped in `<span>` and provide screen reader access.
	 *
	 * @deprecated
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/accessible-emoji.md
	 */
	'jsx-a11y/accessible-emoji'?: Linter.RuleEntry<JsxA11YAccessibleEmoji>
	/**
	 * Enforce all elements that require alternative text have meaningful
	 * information to relay back to end user.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/alt-text.md
	 */
	'jsx-a11y/alt-text'?: Linter.RuleEntry<JsxA11YAltText>
	/**
	 * Enforce `<a>` text to not exactly match "click here", "here", "link", or "a
	 * link".
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/anchor-ambiguous-text.md
	 */
	'jsx-a11y/anchor-ambiguous-text'?: Linter.RuleEntry<JsxA11YAnchorAmbiguousText>
	/**
	 * Enforce all anchors to contain accessible content.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/anchor-has-content.md
	 */
	'jsx-a11y/anchor-has-content'?: Linter.RuleEntry<JsxA11YAnchorHasContent>
	/**
	 * Enforce all anchors are valid, navigable elements.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/anchor-is-valid.md
	 */
	'jsx-a11y/anchor-is-valid'?: Linter.RuleEntry<JsxA11YAnchorIsValid>
	/**
	 * Enforce elements with aria-activedescendant are tabbable.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/aria-activedescendant-has-tabindex.md
	 */
	'jsx-a11y/aria-activedescendant-has-tabindex'?: Linter.RuleEntry<JsxA11YAriaActivedescendantHasTabindex>
	/**
	 * Enforce all `aria-*` props are valid.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/aria-props.md
	 */
	'jsx-a11y/aria-props'?: Linter.RuleEntry<JsxA11YAriaProps>
	/**
	 * Enforce ARIA state and property values are valid.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/aria-proptypes.md
	 */
	'jsx-a11y/aria-proptypes'?: Linter.RuleEntry<JsxA11YAriaProptypes>
	/**
	 * Enforce that elements with ARIA roles must use a valid, non-abstract ARIA
	 * role.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/aria-role.md
	 */
	'jsx-a11y/aria-role'?: Linter.RuleEntry<JsxA11YAriaRole>
	/**
	 * Enforce that elements that do not support ARIA roles, states, and
	 * properties do not have those attributes.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/aria-unsupported-elements.md
	 */
	'jsx-a11y/aria-unsupported-elements'?: Linter.RuleEntry<JsxA11YAriaUnsupportedElements>
	/**
	 * Enforce that autocomplete attributes are used correctly.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/autocomplete-valid.md
	 */
	'jsx-a11y/autocomplete-valid'?: Linter.RuleEntry<JsxA11YAutocompleteValid>
	/**
	 * Enforce a clickable non-interactive element has at least one keyboard event
	 * listener.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/click-events-have-key-events.md
	 */
	'jsx-a11y/click-events-have-key-events'?: Linter.RuleEntry<JsxA11YClickEventsHaveKeyEvents>
	/**
	 * Enforce that a control (an interactive element) has a text label.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/blob/main/docs/rules/control-has-associated-label.md
	 */
	'jsx-a11y/control-has-associated-label'?: Linter.RuleEntry<JsxA11YControlHasAssociatedLabel>
	/**
	 * Enforce heading (`h1`, `h2`, etc) elements contain accessible content.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/heading-has-content.md
	 */
	'jsx-a11y/heading-has-content'?: Linter.RuleEntry<JsxA11YHeadingHasContent>
	/**
	 * Enforce `<html>` element has `lang` prop.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/html-has-lang.md
	 */
	'jsx-a11y/html-has-lang'?: Linter.RuleEntry<JsxA11YHtmlHasLang>
	/**
	 * Enforce iframe elements have a title attribute.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/iframe-has-title.md
	 */
	'jsx-a11y/iframe-has-title'?: Linter.RuleEntry<JsxA11YIframeHasTitle>
	/**
	 * Enforce `<img>` alt prop does not contain the word "image", "picture", or
	 * "photo".
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/img-redundant-alt.md
	 */
	'jsx-a11y/img-redundant-alt'?: Linter.RuleEntry<JsxA11YImgRedundantAlt>
	/**
	 * Enforce that elements with interactive handlers like `onClick` must be
	 * focusable.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/interactive-supports-focus.md
	 */
	'jsx-a11y/interactive-supports-focus'?: Linter.RuleEntry<JsxA11YInteractiveSupportsFocus>
	/**
	 * Enforce that a `label` tag has a text label and an associated control.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/blob/main/docs/rules/label-has-associated-control.md
	 */
	'jsx-a11y/label-has-associated-control'?: Linter.RuleEntry<JsxA11YLabelHasAssociatedControl>
	/**
	 * Enforce that `<label>` elements have the `htmlFor` prop.
	 *
	 * @deprecated
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/label-has-for.md
	 */
	'jsx-a11y/label-has-for'?: Linter.RuleEntry<JsxA11YLabelHasFor>
	/**
	 * Enforce lang attribute has a valid value.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/lang.md
	 */
	'jsx-a11y/lang'?: Linter.RuleEntry<JsxA11YLang>
	/**
	 * Enforces that `<audio>` and `<video>` elements must have a `<track>` for
	 * captions.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/media-has-caption.md
	 */
	'jsx-a11y/media-has-caption'?: Linter.RuleEntry<JsxA11YMediaHasCaption>
	/**
	 * Enforce that `onMouseOver`/`onMouseOut` are accompanied by
	 * `onFocus`/`onBlur` for keyboard-only users.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/mouse-events-have-key-events.md
	 */
	'jsx-a11y/mouse-events-have-key-events'?: Linter.RuleEntry<JsxA11YMouseEventsHaveKeyEvents>
	/**
	 * Enforce that the `accessKey` prop is not used on any element to avoid
	 * complications with keyboard commands used by a screen reader.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/no-access-key.md
	 */
	'jsx-a11y/no-access-key'?: Linter.RuleEntry<JsxA11YNoAccessKey>
	/**
	 * Disallow `aria-hidden="true"` from being set on focusable elements.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/no-aria-hidden-on-focusable.md
	 */
	'jsx-a11y/no-aria-hidden-on-focusable'?: Linter.RuleEntry<JsxA11YNoAriaHiddenOnFocusable>
	/**
	 * Enforce autoFocus prop is not used.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/no-autofocus.md
	 */
	'jsx-a11y/no-autofocus'?: Linter.RuleEntry<JsxA11YNoAutofocus>
	/**
	 * Enforce distracting elements are not used.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/no-distracting-elements.md
	 */
	'jsx-a11y/no-distracting-elements'?: Linter.RuleEntry<JsxA11YNoDistractingElements>
	/**
	 * Interactive elements should not be assigned non-interactive roles.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/no-interactive-element-to-noninteractive-role.md
	 */
	'jsx-a11y/no-interactive-element-to-noninteractive-role'?: Linter.RuleEntry<JsxA11YNoInteractiveElementToNoninteractiveRole>
	/**
	 * Non-interactive elements should not be assigned mouse or keyboard event
	 * listeners.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/no-noninteractive-element-interactions.md
	 */
	'jsx-a11y/no-noninteractive-element-interactions'?: Linter.RuleEntry<JsxA11YNoNoninteractiveElementInteractions>
	/**
	 * Non-interactive elements should not be assigned interactive roles.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/no-noninteractive-element-to-interactive-role.md
	 */
	'jsx-a11y/no-noninteractive-element-to-interactive-role'?: Linter.RuleEntry<JsxA11YNoNoninteractiveElementToInteractiveRole>
	/**
	 * `tabIndex` should only be declared on interactive elements.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/no-noninteractive-tabindex.md
	 */
	'jsx-a11y/no-noninteractive-tabindex'?: Linter.RuleEntry<JsxA11YNoNoninteractiveTabindex>
	/**
	 * Enforce usage of `onBlur` over `onChange` on select menus for
	 * accessibility.
	 *
	 * @deprecated
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/no-onchange.md
	 */
	'jsx-a11y/no-onchange'?: Linter.RuleEntry<JsxA11YNoOnchange>
	/**
	 * Enforce explicit role property is not the same as implicit/default role
	 * property on element.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/no-redundant-roles.md
	 */
	'jsx-a11y/no-redundant-roles'?: Linter.RuleEntry<JsxA11YNoRedundantRoles>
	/**
	 * Enforce that non-interactive, visible elements (such as `<div>`) that have
	 * click handlers use the role attribute.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/no-static-element-interactions.md
	 */
	'jsx-a11y/no-static-element-interactions'?: Linter.RuleEntry<JsxA11YNoStaticElementInteractions>
	/**
	 * Enforces using semantic DOM elements over the ARIA `role` property.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/prefer-tag-over-role.md
	 */
	'jsx-a11y/prefer-tag-over-role'?: Linter.RuleEntry<JsxA11YPreferTagOverRole>
	/**
	 * Enforce that elements with ARIA roles must have all required attributes for
	 * that role.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/role-has-required-aria-props.md
	 */
	'jsx-a11y/role-has-required-aria-props'?: Linter.RuleEntry<JsxA11YRoleHasRequiredAriaProps>
	/**
	 * Enforce that elements with explicit or implicit roles defined contain only
	 * `aria-*` properties supported by that `role`.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/role-supports-aria-props.md
	 */
	'jsx-a11y/role-supports-aria-props'?: Linter.RuleEntry<JsxA11YRoleSupportsAriaProps>
	/**
	 * Enforce `scope` prop is only used on `<th>` elements.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/scope.md
	 */
	'jsx-a11y/scope'?: Linter.RuleEntry<JsxA11YScope>
	/**
	 * Enforce `tabIndex` value is not greater than zero.
	 *
	 * @see https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/HEAD/docs/rules/tabindex-no-positive.md
	 */
	'jsx-a11y/tabindex-no-positive'?: Linter.RuleEntry<JsxA11YTabindexNoPositive>
	/**
	 * Enforce the consistent use of either double or single quotes in JSX
	 * attributes
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/jsx-quotes
	 */
	'jsx-quotes'?: Linter.RuleEntry<JsxQuotes>
	/**
	 * Enforce consistent spacing between keys and values in object literal
	 * properties
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/key-spacing
	 */
	'key-spacing'?: Linter.RuleEntry<KeySpacing>
	/**
	 * Enforce consistent spacing before and after keywords
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/keyword-spacing
	 */
	'keyword-spacing'?: Linter.RuleEntry<KeywordSpacing>
	/**
	 * Enforce position of line comments
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/line-comment-position
	 */
	'line-comment-position'?: Linter.RuleEntry<LineCommentPosition>
	/**
	 * Enforce consistent linebreak style
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/linebreak-style
	 */
	'linebreak-style'?: Linter.RuleEntry<LinebreakStyle>
	/**
	 * Require empty lines around comments
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/lines-around-comment
	 */
	'lines-around-comment'?: Linter.RuleEntry<LinesAroundComment>
	/**
	 * Require or disallow newlines around directives
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/lines-around-directive
	 */
	'lines-around-directive'?: Linter.RuleEntry<LinesAroundDirective>
	/**
	 * Require or disallow an empty line between class members
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/lines-between-class-members
	 */
	'lines-between-class-members'?: Linter.RuleEntry<LinesBetweenClassMembers>
	/**
	 * Require or disallow logical assignment operator shorthand
	 *
	 * @see https://eslint.org/docs/latest/rules/logical-assignment-operators
	 */
	'logical-assignment-operators'?: Linter.RuleEntry<LogicalAssignmentOperators>
	/**
	 * Enforce the conversion to absolute values to be the method you prefer
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/abs.html
	 */
	'math/abs'?: Linter.RuleEntry<MathAbs>
	/**
	 * Disallow static calculations that result in infinity
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/no-static-infinity-calculations.html
	 */
	'math/no-static-infinity-calculations'?: Linter.RuleEntry<[]>
	/**
	 * Disallow static calculations that result in NaN
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/no-static-nan-calculations.html
	 */
	'math/no-static-nan-calculations'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of exponentiation (`**`) operator instead of other
	 * calculations
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-exponentiation-operator.html
	 */
	'math/prefer-exponentiation-operator'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Math.cbrt() instead of other cube root calculations
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-math-cbrt.html
	 */
	'math/prefer-math-cbrt'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Math.E instead of other ways
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-math-e.html
	 */
	'math/prefer-math-e'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Math.hypot() instead of other hypotenuse calculations
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-math-hypot.html
	 */
	'math/prefer-math-hypot'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Math.LN10 instead of other ways
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-math-ln10.html
	 */
	'math/prefer-math-ln10'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Math.LN2 instead of other ways
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-math-ln2.html
	 */
	'math/prefer-math-ln2'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Math.log10() instead of other calculation methods.
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-math-log10.html
	 */
	'math/prefer-math-log10'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Math.LOG10E instead of other ways
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-math-log10e.html
	 */
	'math/prefer-math-log10e'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Math.log2() instead of other calculation methods.
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-math-log2.html
	 */
	'math/prefer-math-log2'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Math.LOG2E instead of other ways
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-math-log2e.html
	 */
	'math/prefer-math-log2e'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Math.PI instead of literal number
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-math-pi.html
	 */
	'math/prefer-math-pi'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Math.sqrt() instead of other square root calculations
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-math-sqrt.html
	 */
	'math/prefer-math-sqrt'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Math.SQRT1_2 instead of other ways
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-math-sqrt1-2.html
	 */
	'math/prefer-math-sqrt1-2'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Math.SQRT2 instead of other ways
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-math-sqrt2.html
	 */
	'math/prefer-math-sqrt2'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Math.sumPrecise() instead of other summation methods
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-math-sum-precise.html
	 */
	'math/prefer-math-sum-precise'?: Linter.RuleEntry<MathPreferMathSumPrecise>
	/**
	 * Enforce the use of Math.trunc() instead of other truncations
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-math-trunc.html
	 */
	'math/prefer-math-trunc'?: Linter.RuleEntry<MathPreferMathTrunc>
	/**
	 * Enforce the use of Number.EPSILON instead of other ways
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-number-epsilon.html
	 */
	'math/prefer-number-epsilon'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Number.isFinite() instead of other checking ways
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-number-is-finite.html
	 */
	'math/prefer-number-is-finite'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Number.isInteger() instead of other checking ways
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-number-is-integer.html
	 */
	'math/prefer-number-is-integer'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Number.isNaN() instead of other checking ways
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-number-is-nan.html
	 */
	'math/prefer-number-is-nan'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Number.isSafeInteger() instead of other checking ways
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-number-is-safe-integer.html
	 */
	'math/prefer-number-is-safe-integer'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Number.MAX_SAFE_INTEGER instead of other ways
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-number-max-safe-integer.html
	 */
	'math/prefer-number-max-safe-integer'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Number.MAX_VALUE instead of literal number
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-number-max-value.html
	 */
	'math/prefer-number-max-value'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Number.MIN_SAFE_INTEGER instead of other ways
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-number-min-safe-integer.html
	 */
	'math/prefer-number-min-safe-integer'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Number.MIN_VALUE instead of literal number
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-math/rules/prefer-number-min-value.html
	 */
	'math/prefer-number-min-value'?: Linter.RuleEntry<[]>
	/**
	 * Enforce a maximum number of classes per file
	 *
	 * @see https://eslint.org/docs/latest/rules/max-classes-per-file
	 */
	'max-classes-per-file'?: Linter.RuleEntry<MaxClassesPerFile>
	/**
	 * Enforce a maximum depth that blocks can be nested
	 *
	 * @see https://eslint.org/docs/latest/rules/max-depth
	 */
	'max-depth'?: Linter.RuleEntry<MaxDepth>
	/**
	 * Enforce a maximum line length
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/max-len
	 */
	'max-len'?: Linter.RuleEntry<MaxLen>
	/**
	 * Enforce a maximum number of lines per file
	 *
	 * @see https://eslint.org/docs/latest/rules/max-lines
	 */
	'max-lines'?: Linter.RuleEntry<MaxLines>
	/**
	 * Enforce a maximum number of lines of code in a function
	 *
	 * @see https://eslint.org/docs/latest/rules/max-lines-per-function
	 */
	'max-lines-per-function'?: Linter.RuleEntry<MaxLinesPerFunction>
	/**
	 * Enforce a maximum depth that callbacks can be nested
	 *
	 * @see https://eslint.org/docs/latest/rules/max-nested-callbacks
	 */
	'max-nested-callbacks'?: Linter.RuleEntry<MaxNestedCallbacks>
	/**
	 * Enforce a maximum number of parameters in function definitions
	 *
	 * @see https://eslint.org/docs/latest/rules/max-params
	 */
	'max-params'?: Linter.RuleEntry<MaxParams>
	/**
	 * Enforce a maximum number of statements allowed in function blocks
	 *
	 * @see https://eslint.org/docs/latest/rules/max-statements
	 */
	'max-statements'?: Linter.RuleEntry<MaxStatements>
	/**
	 * Enforce a maximum number of statements allowed per line
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/max-statements-per-line
	 */
	'max-statements-per-line'?: Linter.RuleEntry<MaxStatementsPerLine>
	/**
	 * Enforce blockquote indentation
	 */
	'mdx/blockquote-indentation'?: Linter.RuleEntry<MdxBlockquoteIndentation>
	/**
	 * Enforce checkbox character style
	 */
	'mdx/checkbox-character-style'?: Linter.RuleEntry<MdxCheckboxCharacterStyle>
	/**
	 * Enforce code block style
	 */
	'mdx/code-block-style'?: Linter.RuleEntry<MdxCodeBlockStyle>
	/**
	 * Enforce lowercase definition labels
	 */
	'mdx/definition-case'?: Linter.RuleEntry<MdxDefinitionCase>
	/**
	 * Enforce spacing in definition labels
	 */
	'mdx/definition-spacing'?: Linter.RuleEntry<MdxDefinitionSpacing>
	/**
	 * Enforce a consistent emphasis marker
	 */
	'mdx/emphasis-marker'?: Linter.RuleEntry<MdxEmphasisMarker>
	/**
	 * Enforce fenced code language flags
	 */
	'mdx/fenced-code-flag'?: Linter.RuleEntry<MdxFencedCodeFlag>
	/**
	 * Enforce a consistent fenced code marker
	 */
	'mdx/fenced-code-marker'?: Linter.RuleEntry<MdxFencedCodeMarker>
	/**
	 * Require definitions at the end
	 */
	'mdx/final-definition'?: Linter.RuleEntry<MdxFinalDefinition>
	/**
	 * Require a final newline
	 */
	'mdx/final-newline'?: Linter.RuleEntry<MdxFinalNewline>
	/**
	 * Enforce hard break spaces
	 */
	'mdx/hard-break-spaces'?: Linter.RuleEntry<MdxHardBreakSpaces>
	/**
	 * Warn when heading ranks increment by more than one
	 */
	'mdx/heading-increment'?: Linter.RuleEntry<MdxHeadingIncrement>
	/**
	 * Enforce a heading style
	 */
	'mdx/heading-style'?: Linter.RuleEntry<MdxHeadingStyle>
	/**
	 * Enforce a consistent link title style
	 */
	'mdx/link-title-style'?: Linter.RuleEntry<MdxLinkTitleStyle>
	/**
	 * Disallow indented list bullets
	 */
	'mdx/list-item-bullet-indent'?: Linter.RuleEntry<MdxListItemBulletIndent>
	/**
	 * Enforce list item content indentation
	 */
	'mdx/list-item-content-indent'?: Linter.RuleEntry<MdxListItemContentIndent>
	/**
	 * Enforce list item indentation
	 */
	'mdx/list-item-indent'?: Linter.RuleEntry<MdxListItemIndent>
	/**
	 * Enforce list item spacing
	 */
	'mdx/list-item-spacing'?: Linter.RuleEntry<MdxListItemSpacing>
	/**
	 * Enforce a maximum heading length
	 */
	'mdx/maximum-heading-length'?: Linter.RuleEntry<MdxMaximumHeadingLength>
	/**
	 * Enforce maximum line length
	 */
	'mdx/maximum-line-length'?: Linter.RuleEntry<MdxMaximumLineLength>
	/**
	 * Disallow blockquotes without markers
	 */
	'mdx/no-blockquote-without-marker'?: Linter.RuleEntry<MdxNoBlockquoteWithoutMarker>
	/**
	 * Disallow consecutive blank lines
	 */
	'mdx/no-consecutive-blank-lines'?: Linter.RuleEntry<MdxNoConsecutiveBlankLines>
	/**
	 * Disallow duplicate definitions
	 */
	'mdx/no-duplicate-definitions'?: Linter.RuleEntry<MdxNoDuplicateDefinitions>
	/**
	 * Disallow duplicate headings
	 */
	'mdx/no-duplicate-headings'?: Linter.RuleEntry<MdxNoDuplicateHeadings>
	/**
	 * Disallow duplicate headings within a section
	 */
	'mdx/no-duplicate-headings-in-section'?: Linter.RuleEntry<MdxNoDuplicateHeadingsInSection>
	/**
	 * Disallow emphasis used as a heading
	 */
	'mdx/no-emphasis-as-heading'?: Linter.RuleEntry<MdxNoEmphasisAsHeading>
	/**
	 * Disallow articles at the start of file names
	 */
	'mdx/no-file-name-articles'?: Linter.RuleEntry<MdxNoFileNameArticles>
	/**
	 * Disallow consecutive dashes in file names
	 */
	'mdx/no-file-name-consecutive-dashes'?: Linter.RuleEntry<MdxNoFileNameConsecutiveDashes>
	/**
	 * Disallow irregular characters in file names
	 */
	'mdx/no-file-name-irregular-characters'?: Linter.RuleEntry<MdxNoFileNameIrregularCharacters>
	/**
	 * Disallow mixed case in file names
	 */
	'mdx/no-file-name-mixed-case'?: Linter.RuleEntry<MdxNoFileNameMixedCase>
	/**
	 * Disallow initial or final dashes in file names
	 */
	'mdx/no-file-name-outer-dashes'?: Linter.RuleEntry<MdxNoFileNameOuterDashes>
	/**
	 * Enforce one space between heading markers and content
	 */
	'mdx/no-heading-content-indent'?: Linter.RuleEntry<MdxNoHeadingContentIndent>
	/**
	 * Disallow punctuation at the end of headings
	 */
	'mdx/no-heading-punctuation'?: Linter.RuleEntry<MdxNoHeadingPunctuation>
	/**
	 * Disallow literal URLs
	 */
	'mdx/no-literal-urls'?: Linter.RuleEntry<MdxNoLiteralUrls>
	/**
	 * Disallow multiple top-level headings
	 */
	'mdx/no-multiple-toplevel-headings'?: Linter.RuleEntry<MdxNoMultipleToplevelHeadings>
	/**
	 * Disallow shell code prefixed by dollar signs
	 */
	'mdx/no-shell-dollars'?: Linter.RuleEntry<MdxNoShellDollars>
	/**
	 * Disallow shortcut reference images
	 */
	'mdx/no-shortcut-reference-image'?: Linter.RuleEntry<MdxNoShortcutReferenceImage>
	/**
	 * Disallow shortcut reference links
	 */
	'mdx/no-shortcut-reference-link'?: Linter.RuleEntry<MdxNoShortcutReferenceLink>
	/**
	 * Disallow indentation before table rows
	 */
	'mdx/no-table-indentation'?: Linter.RuleEntry<MdxNoTableIndentation>
	/**
	 * Disallow undefined references
	 */
	'mdx/no-undefined-references'?: Linter.RuleEntry<MdxNoUndefinedReferences>
	/**
	 * Disallow unused definitions
	 */
	'mdx/no-unused-definitions'?: Linter.RuleEntry<MdxNoUnusedDefinitions>
	/**
	 * Enforce a consistent ordered list marker style
	 */
	'mdx/ordered-list-marker-style'?: Linter.RuleEntry<MdxOrderedListMarkerStyle>
	/**
	 * Enforce ordered list marker values
	 */
	'mdx/ordered-list-marker-value'?: Linter.RuleEntry<MdxOrderedListMarkerValue>
	/**
	 * Linter integration with remark plugins
	 */
	'mdx/remark'?: Linter.RuleEntry<MdxRemark>
	/**
	 * Enforce a consistent thematic rule style
	 */
	'mdx/rule-style'?: Linter.RuleEntry<MdxRuleStyle>
	/**
	 * Enforce a consistent strong marker
	 */
	'mdx/strong-marker'?: Linter.RuleEntry<MdxStrongMarker>
	/**
	 * Enforce table cell padding
	 */
	'mdx/table-cell-padding'?: Linter.RuleEntry<MdxTableCellPadding>
	/**
	 * Enforce table pipe alignment
	 */
	'mdx/table-pipe-alignment'?: Linter.RuleEntry<MdxTablePipeAlignment>
	/**
	 * Enforce table pipes
	 */
	'mdx/table-pipes'?: Linter.RuleEntry<MdxTablePipes>
	/**
	 * Enforce a consistent unordered list marker
	 */
	'mdx/unordered-list-marker-style'?: Linter.RuleEntry<MdxUnorderedListMarkerStyle>
	/**
	 * Enforce a particular style for multiline comments
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/multiline-comment-style
	 */
	'multiline-comment-style'?: Linter.RuleEntry<MultilineCommentStyle>
	/**
	 * Enforce newlines between operands of ternary expressions
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/multiline-ternary
	 */
	'multiline-ternary'?: Linter.RuleEntry<MultilineTernary>
	/**
	 * Require constructor names to begin with a capital letter
	 *
	 * @see https://eslint.org/docs/latest/rules/new-cap
	 */
	'new-cap'?: Linter.RuleEntry<NewCap>
	/**
	 * Enforce or disallow parentheses when invoking a constructor with no
	 * arguments
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/new-parens
	 */
	'new-parens'?: Linter.RuleEntry<NewParens>
	/**
	 * Require or disallow an empty line after variable declarations
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/newline-after-var
	 */
	'newline-after-var'?: Linter.RuleEntry<NewlineAfterVar>
	/**
	 * Require an empty line before `return` statements
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/newline-before-return
	 */
	'newline-before-return'?: Linter.RuleEntry<[]>
	/**
	 * Require a newline after each call in a method chain
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/newline-per-chained-call
	 */
	'newline-per-chained-call'?: Linter.RuleEntry<NewlinePerChainedCall>
	/**
	 * Disallow the use of `alert`, `confirm`, and `prompt`
	 *
	 * @see https://eslint.org/docs/latest/rules/no-alert
	 */
	'no-alert'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `Array` constructors
	 *
	 * @see https://eslint.org/docs/latest/rules/no-array-constructor
	 */
	'no-array-constructor'?: Linter.RuleEntry<[]>
	/**
	 * Disallow using an async function as a Promise executor
	 *
	 * @see https://eslint.org/docs/latest/rules/no-async-promise-executor
	 */
	'no-async-promise-executor'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `await` inside of loops
	 *
	 * @see https://eslint.org/docs/latest/rules/no-await-in-loop
	 */
	'no-await-in-loop'?: Linter.RuleEntry<[]>
	/**
	 * Disallow bitwise operators
	 *
	 * @see https://eslint.org/docs/latest/rules/no-bitwise
	 */
	'no-bitwise'?: Linter.RuleEntry<NoBitwise>
	/**
	 * Disallow use of the `Buffer()` constructor
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-buffer-constructor
	 */
	'no-buffer-constructor'?: Linter.RuleEntry<[]>
	/**
	 * Disallow the use of `arguments.caller` or `arguments.callee`
	 *
	 * @see https://eslint.org/docs/latest/rules/no-caller
	 */
	'no-caller'?: Linter.RuleEntry<[]>
	/**
	 * Disallow lexical declarations in case clauses
	 *
	 * @see https://eslint.org/docs/latest/rules/no-case-declarations
	 */
	'no-case-declarations'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `catch` clause parameters from shadowing variables in the outer
	 * scope
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-catch-shadow
	 */
	'no-catch-shadow'?: Linter.RuleEntry<[]>
	/**
	 * Disallow reassigning class members
	 *
	 * @see https://eslint.org/docs/latest/rules/no-class-assign
	 */
	'no-class-assign'?: Linter.RuleEntry<[]>
	/**
	 * Disallow comparing against `-0`
	 *
	 * @see https://eslint.org/docs/latest/rules/no-compare-neg-zero
	 */
	'no-compare-neg-zero'?: Linter.RuleEntry<[]>
	/**
	 * Disallow assignment operators in conditional expressions
	 *
	 * @see https://eslint.org/docs/latest/rules/no-cond-assign
	 */
	'no-cond-assign'?: Linter.RuleEntry<NoCondAssign>
	/**
	 * Disallow arrow functions where they could be confused with comparisons
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-confusing-arrow
	 */
	'no-confusing-arrow'?: Linter.RuleEntry<NoConfusingArrow>
	/**
	 * Disallow the use of `console`
	 *
	 * @see https://eslint.org/docs/latest/rules/no-console
	 */
	'no-console'?: Linter.RuleEntry<NoConsole>
	/**
	 * Disallow reassigning `const`, `using`, and `await using` variables
	 *
	 * @see https://eslint.org/docs/latest/rules/no-const-assign
	 */
	'no-const-assign'?: Linter.RuleEntry<[]>
	/**
	 * Disallow expressions where the operation doesn't affect the value
	 *
	 * @see https://eslint.org/docs/latest/rules/no-constant-binary-expression
	 */
	'no-constant-binary-expression'?: Linter.RuleEntry<NoConstantBinaryExpression>
	/**
	 * Disallow constant expressions in conditions
	 *
	 * @see https://eslint.org/docs/latest/rules/no-constant-condition
	 */
	'no-constant-condition'?: Linter.RuleEntry<NoConstantCondition>
	/**
	 * Disallow returning value from constructor
	 *
	 * @see https://eslint.org/docs/latest/rules/no-constructor-return
	 */
	'no-constructor-return'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `continue` statements
	 *
	 * @see https://eslint.org/docs/latest/rules/no-continue
	 */
	'no-continue'?: Linter.RuleEntry<[]>
	/**
	 * Disallow control characters in regular expressions
	 *
	 * @see https://eslint.org/docs/latest/rules/no-control-regex
	 */
	'no-control-regex'?: Linter.RuleEntry<[]>
	/**
	 * Disallow the use of `debugger`
	 *
	 * @see https://eslint.org/docs/latest/rules/no-debugger
	 */
	'no-debugger'?: Linter.RuleEntry<[]>
	/**
	 * Disallow deleting variables
	 *
	 * @see https://eslint.org/docs/latest/rules/no-delete-var
	 */
	'no-delete-var'?: Linter.RuleEntry<[]>
	/**
	 * Disallow equal signs explicitly at the beginning of regular expressions
	 *
	 * @see https://eslint.org/docs/latest/rules/no-div-regex
	 */
	'no-div-regex'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate arguments in `function` definitions
	 *
	 * @see https://eslint.org/docs/latest/rules/no-dupe-args
	 */
	'no-dupe-args'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate class members
	 *
	 * @see https://eslint.org/docs/latest/rules/no-dupe-class-members
	 */
	'no-dupe-class-members'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate conditions in if-else-if chains
	 *
	 * @see https://eslint.org/docs/latest/rules/no-dupe-else-if
	 */
	'no-dupe-else-if'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate keys in object literals
	 *
	 * @see https://eslint.org/docs/latest/rules/no-dupe-keys
	 */
	'no-dupe-keys'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate case labels
	 *
	 * @see https://eslint.org/docs/latest/rules/no-duplicate-case
	 */
	'no-duplicate-case'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate module imports
	 *
	 * @see https://eslint.org/docs/latest/rules/no-duplicate-imports
	 */
	'no-duplicate-imports'?: Linter.RuleEntry<NoDuplicateImports>
	/**
	 * Disallow `else` blocks after `return` statements in `if` statements
	 *
	 * @see https://eslint.org/docs/latest/rules/no-else-return
	 */
	'no-else-return'?: Linter.RuleEntry<NoElseReturn>
	/**
	 * Disallow empty block statements
	 *
	 * @see https://eslint.org/docs/latest/rules/no-empty
	 */
	'no-empty'?: Linter.RuleEntry<NoEmpty>
	/**
	 * Disallow empty character classes in regular expressions
	 *
	 * @see https://eslint.org/docs/latest/rules/no-empty-character-class
	 */
	'no-empty-character-class'?: Linter.RuleEntry<[]>
	/**
	 * Disallow empty functions
	 *
	 * @see https://eslint.org/docs/latest/rules/no-empty-function
	 */
	'no-empty-function'?: Linter.RuleEntry<NoEmptyFunction>
	/**
	 * Disallow empty destructuring patterns
	 *
	 * @see https://eslint.org/docs/latest/rules/no-empty-pattern
	 */
	'no-empty-pattern'?: Linter.RuleEntry<NoEmptyPattern>
	/**
	 * Disallow empty static blocks
	 *
	 * @see https://eslint.org/docs/latest/rules/no-empty-static-block
	 */
	'no-empty-static-block'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `null` comparisons without type-checking operators
	 *
	 * @see https://eslint.org/docs/latest/rules/no-eq-null
	 */
	'no-eq-null'?: Linter.RuleEntry<[]>
	/**
	 * Disallow the use of `eval()`
	 *
	 * @see https://eslint.org/docs/latest/rules/no-eval
	 */
	'no-eval'?: Linter.RuleEntry<NoEval>
	/**
	 * Disallow reassigning exceptions in `catch` clauses
	 *
	 * @see https://eslint.org/docs/latest/rules/no-ex-assign
	 */
	'no-ex-assign'?: Linter.RuleEntry<[]>
	/**
	 * Disallow extending native types
	 *
	 * @see https://eslint.org/docs/latest/rules/no-extend-native
	 */
	'no-extend-native'?: Linter.RuleEntry<NoExtendNative>
	/**
	 * Disallow unnecessary calls to `.bind()`
	 *
	 * @see https://eslint.org/docs/latest/rules/no-extra-bind
	 */
	'no-extra-bind'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary boolean casts
	 *
	 * @see https://eslint.org/docs/latest/rules/no-extra-boolean-cast
	 */
	'no-extra-boolean-cast'?: Linter.RuleEntry<NoExtraBooleanCast>
	/**
	 * Disallow unnecessary labels
	 *
	 * @see https://eslint.org/docs/latest/rules/no-extra-label
	 */
	'no-extra-label'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary parentheses
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-extra-parens
	 */
	'no-extra-parens'?: Linter.RuleEntry<NoExtraParens>
	/**
	 * Disallow unnecessary semicolons
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-extra-semi
	 */
	'no-extra-semi'?: Linter.RuleEntry<[]>
	/**
	 * Disallow fallthrough of `case` statements
	 *
	 * @see https://eslint.org/docs/latest/rules/no-fallthrough
	 */
	'no-fallthrough'?: Linter.RuleEntry<NoFallthrough>
	/**
	 * Disallow leading or trailing decimal points in numeric literals
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-floating-decimal
	 */
	'no-floating-decimal'?: Linter.RuleEntry<[]>
	/**
	 * Disallow reassigning `function` declarations
	 *
	 * @see https://eslint.org/docs/latest/rules/no-func-assign
	 */
	'no-func-assign'?: Linter.RuleEntry<[]>
	/**
	 * Disallow assignments to native objects or read-only global variables
	 *
	 * @see https://eslint.org/docs/latest/rules/no-global-assign
	 */
	'no-global-assign'?: Linter.RuleEntry<NoGlobalAssign>
	/**
	 * Disallow shorthand type conversions
	 *
	 * @see https://eslint.org/docs/latest/rules/no-implicit-coercion
	 */
	'no-implicit-coercion'?: Linter.RuleEntry<NoImplicitCoercion>
	/**
	 * Disallow declarations in the global scope
	 *
	 * @see https://eslint.org/docs/latest/rules/no-implicit-globals
	 */
	'no-implicit-globals'?: Linter.RuleEntry<NoImplicitGlobals>
	/**
	 * Disallow the use of `eval()`-like methods
	 *
	 * @see https://eslint.org/docs/latest/rules/no-implied-eval
	 */
	'no-implied-eval'?: Linter.RuleEntry<[]>
	/**
	 * Disallow assigning to imported bindings
	 *
	 * @see https://eslint.org/docs/latest/rules/no-import-assign
	 */
	'no-import-assign'?: Linter.RuleEntry<[]>
	/**
	 * Disallow inline comments after code
	 *
	 * @see https://eslint.org/docs/latest/rules/no-inline-comments
	 */
	'no-inline-comments'?: Linter.RuleEntry<NoInlineComments>
	/**
	 * Disallow variable or `function` declarations in nested blocks
	 *
	 * @see https://eslint.org/docs/latest/rules/no-inner-declarations
	 */
	'no-inner-declarations'?: Linter.RuleEntry<NoInnerDeclarations>
	/**
	 * Disallow invalid regular expression strings in `RegExp` constructors
	 *
	 * @see https://eslint.org/docs/latest/rules/no-invalid-regexp
	 */
	'no-invalid-regexp'?: Linter.RuleEntry<NoInvalidRegexp>
	/**
	 * Disallow use of `this` in contexts where the value of `this` is `undefined`
	 *
	 * @see https://eslint.org/docs/latest/rules/no-invalid-this
	 */
	'no-invalid-this'?: Linter.RuleEntry<NoInvalidThis>
	/**
	 * Disallow irregular whitespace
	 *
	 * @see https://eslint.org/docs/latest/rules/no-irregular-whitespace
	 */
	'no-irregular-whitespace'?: Linter.RuleEntry<NoIrregularWhitespace>
	/**
	 * Disallow the use of the `__iterator__` property
	 *
	 * @see https://eslint.org/docs/latest/rules/no-iterator
	 */
	'no-iterator'?: Linter.RuleEntry<[]>
	/**
	 * Disallow labels that share a name with a variable
	 *
	 * @see https://eslint.org/docs/latest/rules/no-label-var
	 */
	'no-label-var'?: Linter.RuleEntry<[]>
	/**
	 * Disallow labeled statements
	 *
	 * @see https://eslint.org/docs/latest/rules/no-labels
	 */
	'no-labels'?: Linter.RuleEntry<NoLabels>
	/**
	 * Disallow unnecessary nested blocks
	 *
	 * @see https://eslint.org/docs/latest/rules/no-lone-blocks
	 */
	'no-lone-blocks'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `if` statements as the only statement in `else` blocks
	 *
	 * @see https://eslint.org/docs/latest/rules/no-lonely-if
	 */
	'no-lonely-if'?: Linter.RuleEntry<[]>
	/**
	 * Disallow function declarations that contain unsafe references inside loop
	 * statements
	 *
	 * @see https://eslint.org/docs/latest/rules/no-loop-func
	 */
	'no-loop-func'?: Linter.RuleEntry<[]>
	/**
	 * Disallow literal numbers that lose precision
	 *
	 * @see https://eslint.org/docs/latest/rules/no-loss-of-precision
	 */
	'no-loss-of-precision'?: Linter.RuleEntry<[]>
	/**
	 * Disallow magic numbers
	 *
	 * @see https://eslint.org/docs/latest/rules/no-magic-numbers
	 */
	'no-magic-numbers'?: Linter.RuleEntry<NoMagicNumbers>
	/**
	 * Disallow characters which are made with multiple code points in character
	 * class syntax
	 *
	 * @see https://eslint.org/docs/latest/rules/no-misleading-character-class
	 */
	'no-misleading-character-class'?: Linter.RuleEntry<NoMisleadingCharacterClass>
	/**
	 * Disallow mixed binary operators
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-mixed-operators
	 */
	'no-mixed-operators'?: Linter.RuleEntry<NoMixedOperators>
	/**
	 * Disallow `require` calls to be mixed with regular variable declarations
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-mixed-requires
	 */
	'no-mixed-requires'?: Linter.RuleEntry<NoMixedRequires>
	/**
	 * Disallow mixed spaces and tabs for indentation
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-mixed-spaces-and-tabs
	 */
	'no-mixed-spaces-and-tabs'?: Linter.RuleEntry<NoMixedSpacesAndTabs>
	/**
	 * Disallow use of chained assignment expressions
	 *
	 * @see https://eslint.org/docs/latest/rules/no-multi-assign
	 */
	'no-multi-assign'?: Linter.RuleEntry<NoMultiAssign>
	/**
	 * Disallow multiple spaces
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-multi-spaces
	 */
	'no-multi-spaces'?: Linter.RuleEntry<NoMultiSpaces>
	/**
	 * Disallow multiline strings
	 *
	 * @see https://eslint.org/docs/latest/rules/no-multi-str
	 */
	'no-multi-str'?: Linter.RuleEntry<[]>
	/**
	 * Disallow multiple empty lines
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-multiple-empty-lines
	 */
	'no-multiple-empty-lines'?: Linter.RuleEntry<NoMultipleEmptyLines>
	/**
	 * Disallow assignments to native objects or read-only global variables
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-native-reassign
	 */
	'no-native-reassign'?: Linter.RuleEntry<NoNativeReassign>
	/**
	 * Disallow negated conditions
	 *
	 * @see https://eslint.org/docs/latest/rules/no-negated-condition
	 */
	'no-negated-condition'?: Linter.RuleEntry<[]>
	/**
	 * Disallow negating the left operand in `in` expressions
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-negated-in-lhs
	 */
	'no-negated-in-lhs'?: Linter.RuleEntry<[]>
	/**
	 * Disallow nested ternary expressions
	 *
	 * @see https://eslint.org/docs/latest/rules/no-nested-ternary
	 */
	'no-nested-ternary'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `new` operators outside of assignments or comparisons
	 *
	 * @see https://eslint.org/docs/latest/rules/no-new
	 */
	'no-new'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `new` operators with the `Function` object
	 *
	 * @see https://eslint.org/docs/latest/rules/no-new-func
	 */
	'no-new-func'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `new` operators with global non-constructor functions
	 *
	 * @see https://eslint.org/docs/latest/rules/no-new-native-nonconstructor
	 */
	'no-new-native-nonconstructor'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `Object` constructors
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-new-object
	 */
	'no-new-object'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `new` operators with calls to `require`
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-new-require
	 */
	'no-new-require'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `new` operators with the `Symbol` object
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-new-symbol
	 */
	'no-new-symbol'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `new` operators with the `String`, `Number`, and `Boolean` objects
	 *
	 * @see https://eslint.org/docs/latest/rules/no-new-wrappers
	 */
	'no-new-wrappers'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `\8` and `\9` escape sequences in string literals
	 *
	 * @see https://eslint.org/docs/latest/rules/no-nonoctal-decimal-escape
	 */
	'no-nonoctal-decimal-escape'?: Linter.RuleEntry<[]>
	/**
	 * Disallow calling global object properties as functions
	 *
	 * @see https://eslint.org/docs/latest/rules/no-obj-calls
	 */
	'no-obj-calls'?: Linter.RuleEntry<[]>
	/**
	 * Disallow calls to the `Object` constructor without an argument
	 *
	 * @see https://eslint.org/docs/latest/rules/no-object-constructor
	 */
	'no-object-constructor'?: Linter.RuleEntry<[]>
	/**
	 * Disallow octal literals
	 *
	 * @see https://eslint.org/docs/latest/rules/no-octal
	 */
	'no-octal'?: Linter.RuleEntry<[]>
	/**
	 * Disallow octal escape sequences in string literals
	 *
	 * @see https://eslint.org/docs/latest/rules/no-octal-escape
	 */
	'no-octal-escape'?: Linter.RuleEntry<[]>
	/**
	 * Disallow reassigning function parameters
	 *
	 * @see https://eslint.org/docs/latest/rules/no-param-reassign
	 */
	'no-param-reassign'?: Linter.RuleEntry<NoParamReassign>
	/**
	 * Disallow string concatenation with `__dirname` and `__filename`
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-path-concat
	 */
	'no-path-concat'?: Linter.RuleEntry<[]>
	/**
	 * Disallow the unary operators `++` and `--`
	 *
	 * @see https://eslint.org/docs/latest/rules/no-plusplus
	 */
	'no-plusplus'?: Linter.RuleEntry<NoPlusplus>
	/**
	 * Disallow the use of `process.env`
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-process-env
	 */
	'no-process-env'?: Linter.RuleEntry<[]>
	/**
	 * Disallow the use of `process.exit()`
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-process-exit
	 */
	'no-process-exit'?: Linter.RuleEntry<[]>
	/**
	 * Disallow returning values from Promise executor functions
	 *
	 * @see https://eslint.org/docs/latest/rules/no-promise-executor-return
	 */
	'no-promise-executor-return'?: Linter.RuleEntry<NoPromiseExecutorReturn>
	/**
	 * Disallow the use of the `__proto__` property
	 *
	 * @see https://eslint.org/docs/latest/rules/no-proto
	 */
	'no-proto'?: Linter.RuleEntry<[]>
	/**
	 * Disallow calling some `Object.prototype` methods directly on objects
	 *
	 * @see https://eslint.org/docs/latest/rules/no-prototype-builtins
	 */
	'no-prototype-builtins'?: Linter.RuleEntry<[]>
	/**
	 * Disallow variable redeclaration
	 *
	 * @see https://eslint.org/docs/latest/rules/no-redeclare
	 */
	'no-redeclare'?: Linter.RuleEntry<NoRedeclare>
	/**
	 * Disallow multiple spaces in regular expressions
	 *
	 * @see https://eslint.org/docs/latest/rules/no-regex-spaces
	 */
	'no-regex-spaces'?: Linter.RuleEntry<[]>
	/**
	 * Disallow specified names in exports
	 *
	 * @see https://eslint.org/docs/latest/rules/no-restricted-exports
	 */
	'no-restricted-exports'?: Linter.RuleEntry<NoRestrictedExports>
	/**
	 * Disallow specified global variables
	 *
	 * @see https://eslint.org/docs/latest/rules/no-restricted-globals
	 */
	'no-restricted-globals'?: Linter.RuleEntry<NoRestrictedGlobals>
	/**
	 * Disallow specified modules when loaded by `import`
	 *
	 * @see https://eslint.org/docs/latest/rules/no-restricted-imports
	 */
	'no-restricted-imports'?: Linter.RuleEntry<NoRestrictedImports>
	/**
	 * Disallow specified modules when loaded by `require`
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-restricted-modules
	 */
	'no-restricted-modules'?: Linter.RuleEntry<NoRestrictedModules>
	/**
	 * Disallow certain properties on certain objects
	 *
	 * @see https://eslint.org/docs/latest/rules/no-restricted-properties
	 */
	'no-restricted-properties'?: Linter.RuleEntry<NoRestrictedProperties>
	/**
	 * Disallow specified syntax
	 *
	 * @see https://eslint.org/docs/latest/rules/no-restricted-syntax
	 */
	'no-restricted-syntax'?: Linter.RuleEntry<NoRestrictedSyntax>
	/**
	 * Disallow assignment operators in `return` statements
	 *
	 * @see https://eslint.org/docs/latest/rules/no-return-assign
	 */
	'no-return-assign'?: Linter.RuleEntry<NoReturnAssign>
	/**
	 * Disallow unnecessary `return await`
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-return-await
	 */
	'no-return-await'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `javascript:` URLs
	 *
	 * @see https://eslint.org/docs/latest/rules/no-script-url
	 */
	'no-script-url'?: Linter.RuleEntry<[]>
	/**
	 * Disallow assignments where both sides are exactly the same
	 *
	 * @see https://eslint.org/docs/latest/rules/no-self-assign
	 */
	'no-self-assign'?: Linter.RuleEntry<NoSelfAssign>
	/**
	 * Disallow comparisons where both sides are exactly the same
	 *
	 * @see https://eslint.org/docs/latest/rules/no-self-compare
	 */
	'no-self-compare'?: Linter.RuleEntry<[]>
	/**
	 * Disallow comma operators
	 *
	 * @see https://eslint.org/docs/latest/rules/no-sequences
	 */
	'no-sequences'?: Linter.RuleEntry<NoSequences>
	/**
	 * Disallow returning values from setters
	 *
	 * @see https://eslint.org/docs/latest/rules/no-setter-return
	 */
	'no-setter-return'?: Linter.RuleEntry<[]>
	/**
	 * Disallow variable declarations from shadowing variables declared in the
	 * outer scope
	 *
	 * @see https://eslint.org/docs/latest/rules/no-shadow
	 */
	'no-shadow'?: Linter.RuleEntry<NoShadow>
	/**
	 * Disallow identifiers from shadowing restricted names
	 *
	 * @see https://eslint.org/docs/latest/rules/no-shadow-restricted-names
	 */
	'no-shadow-restricted-names'?: Linter.RuleEntry<NoShadowRestrictedNames>
	/**
	 * Disallow spacing between function identifiers and their applications
	 * (deprecated)
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-spaced-func
	 */
	'no-spaced-func'?: Linter.RuleEntry<[]>
	/**
	 * Disallow sparse arrays
	 *
	 * @see https://eslint.org/docs/latest/rules/no-sparse-arrays
	 */
	'no-sparse-arrays'?: Linter.RuleEntry<[]>
	/**
	 * Disallow synchronous methods
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-sync
	 */
	'no-sync'?: Linter.RuleEntry<NoSync>
	/**
	 * Disallow all tabs
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-tabs
	 */
	'no-tabs'?: Linter.RuleEntry<NoTabs>
	/**
	 * Disallow template literal placeholder syntax in regular strings
	 *
	 * @see https://eslint.org/docs/latest/rules/no-template-curly-in-string
	 */
	'no-template-curly-in-string'?: Linter.RuleEntry<[]>
	/**
	 * Disallow ternary operators
	 *
	 * @see https://eslint.org/docs/latest/rules/no-ternary
	 */
	'no-ternary'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `this`/`super` before calling `super()` in constructors
	 *
	 * @see https://eslint.org/docs/latest/rules/no-this-before-super
	 */
	'no-this-before-super'?: Linter.RuleEntry<[]>
	/**
	 * Disallow throwing literals as exceptions
	 *
	 * @see https://eslint.org/docs/latest/rules/no-throw-literal
	 */
	'no-throw-literal'?: Linter.RuleEntry<[]>
	/**
	 * Disallow trailing whitespace at the end of lines
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-trailing-spaces
	 */
	'no-trailing-spaces'?: Linter.RuleEntry<NoTrailingSpaces>
	/**
	 * Disallow `let` or `var` variables that are read but never assigned
	 *
	 * @see https://eslint.org/docs/latest/rules/no-unassigned-vars
	 */
	'no-unassigned-vars'?: Linter.RuleEntry<[]>
	/**
	 * Disallow the use of undeclared variables unless mentioned in `/*global *\/`
	 * comments
	 *
	 * @see https://eslint.org/docs/latest/rules/no-undef
	 */
	'no-undef'?: Linter.RuleEntry<NoUndef>
	/**
	 * Disallow initializing variables to `undefined`
	 *
	 * @see https://eslint.org/docs/latest/rules/no-undef-init
	 */
	'no-undef-init'?: Linter.RuleEntry<[]>
	/**
	 * Disallow the use of `undefined` as an identifier
	 *
	 * @see https://eslint.org/docs/latest/rules/no-undefined
	 */
	'no-undefined'?: Linter.RuleEntry<[]>
	/**
	 * Disallow dangling underscores in identifiers
	 *
	 * @see https://eslint.org/docs/latest/rules/no-underscore-dangle
	 */
	'no-underscore-dangle'?: Linter.RuleEntry<NoUnderscoreDangle>
	/**
	 * Disallow confusing multiline expressions
	 *
	 * @see https://eslint.org/docs/latest/rules/no-unexpected-multiline
	 */
	'no-unexpected-multiline'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unmodified loop conditions
	 *
	 * @see https://eslint.org/docs/latest/rules/no-unmodified-loop-condition
	 */
	'no-unmodified-loop-condition'?: Linter.RuleEntry<NoUnmodifiedLoopCondition>
	/**
	 * Disallow ternary operators when simpler alternatives exist
	 *
	 * @see https://eslint.org/docs/latest/rules/no-unneeded-ternary
	 */
	'no-unneeded-ternary'?: Linter.RuleEntry<NoUnneededTernary>
	/**
	 * Disallow unreachable code after `return`, `throw`, `continue`, and `break`
	 * statements
	 *
	 * @see https://eslint.org/docs/latest/rules/no-unreachable
	 */
	'no-unreachable'?: Linter.RuleEntry<[]>
	/**
	 * Disallow loops with a body that allows only one iteration
	 *
	 * @see https://eslint.org/docs/latest/rules/no-unreachable-loop
	 */
	'no-unreachable-loop'?: Linter.RuleEntry<NoUnreachableLoop>
	/**
	 * Disallow control flow statements in `finally` blocks
	 *
	 * @see https://eslint.org/docs/latest/rules/no-unsafe-finally
	 */
	'no-unsafe-finally'?: Linter.RuleEntry<[]>
	/**
	 * Disallow negating the left operand of relational operators
	 *
	 * @see https://eslint.org/docs/latest/rules/no-unsafe-negation
	 */
	'no-unsafe-negation'?: Linter.RuleEntry<NoUnsafeNegation>
	/**
	 * Disallow use of optional chaining in contexts where the `undefined` value
	 * is not allowed
	 *
	 * @see https://eslint.org/docs/latest/rules/no-unsafe-optional-chaining
	 */
	'no-unsafe-optional-chaining'?: Linter.RuleEntry<NoUnsafeOptionalChaining>
	/**
	 * Disallow unused expressions
	 *
	 * @see https://eslint.org/docs/latest/rules/no-unused-expressions
	 */
	'no-unused-expressions'?: Linter.RuleEntry<NoUnusedExpressions>
	/**
	 * Disallow unused labels
	 *
	 * @see https://eslint.org/docs/latest/rules/no-unused-labels
	 */
	'no-unused-labels'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unused private class members
	 *
	 * @see https://eslint.org/docs/latest/rules/no-unused-private-class-members
	 */
	'no-unused-private-class-members'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unused variables
	 *
	 * @see https://eslint.org/docs/latest/rules/no-unused-vars
	 */
	'no-unused-vars'?: Linter.RuleEntry<NoUnusedVars>
	/**
	 * Disallow the use of variables before they are defined
	 *
	 * @see https://eslint.org/docs/latest/rules/no-use-before-define
	 */
	'no-use-before-define'?: Linter.RuleEntry<NoUseBeforeDefine>
	/**
	 * Disallow variable assignments when the value is not used
	 *
	 * @see https://eslint.org/docs/latest/rules/no-useless-assignment
	 */
	'no-useless-assignment'?: Linter.RuleEntry<[]>
	/**
	 * Disallow useless backreferences in regular expressions
	 *
	 * @see https://eslint.org/docs/latest/rules/no-useless-backreference
	 */
	'no-useless-backreference'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary calls to `.call()` and `.apply()`
	 *
	 * @see https://eslint.org/docs/latest/rules/no-useless-call
	 */
	'no-useless-call'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary `catch` clauses
	 *
	 * @see https://eslint.org/docs/latest/rules/no-useless-catch
	 */
	'no-useless-catch'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary computed property keys in objects and classes
	 *
	 * @see https://eslint.org/docs/latest/rules/no-useless-computed-key
	 */
	'no-useless-computed-key'?: Linter.RuleEntry<NoUselessComputedKey>
	/**
	 * Disallow unnecessary concatenation of literals or template literals
	 *
	 * @see https://eslint.org/docs/latest/rules/no-useless-concat
	 */
	'no-useless-concat'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary constructors
	 *
	 * @see https://eslint.org/docs/latest/rules/no-useless-constructor
	 */
	'no-useless-constructor'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary escape characters
	 *
	 * @see https://eslint.org/docs/latest/rules/no-useless-escape
	 */
	'no-useless-escape'?: Linter.RuleEntry<NoUselessEscape>
	/**
	 * Disallow renaming import, export, and destructured assignments to the same
	 * name
	 *
	 * @see https://eslint.org/docs/latest/rules/no-useless-rename
	 */
	'no-useless-rename'?: Linter.RuleEntry<NoUselessRename>
	/**
	 * Disallow redundant return statements
	 *
	 * @see https://eslint.org/docs/latest/rules/no-useless-return
	 */
	'no-useless-return'?: Linter.RuleEntry<[]>
	/**
	 * Require `let` or `const` instead of `var`
	 *
	 * @see https://eslint.org/docs/latest/rules/no-var
	 */
	'no-var'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `void` operators
	 *
	 * @see https://eslint.org/docs/latest/rules/no-void
	 */
	'no-void'?: Linter.RuleEntry<NoVoid>
	/**
	 * Disallow specified warning terms in comments
	 *
	 * @see https://eslint.org/docs/latest/rules/no-warning-comments
	 */
	'no-warning-comments'?: Linter.RuleEntry<NoWarningComments>
	/**
	 * Disallow whitespace before properties
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/no-whitespace-before-property
	 */
	'no-whitespace-before-property'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `with` statements
	 *
	 * @see https://eslint.org/docs/latest/rules/no-with
	 */
	'no-with'?: Linter.RuleEntry<[]>
	/**
	 * Require `return` statements after callbacks
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/callback-return.md
	 */
	'node/callback-return'?: Linter.RuleEntry<NodeCallbackReturn>
	/**
	 * Enforce either `module.exports` or `exports`
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/exports-style.md
	 */
	'node/exports-style'?: Linter.RuleEntry<NodeExportsStyle>
	/**
	 * Enforce the style of file extensions in `import` declarations
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/file-extension-in-import.md
	 */
	'node/file-extension-in-import'?: Linter.RuleEntry<NodeFileExtensionInImport>
	/**
	 * Require `require()` calls to be placed at top-level module scope
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/global-require.md
	 */
	'node/global-require'?: Linter.RuleEntry<[]>
	/**
	 * Require error handling in callbacks
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/handle-callback-err.md
	 */
	'node/handle-callback-err'?: Linter.RuleEntry<NodeHandleCallbackErr>
	/**
	 * Require correct usage of hashbang
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/hashbang.md
	 */
	'node/hashbang'?: Linter.RuleEntry<NodeHashbang>
	/**
	 * Enforce Node.js-style error-first callback pattern is followed
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-callback-literal.md
	 */
	'node/no-callback-literal'?: Linter.RuleEntry<[]>
	/**
	 * Disallow deprecated APIs
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-deprecated-api.md
	 */
	'node/no-deprecated-api'?: Linter.RuleEntry<NodeNoDeprecatedApi>
	/**
	 * Disallow the assignment to `exports`
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-exports-assign.md
	 */
	'node/no-exports-assign'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `import` declarations which import extraneous modules
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-extraneous-import.md
	 */
	'node/no-extraneous-import'?: Linter.RuleEntry<NodeNoExtraneousImport>
	/**
	 * Disallow `require()` expressions which import extraneous modules
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-extraneous-require.md
	 */
	'node/no-extraneous-require'?: Linter.RuleEntry<NodeNoExtraneousRequire>
	/**
	 * Disallow third-party modules which are hiding core modules
	 *
	 * @deprecated
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-hide-core-modules.md
	 */
	'node/no-hide-core-modules'?: Linter.RuleEntry<NodeNoHideCoreModules>
	/**
	 * Disallow `import` declarations which import missing modules
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-missing-import.md
	 */
	'node/no-missing-import'?: Linter.RuleEntry<NodeNoMissingImport>
	/**
	 * Disallow `require()` expressions which import missing modules
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-missing-require.md
	 */
	'node/no-missing-require'?: Linter.RuleEntry<NodeNoMissingRequire>
	/**
	 * Disallow `require` calls to be mixed with regular variable declarations
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-mixed-requires.md
	 */
	'node/no-mixed-requires'?: Linter.RuleEntry<NodeNoMixedRequires>
	/**
	 * Disallow `new` operators with calls to `require`
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-new-require.md
	 */
	'node/no-new-require'?: Linter.RuleEntry<[]>
	/**
	 * Disallow string concatenation with `__dirname`, `__filename`, and
	 * `import.meta` paths
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-path-concat.md
	 */
	'node/no-path-concat'?: Linter.RuleEntry<[]>
	/**
	 * Disallow the use of `process.env`
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-process-env.md
	 */
	'node/no-process-env'?: Linter.RuleEntry<NodeNoProcessEnv>
	/**
	 * Disallow the use of `process.exit()`
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-process-exit.md
	 */
	'node/no-process-exit'?: Linter.RuleEntry<[]>
	/**
	 * Disallow specified modules when loaded by `import` declarations
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-restricted-import.md
	 */
	'node/no-restricted-import'?: Linter.RuleEntry<NodeNoRestrictedImport>
	/**
	 * Disallow specified modules when loaded by `require`
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-restricted-require.md
	 */
	'node/no-restricted-require'?: Linter.RuleEntry<NodeNoRestrictedRequire>
	/**
	 * Disallow synchronous methods
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-sync.md
	 */
	'node/no-sync'?: Linter.RuleEntry<NodeNoSync>
	/**
	 * Disallow top-level `await` in published modules
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-top-level-await.md
	 */
	'node/no-top-level-await'?: Linter.RuleEntry<NodeNoTopLevelAwait>
	/**
	 * Disallow `bin` files that npm ignores
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-unpublished-bin.md
	 */
	'node/no-unpublished-bin'?: Linter.RuleEntry<NodeNoUnpublishedBin>
	/**
	 * Disallow `import` declarations which import private modules
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-unpublished-import.md
	 */
	'node/no-unpublished-import'?: Linter.RuleEntry<NodeNoUnpublishedImport>
	/**
	 * Disallow `require()` expressions which import private modules
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-unpublished-require.md
	 */
	'node/no-unpublished-require'?: Linter.RuleEntry<NodeNoUnpublishedRequire>
	/**
	 * Disallow unsupported ECMAScript built-ins on the specified version
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-unsupported-features/es-builtins.md
	 */
	'node/no-unsupported-features/es-builtins'?: Linter.RuleEntry<NodeNoUnsupportedFeaturesEsBuiltins>
	/**
	 * Disallow unsupported ECMAScript syntax on the specified version
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-unsupported-features/es-syntax.md
	 */
	'node/no-unsupported-features/es-syntax'?: Linter.RuleEntry<NodeNoUnsupportedFeaturesEsSyntax>
	/**
	 * Disallow unsupported Node.js built-in APIs on the specified version
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/no-unsupported-features/node-builtins.md
	 */
	'node/no-unsupported-features/node-builtins'?: Linter.RuleEntry<NodeNoUnsupportedFeaturesNodeBuiltins>
	/**
	 * Enforce either `Buffer` or `require("buffer").Buffer`
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/prefer-global/buffer.md
	 */
	'node/prefer-global/buffer'?: Linter.RuleEntry<NodePreferGlobalBuffer>
	/**
	 * Enforce either `console` or `require("console")`
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/prefer-global/console.md
	 */
	'node/prefer-global/console'?: Linter.RuleEntry<NodePreferGlobalConsole>
	/**
	 * Enforce either `crypto` or `require("crypto").webcrypto`
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/prefer-global/crypto.md
	 */
	'node/prefer-global/crypto'?: Linter.RuleEntry<NodePreferGlobalCrypto>
	/**
	 * Enforce either `process` or `require("process")`
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/prefer-global/process.md
	 */
	'node/prefer-global/process'?: Linter.RuleEntry<NodePreferGlobalProcess>
	/**
	 * Enforce either `TextDecoder` or `require("util").TextDecoder`
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/prefer-global/text-decoder.md
	 */
	'node/prefer-global/text-decoder'?: Linter.RuleEntry<NodePreferGlobalTextDecoder>
	/**
	 * Enforce either `TextEncoder` or `require("util").TextEncoder`
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/prefer-global/text-encoder.md
	 */
	'node/prefer-global/text-encoder'?: Linter.RuleEntry<NodePreferGlobalTextEncoder>
	/**
	 * Enforce either global timer functions or `require("timers")`
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/prefer-global/timers.md
	 */
	'node/prefer-global/timers'?: Linter.RuleEntry<NodePreferGlobalTimers>
	/**
	 * Enforce either `URL` or `require("url").URL`
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/prefer-global/url.md
	 */
	'node/prefer-global/url'?: Linter.RuleEntry<NodePreferGlobalUrl>
	/**
	 * Enforce either `URLSearchParams` or `require("url").URLSearchParams`
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/prefer-global/url-search-params.md
	 */
	'node/prefer-global/url-search-params'?: Linter.RuleEntry<NodePreferGlobalUrlSearchParams>
	/**
	 * Enforce using `node:assert/strict` instead of `node:assert`.
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/prefer-import/assert-strict.md
	 */
	'node/prefer-import/assert-strict'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using the `node:` protocol when importing Node.js builtin modules.
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/prefer-node-protocol.md
	 */
	'node/prefer-node-protocol'?: Linter.RuleEntry<NodePreferNodeProtocol>
	/**
	 * Enforce using `process.getBuiltinModule()` to load Node.js built-in modules
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/prefer-process-get-builtin-module.md
	 */
	'node/prefer-process-get-builtin-module'?: Linter.RuleEntry<NodePreferProcessGetBuiltinModule>
	/**
	 * Enforce `require("dns").promises`
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/prefer-promises/dns.md
	 */
	'node/prefer-promises/dns'?: Linter.RuleEntry<[]>
	/**
	 * Enforce `require("fs").promises`
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/prefer-promises/fs.md
	 */
	'node/prefer-promises/fs'?: Linter.RuleEntry<[]>
	/**
	 * Require that `process.exit()` expressions use the same code path as `throw`
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/process-exit-as-throw.md
	 */
	'node/process-exit-as-throw'?: Linter.RuleEntry<[]>
	/**
	 * Require a timeout or signal for child processes
	 *
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/require-child-process-timeout.md
	 */
	'node/require-child-process-timeout'?: Linter.RuleEntry<[]>
	/**
	 * Require correct usage of hashbang
	 *
	 * @deprecated
	 * @see https://github.com/eslint-community/eslint-plugin-n/blob/HEAD/docs/rules/hashbang.md
	 */
	'node/shebang'?: Linter.RuleEntry<NodeShebang>
	/**
	 * Enforce the location of single-line statements
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/nonblock-statement-body-position
	 */
	'nonblock-statement-body-position'?: Linter.RuleEntry<NonblockStatementBodyPosition>
	/**
	 * Enforce consistent line breaks after opening and before closing braces
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/object-curly-newline
	 */
	'object-curly-newline'?: Linter.RuleEntry<ObjectCurlyNewline>
	/**
	 * Enforce consistent spacing inside braces
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/object-curly-spacing
	 */
	'object-curly-spacing'?: Linter.RuleEntry<ObjectCurlySpacing>
	/**
	 * Enforce placing object properties on separate lines
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/object-property-newline
	 */
	'object-property-newline'?: Linter.RuleEntry<ObjectPropertyNewline>
	/**
	 * Require or disallow method and property shorthand syntax for object
	 * literals
	 *
	 * @see https://eslint.org/docs/latest/rules/object-shorthand
	 */
	'object-shorthand'?: Linter.RuleEntry<ObjectShorthand>
	/**
	 * Enforce variables to be declared either together or separately in functions
	 *
	 * @see https://eslint.org/docs/latest/rules/one-var
	 */
	'one-var'?: Linter.RuleEntry<OneVar>
	/**
	 * Require or disallow newlines around variable declarations
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/one-var-declaration-per-line
	 */
	'one-var-declaration-per-line'?: Linter.RuleEntry<OneVarDeclarationPerLine>
	/**
	 * Require or disallow assignment operator shorthand where possible
	 *
	 * @see https://eslint.org/docs/latest/rules/operator-assignment
	 */
	'operator-assignment'?: Linter.RuleEntry<OperatorAssignment>
	/**
	 * Enforce consistent linebreak style for operators
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/operator-linebreak
	 */
	'operator-linebreak'?: Linter.RuleEntry<OperatorLinebreak>
	/**
	 * Require or disallow padding within blocks
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/padded-blocks
	 */
	'padded-blocks'?: Linter.RuleEntry<PaddedBlocks>
	/**
	 * Require or disallow padding lines between statements
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/padding-line-between-statements
	 */
	'padding-line-between-statements'?: Linter.RuleEntry<PaddingLineBetweenStatements>
	/**
	 * Enforce sorted arrays before include method.
	 *
	 * @see https://perfectionist.dev/rules/sort-array-includes
	 */
	'perfectionist/sort-array-includes'?: Linter.RuleEntry<PerfectionistSortArrayIncludes>
	/**
	 * Enforce sorted arrays.
	 *
	 * @see https://perfectionist.dev/rules/sort-arrays
	 */
	'perfectionist/sort-arrays'?: Linter.RuleEntry<PerfectionistSortArrays>
	/**
	 * Enforce sorted classes.
	 *
	 * @see https://perfectionist.dev/rules/sort-classes
	 */
	'perfectionist/sort-classes'?: Linter.RuleEntry<PerfectionistSortClasses>
	/**
	 * Enforce sorted constructor parameters.
	 *
	 * @see https://perfectionist.dev/rules/sort-constructor-parameters
	 */
	'perfectionist/sort-constructor-parameters'?: Linter.RuleEntry<PerfectionistSortConstructorParameters>
	/**
	 * Enforce sorted decorators.
	 *
	 * @see https://perfectionist.dev/rules/sort-decorators
	 */
	'perfectionist/sort-decorators'?: Linter.RuleEntry<PerfectionistSortDecorators>
	/**
	 * Enforce sorted TypeScript enums.
	 *
	 * @see https://perfectionist.dev/rules/sort-enums
	 */
	'perfectionist/sort-enums'?: Linter.RuleEntry<PerfectionistSortEnums>
	/**
	 * Enforce sorted export attributes.
	 *
	 * @see https://perfectionist.dev/rules/sort-export-attributes
	 */
	'perfectionist/sort-export-attributes'?: Linter.RuleEntry<PerfectionistSortExportAttributes>
	/**
	 * Enforce sorted exports.
	 *
	 * @see https://perfectionist.dev/rules/sort-exports
	 */
	'perfectionist/sort-exports'?: Linter.RuleEntry<PerfectionistSortExports>
	/**
	 * Enforce sorted heritage clauses.
	 *
	 * @see https://perfectionist.dev/rules/sort-heritage-clauses
	 */
	'perfectionist/sort-heritage-clauses'?: Linter.RuleEntry<PerfectionistSortHeritageClauses>
	/**
	 * Enforce sorted import attributes.
	 *
	 * @see https://perfectionist.dev/rules/sort-import-attributes
	 */
	'perfectionist/sort-import-attributes'?: Linter.RuleEntry<PerfectionistSortImportAttributes>
	/**
	 * Enforce sorted imports.
	 *
	 * @see https://perfectionist.dev/rules/sort-imports
	 */
	'perfectionist/sort-imports'?: Linter.RuleEntry<PerfectionistSortImports>
	/**
	 * Enforce sorted interface properties.
	 *
	 * @see https://perfectionist.dev/rules/sort-interfaces
	 */
	'perfectionist/sort-interfaces'?: Linter.RuleEntry<PerfectionistSortInterfaces>
	/**
	 * Enforce sorted intersection types.
	 *
	 * @see https://perfectionist.dev/rules/sort-intersection-types
	 */
	'perfectionist/sort-intersection-types'?: Linter.RuleEntry<PerfectionistSortIntersectionTypes>
	/**
	 * Enforce sorted JSX props.
	 *
	 * @see https://perfectionist.dev/rules/sort-jsx-props
	 */
	'perfectionist/sort-jsx-props'?: Linter.RuleEntry<PerfectionistSortJsxProps>
	/**
	 * Enforce sorted Map elements.
	 *
	 * @see https://perfectionist.dev/rules/sort-maps
	 */
	'perfectionist/sort-maps'?: Linter.RuleEntry<PerfectionistSortMaps>
	/**
	 * Enforce sorted modules.
	 *
	 * @see https://perfectionist.dev/rules/sort-modules
	 */
	'perfectionist/sort-modules'?: Linter.RuleEntry<PerfectionistSortModules>
	/**
	 * Enforce sorted named exports.
	 *
	 * @see https://perfectionist.dev/rules/sort-named-exports
	 */
	'perfectionist/sort-named-exports'?: Linter.RuleEntry<PerfectionistSortNamedExports>
	/**
	 * Enforce sorted named imports.
	 *
	 * @see https://perfectionist.dev/rules/sort-named-imports
	 */
	'perfectionist/sort-named-imports'?: Linter.RuleEntry<PerfectionistSortNamedImports>
	/**
	 * Enforce sorted object types.
	 *
	 * @see https://perfectionist.dev/rules/sort-object-types
	 */
	'perfectionist/sort-object-types'?: Linter.RuleEntry<PerfectionistSortObjectTypes>
	/**
	 * Enforce sorted objects.
	 *
	 * @see https://perfectionist.dev/rules/sort-objects
	 */
	'perfectionist/sort-objects'?: Linter.RuleEntry<PerfectionistSortObjects>
	/**
	 * Enforce sorted sets.
	 *
	 * @see https://perfectionist.dev/rules/sort-sets
	 */
	'perfectionist/sort-sets'?: Linter.RuleEntry<PerfectionistSortSets>
	/**
	 * Enforce sorted switch cases.
	 *
	 * @see https://perfectionist.dev/rules/sort-switch-case
	 */
	'perfectionist/sort-switch-case'?: Linter.RuleEntry<PerfectionistSortSwitchCase>
	/**
	 * Enforce sorted union types.
	 *
	 * @see https://perfectionist.dev/rules/sort-union-types
	 */
	'perfectionist/sort-union-types'?: Linter.RuleEntry<PerfectionistSortUnionTypes>
	/**
	 * Enforce sorted variable declarations.
	 *
	 * @see https://perfectionist.dev/rules/sort-variable-declarations
	 */
	'perfectionist/sort-variable-declarations'?: Linter.RuleEntry<PerfectionistSortVariableDeclarations>
	/**
	 * Require using arrow functions for callbacks
	 *
	 * @see https://eslint.org/docs/latest/rules/prefer-arrow-callback
	 */
	'prefer-arrow-callback'?: Linter.RuleEntry<PreferArrowCallback>
	/**
	 * Require `const` declarations for variables that are never reassigned after
	 * declared
	 *
	 * @see https://eslint.org/docs/latest/rules/prefer-const
	 */
	'prefer-const'?: Linter.RuleEntry<PreferConst>
	/**
	 * Require destructuring from arrays and/or objects
	 *
	 * @see https://eslint.org/docs/latest/rules/prefer-destructuring
	 */
	'prefer-destructuring'?: Linter.RuleEntry<PreferDestructuring>
	/**
	 * Disallow the use of `Math.pow` in favor of the `**` operator
	 *
	 * @see https://eslint.org/docs/latest/rules/prefer-exponentiation-operator
	 */
	'prefer-exponentiation-operator'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using named capture group in regular expression
	 *
	 * @see https://eslint.org/docs/latest/rules/prefer-named-capture-group
	 */
	'prefer-named-capture-group'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `parseInt()` and `Number.parseInt()` in favor of binary, octal,
	 * and hexadecimal literals
	 *
	 * @see https://eslint.org/docs/latest/rules/prefer-numeric-literals
	 */
	'prefer-numeric-literals'?: Linter.RuleEntry<[]>
	/**
	 * Disallow use of `Object.prototype.hasOwnProperty.call()` and prefer use of
	 * `Object.hasOwn()`
	 *
	 * @see https://eslint.org/docs/latest/rules/prefer-object-has-own
	 */
	'prefer-object-has-own'?: Linter.RuleEntry<[]>
	/**
	 * Disallow using `Object.assign` with an object literal as the first argument
	 * and prefer the use of object spread instead
	 *
	 * @see https://eslint.org/docs/latest/rules/prefer-object-spread
	 */
	'prefer-object-spread'?: Linter.RuleEntry<[]>
	/**
	 * Require using Error objects as Promise rejection reasons
	 *
	 * @see https://eslint.org/docs/latest/rules/prefer-promise-reject-errors
	 */
	'prefer-promise-reject-errors'?: Linter.RuleEntry<PreferPromiseRejectErrors>
	/**
	 * Require `Reflect` methods where applicable
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/prefer-reflect
	 */
	'prefer-reflect'?: Linter.RuleEntry<PreferReflect>
	/**
	 * Disallow use of the `RegExp` constructor in favor of regular expression
	 * literals
	 *
	 * @see https://eslint.org/docs/latest/rules/prefer-regex-literals
	 */
	'prefer-regex-literals'?: Linter.RuleEntry<PreferRegexLiterals>
	/**
	 * Require rest parameters instead of `arguments`
	 *
	 * @see https://eslint.org/docs/latest/rules/prefer-rest-params
	 */
	'prefer-rest-params'?: Linter.RuleEntry<[]>
	/**
	 * Require spread operators instead of `.apply()`
	 *
	 * @see https://eslint.org/docs/latest/rules/prefer-spread
	 */
	'prefer-spread'?: Linter.RuleEntry<[]>
	/**
	 * Require template literals instead of string concatenation
	 *
	 * @see https://eslint.org/docs/latest/rules/prefer-template
	 */
	'prefer-template'?: Linter.RuleEntry<[]>
	/**
	 * Disallow losing originally caught error when re-throwing custom errors
	 *
	 * @see https://eslint.org/docs/latest/rules/preserve-caught-error
	 */
	'preserve-caught-error'?: Linter.RuleEntry<PreserveCaughtError>
	/**
	 * Require quotes around object literal property names
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/quote-props
	 */
	'quote-props'?: Linter.RuleEntry<QuoteProps>
	/**
	 * Enforce the consistent use of either backticks, double, or single quotes
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/quotes
	 */
	quotes?: Linter.RuleEntry<Quotes>
	/**
	 * Enforce the use of the radix argument when using `parseInt()`
	 *
	 * @see https://eslint.org/docs/latest/rules/radix
	 */
	radix?: Linter.RuleEntry<Radix>
	/**
	 * Disallows DOM elements from using 'dangerouslySetInnerHTML'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/dom-no-dangerously-set-innerhtml
	 */
	'react/dom-no-dangerously-set-innerhtml'?: Linter.RuleEntry<[]>
	/**
	 * Disallows DOM elements from using 'dangerouslySetInnerHTML' and 'children'
	 * at the same time.
	 *
	 * @see https://eslint-react.xyz/docs/rules/dom-no-dangerously-set-innerhtml-with-children
	 */
	'react/dom-no-dangerously-set-innerhtml-with-children'?: Linter.RuleEntry<[]>
	/**
	 * Disallows 'findDOMNode'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/dom-no-find-dom-node
	 */
	'react/dom-no-find-dom-node'?: Linter.RuleEntry<[]>
	/**
	 * Disallows 'flushSync'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/dom-no-flush-sync
	 */
	'react/dom-no-flush-sync'?: Linter.RuleEntry<[]>
	/**
	 * Replaces usage of 'ReactDOM.hydrate()' with 'hydrateRoot()'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/dom-no-hydrate
	 */
	'react/dom-no-hydrate'?: Linter.RuleEntry<[]>
	/**
	 * Enforces an explicit 'type' attribute for 'button' elements.
	 *
	 * @see https://eslint-react.xyz/docs/rules/dom-no-missing-button-type
	 */
	'react/dom-no-missing-button-type'?: Linter.RuleEntry<[]>
	/**
	 * Enforces an explicit 'sandbox' attribute for 'iframe' elements.
	 *
	 * @see https://eslint-react.xyz/docs/rules/dom-no-missing-iframe-sandbox
	 */
	'react/dom-no-missing-iframe-sandbox'?: Linter.RuleEntry<[]>
	/**
	 * Replaces usage of 'ReactDOM.render()' with 'createRoot(node).render()'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/dom-no-render
	 */
	'react/dom-no-render'?: Linter.RuleEntry<[]>
	/**
	 * Disallows the return value of 'ReactDOM.render'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/dom-no-render-return-value
	 */
	'react/dom-no-render-return-value'?: Linter.RuleEntry<[]>
	/**
	 * Disallows 'javascript:' URLs as attribute values.
	 *
	 * @see https://eslint-react.xyz/docs/rules/dom-no-script-url
	 */
	'react/dom-no-script-url'?: Linter.RuleEntry<[]>
	/**
	 * Disallows the use of string style prop in JSX. Use an object instead.
	 *
	 * @see https://eslint-react.xyz/docs/rules/dom-no-string-style-prop
	 */
	'react/dom-no-string-style-prop'?: Linter.RuleEntry<[]>
	/**
	 * Disallows unknown 'DOM' properties.
	 *
	 * @see https://eslint-react.xyz/docs/rules/dom-no-unknown-property
	 */
	'react/dom-no-unknown-property'?: Linter.RuleEntry<ReactDomNoUnknownProperty>
	/**
	 * Enforces that the 'sandbox' attribute for 'iframe' elements is not set to
	 * unsafe combinations.
	 *
	 * @see https://eslint-react.xyz/docs/rules/dom-no-unsafe-iframe-sandbox
	 */
	'react/dom-no-unsafe-iframe-sandbox'?: Linter.RuleEntry<[]>
	/**
	 * Disallows 'target="_blank"' without 'rel="noreferrer"'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/dom-no-unsafe-target-blank
	 */
	'react/dom-no-unsafe-target-blank'?: Linter.RuleEntry<ReactDomNoUnsafeTargetBlank>
	/**
	 * Replaces usage of 'useFormState' with 'useActionState'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/dom-no-use-form-state
	 */
	'react/dom-no-use-form-state'?: Linter.RuleEntry<[]>
	/**
	 * Disallows 'children' in void DOM elements.
	 *
	 * @see https://eslint-react.xyz/docs/rules/dom-no-void-elements-with-children
	 */
	'react/dom-no-void-elements-with-children'?: Linter.RuleEntry<[]>
	/**
	 * Validates usage of Error Boundaries instead of try/catch for errors in
	 * child components.
	 *
	 * @see https://eslint-react.xyz/docs/rules/error-boundaries
	 */
	'react/error-boundaries'?: Linter.RuleEntry<[]>
	/**
	 * Verifies the list of dependencies for Hooks like 'useEffect' and similar.
	 *
	 * @see https://github.com/react/react/issues/14920
	 */
	'react/exhaustive-deps'?: Linter.RuleEntry<ReactExhaustiveDeps>
	/**
	 * Validates against assignment/mutation of globals during render, part of
	 * ensuring that side effects must run outside of render.
	 *
	 * @see https://eslint-react.xyz/docs/rules/globals
	 */
	'react/globals'?: Linter.RuleEntry<[]>
	/**
	 * Validates against mutating props, state, and other immutable values,
	 * including through functions passed into frozen contexts such as JSX props,
	 * hook arguments, and hook return values.
	 *
	 * @see https://eslint-react.xyz/docs/rules/immutability
	 */
	'react/immutability'?: Linter.RuleEntry<[]>
	/**
	 * Disallows passing 'children' as a prop.
	 *
	 * @see https://eslint-react.xyz/docs/rules/jsx-no-children-prop
	 */
	'react/jsx-no-children-prop'?: Linter.RuleEntry<[]>
	/**
	 * Disallows passing 'children' as a prop when children are also passed as
	 * nested content.
	 *
	 * @see https://eslint-react.xyz/docs/rules/jsx-no-children-prop-with-children
	 */
	'react/jsx-no-children-prop-with-children'?: Linter.RuleEntry<[]>
	/**
	 * Prevents comment strings from being accidentally inserted into a JSX
	 * element's text nodes.
	 *
	 * @see https://eslint-react.xyz/docs/rules/jsx-no-comment-textnodes
	 */
	'react/jsx-no-comment-textnodes'?: Linter.RuleEntry<[]>
	/**
	 * Prevent patterns that cause deoptimization when using the automatic JSX
	 * runtime.
	 *
	 * @see https://eslint-react.xyz/docs/rules/jsx-no-key-after-spread
	 */
	'react/jsx-no-key-after-spread'?: Linter.RuleEntry<[]>
	/**
	 * Catches `$` before `{expr}` in JSX — typically from template literal
	 * `${expr}` being copy-pasted into JSX without removing the `$`. The `$`
	 * "leaks" into the rendered output.
	 *
	 * @see https://eslint-react.xyz/docs/rules/jsx-no-leaked-dollar
	 */
	'react/jsx-no-leaked-dollar'?: Linter.RuleEntry<[]>
	/**
	 * Catches `;` at the start of JSX text nodes — typically from accidentally
	 * placing a statement-ending `;` inside JSX. The `;` "leaks" into the
	 * rendered output.
	 *
	 * @see https://eslint-react.xyz/docs/rules/jsx-no-leaked-semicolon
	 */
	'react/jsx-no-leaked-semicolon'?: Linter.RuleEntry<[]>
	/**
	 * Disallow JSX namespace syntax, as React does not support them.
	 *
	 * @see https://eslint-react.xyz/docs/rules/jsx-no-namespace
	 */
	'react/jsx-no-namespace'?: Linter.RuleEntry<[]>
	/**
	 * Disallows useless fragment elements.
	 *
	 * @see https://eslint-react.xyz/docs/rules/jsx-no-useless-fragment
	 */
	'react/jsx-no-useless-fragment'?: Linter.RuleEntry<ReactJsxNoUselessFragment>
	/**
	 * Enforces identifier names assigned from `createContext` calls to be a valid
	 * component name with the suffix `Context`.
	 *
	 * @see https://eslint-react.xyz/docs/rules/naming-convention-context-name
	 */
	'react/naming-convention-context-name'?: Linter.RuleEntry<[]>
	/**
	 * Enforces identifier names assigned from 'useId' calls to be either 'id' or
	 * end with 'Id'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/naming-convention-id-name
	 */
	'react/naming-convention-id-name'?: Linter.RuleEntry<[]>
	/**
	 * Enforces identifier names assigned from 'useRef' calls to be either 'ref'
	 * or end with 'Ref'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/naming-convention-ref-name
	 */
	'react/naming-convention-ref-name'?: Linter.RuleEntry<[]>
	/**
	 * Disallows accessing 'this.state' inside 'setState' calls.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-access-state-in-setstate
	 */
	'react/no-access-state-in-setstate'?: Linter.RuleEntry<[]>
	/**
	 * Disallows using an item's index in the array as its key.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-array-index-key
	 */
	'react/no-array-index-key'?: Linter.RuleEntry<[]>
	/**
	 * Disallows the use of 'Children.count' from the 'react' package.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-children-count
	 */
	'react/no-children-count'?: Linter.RuleEntry<[]>
	/**
	 * Disallows the use of 'Children.forEach' from the 'react' package.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-children-for-each
	 */
	'react/no-children-for-each'?: Linter.RuleEntry<[]>
	/**
	 * Disallows the use of 'Children.map' from the 'react' package.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-children-map
	 */
	'react/no-children-map'?: Linter.RuleEntry<[]>
	/**
	 * Disallows the use of 'Children.only' from the 'react' package.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-children-only
	 */
	'react/no-children-only'?: Linter.RuleEntry<[]>
	/**
	 * Disallows the use of 'Children.toArray' from the 'react' package.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-children-to-array
	 */
	'react/no-children-to-array'?: Linter.RuleEntry<[]>
	/**
	 * Disallows class components except for error boundaries.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-class-component
	 */
	'react/no-class-component'?: Linter.RuleEntry<[]>
	/**
	 * Disallows 'cloneElement'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-clone-element
	 */
	'react/no-clone-element'?: Linter.RuleEntry<[]>
	/**
	 * Replaces usage of 'componentWillMount' with 'UNSAFE_componentWillMount'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-component-will-mount
	 */
	'react/no-component-will-mount'?: Linter.RuleEntry<[]>
	/**
	 * Replaces usage of 'componentWillReceiveProps' with
	 * 'UNSAFE_componentWillReceiveProps'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-component-will-receive-props
	 */
	'react/no-component-will-receive-props'?: Linter.RuleEntry<[]>
	/**
	 * Replaces usage of 'componentWillUpdate' with 'UNSAFE_componentWillUpdate'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-component-will-update
	 */
	'react/no-component-will-update'?: Linter.RuleEntry<[]>
	/**
	 * Replaces usage of '<Context.Provider>' with '<Context>'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-context-provider
	 */
	'react/no-context-provider'?: Linter.RuleEntry<[]>
	/**
	 * Disallows 'createRef' in function components and Hooks.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-create-ref
	 */
	'react/no-create-ref'?: Linter.RuleEntry<[]>
	/**
	 * Disallows direct mutation of 'this.state'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-direct-mutation-state
	 */
	'react/no-direct-mutation-state'?: Linter.RuleEntry<[]>
	/**
	 * Prevents duplicate 'key' props on sibling elements when rendering lists.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-duplicate-key
	 */
	'react/no-duplicate-key'?: Linter.RuleEntry<[]>
	/**
	 * Replaces usage of 'forwardRef' with passing 'ref' as a prop.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-forward-ref
	 */
	'react/no-forward-ref'?: Linter.RuleEntry<[]>
	/**
	 * Prevents implicitly passing the 'children' prop to components.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-implicit-children
	 */
	'react/no-implicit-children'?: Linter.RuleEntry<[]>
	/**
	 * Prevents implicitly passing the 'key' prop to components.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-implicit-key
	 */
	'react/no-implicit-key'?: Linter.RuleEntry<[]>
	/**
	 * Prevents implicitly passing the 'ref' prop to components.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-implicit-ref
	 */
	'react/no-implicit-ref'?: Linter.RuleEntry<[]>
	/**
	 * Prevents problematic leaked values from being rendered.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-leaked-conditional-rendering
	 */
	'react/no-leaked-conditional-rendering'?: Linter.RuleEntry<[]>
	/**
	 * Enforces that anonymous components wrapped in 'memo' or 'forwardRef' have a
	 * 'displayName' that can be used in DevTools.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-missing-component-display-name
	 */
	'react/no-missing-component-display-name'?: Linter.RuleEntry<[]>
	/**
	 * Enforces that all contexts have a 'displayName' that can be used in
	 * DevTools.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-missing-context-display-name
	 */
	'react/no-missing-context-display-name'?: Linter.RuleEntry<[]>
	/**
	 * Disallows missing 'key' on items in list rendering.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-missing-key
	 */
	'react/no-missing-key'?: Linter.RuleEntry<[]>
	/**
	 * Prevents incorrect usage of 'captureOwnerStack'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-misused-capture-owner-stack
	 */
	'react/no-misused-capture-owner-stack'?: Linter.RuleEntry<[]>
	/**
	 * Disallows nesting component definitions inside other components.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-nested-component-definitions
	 */
	'react/no-nested-component-definitions'?: Linter.RuleEntry<[]>
	/**
	 * Disallows declaring lazy components that wrap dynamic imports inside other
	 * components or hooks.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-nested-lazy-component-declarations
	 */
	'react/no-nested-lazy-component-declarations'?: Linter.RuleEntry<[]>
	/**
	 * Disallows calling 'this.setState' in 'componentDidMount' outside functions
	 * such as callbacks.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-set-state-in-component-did-mount
	 */
	'react/no-set-state-in-component-did-mount'?: Linter.RuleEntry<[]>
	/**
	 * Disallows calling 'this.setState' in 'componentDidUpdate' outside functions
	 * such as callbacks.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-set-state-in-component-did-update
	 */
	'react/no-set-state-in-component-did-update'?: Linter.RuleEntry<[]>
	/**
	 * Disallows calling 'this.setState' in 'componentWillUpdate' outside
	 * functions such as callbacks.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-set-state-in-component-will-update
	 */
	'react/no-set-state-in-component-will-update'?: Linter.RuleEntry<[]>
	/**
	 * Enforces that a function with the 'use' prefix uses at least one Hook
	 * inside it.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-unnecessary-use-prefix
	 */
	'react/no-unnecessary-use-prefix'?: Linter.RuleEntry<[]>
	/**
	 * Warns about the use of 'UNSAFE_componentWillMount' in class components.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-unsafe-component-will-mount
	 */
	'react/no-unsafe-component-will-mount'?: Linter.RuleEntry<[]>
	/**
	 * Warns about the use of 'UNSAFE_componentWillReceiveProps' in class
	 * components.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-unsafe-component-will-receive-props
	 */
	'react/no-unsafe-component-will-receive-props'?: Linter.RuleEntry<[]>
	/**
	 * Warns about the use of 'UNSAFE_componentWillUpdate' in class components.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-unsafe-component-will-update
	 */
	'react/no-unsafe-component-will-update'?: Linter.RuleEntry<[]>
	/**
	 * Prevents non-stable values (i.e., object literals) from being used as a
	 * value for 'Context.Provider' or the '<Context>' shorthand in React 19 and
	 * above.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-unstable-context-value
	 */
	'react/no-unstable-context-value'?: Linter.RuleEntry<[]>
	/**
	 * Prevents using referential-type values as default props in object
	 * destructuring.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-unstable-default-props
	 */
	'react/no-unstable-default-props'?: Linter.RuleEntry<ReactNoUnstableDefaultProps>
	/**
	 * Warns about unused class component methods and properties.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-unused-class-component-members
	 */
	'react/no-unused-class-component-members'?: Linter.RuleEntry<[]>
	/**
	 * Warns about component props that are defined but never used.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-unused-props
	 */
	'react/no-unused-props'?: Linter.RuleEntry<[]>
	/**
	 * Warns about state variables that are defined but never used.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-unused-state
	 */
	'react/no-unused-state'?: Linter.RuleEntry<[]>
	/**
	 * Replaces usage of 'useContext' with 'use'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-use-context
	 */
	'react/no-use-context'?: Linter.RuleEntry<[]>
	/**
	 * Validates that components and hooks are pure by checking that they do not
	 * call known-impure functions or construct known-impure objects during
	 * render.
	 *
	 * @see https://eslint-react.xyz/docs/rules/purity
	 */
	'react/purity'?: Linter.RuleEntry<[]>
	/**
	 * Validates correct usage of refs by checking that 'ref.current' is not read
	 * or written during render.
	 *
	 * @see https://eslint-react.xyz/docs/rules/refs
	 */
	'react/refs'?: Linter.RuleEntry<[]>
	/**
	 * Validates and transforms React Client/Server Function definitions.
	 *
	 * @see https://eslint-react.xyz/docs/rules/rsc-function-definition
	 */
	'react/rsc-function-definition'?: Linter.RuleEntry<[]>
	/**
	 * Enforces the Rules of Hooks.
	 *
	 * @see https://react.dev/reference/rules/rules-of-hooks
	 */
	'react/rules-of-hooks'?: Linter.RuleEntry<ReactRulesOfHooks>
	/**
	 * Validates against setting state synchronously in an effect, which can lead
	 * to re-renders that degrade performance.
	 *
	 * @see https://eslint-react.xyz/docs/rules/set-state-in-effect
	 */
	'react/set-state-in-effect'?: Linter.RuleEntry<[]>
	/**
	 * Validates against unconditionally setting state during render, which can
	 * trigger additional renders and potential infinite render loops.
	 *
	 * @see https://eslint-react.xyz/docs/rules/set-state-in-render
	 */
	'react/set-state-in-render'?: Linter.RuleEntry<[]>
	/**
	 * Validates that components are static, not recreated every render.
	 *
	 * @see https://eslint-react.xyz/docs/rules/static-components
	 */
	'react/static-components'?: Linter.RuleEntry<[]>
	/**
	 * Verifies the list of dependencies for Hooks like 'useEffect' and similar,
	 * with support for custom Hooks and stable Hook results.
	 *
	 * @see https://eslint-react.xyz/docs/rules/unstable-exhaustive-deps
	 */
	'react/unstable-exhaustive-deps'?: Linter.RuleEntry<ReactUnstableExhaustiveDeps>
	/**
	 * Validates against syntax that React Compiler does not support.
	 *
	 * @see https://eslint-react.xyz/docs/rules/unsupported-syntax
	 */
	'react/unsupported-syntax'?: Linter.RuleEntry<[]>
	/**
	 * Validates 'useMemo' usage: the result must be used and the callback must
	 * take no parameters, not be async or a generator, not reassign outer
	 * variables, and return a value.
	 *
	 * @see https://eslint-react.xyz/docs/rules/use-memo
	 */
	'react/use-memo'?: Linter.RuleEntry<[]>
	/**
	 * Enforces correct usage of 'useState', including destructuring, symmetric
	 * naming of the value and setter, and wrapping expensive initializers in a
	 * lazy initializer function.
	 *
	 * @see https://eslint-react.xyz/docs/rules/use-state
	 */
	'react/use-state'?: Linter.RuleEntry<ReactUseState>
	/**
	 * Enforces that every 'addEventListener' in a component or custom hook has a
	 * corresponding 'removeEventListener'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/web-api-no-leaked-event-listener
	 */
	'react/web-api-no-leaked-event-listener'?: Linter.RuleEntry<[]>
	/**
	 * Enforces that every 'fetch' in a component or custom hook has a
	 * corresponding 'AbortController' abort in the cleanup function.
	 *
	 * @see https://eslint-react.xyz/docs/rules/web-api-no-leaked-fetch
	 */
	'react/web-api-no-leaked-fetch'?: Linter.RuleEntry<[]>
	/**
	 * Enforces that every 'IntersectionObserver' created in a component or custom
	 * hook has a corresponding 'IntersectionObserver.disconnect()'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/web-api-no-leaked-intersection-observer
	 */
	'react/web-api-no-leaked-intersection-observer'?: Linter.RuleEntry<[]>
	/**
	 * Enforces that every 'setInterval' in a component or custom hook has a
	 * corresponding 'clearInterval'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/web-api-no-leaked-interval
	 */
	'react/web-api-no-leaked-interval'?: Linter.RuleEntry<[]>
	/**
	 * Enforces that every 'ResizeObserver' created in a component or custom hook
	 * has a corresponding 'ResizeObserver.disconnect()'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/web-api-no-leaked-resize-observer
	 */
	'react/web-api-no-leaked-resize-observer'?: Linter.RuleEntry<[]>
	/**
	 * Enforces that every 'setTimeout' in a component or custom hook has a
	 * corresponding 'clearTimeout'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/web-api-no-leaked-timeout
	 */
	'react/web-api-no-leaked-timeout'?: Linter.RuleEntry<[]>
	/**
	 * Validates usage of Error Boundaries instead of try/catch for errors in
	 * child components.
	 *
	 * @see https://eslint-react.xyz/docs/rules/error-boundaries
	 */
	'react/x-error-boundaries'?: Linter.RuleEntry<[]>
	/**
	 * Verifies the list of dependencies for Hooks like 'useEffect' and similar.
	 *
	 * @see https://github.com/react/react/issues/14920
	 */
	'react/x-exhaustive-deps'?: Linter.RuleEntry<ReactXExhaustiveDeps>
	/**
	 * Validates against assignment/mutation of globals during render, part of
	 * ensuring that side effects must run outside of render.
	 *
	 * @see https://eslint-react.xyz/docs/rules/globals
	 */
	'react/x-globals'?: Linter.RuleEntry<[]>
	/**
	 * Validates against mutating props, state, and other immutable values,
	 * including through functions passed into frozen contexts such as JSX props,
	 * hook arguments, and hook return values.
	 *
	 * @see https://eslint-react.xyz/docs/rules/immutability
	 */
	'react/x-immutability'?: Linter.RuleEntry<[]>
	/**
	 * Disallows accessing 'this.state' inside 'setState' calls.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-access-state-in-setstate
	 */
	'react/x-no-access-state-in-setstate'?: Linter.RuleEntry<[]>
	/**
	 * Disallows using an item's index in the array as its key.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-array-index-key
	 */
	'react/x-no-array-index-key'?: Linter.RuleEntry<[]>
	/**
	 * Disallows the use of 'Children.count' from the 'react' package.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-children-count
	 */
	'react/x-no-children-count'?: Linter.RuleEntry<[]>
	/**
	 * Disallows the use of 'Children.forEach' from the 'react' package.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-children-for-each
	 */
	'react/x-no-children-for-each'?: Linter.RuleEntry<[]>
	/**
	 * Disallows the use of 'Children.map' from the 'react' package.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-children-map
	 */
	'react/x-no-children-map'?: Linter.RuleEntry<[]>
	/**
	 * Disallows the use of 'Children.only' from the 'react' package.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-children-only
	 */
	'react/x-no-children-only'?: Linter.RuleEntry<[]>
	/**
	 * Disallows the use of 'Children.toArray' from the 'react' package.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-children-to-array
	 */
	'react/x-no-children-to-array'?: Linter.RuleEntry<[]>
	/**
	 * Disallows class components except for error boundaries.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-class-component
	 */
	'react/x-no-class-component'?: Linter.RuleEntry<[]>
	/**
	 * Disallows 'cloneElement'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-clone-element
	 */
	'react/x-no-clone-element'?: Linter.RuleEntry<[]>
	/**
	 * Replaces usage of 'componentWillMount' with 'UNSAFE_componentWillMount'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-component-will-mount
	 */
	'react/x-no-component-will-mount'?: Linter.RuleEntry<[]>
	/**
	 * Replaces usage of 'componentWillReceiveProps' with
	 * 'UNSAFE_componentWillReceiveProps'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-component-will-receive-props
	 */
	'react/x-no-component-will-receive-props'?: Linter.RuleEntry<[]>
	/**
	 * Replaces usage of 'componentWillUpdate' with 'UNSAFE_componentWillUpdate'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-component-will-update
	 */
	'react/x-no-component-will-update'?: Linter.RuleEntry<[]>
	/**
	 * Replaces usage of '<Context.Provider>' with '<Context>'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-context-provider
	 */
	'react/x-no-context-provider'?: Linter.RuleEntry<[]>
	/**
	 * Disallows 'createRef' in function components and Hooks.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-create-ref
	 */
	'react/x-no-create-ref'?: Linter.RuleEntry<[]>
	/**
	 * Disallows direct mutation of 'this.state'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-direct-mutation-state
	 */
	'react/x-no-direct-mutation-state'?: Linter.RuleEntry<[]>
	/**
	 * Prevents duplicate 'key' props on sibling elements when rendering lists.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-duplicate-key
	 */
	'react/x-no-duplicate-key'?: Linter.RuleEntry<[]>
	/**
	 * Replaces usage of 'forwardRef' with passing 'ref' as a prop.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-forward-ref
	 */
	'react/x-no-forward-ref'?: Linter.RuleEntry<[]>
	/**
	 * Prevents implicitly passing the 'children' prop to components.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-implicit-children
	 */
	'react/x-no-implicit-children'?: Linter.RuleEntry<[]>
	/**
	 * Prevents implicitly passing the 'key' prop to components.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-implicit-key
	 */
	'react/x-no-implicit-key'?: Linter.RuleEntry<[]>
	/**
	 * Prevents implicitly passing the 'ref' prop to components.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-implicit-ref
	 */
	'react/x-no-implicit-ref'?: Linter.RuleEntry<[]>
	/**
	 * Prevents problematic leaked values from being rendered.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-leaked-conditional-rendering
	 */
	'react/x-no-leaked-conditional-rendering'?: Linter.RuleEntry<[]>
	/**
	 * Enforces that anonymous components wrapped in 'memo' or 'forwardRef' have a
	 * 'displayName' that can be used in DevTools.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-missing-component-display-name
	 */
	'react/x-no-missing-component-display-name'?: Linter.RuleEntry<[]>
	/**
	 * Enforces that all contexts have a 'displayName' that can be used in
	 * DevTools.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-missing-context-display-name
	 */
	'react/x-no-missing-context-display-name'?: Linter.RuleEntry<[]>
	/**
	 * Disallows missing 'key' on items in list rendering.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-missing-key
	 */
	'react/x-no-missing-key'?: Linter.RuleEntry<[]>
	/**
	 * Prevents incorrect usage of 'captureOwnerStack'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-misused-capture-owner-stack
	 */
	'react/x-no-misused-capture-owner-stack'?: Linter.RuleEntry<[]>
	/**
	 * Disallows nesting component definitions inside other components.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-nested-component-definitions
	 */
	'react/x-no-nested-component-definitions'?: Linter.RuleEntry<[]>
	/**
	 * Disallows declaring lazy components that wrap dynamic imports inside other
	 * components or hooks.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-nested-lazy-component-declarations
	 */
	'react/x-no-nested-lazy-component-declarations'?: Linter.RuleEntry<[]>
	/**
	 * Disallows calling 'this.setState' in 'componentDidMount' outside functions
	 * such as callbacks.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-set-state-in-component-did-mount
	 */
	'react/x-no-set-state-in-component-did-mount'?: Linter.RuleEntry<[]>
	/**
	 * Disallows calling 'this.setState' in 'componentDidUpdate' outside functions
	 * such as callbacks.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-set-state-in-component-did-update
	 */
	'react/x-no-set-state-in-component-did-update'?: Linter.RuleEntry<[]>
	/**
	 * Disallows calling 'this.setState' in 'componentWillUpdate' outside
	 * functions such as callbacks.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-set-state-in-component-will-update
	 */
	'react/x-no-set-state-in-component-will-update'?: Linter.RuleEntry<[]>
	/**
	 * Enforces that a function with the 'use' prefix uses at least one Hook
	 * inside it.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-unnecessary-use-prefix
	 */
	'react/x-no-unnecessary-use-prefix'?: Linter.RuleEntry<[]>
	/**
	 * Warns about the use of 'UNSAFE_componentWillMount' in class components.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-unsafe-component-will-mount
	 */
	'react/x-no-unsafe-component-will-mount'?: Linter.RuleEntry<[]>
	/**
	 * Warns about the use of 'UNSAFE_componentWillReceiveProps' in class
	 * components.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-unsafe-component-will-receive-props
	 */
	'react/x-no-unsafe-component-will-receive-props'?: Linter.RuleEntry<[]>
	/**
	 * Warns about the use of 'UNSAFE_componentWillUpdate' in class components.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-unsafe-component-will-update
	 */
	'react/x-no-unsafe-component-will-update'?: Linter.RuleEntry<[]>
	/**
	 * Prevents non-stable values (i.e., object literals) from being used as a
	 * value for 'Context.Provider' or the '<Context>' shorthand in React 19 and
	 * above.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-unstable-context-value
	 */
	'react/x-no-unstable-context-value'?: Linter.RuleEntry<[]>
	/**
	 * Prevents using referential-type values as default props in object
	 * destructuring.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-unstable-default-props
	 */
	'react/x-no-unstable-default-props'?: Linter.RuleEntry<ReactXNoUnstableDefaultProps>
	/**
	 * Warns about unused class component methods and properties.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-unused-class-component-members
	 */
	'react/x-no-unused-class-component-members'?: Linter.RuleEntry<[]>
	/**
	 * Warns about component props that are defined but never used.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-unused-props
	 */
	'react/x-no-unused-props'?: Linter.RuleEntry<[]>
	/**
	 * Warns about state variables that are defined but never used.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-unused-state
	 */
	'react/x-no-unused-state'?: Linter.RuleEntry<[]>
	/**
	 * Replaces usage of 'useContext' with 'use'.
	 *
	 * @see https://eslint-react.xyz/docs/rules/no-use-context
	 */
	'react/x-no-use-context'?: Linter.RuleEntry<[]>
	/**
	 * Validates that components and hooks are pure by checking that they do not
	 * call known-impure functions or construct known-impure objects during
	 * render.
	 *
	 * @see https://eslint-react.xyz/docs/rules/purity
	 */
	'react/x-purity'?: Linter.RuleEntry<[]>
	/**
	 * Validates correct usage of refs by checking that 'ref.current' is not read
	 * or written during render.
	 *
	 * @see https://eslint-react.xyz/docs/rules/refs
	 */
	'react/x-refs'?: Linter.RuleEntry<[]>
	/**
	 * Enforces the Rules of Hooks.
	 *
	 * @see https://react.dev/reference/rules/rules-of-hooks
	 */
	'react/x-rules-of-hooks'?: Linter.RuleEntry<ReactXRulesOfHooks>
	/**
	 * Validates against setting state synchronously in an effect, which can lead
	 * to re-renders that degrade performance.
	 *
	 * @see https://eslint-react.xyz/docs/rules/set-state-in-effect
	 */
	'react/x-set-state-in-effect'?: Linter.RuleEntry<[]>
	/**
	 * Validates against unconditionally setting state during render, which can
	 * trigger additional renders and potential infinite render loops.
	 *
	 * @see https://eslint-react.xyz/docs/rules/set-state-in-render
	 */
	'react/x-set-state-in-render'?: Linter.RuleEntry<[]>
	/**
	 * Validates that components are static, not recreated every render.
	 *
	 * @see https://eslint-react.xyz/docs/rules/static-components
	 */
	'react/x-static-components'?: Linter.RuleEntry<[]>
	/**
	 * Validates against syntax that React Compiler does not support.
	 *
	 * @see https://eslint-react.xyz/docs/rules/unsupported-syntax
	 */
	'react/x-unsupported-syntax'?: Linter.RuleEntry<[]>
	/**
	 * Validates 'useMemo' usage: the result must be used and the callback must
	 * take no parameters, not be async or a generator, not reassign outer
	 * variables, and return a value.
	 *
	 * @see https://eslint-react.xyz/docs/rules/use-memo
	 */
	'react/x-use-memo'?: Linter.RuleEntry<[]>
	/**
	 * Enforces correct usage of 'useState', including destructuring, symmetric
	 * naming of the value and setter, and wrapping expensive initializers in a
	 * lazy initializer function.
	 *
	 * @see https://eslint-react.xyz/docs/rules/use-state
	 */
	'react/x-use-state'?: Linter.RuleEntry<ReactXUseState>
	/**
	 * Disallow confusing quantifiers
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/confusing-quantifier.html
	 */
	'regexp/confusing-quantifier'?: Linter.RuleEntry<[]>
	/**
	 * Enforce consistent escaping of control characters
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/control-character-escape.html
	 */
	'regexp/control-character-escape'?: Linter.RuleEntry<[]>
	/**
	 * Enforce single grapheme in string literal
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/grapheme-string-literal.html
	 */
	'regexp/grapheme-string-literal'?: Linter.RuleEntry<[]>
	/**
	 * Enforce consistent usage of hexadecimal escape
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/hexadecimal-escape.html
	 */
	'regexp/hexadecimal-escape'?: Linter.RuleEntry<RegexpHexadecimalEscape>
	/**
	 * Enforce into your favorite case
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/letter-case.html
	 */
	'regexp/letter-case'?: Linter.RuleEntry<RegexpLetterCase>
	/**
	 * Enforce match any character style
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/match-any.html
	 */
	'regexp/match-any'?: Linter.RuleEntry<RegexpMatchAny>
	/**
	 * Enforce use of escapes on negation
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/negation.html
	 */
	'regexp/negation'?: Linter.RuleEntry<[]>
	/**
	 * Disallow elements that contradict assertions
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-contradiction-with-assertion.html
	 */
	'regexp/no-contradiction-with-assertion'?: Linter.RuleEntry<[]>
	/**
	 * Disallow control characters
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-control-character.html
	 */
	'regexp/no-control-character'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate characters in the RegExp character class
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-dupe-characters-character-class.html
	 */
	'regexp/no-dupe-characters-character-class'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate disjunctions
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-dupe-disjunctions.html
	 */
	'regexp/no-dupe-disjunctions'?: Linter.RuleEntry<RegexpNoDupeDisjunctions>
	/**
	 * Disallow alternatives without elements
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-empty-alternative.html
	 */
	'regexp/no-empty-alternative'?: Linter.RuleEntry<[]>
	/**
	 * Disallow capturing group that captures empty.
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-empty-capturing-group.html
	 */
	'regexp/no-empty-capturing-group'?: Linter.RuleEntry<[]>
	/**
	 * Disallow character classes that match no characters
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-empty-character-class.html
	 */
	'regexp/no-empty-character-class'?: Linter.RuleEntry<[]>
	/**
	 * Disallow empty group
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-empty-group.html
	 */
	'regexp/no-empty-group'?: Linter.RuleEntry<[]>
	/**
	 * Disallow empty lookahead assertion or empty lookbehind assertion
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-empty-lookarounds-assertion.html
	 */
	'regexp/no-empty-lookarounds-assertion'?: Linter.RuleEntry<[]>
	/**
	 * Disallow empty string literals in character classes
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-empty-string-literal.html
	 */
	'regexp/no-empty-string-literal'?: Linter.RuleEntry<[]>
	/**
	 * Disallow escape backspace (`[\b]`)
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-escape-backspace.html
	 */
	'regexp/no-escape-backspace'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary nested lookaround assertions
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-extra-lookaround-assertions.html
	 */
	'regexp/no-extra-lookaround-assertions'?: Linter.RuleEntry<[]>
	/**
	 * Disallow invalid regular expression strings in `RegExp` constructors
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-invalid-regexp.html
	 */
	'regexp/no-invalid-regexp'?: Linter.RuleEntry<[]>
	/**
	 * Disallow invisible raw character
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-invisible-character.html
	 */
	'regexp/no-invisible-character'?: Linter.RuleEntry<[]>
	/**
	 * Disallow lazy quantifiers at the end of an expression
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-lazy-ends.html
	 */
	'regexp/no-lazy-ends'?: Linter.RuleEntry<RegexpNoLazyEnds>
	/**
	 * Disallow legacy RegExp features
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-legacy-features.html
	 */
	'regexp/no-legacy-features'?: Linter.RuleEntry<RegexpNoLegacyFeatures>
	/**
	 * Disallow capturing groups that do not behave as one would expect
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-misleading-capturing-group.html
	 */
	'regexp/no-misleading-capturing-group'?: Linter.RuleEntry<RegexpNoMisleadingCapturingGroup>
	/**
	 * Disallow multi-code-point characters in character classes and quantifiers
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-misleading-unicode-character.html
	 */
	'regexp/no-misleading-unicode-character'?: Linter.RuleEntry<RegexpNoMisleadingUnicodeCharacter>
	/**
	 * Disallow missing `g` flag in patterns used in `String#matchAll` and
	 * `String#replaceAll`
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-missing-g-flag.html
	 */
	'regexp/no-missing-g-flag'?: Linter.RuleEntry<RegexpNoMissingGFlag>
	/**
	 * Disallow non-standard flags
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-non-standard-flag.html
	 */
	'regexp/no-non-standard-flag'?: Linter.RuleEntry<[]>
	/**
	 * Disallow obscure character ranges
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-obscure-range.html
	 */
	'regexp/no-obscure-range'?: Linter.RuleEntry<RegexpNoObscureRange>
	/**
	 * Disallow octal escape sequence
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-octal.html
	 */
	'regexp/no-octal'?: Linter.RuleEntry<[]>
	/**
	 * Disallow optional assertions
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-optional-assertion.html
	 */
	'regexp/no-optional-assertion'?: Linter.RuleEntry<[]>
	/**
	 * Disallow backreferences that reference a group that might not be matched
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-potentially-useless-backreference.html
	 */
	'regexp/no-potentially-useless-backreference'?: Linter.RuleEntry<[]>
	/**
	 * Disallow standalone backslashes (`\`)
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-standalone-backslash.html
	 */
	'regexp/no-standalone-backslash'?: Linter.RuleEntry<[]>
	/**
	 * Disallow exponential and polynomial backtracking
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-super-linear-backtracking.html
	 */
	'regexp/no-super-linear-backtracking'?: Linter.RuleEntry<RegexpNoSuperLinearBacktracking>
	/**
	 * Disallow quantifiers that cause quadratic moves
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-super-linear-move.html
	 */
	'regexp/no-super-linear-move'?: Linter.RuleEntry<RegexpNoSuperLinearMove>
	/**
	 * Disallow trivially nested assertions
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-trivially-nested-assertion.html
	 */
	'regexp/no-trivially-nested-assertion'?: Linter.RuleEntry<[]>
	/**
	 * Disallow nested quantifiers that can be rewritten as one quantifier
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-trivially-nested-quantifier.html
	 */
	'regexp/no-trivially-nested-quantifier'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unused capturing group
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-unused-capturing-group.html
	 */
	'regexp/no-unused-capturing-group'?: Linter.RuleEntry<RegexpNoUnusedCapturingGroup>
	/**
	 * Disallow assertions that are known to always accept (or reject)
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-assertions.html
	 */
	'regexp/no-useless-assertions'?: Linter.RuleEntry<[]>
	/**
	 * Disallow useless backreferences in regular expressions
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-backreference.html
	 */
	'regexp/no-useless-backreference'?: Linter.RuleEntry<[]>
	/**
	 * Disallow character class with one character
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-character-class.html
	 */
	'regexp/no-useless-character-class'?: Linter.RuleEntry<RegexpNoUselessCharacterClass>
	/**
	 * Disallow useless `$` replacements in replacement string
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-dollar-replacements.html
	 */
	'regexp/no-useless-dollar-replacements'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary escape characters in RegExp
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-escape.html
	 */
	'regexp/no-useless-escape'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary regex flags
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-flag.html
	 */
	'regexp/no-useless-flag'?: Linter.RuleEntry<RegexpNoUselessFlag>
	/**
	 * Disallow unnecessarily non-greedy quantifiers
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-lazy.html
	 */
	'regexp/no-useless-lazy'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary non-capturing group
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-non-capturing-group.html
	 */
	'regexp/no-useless-non-capturing-group'?: Linter.RuleEntry<RegexpNoUselessNonCapturingGroup>
	/**
	 * Disallow quantifiers that can be removed
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-quantifier.html
	 */
	'regexp/no-useless-quantifier'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary character ranges
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-range.html
	 */
	'regexp/no-useless-range'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary elements in expression character classes
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-set-operand.html
	 */
	'regexp/no-useless-set-operand'?: Linter.RuleEntry<[]>
	/**
	 * Disallow string disjunction of single characters in `\q{...}`
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-string-literal.html
	 */
	'regexp/no-useless-string-literal'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary `{n,m}` quantifier
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-two-nums-quantifier.html
	 */
	'regexp/no-useless-two-nums-quantifier'?: Linter.RuleEntry<[]>
	/**
	 * Disallow quantifiers with a maximum of zero
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-zero-quantifier.html
	 */
	'regexp/no-zero-quantifier'?: Linter.RuleEntry<[]>
	/**
	 * Disallow the alternatives of lookarounds that end with a non-constant
	 * quantifier
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/optimal-lookaround-quantifier.html
	 */
	'regexp/optimal-lookaround-quantifier'?: Linter.RuleEntry<[]>
	/**
	 * Require optimal quantifiers for concatenated quantifiers
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/optimal-quantifier-concatenation.html
	 */
	'regexp/optimal-quantifier-concatenation'?: Linter.RuleEntry<RegexpOptimalQuantifierConcatenation>
	/**
	 * Enforce using character class
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-character-class.html
	 */
	'regexp/prefer-character-class'?: Linter.RuleEntry<RegexpPreferCharacterClass>
	/**
	 * Enforce using `\d`
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-d.html
	 */
	'regexp/prefer-d'?: Linter.RuleEntry<RegexpPreferD>
	/**
	 * Enforces escape of replacement `$` character (`$$`).
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-escape-replacement-dollar-char.html
	 */
	'regexp/prefer-escape-replacement-dollar-char'?: Linter.RuleEntry<[]>
	/**
	 * Prefer lookarounds over capturing group that do not replace
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-lookaround.html
	 */
	'regexp/prefer-lookaround'?: Linter.RuleEntry<RegexpPreferLookaround>
	/**
	 * Enforce using named backreferences
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-named-backreference.html
	 */
	'regexp/prefer-named-backreference'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using named capture groups
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-named-capture-group.html
	 */
	'regexp/prefer-named-capture-group'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using named replacement
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-named-replacement.html
	 */
	'regexp/prefer-named-replacement'?: Linter.RuleEntry<RegexpPreferNamedReplacement>
	/**
	 * Enforce using `+` quantifier
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-plus-quantifier.html
	 */
	'regexp/prefer-plus-quantifier'?: Linter.RuleEntry<[]>
	/**
	 * Prefer predefined assertion over equivalent lookarounds
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-predefined-assertion.html
	 */
	'regexp/prefer-predefined-assertion'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using quantifier
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-quantifier.html
	 */
	'regexp/prefer-quantifier'?: Linter.RuleEntry<RegexpPreferQuantifier>
	/**
	 * Enforce using `?` quantifier
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-question-quantifier.html
	 */
	'regexp/prefer-question-quantifier'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using character class range
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-range.html
	 */
	'regexp/prefer-range'?: Linter.RuleEntry<RegexpPreferRange>
	/**
	 * Enforce that `RegExp#exec` is used instead of `String#match` if no global
	 * flag is provided
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-regexp-exec.html
	 */
	'regexp/prefer-regexp-exec'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that `RegExp#test` is used instead of `String#match` and
	 * `RegExp#exec`
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-regexp-test.html
	 */
	'regexp/prefer-regexp-test'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using result array `groups`
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-result-array-groups.html
	 */
	'regexp/prefer-result-array-groups'?: Linter.RuleEntry<RegexpPreferResultArrayGroups>
	/**
	 * Prefer character class set operations instead of lookarounds
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-set-operation.html
	 */
	'regexp/prefer-set-operation'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using `*` quantifier
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-star-quantifier.html
	 */
	'regexp/prefer-star-quantifier'?: Linter.RuleEntry<[]>
	/**
	 * Enforce use of unicode codepoint escapes
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-unicode-codepoint-escapes.html
	 */
	'regexp/prefer-unicode-codepoint-escapes'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using `\w`
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-w.html
	 */
	'regexp/prefer-w'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of the `u` flag
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/require-unicode-regexp.html
	 */
	'regexp/require-unicode-regexp'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of the `v` flag
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/require-unicode-sets-regexp.html
	 */
	'regexp/require-unicode-sets-regexp'?: Linter.RuleEntry<[]>
	/**
	 * Require simplify set operations
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/simplify-set-operations.html
	 */
	'regexp/simplify-set-operations'?: Linter.RuleEntry<[]>
	/**
	 * Sort alternatives if order doesn't matter
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/sort-alternatives.html
	 */
	'regexp/sort-alternatives'?: Linter.RuleEntry<[]>
	/**
	 * Enforces elements order in character class
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/sort-character-class-elements.html
	 */
	'regexp/sort-character-class-elements'?: Linter.RuleEntry<RegexpSortCharacterClassElements>
	/**
	 * Require regex flags to be sorted
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/sort-flags.html
	 */
	'regexp/sort-flags'?: Linter.RuleEntry<[]>
	/**
	 * Disallow not strictly valid regular expressions
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/strict.html
	 */
	'regexp/strict'?: Linter.RuleEntry<[]>
	/**
	 * Enforce consistent usage of unicode escape or unicode codepoint escape
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/unicode-escape.html
	 */
	'regexp/unicode-escape'?: Linter.RuleEntry<RegexpUnicodeEscape>
	/**
	 * Enforce consistent naming of unicode properties
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/unicode-property.html
	 */
	'regexp/unicode-property'?: Linter.RuleEntry<RegexpUnicodeProperty>
	/**
	 * Use the `i` flag if it simplifies the pattern
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/use-ignore-case.html
	 */
	'regexp/use-ignore-case'?: Linter.RuleEntry<[]>
	/**
	 * Disallow assignments that can lead to race conditions due to usage of
	 * `await` or `yield`
	 *
	 * @see https://eslint.org/docs/latest/rules/require-atomic-updates
	 */
	'require-atomic-updates'?: Linter.RuleEntry<RequireAtomicUpdates>
	/**
	 * Disallow async functions which have no `await` expression
	 *
	 * @see https://eslint.org/docs/latest/rules/require-await
	 */
	'require-await'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of `u` or `v` flag on regular expressions
	 *
	 * @see https://eslint.org/docs/latest/rules/require-unicode-regexp
	 */
	'require-unicode-regexp'?: Linter.RuleEntry<RequireUnicodeRegexp>
	/**
	 * Require generator functions to contain `yield`
	 *
	 * @see https://eslint.org/docs/latest/rules/require-yield
	 */
	'require-yield'?: Linter.RuleEntry<[]>
	/**
	 * Enforce spacing between rest and spread operators and their expressions
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/rest-spread-spacing
	 */
	'rest-spread-spacing'?: Linter.RuleEntry<RestSpreadSpacing>
	/**
	 * Require or disallow semicolons instead of ASI
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/semi
	 */
	semi?: Linter.RuleEntry<Semi>
	/**
	 * Enforce consistent spacing before and after semicolons
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/semi-spacing
	 */
	'semi-spacing'?: Linter.RuleEntry<SemiSpacing>
	/**
	 * Enforce location of semicolons
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/semi-style
	 */
	'semi-style'?: Linter.RuleEntry<SemiStyle>
	/**
	 * Enforce sorted `import` declarations within modules
	 *
	 * @see https://eslint.org/docs/latest/rules/sort-imports
	 */
	'sort-imports'?: Linter.RuleEntry<SortImports>
	/**
	 * Require object keys to be sorted
	 *
	 * @see https://eslint.org/docs/latest/rules/sort-keys
	 */
	'sort-keys'?: Linter.RuleEntry<SortKeys>
	/**
	 * Require variables within the same declaration block to be sorted
	 *
	 * @see https://eslint.org/docs/latest/rules/sort-vars
	 */
	'sort-vars'?: Linter.RuleEntry<SortVars>
	/**
	 * Enforce consistent spacing before blocks
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/space-before-blocks
	 */
	'space-before-blocks'?: Linter.RuleEntry<SpaceBeforeBlocks>
	/**
	 * Enforce consistent spacing before `function` definition opening parenthesis
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/space-before-function-paren
	 */
	'space-before-function-paren'?: Linter.RuleEntry<SpaceBeforeFunctionParen>
	/**
	 * Enforce consistent spacing inside parentheses
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/space-in-parens
	 */
	'space-in-parens'?: Linter.RuleEntry<SpaceInParens>
	/**
	 * Require spacing around infix operators
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/space-infix-ops
	 */
	'space-infix-ops'?: Linter.RuleEntry<SpaceInfixOps>
	/**
	 * Enforce consistent spacing before or after unary operators
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/space-unary-ops
	 */
	'space-unary-ops'?: Linter.RuleEntry<SpaceUnaryOps>
	/**
	 * Enforce consistent spacing after the `//` or `/*` in a comment
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/spaced-comment
	 */
	'spaced-comment'?: Linter.RuleEntry<SpacedComment>
	/**
	 * Require or disallow strict mode directives
	 *
	 * @see https://eslint.org/docs/latest/rules/strict
	 */
	strict?: Linter.RuleEntry<Strict>
	/**
	 * Enforce linebreaks after opening and before closing array brackets
	 *
	 * @deprecated
	 * @see https://eslint.style/rules/array-bracket-newline
	 */
	'stylistic/array-bracket-newline'?: Linter.RuleEntry<StylisticArrayBracketNewline>
	/**
	 * Enforce consistent spacing inside array brackets
	 *
	 * @deprecated
	 * @see https://eslint.style/rules/array-bracket-spacing
	 */
	'stylistic/array-bracket-spacing'?: Linter.RuleEntry<StylisticArrayBracketSpacing>
	/**
	 * Enforce line breaks after each array element
	 *
	 * @deprecated
	 * @see https://eslint.style/rules/array-element-newline
	 */
	'stylistic/array-element-newline'?: Linter.RuleEntry<StylisticArrayElementNewline>
	/**
	 * Require parentheses around arrow function arguments
	 *
	 * @see https://eslint.style/rules/arrow-parens
	 */
	'stylistic/arrow-parens'?: Linter.RuleEntry<StylisticArrowParens>
	/**
	 * Enforce consistent spacing before and after the arrow in arrow functions
	 *
	 * @see https://eslint.style/rules/arrow-spacing
	 */
	'stylistic/arrow-spacing'?: Linter.RuleEntry<StylisticArrowSpacing>
	/**
	 * Disallow or enforce spaces inside of blocks after opening block and before
	 * closing block
	 *
	 * @see https://eslint.style/rules/block-spacing
	 */
	'stylistic/block-spacing'?: Linter.RuleEntry<StylisticBlockSpacing>
	/**
	 * Enforce consistent brace style for blocks
	 *
	 * @see https://eslint.style/rules/brace-style
	 */
	'stylistic/brace-style'?: Linter.RuleEntry<StylisticBraceStyle>
	/**
	 * Require or disallow trailing commas
	 *
	 * @see https://eslint.style/rules/comma-dangle
	 */
	'stylistic/comma-dangle'?: Linter.RuleEntry<StylisticCommaDangle>
	/**
	 * Enforce consistent spacing before and after commas
	 *
	 * @see https://eslint.style/rules/comma-spacing
	 */
	'stylistic/comma-spacing'?: Linter.RuleEntry<StylisticCommaSpacing>
	/**
	 * Enforce consistent comma style
	 *
	 * @see https://eslint.style/rules/comma-style
	 */
	'stylistic/comma-style'?: Linter.RuleEntry<StylisticCommaStyle>
	/**
	 * Enforce consistent spacing inside computed property brackets
	 *
	 * @see https://eslint.style/rules/computed-property-spacing
	 */
	'stylistic/computed-property-spacing'?: Linter.RuleEntry<StylisticComputedPropertySpacing>
	/**
	 * Enforce consistent line breaks after opening and before closing braces
	 *
	 * @see https://eslint.style/rules/curly-newline
	 */
	'stylistic/curly-newline'?: Linter.RuleEntry<StylisticCurlyNewline>
	/**
	 * Enforce consistent newlines before and after dots
	 *
	 * @see https://eslint.style/rules/dot-location
	 */
	'stylistic/dot-location'?: Linter.RuleEntry<StylisticDotLocation>
	/**
	 * Require or disallow newline at the end of files
	 *
	 * @see https://eslint.style/rules/eol-last
	 */
	'stylistic/eol-last'?: Linter.RuleEntry<StylisticEolLast>
	/**
	 * Enforce consistent line break styles for JSX props
	 *
	 * @see https://eslint.style/rules/jsx-props-style
	 */
	'stylistic/exp-jsx-props-style'?: Linter.RuleEntry<StylisticExpJsxPropsStyle>
	/**
	 * Enforce line breaks between arguments of a function call
	 *
	 * @deprecated
	 * @see https://eslint.style/rules/function-call-argument-newline
	 */
	'stylistic/function-call-argument-newline'?: Linter.RuleEntry<StylisticFunctionCallArgumentNewline>
	/**
	 * Require or disallow spacing between function identifiers and their
	 * invocations
	 *
	 * @see https://eslint.style/rules/function-call-spacing
	 */
	'stylistic/function-call-spacing'?: Linter.RuleEntry<StylisticFunctionCallSpacing>
	/**
	 * Enforce consistent line breaks inside function parentheses
	 *
	 * @deprecated
	 * @see https://eslint.style/rules/function-paren-newline
	 */
	'stylistic/function-paren-newline'?: Linter.RuleEntry<StylisticFunctionParenNewline>
	/**
	 * Enforce consistent spacing around `*` operators in generator functions
	 *
	 * @see https://eslint.style/rules/generator-star-spacing
	 */
	'stylistic/generator-star-spacing'?: Linter.RuleEntry<StylisticGeneratorStarSpacing>
	/**
	 * Enforce the location of arrow function bodies
	 *
	 * @see https://eslint.style/rules/implicit-arrow-linebreak
	 */
	'stylistic/implicit-arrow-linebreak'?: Linter.RuleEntry<StylisticImplicitArrowLinebreak>
	/**
	 * Enforce consistent indentation
	 *
	 * @see https://eslint.style/rules/indent
	 */
	'stylistic/indent'?: Linter.RuleEntry<StylisticIndent>
	/**
	 * Indentation for binary operators
	 *
	 * @see https://eslint.style/rules/indent-binary-ops
	 */
	'stylistic/indent-binary-ops'?: Linter.RuleEntry<StylisticIndentBinaryOps>
	/**
	 * Enforce or disallow spaces inside of curly braces in JSX attributes and
	 * expressions
	 *
	 * @see https://eslint.style/rules/jsx-child-element-spacing
	 */
	'stylistic/jsx-child-element-spacing'?: Linter.RuleEntry<[]>
	/**
	 * Enforce closing bracket location in JSX
	 *
	 * @see https://eslint.style/rules/jsx-closing-bracket-location
	 */
	'stylistic/jsx-closing-bracket-location'?: Linter.RuleEntry<StylisticJsxClosingBracketLocation>
	/**
	 * Enforce closing tag location for multiline JSX
	 *
	 * @see https://eslint.style/rules/jsx-closing-tag-location
	 */
	'stylistic/jsx-closing-tag-location'?: Linter.RuleEntry<StylisticJsxClosingTagLocation>
	/**
	 * Disallow unnecessary JSX expressions when literals alone are sufficient or
	 * enforce JSX expressions on literals in JSX children or attributes
	 *
	 * @see https://eslint.style/rules/jsx-curly-brace-presence
	 */
	'stylistic/jsx-curly-brace-presence'?: Linter.RuleEntry<StylisticJsxCurlyBracePresence>
	/**
	 * Enforce consistent linebreaks in curly braces in JSX attributes and
	 * expressions
	 *
	 * @see https://eslint.style/rules/jsx-curly-newline
	 */
	'stylistic/jsx-curly-newline'?: Linter.RuleEntry<StylisticJsxCurlyNewline>
	/**
	 * Enforce or disallow spaces inside of curly braces in JSX attributes and
	 * expressions
	 *
	 * @see https://eslint.style/rules/jsx-curly-spacing
	 */
	'stylistic/jsx-curly-spacing'?: Linter.RuleEntry<StylisticJsxCurlySpacing>
	/**
	 * Enforce or disallow spaces around equal signs in JSX attributes
	 *
	 * @see https://eslint.style/rules/jsx-equals-spacing
	 */
	'stylistic/jsx-equals-spacing'?: Linter.RuleEntry<StylisticJsxEqualsSpacing>
	/**
	 * Enforce proper position of the first property in JSX
	 *
	 * @see https://eslint.style/rules/jsx-first-prop-new-line
	 */
	'stylistic/jsx-first-prop-new-line'?: Linter.RuleEntry<StylisticJsxFirstPropNewLine>
	/**
	 * Enforce line breaks before and after JSX elements when they are used as
	 * arguments to a function.
	 *
	 * @see https://eslint.style/rules/jsx-function-call-newline
	 */
	'stylistic/jsx-function-call-newline'?: Linter.RuleEntry<StylisticJsxFunctionCallNewline>
	/**
	 * Enforce props indentation in JSX
	 *
	 * @see https://eslint.style/rules/jsx-indent-props
	 */
	'stylistic/jsx-indent-props'?: Linter.RuleEntry<StylisticJsxIndentProps>
	/**
	 * Enforce maximum of props on a single line in JSX
	 *
	 * @see https://eslint.style/rules/jsx-max-props-per-line
	 */
	'stylistic/jsx-max-props-per-line'?: Linter.RuleEntry<StylisticJsxMaxPropsPerLine>
	/**
	 * Require or prevent a new line after jsx elements and expressions.
	 *
	 * @see https://eslint.style/rules/jsx-newline
	 */
	'stylistic/jsx-newline'?: Linter.RuleEntry<StylisticJsxNewline>
	/**
	 * Require one JSX element per line
	 *
	 * @see https://eslint.style/rules/jsx-one-expression-per-line
	 */
	'stylistic/jsx-one-expression-per-line'?: Linter.RuleEntry<StylisticJsxOneExpressionPerLine>
	/**
	 * Enforce PascalCase for user-defined JSX components
	 *
	 * @see https://eslint.style/rules/jsx-pascal-case
	 */
	'stylistic/jsx-pascal-case'?: Linter.RuleEntry<StylisticJsxPascalCase>
	/**
	 * Enforce the consistent use of either double or single quotes in JSX
	 * attributes
	 *
	 * @see https://eslint.style/rules/jsx-quotes
	 */
	'stylistic/jsx-quotes'?: Linter.RuleEntry<StylisticJsxQuotes>
	/**
	 * Disallow extra closing tags for components without children
	 *
	 * @see https://eslint.style/rules/jsx-self-closing-comp
	 */
	'stylistic/jsx-self-closing-comp'?: Linter.RuleEntry<StylisticJsxSelfClosingComp>
	/**
	 * Enforce shorthand for boolean JSX attributes.
	 *
	 * @see https://eslint.style/rules/jsx-shorthand-boolean
	 */
	'stylistic/jsx-shorthand-boolean'?: Linter.RuleEntry<[]>
	/**
	 * Enforce shorthand fragment syntax.
	 *
	 * @see https://eslint.style/rules/jsx-shorthand-fragment
	 */
	'stylistic/jsx-shorthand-fragment'?: Linter.RuleEntry<[]>
	/**
	 * Enforce whitespace in and around the JSX opening and closing brackets
	 *
	 * @see https://eslint.style/rules/jsx-tag-spacing
	 */
	'stylistic/jsx-tag-spacing'?: Linter.RuleEntry<StylisticJsxTagSpacing>
	/**
	 * Disallow missing parentheses around multiline JSX
	 *
	 * @see https://eslint.style/rules/jsx-wrap-multilines
	 */
	'stylistic/jsx-wrap-multilines'?: Linter.RuleEntry<StylisticJsxWrapMultilines>
	/**
	 * Enforce consistent spacing between property names and type annotations in
	 * types and interfaces
	 *
	 * @see https://eslint.style/rules/key-spacing
	 */
	'stylistic/key-spacing'?: Linter.RuleEntry<StylisticKeySpacing>
	/**
	 * Enforce consistent spacing before and after keywords
	 *
	 * @see https://eslint.style/rules/keyword-spacing
	 */
	'stylistic/keyword-spacing'?: Linter.RuleEntry<StylisticKeywordSpacing>
	/**
	 * Enforce position of line comments
	 *
	 * @see https://eslint.style/rules/line-comment-position
	 */
	'stylistic/line-comment-position'?: Linter.RuleEntry<StylisticLineCommentPosition>
	/**
	 * Enforce consistent linebreak style
	 *
	 * @see https://eslint.style/rules/linebreak-style
	 */
	'stylistic/linebreak-style'?: Linter.RuleEntry<StylisticLinebreakStyle>
	/**
	 * Require empty lines around comments
	 *
	 * @see https://eslint.style/rules/lines-around-comment
	 */
	'stylistic/lines-around-comment'?: Linter.RuleEntry<StylisticLinesAroundComment>
	/**
	 * Require or disallow an empty line between class members
	 *
	 * @see https://eslint.style/rules/lines-between-class-members
	 */
	'stylistic/lines-between-class-members'?: Linter.RuleEntry<StylisticLinesBetweenClassMembers>
	/**
	 * Enforce consistent spacing and line break styles inside brackets.
	 *
	 * @see https://eslint.style/rules/list-style
	 */
	'stylistic/list-style'?: Linter.RuleEntry<StylisticListStyle>
	/**
	 * Enforce a maximum line length
	 *
	 * @see https://eslint.style/rules/max-len
	 */
	'stylistic/max-len'?: Linter.RuleEntry<StylisticMaxLen>
	/**
	 * Enforce a maximum number of statements allowed per line
	 *
	 * @see https://eslint.style/rules/max-statements-per-line
	 */
	'stylistic/max-statements-per-line'?: Linter.RuleEntry<StylisticMaxStatementsPerLine>
	/**
	 * Require a specific member delimiter style for interfaces and type literals
	 *
	 * @see https://eslint.style/rules/member-delimiter-style
	 */
	'stylistic/member-delimiter-style'?: Linter.RuleEntry<StylisticMemberDelimiterStyle>
	/**
	 * Enforce a particular style for multiline comments
	 *
	 * @see https://eslint.style/rules/multiline-comment-style
	 */
	'stylistic/multiline-comment-style'?: Linter.RuleEntry<StylisticMultilineCommentStyle>
	/**
	 * Enforce newlines between operands of ternary expressions
	 *
	 * @see https://eslint.style/rules/multiline-ternary
	 */
	'stylistic/multiline-ternary'?: Linter.RuleEntry<StylisticMultilineTernary>
	/**
	 * Enforce or disallow parentheses when invoking a constructor with no
	 * arguments
	 *
	 * @see https://eslint.style/rules/new-parens
	 */
	'stylistic/new-parens'?: Linter.RuleEntry<StylisticNewParens>
	/**
	 * Require a newline after each call in a method chain
	 *
	 * @see https://eslint.style/rules/newline-per-chained-call
	 */
	'stylistic/newline-per-chained-call'?: Linter.RuleEntry<StylisticNewlinePerChainedCall>
	/**
	 * Disallow arrow functions where they could be confused with comparisons
	 *
	 * @see https://eslint.style/rules/no-confusing-arrow
	 */
	'stylistic/no-confusing-arrow'?: Linter.RuleEntry<StylisticNoConfusingArrow>
	/**
	 * Disallow unnecessary parentheses
	 *
	 * @see https://eslint.style/rules/no-extra-parens
	 */
	'stylistic/no-extra-parens'?: Linter.RuleEntry<StylisticNoExtraParens>
	/**
	 * Disallow unnecessary semicolons
	 *
	 * @see https://eslint.style/rules/no-extra-semi
	 */
	'stylistic/no-extra-semi'?: Linter.RuleEntry<[]>
	/**
	 * Disallow leading or trailing decimal points in numeric literals
	 *
	 * @see https://eslint.style/rules/no-floating-decimal
	 */
	'stylistic/no-floating-decimal'?: Linter.RuleEntry<[]>
	/**
	 * Disallow mixed binary operators
	 *
	 * @see https://eslint.style/rules/no-mixed-operators
	 */
	'stylistic/no-mixed-operators'?: Linter.RuleEntry<StylisticNoMixedOperators>
	/**
	 * Disallow mixed spaces and tabs for indentation
	 *
	 * @see https://eslint.style/rules/no-mixed-spaces-and-tabs
	 */
	'stylistic/no-mixed-spaces-and-tabs'?: Linter.RuleEntry<StylisticNoMixedSpacesAndTabs>
	/**
	 * Disallow multiple spaces
	 *
	 * @see https://eslint.style/rules/no-multi-spaces
	 */
	'stylistic/no-multi-spaces'?: Linter.RuleEntry<StylisticNoMultiSpaces>
	/**
	 * Disallow multiple empty lines
	 *
	 * @see https://eslint.style/rules/no-multiple-empty-lines
	 */
	'stylistic/no-multiple-empty-lines'?: Linter.RuleEntry<StylisticNoMultipleEmptyLines>
	/**
	 * Disallow all tabs
	 *
	 * @see https://eslint.style/rules/no-tabs
	 */
	'stylistic/no-tabs'?: Linter.RuleEntry<StylisticNoTabs>
	/**
	 * Disallow trailing whitespace at the end of lines
	 *
	 * @see https://eslint.style/rules/no-trailing-spaces
	 */
	'stylistic/no-trailing-spaces'?: Linter.RuleEntry<StylisticNoTrailingSpaces>
	/**
	 * Disallow whitespace before properties
	 *
	 * @see https://eslint.style/rules/no-whitespace-before-property
	 */
	'stylistic/no-whitespace-before-property'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the location of single-line statements
	 *
	 * @see https://eslint.style/rules/nonblock-statement-body-position
	 */
	'stylistic/nonblock-statement-body-position'?: Linter.RuleEntry<StylisticNonblockStatementBodyPosition>
	/**
	 * Enforce consistent line breaks after opening and before closing braces
	 *
	 * @deprecated
	 * @see https://eslint.style/rules/object-curly-newline
	 */
	'stylistic/object-curly-newline'?: Linter.RuleEntry<StylisticObjectCurlyNewline>
	/**
	 * Enforce consistent spacing inside braces
	 *
	 * @deprecated
	 * @see https://eslint.style/rules/object-curly-spacing
	 */
	'stylistic/object-curly-spacing'?: Linter.RuleEntry<StylisticObjectCurlySpacing>
	/**
	 * Enforce placing object properties on separate lines
	 *
	 * @deprecated
	 * @see https://eslint.style/rules/object-property-newline
	 */
	'stylistic/object-property-newline'?: Linter.RuleEntry<StylisticObjectPropertyNewline>
	/**
	 * Require or disallow newlines around variable declarations
	 *
	 * @see https://eslint.style/rules/one-var-declaration-per-line
	 */
	'stylistic/one-var-declaration-per-line'?: Linter.RuleEntry<StylisticOneVarDeclarationPerLine>
	/**
	 * Enforce consistent linebreak style for operators
	 *
	 * @see https://eslint.style/rules/operator-linebreak
	 */
	'stylistic/operator-linebreak'?: Linter.RuleEntry<StylisticOperatorLinebreak>
	/**
	 * Require or disallow padding within blocks
	 *
	 * @see https://eslint.style/rules/padded-blocks
	 */
	'stylistic/padded-blocks'?: Linter.RuleEntry<StylisticPaddedBlocks>
	/**
	 * Require or disallow padding lines between statements
	 *
	 * @see https://eslint.style/rules/padding-line-between-statements
	 */
	'stylistic/padding-line-between-statements'?: Linter.RuleEntry<StylisticPaddingLineBetweenStatements>
	/**
	 * Require quotes around object literal, type literal, interfaces and enums
	 * property names
	 *
	 * @see https://eslint.style/rules/quote-props
	 */
	'stylistic/quote-props'?: Linter.RuleEntry<StylisticQuoteProps>
	/**
	 * Enforce the consistent use of either backticks, double, or single quotes
	 *
	 * @see https://eslint.style/rules/quotes
	 */
	'stylistic/quotes'?: Linter.RuleEntry<StylisticQuotes>
	/**
	 * Enforce spacing between rest and spread operators and their expressions
	 *
	 * @see https://eslint.style/rules/rest-spread-spacing
	 */
	'stylistic/rest-spread-spacing'?: Linter.RuleEntry<StylisticRestSpreadSpacing>
	/**
	 * Require or disallow semicolons instead of ASI
	 *
	 * @see https://eslint.style/rules/semi
	 */
	'stylistic/semi'?: Linter.RuleEntry<StylisticSemi>
	/**
	 * Enforce consistent spacing before and after semicolons
	 *
	 * @see https://eslint.style/rules/semi-spacing
	 */
	'stylistic/semi-spacing'?: Linter.RuleEntry<StylisticSemiSpacing>
	/**
	 * Enforce location of semicolons
	 *
	 * @see https://eslint.style/rules/semi-style
	 */
	'stylistic/semi-style'?: Linter.RuleEntry<StylisticSemiStyle>
	/**
	 * Enforce consistent spacing before blocks
	 *
	 * @see https://eslint.style/rules/space-before-blocks
	 */
	'stylistic/space-before-blocks'?: Linter.RuleEntry<StylisticSpaceBeforeBlocks>
	/**
	 * Enforce consistent spacing before function parenthesis
	 *
	 * @see https://eslint.style/rules/space-before-function-paren
	 */
	'stylistic/space-before-function-paren'?: Linter.RuleEntry<StylisticSpaceBeforeFunctionParen>
	/**
	 * Enforce consistent spacing inside parentheses
	 *
	 * @see https://eslint.style/rules/space-in-parens
	 */
	'stylistic/space-in-parens'?: Linter.RuleEntry<StylisticSpaceInParens>
	/**
	 * Require spacing around infix operators
	 *
	 * @see https://eslint.style/rules/space-infix-ops
	 */
	'stylistic/space-infix-ops'?: Linter.RuleEntry<StylisticSpaceInfixOps>
	/**
	 * Enforce consistent spacing before or after unary operators
	 *
	 * @see https://eslint.style/rules/space-unary-ops
	 */
	'stylistic/space-unary-ops'?: Linter.RuleEntry<StylisticSpaceUnaryOps>
	/**
	 * Enforce consistent spacing after the `//` or `/*` in a comment
	 *
	 * @see https://eslint.style/rules/spaced-comment
	 */
	'stylistic/spaced-comment'?: Linter.RuleEntry<StylisticSpacedComment>
	/**
	 * Enforce spacing around colons of switch statements
	 *
	 * @see https://eslint.style/rules/switch-colon-spacing
	 */
	'stylistic/switch-colon-spacing'?: Linter.RuleEntry<StylisticSwitchColonSpacing>
	/**
	 * Require or disallow spacing around embedded expressions of template strings
	 *
	 * @see https://eslint.style/rules/template-curly-spacing
	 */
	'stylistic/template-curly-spacing'?: Linter.RuleEntry<StylisticTemplateCurlySpacing>
	/**
	 * Require or disallow spacing between template tags and their literals
	 *
	 * @see https://eslint.style/rules/template-tag-spacing
	 */
	'stylistic/template-tag-spacing'?: Linter.RuleEntry<StylisticTemplateTagSpacing>
	/**
	 * Require consistent spacing around type annotations
	 *
	 * @see https://eslint.style/rules/type-annotation-spacing
	 */
	'stylistic/type-annotation-spacing'?: Linter.RuleEntry<StylisticTypeAnnotationSpacing>
	/**
	 * Enforces consistent spacing inside TypeScript type generics
	 *
	 * @see https://eslint.style/rules/type-generic-spacing
	 */
	'stylistic/type-generic-spacing'?: Linter.RuleEntry<StylisticTypeGenericSpacing>
	/**
	 * Expect space before the type declaration in the named tuple
	 *
	 * @see https://eslint.style/rules/type-named-tuple-spacing
	 */
	'stylistic/type-named-tuple-spacing'?: Linter.RuleEntry<[]>
	/**
	 * Require parentheses around immediate `function` invocations
	 *
	 * @see https://eslint.style/rules/wrap-iife
	 */
	'stylistic/wrap-iife'?: Linter.RuleEntry<StylisticWrapIife>
	/**
	 * Require parenthesis around regex literals
	 *
	 * @see https://eslint.style/rules/wrap-regex
	 */
	'stylistic/wrap-regex'?: Linter.RuleEntry<[]>
	/**
	 * Require or disallow spacing around the `*` in `yield*` expressions
	 *
	 * @see https://eslint.style/rules/yield-star-spacing
	 */
	'stylistic/yield-star-spacing'?: Linter.RuleEntry<StylisticYieldStarSpacing>
	/**
	 * Disallow conditionals where the type is always truthy or always falsy
	 *
	 * @deprecated
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/@typescript-eslint/no-unnecessary-condition/
	 */
	'svelte/@typescript-eslint/no-unnecessary-condition'?: Linter.RuleEntry<SvelteTypescriptEslintNoUnnecessaryCondition>
	/**
	 * Disallows the use of languages other than those specified in the
	 * configuration for the lang attribute of `<script>` and `<style>` blocks.
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/block-lang/
	 */
	'svelte/block-lang'?: Linter.RuleEntry<SvelteBlockLang>
	/**
	 * Disallow usage of button without an explicit type attribute
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/button-has-type/
	 */
	'svelte/button-has-type'?: Linter.RuleEntry<SvelteButtonHasType>
	/**
	 * Support comment-directives in HTML template
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/comment-directive/
	 */
	'svelte/comment-directive'?: Linter.RuleEntry<SvelteCommentDirective>
	/**
	 * Enforce a consistent style for CSS selectors
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/consistent-selector-style/
	 */
	'svelte/consistent-selector-style'?: Linter.RuleEntry<SvelteConsistentSelectorStyle>
	/**
	 * Derived store should use same variable names between values and callback
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/derived-has-same-inputs-outputs/
	 */
	'svelte/derived-has-same-inputs-outputs'?: Linter.RuleEntry<[]>
	/**
	 * Require slot type declaration using the `$$Slots` interface
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/experimental-require-slot-types/
	 */
	'svelte/experimental-require-slot-types'?: Linter.RuleEntry<[]>
	/**
	 * Require the strictEvents attribute on `<script>` tags
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/experimental-require-strict-events/
	 */
	'svelte/experimental-require-strict-events'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the location of first attribute
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/first-attribute-linebreak/
	 */
	'svelte/first-attribute-linebreak'?: Linter.RuleEntry<SvelteFirstAttributeLinebreak>
	/**
	 * Require or disallow a line break before tag's closing brackets
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/html-closing-bracket-new-line/
	 */
	'svelte/html-closing-bracket-new-line'?: Linter.RuleEntry<SvelteHtmlClosingBracketNewLine>
	/**
	 * Require or disallow a space before tag's closing brackets
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/html-closing-bracket-spacing/
	 */
	'svelte/html-closing-bracket-spacing'?: Linter.RuleEntry<SvelteHtmlClosingBracketSpacing>
	/**
	 * Enforce quotes style of HTML attributes
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/html-quotes/
	 */
	'svelte/html-quotes'?: Linter.RuleEntry<SvelteHtmlQuotes>
	/**
	 * Enforce self-closing style
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/html-self-closing/
	 */
	'svelte/html-self-closing'?: Linter.RuleEntry<SvelteHtmlSelfClosing>
	/**
	 * Enforce consistent indentation
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/indent/
	 */
	'svelte/indent'?: Linter.RuleEntry<SvelteIndent>
	/**
	 * Svelte runtime prevents calling the same reactive statement twice in a
	 * microtask. But between different microtask, it doesn't prevent.
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/infinite-reactive-loop/
	 */
	'svelte/infinite-reactive-loop'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the maximum number of attributes per line
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/max-attributes-per-line/
	 */
	'svelte/max-attributes-per-line'?: Linter.RuleEntry<SvelteMaxAttributesPerLine>
	/**
	 * Enforce maximum number of lines in svelte component blocks
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/max-lines-per-block/
	 */
	'svelte/max-lines-per-block'?: Linter.RuleEntry<SvelteMaxLinesPerBlock>
	/**
	 * Enforce unified spacing in mustache
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/mustache-spacing/
	 */
	'svelte/mustache-spacing'?: Linter.RuleEntry<SvelteMustacheSpacing>
	/**
	 * Warns against the use of `addEventListener`
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-add-event-listener/
	 */
	'svelte/no-add-event-listener'?: Linter.RuleEntry<[]>
	/**
	 * Disallow the use of `{@const}` in favor of `{const ...}` declaration tags
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-at-const-tags/
	 */
	'svelte/no-at-const-tags'?: Linter.RuleEntry<[]>
	/**
	 * Disallow the use of `{@debug}`
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-at-debug-tags/
	 */
	'svelte/no-at-debug-tags'?: Linter.RuleEntry<[]>
	/**
	 * Disallow use of `{@html}` to prevent XSS attack
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-at-html-tags/
	 */
	'svelte/no-at-html-tags'?: Linter.RuleEntry<[]>
	/**
	 * Disallow useless `bind:value` on `<input type="checkbox">` and `<input
	 * type="radio">`
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-bind-value-on-checkable-inputs/
	 */
	'svelte/no-bind-value-on-checkable-inputs'?: Linter.RuleEntry<[]>
	/**
	 * Disallow a `.svelte` component and a same-named runes module (e.g.
	 * `Foo.svelte` and `Foo.svelte.ts`) from coexisting
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-conflicting-module-names/
	 */
	'svelte/no-conflicting-module-names'?: Linter.RuleEntry<[]>
	/**
	 * Disallow DOM manipulating
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-dom-manipulating/
	 */
	'svelte/no-dom-manipulating'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate conditions in `{#if}` / `{:else if}` chains
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-dupe-else-if-blocks/
	 */
	'svelte/no-dupe-else-if-blocks'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate `on:` directives
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-dupe-on-directives/
	 */
	'svelte/no-dupe-on-directives'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate style properties
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-dupe-style-properties/
	 */
	'svelte/no-dupe-style-properties'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate `use:` directives
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-dupe-use-directives/
	 */
	'svelte/no-dupe-use-directives'?: Linter.RuleEntry<[]>
	/**
	 * Disallow dynamic slot name
	 *
	 * @deprecated
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-dynamic-slot-name/
	 */
	'svelte/no-dynamic-slot-name'?: Linter.RuleEntry<[]>
	/**
	 * Disallow exporting load functions in `*.svelte` module in SvelteKit page
	 * components.
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-export-load-in-svelte-module-in-kit-pages/
	 */
	'svelte/no-export-load-in-svelte-module-in-kit-pages'?: Linter.RuleEntry<[]>
	/**
	 * Disallow wrapping single reactive statements in curly braces
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-extra-reactive-curlies/
	 */
	'svelte/no-extra-reactive-curlies'?: Linter.RuleEntry<[]>
	/**
	 * Disallow using goto() without the base path
	 *
	 * @deprecated
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-goto-without-base/
	 */
	'svelte/no-goto-without-base'?: Linter.RuleEntry<[]>
	/**
	 * Disallow ignoring the unsubscribe method returned by the `subscribe()` on
	 * Svelte stores.
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-ignored-unsubscribe/
	 */
	'svelte/no-ignored-unsubscribe'?: Linter.RuleEntry<[]>
	/**
	 * Disallow reactive statements that don't reference reactive values.
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-immutable-reactive-statements/
	 */
	'svelte/no-immutable-reactive-statements'?: Linter.RuleEntry<[]>
	/**
	 * Disallow attributes and directives that produce inline styles
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-inline-styles/
	 */
	'svelte/no-inline-styles'?: Linter.RuleEntry<SvelteNoInlineStyles>
	/**
	 * Disallow variable or `function` declarations in nested blocks
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-inner-declarations/
	 */
	'svelte/no-inner-declarations'?: Linter.RuleEntry<SvelteNoInnerDeclarations>
	/**
	 * Warns against the use of `$inspect` directive
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-inspect/
	 */
	'svelte/no-inspect'?: Linter.RuleEntry<[]>
	/**
	 * Disallow using navigation (links, goto, pushState, replaceState) without
	 * the base path
	 *
	 * @deprecated
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-navigation-without-base/
	 */
	'svelte/no-navigation-without-base'?: Linter.RuleEntry<SvelteNoNavigationWithoutBase>
	/**
	 * Disallow internal navigation (links, `goto()`, `pushState()`,
	 * `replaceState()`) without a `resolve()`
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-navigation-without-resolve/
	 */
	'svelte/no-navigation-without-resolve'?: Linter.RuleEntry<SvelteNoNavigationWithoutResolve>
	/**
	 * Disallow `<style>` elements nested inside other elements or blocks
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-nested-style-tag/
	 */
	'svelte/no-nested-style-tag'?: Linter.RuleEntry<[]>
	/**
	 * Disallow use of not function in event handler
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-not-function-handler/
	 */
	'svelte/no-not-function-handler'?: Linter.RuleEntry<[]>
	/**
	 * Disallow objects in text mustache interpolation
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-object-in-text-mustaches/
	 */
	'svelte/no-object-in-text-mustaches'?: Linter.RuleEntry<[]>
	/**
	 * Checks for invalid raw HTML elements
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-raw-special-elements/
	 */
	'svelte/no-raw-special-elements'?: Linter.RuleEntry<[]>
	/**
	 * It's not necessary to define functions in reactive statements
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-reactive-functions/
	 */
	'svelte/no-reactive-functions'?: Linter.RuleEntry<[]>
	/**
	 * Don't assign literal values in reactive statements
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-reactive-literals/
	 */
	'svelte/no-reactive-literals'?: Linter.RuleEntry<[]>
	/**
	 * Disallow reassigning reactive values
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-reactive-reassign/
	 */
	'svelte/no-reactive-reassign'?: Linter.RuleEntry<SvelteNoReactiveReassign>
	/**
	 * Disallow specific HTML elements
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-restricted-html-elements/
	 */
	'svelte/no-restricted-html-elements'?: Linter.RuleEntry<SvelteNoRestrictedHtmlElements>
	/**
	 * Disallow shorthand style properties that override related longhand
	 * properties
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-shorthand-style-property-overrides/
	 */
	'svelte/no-shorthand-style-property-overrides'?: Linter.RuleEntry<[]>
	/**
	 * Disallow spaces around equal signs in attribute
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-spaces-around-equal-signs-in-attribute/
	 */
	'svelte/no-spaces-around-equal-signs-in-attribute'?: Linter.RuleEntry<[]>
	/**
	 * Disallow using async/await inside svelte stores because it causes issues
	 * with the auto-unsubscribing features
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-store-async/
	 */
	'svelte/no-store-async'?: Linter.RuleEntry<[]>
	/**
	 * Svelte/internal will be removed in Svelte 6.
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-svelte-internal/
	 */
	'svelte/no-svelte-internal'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `target="_blank"` attribute without `rel="noopener noreferrer"`
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-target-blank/
	 */
	'svelte/no-target-blank'?: Linter.RuleEntry<SvelteNoTargetBlank>
	/**
	 * Disallow using top-level browser global variables
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-top-level-browser-globals/
	 */
	'svelte/no-top-level-browser-globals'?: Linter.RuleEntry<[]>
	/**
	 * Disallow trailing whitespace at the end of lines
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-trailing-spaces/
	 */
	'svelte/no-trailing-spaces'?: Linter.RuleEntry<SvelteNoTrailingSpaces>
	/**
	 * Disallow unknown `style:property`
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-unknown-style-directive-property/
	 */
	'svelte/no-unknown-style-directive-property'?: Linter.RuleEntry<SvelteNoUnknownStyleDirectiveProperty>
	/**
	 * Disallow unnecessary $state wrapping of reactive classes
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-unnecessary-state-wrap/
	 */
	'svelte/no-unnecessary-state-wrap'?: Linter.RuleEntry<SvelteNoUnnecessaryStateWrap>
	/**
	 * Disallow the use of a class in the template without a corresponding style
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-unused-class-name/
	 */
	'svelte/no-unused-class-name'?: Linter.RuleEntry<SvelteNoUnusedClassName>
	/**
	 * Warns about defined Props properties that are unused
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-unused-props/
	 */
	'svelte/no-unused-props'?: Linter.RuleEntry<SvelteNoUnusedProps>
	/**
	 * Disallow unused svelte-ignore comments
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-unused-svelte-ignore/
	 */
	'svelte/no-unused-svelte-ignore'?: Linter.RuleEntry<[]>
	/**
	 * Disallow explicit children snippet where it's not needed
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-useless-children-snippet/
	 */
	'svelte/no-useless-children-snippet'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary mustache interpolations
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/no-useless-mustaches/
	 */
	'svelte/no-useless-mustaches'?: Linter.RuleEntry<SvelteNoUselessMustaches>
	/**
	 * Require attribute interpolation instead of template literals
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/prefer-attribute-interpolation/
	 */
	'svelte/prefer-attribute-interpolation'?: Linter.RuleEntry<[]>
	/**
	 * Require class directives instead of ternary expressions
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/prefer-class-directive/
	 */
	'svelte/prefer-class-directive'?: Linter.RuleEntry<SveltePreferClassDirective>
	/**
	 * Require `const` declarations for variables that are never reassigned after
	 * declared
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/prefer-const/
	 */
	'svelte/prefer-const'?: Linter.RuleEntry<SveltePreferConst>
	/**
	 * Disallow unnecessary `$derived.by()` when `$derived()` is sufficient
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/prefer-derived-over-derived-by/
	 */
	'svelte/prefer-derived-over-derived-by'?: Linter.RuleEntry<[]>
	/**
	 * Destructure values from object stores for better change tracking & fewer
	 * redraws
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/prefer-destructured-store-props/
	 */
	'svelte/prefer-destructured-store-props'?: Linter.RuleEntry<[]>
	/**
	 * Require style directives instead of style attribute
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/prefer-style-directive/
	 */
	'svelte/prefer-style-directive'?: Linter.RuleEntry<[]>
	/**
	 * Disallow using mutable instances of built-in classes where a reactive
	 * alternative is provided by svelte/reactivity
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/prefer-svelte-reactivity/
	 */
	'svelte/prefer-svelte-reactivity'?: Linter.RuleEntry<[]>
	/**
	 * Prefer using writable $derived instead of $state and $effect
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/prefer-writable-derived/
	 */
	'svelte/prefer-writable-derived'?: Linter.RuleEntry<[]>
	/**
	 * Require keyed `{#each}` block
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/require-each-key/
	 */
	'svelte/require-each-key'?: Linter.RuleEntry<[]>
	/**
	 * Require type parameters for `createEventDispatcher`
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/require-event-dispatcher-types/
	 */
	'svelte/require-event-dispatcher-types'?: Linter.RuleEntry<[]>
	/**
	 * Require component event names to start with "on"
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/require-event-prefix/
	 */
	'svelte/require-event-prefix'?: Linter.RuleEntry<SvelteRequireEventPrefix>
	/**
	 * Require style attributes that can be optimized
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/require-optimized-style-attribute/
	 */
	'svelte/require-optimized-style-attribute'?: Linter.RuleEntry<[]>
	/**
	 * Store callbacks must use `set` param
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/require-store-callbacks-use-set-param/
	 */
	'svelte/require-store-callbacks-use-set-param'?: Linter.RuleEntry<[]>
	/**
	 * Disallow to use of the store itself as an operand. Need to use $ prefix or
	 * get function.
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/require-store-reactive-access/
	 */
	'svelte/require-store-reactive-access'?: Linter.RuleEntry<[]>
	/**
	 * Require initial value in store
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/require-stores-init/
	 */
	'svelte/require-stores-init'?: Linter.RuleEntry<[]>
	/**
	 * Enforce use of shorthand syntax in attribute
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/shorthand-attribute/
	 */
	'svelte/shorthand-attribute'?: Linter.RuleEntry<SvelteShorthandAttribute>
	/**
	 * Enforce use of shorthand syntax in directives
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/shorthand-directive/
	 */
	'svelte/shorthand-directive'?: Linter.RuleEntry<SvelteShorthandDirective>
	/**
	 * Enforce order of attributes
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/sort-attributes/
	 */
	'svelte/sort-attributes'?: Linter.RuleEntry<SvelteSortAttributes>
	/**
	 * Enforce consistent spacing after the `<!--` and before the `-->` in a HTML
	 * comment
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/spaced-html-comment/
	 */
	'svelte/spaced-html-comment'?: Linter.RuleEntry<SvelteSpacedHtmlComment>
	/**
	 * System rule for working this plugin
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/system/
	 */
	'svelte/system'?: Linter.RuleEntry<[]>
	/**
	 * Disallow warnings when compiling.
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/valid-compile/
	 */
	'svelte/valid-compile'?: Linter.RuleEntry<SvelteValidCompile>
	/**
	 * Enforce keys to use variables defined in the `{#each}` block
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/valid-each-key/
	 */
	'svelte/valid-each-key'?: Linter.RuleEntry<[]>
	/**
	 * Disallow invalid props in SvelteKit route components.
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/valid-prop-names-in-kit-pages/
	 */
	'svelte/valid-prop-names-in-kit-pages'?: Linter.RuleEntry<[]>
	/**
	 * Require valid style element parsing
	 *
	 * @see https://sveltejs.github.io/eslint-plugin-svelte/rules/valid-style-parse/
	 */
	'svelte/valid-style-parse'?: Linter.RuleEntry<[]>
	/**
	 * Enforce spacing around colons of switch statements
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/switch-colon-spacing
	 */
	'switch-colon-spacing'?: Linter.RuleEntry<SwitchColonSpacing>
	/**
	 * Require symbol descriptions
	 *
	 * @see https://eslint.org/docs/latest/rules/symbol-description
	 */
	'symbol-description'?: Linter.RuleEntry<[]>
	/**
	 * Require or disallow spacing around embedded expressions of template strings
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/template-curly-spacing
	 */
	'template-curly-spacing'?: Linter.RuleEntry<TemplateCurlySpacing>
	/**
	 * Require or disallow spacing between template tags and their literals
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/template-tag-spacing
	 */
	'template-tag-spacing'?: Linter.RuleEntry<TemplateTagSpacing>
	/**
	 * Enforce using `.each` or `.for` consistently
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/consistent-each-for.md
	 */
	'test/consistent-each-for'?: Linter.RuleEntry<TestConsistentEachFor>
	/**
	 * Require test file pattern
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/consistent-test-filename.md
	 */
	'test/consistent-test-filename'?: Linter.RuleEntry<TestConsistentTestFilename>
	/**
	 * Enforce using test or it but not both
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/consistent-test-it.md
	 */
	'test/consistent-test-it'?: Linter.RuleEntry<TestConsistentTestIt>
	/**
	 * Enforce using vitest or vi but not both
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/consistent-vitest-vi.md
	 */
	'test/consistent-vitest-vi'?: Linter.RuleEntry<TestConsistentVitestVi>
	/**
	 * Enforce having expectation in test body
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/expect-expect.md
	 */
	'test/expect-expect'?: Linter.RuleEntry<TestExpectExpect>
	/**
	 * Enforce hoisted APIs to be on top of the file
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/hoisted-apis-on-top.md
	 */
	'test/hoisted-apis-on-top'?: Linter.RuleEntry<[]>
	/**
	 * Enforce a maximum number of expect per test
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/max-expects.md
	 */
	'test/max-expects'?: Linter.RuleEntry<TestMaxExpects>
	/**
	 * Require describe block to be less than set max value or default value
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/max-nested-describe.md
	 */
	'test/max-nested-describe'?: Linter.RuleEntry<TestMaxNestedDescribe>
	/**
	 * Disallow alias methods
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-alias-methods.md
	 */
	'test/no-alias-methods'?: Linter.RuleEntry<[]>
	/**
	 * Disallow commented out tests
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-commented-out-tests.md
	 */
	'test/no-commented-out-tests'?: Linter.RuleEntry<[]>
	/**
	 * Disallow conditional expects
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-conditional-expect.md
	 */
	'test/no-conditional-expect'?: Linter.RuleEntry<TestNoConditionalExpect>
	/**
	 * Disallow conditional tests
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-conditional-in-test.md
	 */
	'test/no-conditional-in-test'?: Linter.RuleEntry<[]>
	/**
	 * Disallow conditional tests
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-conditional-tests.md
	 */
	'test/no-conditional-tests'?: Linter.RuleEntry<[]>
	/**
	 * Disallow disabled tests
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-disabled-tests.md
	 */
	'test/no-disabled-tests'?: Linter.RuleEntry<[]>
	/**
	 * Disallow using a callback in asynchronous tests and hooks
	 *
	 * @deprecated
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-done-callback.md
	 */
	'test/no-done-callback'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate hooks and teardown hooks
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-duplicate-hooks.md
	 */
	'test/no-duplicate-hooks'?: Linter.RuleEntry<[]>
	/**
	 * Disallow focused tests
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-focused-tests.md
	 */
	'test/no-focused-tests'?: Linter.RuleEntry<TestNoFocusedTests>
	/**
	 * Disallow setup and teardown hooks
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-hooks.md
	 */
	'test/no-hooks'?: Linter.RuleEntry<TestNoHooks>
	/**
	 * Disallow identical titles
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-identical-title.md
	 */
	'test/no-identical-title'?: Linter.RuleEntry<[]>
	/**
	 * Disallow importing `node:test`
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-import-node-test.md
	 */
	'test/no-import-node-test'?: Linter.RuleEntry<[]>
	/**
	 * Disallow importing Vitest globals
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-importing-vitest-globals.md
	 */
	'test/no-importing-vitest-globals'?: Linter.RuleEntry<[]>
	/**
	 * Disallow string interpolation in snapshots
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-interpolation-in-snapshots.md
	 */
	'test/no-interpolation-in-snapshots'?: Linter.RuleEntry<[]>
	/**
	 * Disallow large snapshots
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-large-snapshots.md
	 */
	'test/no-large-snapshots'?: Linter.RuleEntry<TestNoLargeSnapshots>
	/**
	 * Disallow importing from **mocks** directory
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-mocks-import.md
	 */
	'test/no-mocks-import'?: Linter.RuleEntry<[]>
	/**
	 * Disallow focused/only tests
	 *
	 * @see https://github.com/levibuzolic/eslint-plugin-no-only-tests
	 */
	'test/no-only-tests'?: Linter.RuleEntry<TestNoOnlyTests>
	/**
	 * Disallow the use of certain matchers
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-restricted-matchers.md
	 */
	'test/no-restricted-matchers'?: Linter.RuleEntry<TestNoRestrictedMatchers>
	/**
	 * Disallow specific `vi.` methods
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-restricted-vi-methods.md
	 */
	'test/no-restricted-vi-methods'?: Linter.RuleEntry<TestNoRestrictedViMethods>
	/**
	 * Disallow using `expect` outside of `it` or `test` blocks
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-standalone-expect.md
	 */
	'test/no-standalone-expect'?: Linter.RuleEntry<TestNoStandaloneExpect>
	/**
	 * Disallow using the `f` and `x` prefixes in favour of `.only` and `.skip`
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-test-prefixes.md
	 */
	'test/no-test-prefixes'?: Linter.RuleEntry<[]>
	/**
	 * Disallow return statements in tests
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-test-return-statement.md
	 */
	'test/no-test-return-statement'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary async function wrapper for expected promises
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-unneeded-async-expect-function.md
	 */
	'test/no-unneeded-async-expect-function'?: Linter.RuleEntry<[]>
	/**
	 * Enforce padding around `afterAll` blocks
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/padding-around-after-all-blocks.md
	 */
	'test/padding-around-after-all-blocks'?: Linter.RuleEntry<[]>
	/**
	 * Enforce padding around `afterEach` blocks
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/padding-around-after-each-blocks.md
	 */
	'test/padding-around-after-each-blocks'?: Linter.RuleEntry<[]>
	/**
	 * Enforce padding around vitest functions
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/padding-around-all.md
	 */
	'test/padding-around-all'?: Linter.RuleEntry<[]>
	/**
	 * Enforce padding around `beforeAll` blocks
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/padding-around-before-all-blocks.md
	 */
	'test/padding-around-before-all-blocks'?: Linter.RuleEntry<[]>
	/**
	 * Enforce padding around `beforeEach` blocks
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/padding-around-before-each-blocks.md
	 */
	'test/padding-around-before-each-blocks'?: Linter.RuleEntry<[]>
	/**
	 * Enforce padding around `describe` blocks
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/padding-around-describe-blocks.md
	 */
	'test/padding-around-describe-blocks'?: Linter.RuleEntry<[]>
	/**
	 * Enforce padding around `expect` groups
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/padding-around-expect-groups.md
	 */
	'test/padding-around-expect-groups'?: Linter.RuleEntry<[]>
	/**
	 * Enforce padding around `test` blocks
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/padding-around-test-blocks.md
	 */
	'test/padding-around-test-blocks'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `toHaveBeenCalledExactlyOnceWith` over `toHaveBeenCalledOnce` and
	 * `toHaveBeenCalledWith`
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-called-exactly-once-with.md
	 */
	'test/prefer-called-exactly-once-with'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using `toBeCalledOnce()` or `toHaveBeenCalledOnce()`
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-called-once.md
	 */
	'test/prefer-called-once'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using `toBeCalledTimes(1)` or `toHaveBeenCalledTimes(1)`
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-called-times.md
	 */
	'test/prefer-called-times'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using `toBeCalledWith()` or `toHaveBeenCalledWith()`
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-called-with.md
	 */
	'test/prefer-called-with'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using the built-in comparison matchers
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-comparison-matcher.md
	 */
	'test/prefer-comparison-matcher'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using a function as a describe title over an equivalent string
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-describe-function-title.md
	 */
	'test/prefer-describe-function-title'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using `each` rather than manual loops
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-each.md
	 */
	'test/prefer-each'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using the built-in equality matchers
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-equality-matcher.md
	 */
	'test/prefer-equality-matcher'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using expect assertions instead of callbacks
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-expect-assertions.md
	 */
	'test/prefer-expect-assertions'?: Linter.RuleEntry<TestPreferExpectAssertions>
	/**
	 * Enforce using `expect().resolves` over `expect(await ...)` syntax
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-expect-resolves.md
	 */
	'test/prefer-expect-resolves'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using `expect(...).toBeTypeOf(...)` instead of `expect(typeof
	 * ...).toBe(...)`
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-expect-type-of.md
	 */
	'test/prefer-expect-type-of'?: Linter.RuleEntry<[]>
	/**
	 * Enforce having hooks in consistent order
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-hooks-in-order.md
	 */
	'test/prefer-hooks-in-order'?: Linter.RuleEntry<[]>
	/**
	 * Enforce having hooks before any test cases
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-hooks-on-top.md
	 */
	'test/prefer-hooks-on-top'?: Linter.RuleEntry<[]>
	/**
	 * Prefer dynamic import in mock
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-import-in-mock.md
	 */
	'test/prefer-import-in-mock'?: Linter.RuleEntry<TestPreferImportInMock>
	/**
	 * Enforce importing Vitest globals
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-importing-vitest-globals.md
	 */
	'test/prefer-importing-vitest-globals'?: Linter.RuleEntry<[]>
	/**
	 * Enforce lowercase titles
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-lowercase-title.md
	 */
	'test/prefer-lowercase-title'?: Linter.RuleEntry<TestPreferLowercaseTitle>
	/**
	 * Enforce mock resolved/rejected shorthands for promises
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-mock-promise-shorthand.md
	 */
	'test/prefer-mock-promise-shorthand'?: Linter.RuleEntry<[]>
	/**
	 * Prefer mock return shorthands
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-mock-return-shorthand.md
	 */
	'test/prefer-mock-return-shorthand'?: Linter.RuleEntry<[]>
	/**
	 * Enforce including a hint with external snapshots
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-snapshot-hint.md
	 */
	'test/prefer-snapshot-hint'?: Linter.RuleEntry<TestPreferSnapshotHint>
	/**
	 * Enforce using `vi.spyOn`
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-spy-on.md
	 */
	'test/prefer-spy-on'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using `toBe(true)` and `toBe(false)` over matchers that coerce
	 * types to boolean
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-strict-boolean-matchers.md
	 */
	'test/prefer-strict-boolean-matchers'?: Linter.RuleEntry<[]>
	/**
	 * Enforce strict equal over equal
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-strict-equal.md
	 */
	'test/prefer-strict-equal'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using toBe()
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-to-be.md
	 */
	'test/prefer-to-be'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using toBeFalsy()
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-to-be-falsy.md
	 */
	'test/prefer-to-be-falsy'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using toBeObject()
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-to-be-object.md
	 */
	'test/prefer-to-be-object'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using `toBeTruthy`
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-to-be-truthy.md
	 */
	'test/prefer-to-be-truthy'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using toContain()
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-to-contain.md
	 */
	'test/prefer-to-contain'?: Linter.RuleEntry<[]>
	/**
	 * Suggest using `toHaveBeenCalledTimes()`
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-to-have-been-called-times.md
	 */
	'test/prefer-to-have-been-called-times'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using toHaveLength()
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-to-have-length.md
	 */
	'test/prefer-to-have-length'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using `test.todo`
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-todo.md
	 */
	'test/prefer-todo'?: Linter.RuleEntry<[]>
	/**
	 * Require `vi.mocked()` over `fn as Mock`
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-vi-mocked.md
	 */
	'test/prefer-vi-mocked'?: Linter.RuleEntry<[]>
	/**
	 * Ensure that every `expect.poll` call is awaited
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/require-awaited-expect-poll.md
	 */
	'test/require-awaited-expect-poll'?: Linter.RuleEntry<[]>
	/**
	 * Require setup and teardown to be within a hook
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/require-hook.md
	 */
	'test/require-hook'?: Linter.RuleEntry<TestRequireHook>
	/**
	 * Require local Test Context for concurrent snapshot tests
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/require-local-test-context-for-concurrent-snapshots.md
	 */
	'test/require-local-test-context-for-concurrent-snapshots'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using type parameters with vitest mock functions
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/require-mock-type-parameters.md
	 */
	'test/require-mock-type-parameters'?: Linter.RuleEntry<TestRequireMockTypeParameters>
	/**
	 * Require tests to declare a timeout
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/require-test-timeout.md
	 */
	'test/require-test-timeout'?: Linter.RuleEntry<[]>
	/**
	 * Require toThrow() to be called with an error message
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/require-to-throw-message.md
	 */
	'test/require-to-throw-message'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that all tests are in a top-level describe
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/require-top-level-describe.md
	 */
	'test/require-top-level-describe'?: Linter.RuleEntry<TestRequireTopLevelDescribe>
	/**
	 * Enforce unbound methods are called with their expected scope
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/unbound-method.md
	 */
	'test/unbound-method'?: Linter.RuleEntry<TestUnboundMethod>
	/**
	 * Enforce valid describe callback
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/valid-describe-callback.md
	 */
	'test/valid-describe-callback'?: Linter.RuleEntry<[]>
	/**
	 * Enforce valid `expect()` usage
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/valid-expect.md
	 */
	'test/valid-expect'?: Linter.RuleEntry<TestValidExpect>
	/**
	 * Require promises that have expectations in their chain to be valid
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/valid-expect-in-promise.md
	 */
	'test/valid-expect-in-promise'?: Linter.RuleEntry<[]>
	/**
	 * Enforce valid titles
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/valid-title.md
	 */
	'test/valid-title'?: Linter.RuleEntry<TestValidTitle>
	/**
	 * Disallow `.todo` usage
	 *
	 * @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/warn-todo.md
	 */
	'test/warn-todo'?: Linter.RuleEntry<[]>
	/**
	 * Enforce linebreaks after opening and before closing array brackets
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/array-bracket-newline.html
	 */
	'toml/array-bracket-newline'?: Linter.RuleEntry<TomlArrayBracketNewline>
	/**
	 * Enforce consistent spacing inside array brackets
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/array-bracket-spacing.html
	 */
	'toml/array-bracket-spacing'?: Linter.RuleEntry<TomlArrayBracketSpacing>
	/**
	 * Enforce line breaks between array elements
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/array-element-newline.html
	 */
	'toml/array-element-newline'?: Linter.RuleEntry<TomlArrayElementNewline>
	/**
	 * Enforce consistent comma style in array
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/comma-style.html
	 */
	'toml/comma-style'?: Linter.RuleEntry<TomlCommaStyle>
	/**
	 * Enforce consistent indentation
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/indent.html
	 */
	'toml/indent'?: Linter.RuleEntry<TomlIndent>
	/**
	 * Enforce linebreaks after opening and before closing braces
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/inline-table-curly-newline.html
	 */
	'toml/inline-table-curly-newline'?: Linter.RuleEntry<TomlInlineTableCurlyNewline>
	/**
	 * Enforce consistent spacing inside braces
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/inline-table-curly-spacing.html
	 */
	'toml/inline-table-curly-spacing'?: Linter.RuleEntry<TomlInlineTableCurlySpacing>
	/**
	 * Enforce placing inline table key-value pairs on separate lines
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/inline-table-key-value-newline.html
	 */
	'toml/inline-table-key-value-newline'?: Linter.RuleEntry<TomlInlineTableKeyValueNewline>
	/**
	 * Enforce consistent spacing between keys and values in key/value pairs
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/key-spacing.html
	 */
	'toml/key-spacing'?: Linter.RuleEntry<TomlKeySpacing>
	/**
	 * Disallow defining pair keys out-of-order
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/keys-order.html
	 */
	'toml/keys-order'?: Linter.RuleEntry<[]>
	/**
	 * Disallow mixed data types in array
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/no-mixed-type-in-array.html
	 */
	'toml/no-mixed-type-in-array'?: Linter.RuleEntry<TomlNoMixedTypeInArray>
	/**
	 * Disallow hexadecimal, octal and binary integer
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/no-non-decimal-integer.html
	 */
	'toml/no-non-decimal-integer'?: Linter.RuleEntry<TomlNoNonDecimalInteger>
	/**
	 * Disallow spacing around infix operators
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/no-space-dots.html
	 */
	'toml/no-space-dots'?: Linter.RuleEntry<[]>
	/**
	 * Disallow number separators that to not enhance readability.
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/no-unreadable-number-separator.html
	 */
	'toml/no-unreadable-number-separator'?: Linter.RuleEntry<[]>
	/**
	 * Require or disallow padding lines between pairs
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/padding-line-between-pairs.html
	 */
	'toml/padding-line-between-pairs'?: Linter.RuleEntry<[]>
	/**
	 * Require or disallow padding lines between tables
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/padding-line-between-tables.html
	 */
	'toml/padding-line-between-tables'?: Linter.RuleEntry<[]>
	/**
	 * Disallow precision of fractional seconds greater than the specified value.
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/precision-of-fractional-seconds.html
	 */
	'toml/precision-of-fractional-seconds'?: Linter.RuleEntry<TomlPrecisionOfFractionalSeconds>
	/**
	 * Disallow precision of integer greater than the specified value.
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/precision-of-integer.html
	 */
	'toml/precision-of-integer'?: Linter.RuleEntry<TomlPrecisionOfInteger>
	/**
	 * Require or disallow quotes around keys
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/quoted-keys.html
	 */
	'toml/quoted-keys'?: Linter.RuleEntry<TomlQuotedKeys>
	/**
	 * Require spacing around equals sign
	 *
	 * @deprecated
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/space-eq-sign.html
	 */
	'toml/space-eq-sign'?: Linter.RuleEntry<[]>
	/**
	 * Enforce consistent spacing after the `#` in a comment
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/spaced-comment.html
	 */
	'toml/spaced-comment'?: Linter.RuleEntry<TomlSpacedComment>
	/**
	 * Enforce consistent spacing inside table brackets
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/table-bracket-spacing.html
	 */
	'toml/table-bracket-spacing'?: Linter.RuleEntry<TomlTableBracketSpacing>
	/**
	 * Disallow defining tables out-of-order
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/tables-order.html
	 */
	'toml/tables-order'?: Linter.RuleEntry<[]>
	/**
	 * Disallow parsing errors in Vue custom blocks
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-toml/rules/vue-custom-block/no-parsing-error.html
	 */
	'toml/vue-custom-block/no-parsing-error'?: Linter.RuleEntry<[]>
	/**
	 * Require that function overload signatures be consecutive
	 *
	 * @see https://typescript-eslint.io/rules/adjacent-overload-signatures/
	 */
	'ts/adjacent-overload-signatures'?: Linter.RuleEntry<TsAdjacentOverloadSignatures>
	/**
	 * Require consistently using either `T[]` or `Array<T>` for arrays
	 *
	 * @see https://typescript-eslint.io/rules/array-type/
	 */
	'ts/array-type'?: Linter.RuleEntry<TsArrayType>
	/**
	 * Disallow awaiting a value that is not a Thenable
	 *
	 * @see https://typescript-eslint.io/rules/await-thenable/
	 */
	'ts/await-thenable'?: Linter.RuleEntry<TsAwaitThenable>
	/**
	 * Disallow `@ts-<directive>` comments or require descriptions after
	 * directives
	 *
	 * @see https://typescript-eslint.io/rules/ban-ts-comment/
	 */
	'ts/ban-ts-comment'?: Linter.RuleEntry<TsBanTsComment>
	/**
	 * Disallow `// tslint:<rule-flag>` comments
	 *
	 * @see https://typescript-eslint.io/rules/ban-tslint-comment/
	 */
	'ts/ban-tslint-comment'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that literals on classes are exposed in a consistent style
	 *
	 * @see https://typescript-eslint.io/rules/class-literal-property-style/
	 */
	'ts/class-literal-property-style'?: Linter.RuleEntry<TsClassLiteralPropertyStyle>
	/**
	 * Enforce that class methods utilize `this`
	 *
	 * @see https://typescript-eslint.io/rules/class-methods-use-this/
	 */
	'ts/class-methods-use-this'?: Linter.RuleEntry<TsClassMethodsUseThis>
	/**
	 * Enforce specifying generic type arguments on type annotation or constructor
	 * name of a constructor call
	 *
	 * @see https://typescript-eslint.io/rules/consistent-generic-constructors/
	 */
	'ts/consistent-generic-constructors'?: Linter.RuleEntry<TsConsistentGenericConstructors>
	/**
	 * Require or disallow the `Record` type
	 *
	 * @see https://typescript-eslint.io/rules/consistent-indexed-object-style/
	 */
	'ts/consistent-indexed-object-style'?: Linter.RuleEntry<TsConsistentIndexedObjectStyle>
	/**
	 * Require `return` statements to either always or never specify values
	 *
	 * @see https://typescript-eslint.io/rules/consistent-return/
	 */
	'ts/consistent-return'?: Linter.RuleEntry<TsConsistentReturn>
	/**
	 * Enforce consistent usage of type assertions
	 *
	 * @see https://typescript-eslint.io/rules/consistent-type-assertions/
	 */
	'ts/consistent-type-assertions'?: Linter.RuleEntry<TsConsistentTypeAssertions>
	/**
	 * Enforce type definitions to consistently use either `interface` or `type`
	 *
	 * @see https://typescript-eslint.io/rules/consistent-type-definitions/
	 */
	'ts/consistent-type-definitions'?: Linter.RuleEntry<TsConsistentTypeDefinitions>
	/**
	 * Enforce consistent usage of type exports
	 *
	 * @see https://typescript-eslint.io/rules/consistent-type-exports/
	 */
	'ts/consistent-type-exports'?: Linter.RuleEntry<TsConsistentTypeExports>
	/**
	 * Enforce consistent usage of type imports
	 *
	 * @see https://typescript-eslint.io/rules/consistent-type-imports/
	 */
	'ts/consistent-type-imports'?: Linter.RuleEntry<TsConsistentTypeImports>
	/**
	 * Enforce default parameters to be last
	 *
	 * @see https://typescript-eslint.io/rules/default-param-last/
	 */
	'ts/default-param-last'?: Linter.RuleEntry<[]>
	/**
	 * Enforce dot notation whenever possible
	 *
	 * @see https://typescript-eslint.io/rules/dot-notation/
	 */
	'ts/dot-notation'?: Linter.RuleEntry<TsDotNotation>
	/**
	 * Require explicit return types on functions and class methods
	 *
	 * @see https://typescript-eslint.io/rules/explicit-function-return-type/
	 */
	'ts/explicit-function-return-type'?: Linter.RuleEntry<TsExplicitFunctionReturnType>
	/**
	 * Require explicit accessibility modifiers on class properties and methods
	 *
	 * @see https://typescript-eslint.io/rules/explicit-member-accessibility/
	 */
	'ts/explicit-member-accessibility'?: Linter.RuleEntry<TsExplicitMemberAccessibility>
	/**
	 * Require explicit return and argument types on exported functions' and
	 * classes' public class methods
	 *
	 * @see https://typescript-eslint.io/rules/explicit-module-boundary-types/
	 */
	'ts/explicit-module-boundary-types'?: Linter.RuleEntry<TsExplicitModuleBoundaryTypes>
	/**
	 * Require or disallow initialization in variable declarations
	 *
	 * @see https://typescript-eslint.io/rules/init-declarations/
	 */
	'ts/init-declarations'?: Linter.RuleEntry<TsInitDeclarations>
	/**
	 * Enforce a maximum number of parameters in function definitions
	 *
	 * @see https://typescript-eslint.io/rules/max-params/
	 */
	'ts/max-params'?: Linter.RuleEntry<TsMaxParams>
	/**
	 * Require a consistent member declaration order
	 *
	 * @see https://typescript-eslint.io/rules/member-ordering/
	 */
	'ts/member-ordering'?: Linter.RuleEntry<TsMemberOrdering>
	/**
	 * Enforce using a particular method signature syntax
	 *
	 * @see https://typescript-eslint.io/rules/method-signature-style/
	 */
	'ts/method-signature-style'?: Linter.RuleEntry<TsMethodSignatureStyle>
	/**
	 * Enforce naming conventions for everything across a codebase
	 *
	 * @see https://typescript-eslint.io/rules/naming-convention/
	 */
	'ts/naming-convention'?: Linter.RuleEntry<TsNamingConvention>
	/**
	 * Disallow generic `Array` constructors
	 *
	 * @see https://typescript-eslint.io/rules/no-array-constructor/
	 */
	'ts/no-array-constructor'?: Linter.RuleEntry<[]>
	/**
	 * Disallow using the `delete` operator on array values
	 *
	 * @see https://typescript-eslint.io/rules/no-array-delete/
	 */
	'ts/no-array-delete'?: Linter.RuleEntry<[]>
	/**
	 * Require `.toString()` and `.toLocaleString()` to only be called on objects
	 * which provide useful information when stringified
	 *
	 * @see https://typescript-eslint.io/rules/no-base-to-string/
	 */
	'ts/no-base-to-string'?: Linter.RuleEntry<TsNoBaseToString>
	/**
	 * Disallow non-null assertion in locations that may be confusing
	 *
	 * @see https://typescript-eslint.io/rules/no-confusing-non-null-assertion/
	 */
	'ts/no-confusing-non-null-assertion'?: Linter.RuleEntry<[]>
	/**
	 * Require expressions of type void to appear in statement position
	 *
	 * @see https://typescript-eslint.io/rules/no-confusing-void-expression/
	 */
	'ts/no-confusing-void-expression'?: Linter.RuleEntry<TsNoConfusingVoidExpression>
	/**
	 * Disallow using code marked as `@deprecated`
	 *
	 * @see https://typescript-eslint.io/rules/no-deprecated/
	 */
	'ts/no-deprecated'?: Linter.RuleEntry<TsNoDeprecated>
	/**
	 * Disallow duplicate class members
	 *
	 * @see https://typescript-eslint.io/rules/no-dupe-class-members/
	 */
	'ts/no-dupe-class-members'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate enum member values
	 *
	 * @see https://typescript-eslint.io/rules/no-duplicate-enum-values/
	 */
	'ts/no-duplicate-enum-values'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate constituents of union or intersection types
	 *
	 * @see https://typescript-eslint.io/rules/no-duplicate-type-constituents/
	 */
	'ts/no-duplicate-type-constituents'?: Linter.RuleEntry<TsNoDuplicateTypeConstituents>
	/**
	 * Disallow using the `delete` operator on computed key expressions
	 *
	 * @see https://typescript-eslint.io/rules/no-dynamic-delete/
	 */
	'ts/no-dynamic-delete'?: Linter.RuleEntry<[]>
	/**
	 * Disallow empty functions
	 *
	 * @see https://typescript-eslint.io/rules/no-empty-function/
	 */
	'ts/no-empty-function'?: Linter.RuleEntry<TsNoEmptyFunction>
	/**
	 * Disallow the declaration of empty interfaces
	 *
	 * @deprecated
	 * @see https://typescript-eslint.io/rules/no-empty-interface/
	 */
	'ts/no-empty-interface'?: Linter.RuleEntry<TsNoEmptyInterface>
	/**
	 * Disallow accidentally using the "empty object" type
	 *
	 * @see https://typescript-eslint.io/rules/no-empty-object-type/
	 */
	'ts/no-empty-object-type'?: Linter.RuleEntry<TsNoEmptyObjectType>
	/**
	 * Disallow the `any` type
	 *
	 * @see https://typescript-eslint.io/rules/no-explicit-any/
	 */
	'ts/no-explicit-any'?: Linter.RuleEntry<TsNoExplicitAny>
	/**
	 * Disallow extra non-null assertions
	 *
	 * @see https://typescript-eslint.io/rules/no-extra-non-null-assertion/
	 */
	'ts/no-extra-non-null-assertion'?: Linter.RuleEntry<[]>
	/**
	 * Disallow classes used as namespaces
	 *
	 * @see https://typescript-eslint.io/rules/no-extraneous-class/
	 */
	'ts/no-extraneous-class'?: Linter.RuleEntry<TsNoExtraneousClass>
	/**
	 * Require Promise-like statements to be handled appropriately
	 *
	 * @see https://typescript-eslint.io/rules/no-floating-promises/
	 */
	'ts/no-floating-promises'?: Linter.RuleEntry<TsNoFloatingPromises>
	/**
	 * Disallow iterating over an array with a for-in loop
	 *
	 * @see https://typescript-eslint.io/rules/no-for-in-array/
	 */
	'ts/no-for-in-array'?: Linter.RuleEntry<[]>
	/**
	 * Disallow type operations that resolve to the "empty object" type
	 *
	 * @see https://typescript-eslint.io/rules/no-generated-empty-object-type/
	 */
	'ts/no-generated-empty-object-type'?: Linter.RuleEntry<[]>
	/**
	 * Disallow the use of `eval()`-like functions
	 *
	 * @see https://typescript-eslint.io/rules/no-implied-eval/
	 */
	'ts/no-implied-eval'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of top-level import type qualifier when an import only has
	 * specifiers with inline type qualifiers
	 *
	 * @see https://typescript-eslint.io/rules/no-import-type-side-effects/
	 */
	'ts/no-import-type-side-effects'?: Linter.RuleEntry<[]>
	/**
	 * Disallow explicit type declarations for variables or parameters initialized
	 * to a number, string, or boolean
	 *
	 * @see https://typescript-eslint.io/rules/no-inferrable-types/
	 */
	'ts/no-inferrable-types'?: Linter.RuleEntry<TsNoInferrableTypes>
	/**
	 * Disallow `this` keywords outside of classes or class-like objects
	 *
	 * @see https://typescript-eslint.io/rules/no-invalid-this/
	 */
	'ts/no-invalid-this'?: Linter.RuleEntry<TsNoInvalidThis>
	/**
	 * Disallow `void` type outside of generic or return types
	 *
	 * @see https://typescript-eslint.io/rules/no-invalid-void-type/
	 */
	'ts/no-invalid-void-type'?: Linter.RuleEntry<TsNoInvalidVoidType>
	/**
	 * Disallow function declarations that contain unsafe references inside loop
	 * statements
	 *
	 * @deprecated
	 * @see https://typescript-eslint.io/rules/no-loop-func/
	 */
	'ts/no-loop-func'?: Linter.RuleEntry<[]>
	/**
	 * Disallow literal numbers that lose precision
	 *
	 * @deprecated
	 * @see https://typescript-eslint.io/rules/no-loss-of-precision/
	 */
	'ts/no-loss-of-precision'?: Linter.RuleEntry<[]>
	/**
	 * Disallow magic numbers
	 *
	 * @see https://typescript-eslint.io/rules/no-magic-numbers/
	 */
	'ts/no-magic-numbers'?: Linter.RuleEntry<TsNoMagicNumbers>
	/**
	 * Disallow the `void` operator except when used to discard a value
	 *
	 * @see https://typescript-eslint.io/rules/no-meaningless-void-operator/
	 */
	'ts/no-meaningless-void-operator'?: Linter.RuleEntry<TsNoMeaninglessVoidOperator>
	/**
	 * Disallow return type annotations containing types not required by returned
	 * expressions
	 *
	 * @see https://typescript-eslint.io/rules/no-misleading-return-type/
	 */
	'ts/no-misleading-return-type'?: Linter.RuleEntry<[]>
	/**
	 * Enforce valid definition of `new` and `constructor`
	 *
	 * @see https://typescript-eslint.io/rules/no-misused-new/
	 */
	'ts/no-misused-new'?: Linter.RuleEntry<[]>
	/**
	 * Disallow Promises in places not designed to handle them
	 *
	 * @see https://typescript-eslint.io/rules/no-misused-promises/
	 */
	'ts/no-misused-promises'?: Linter.RuleEntry<TsNoMisusedPromises>
	/**
	 * Disallow using the spread operator when it might cause unexpected behavior
	 *
	 * @see https://typescript-eslint.io/rules/no-misused-spread/
	 */
	'ts/no-misused-spread'?: Linter.RuleEntry<TsNoMisusedSpread>
	/**
	 * Disallow enums from having both number and string members
	 *
	 * @see https://typescript-eslint.io/rules/no-mixed-enums/
	 */
	'ts/no-mixed-enums'?: Linter.RuleEntry<[]>
	/**
	 * Disallow TypeScript namespaces
	 *
	 * @see https://typescript-eslint.io/rules/no-namespace/
	 */
	'ts/no-namespace'?: Linter.RuleEntry<TsNoNamespace>
	/**
	 * Disallow non-null assertions in the left operand of a nullish coalescing
	 * operator
	 *
	 * @see https://typescript-eslint.io/rules/no-non-null-asserted-nullish-coalescing/
	 */
	'ts/no-non-null-asserted-nullish-coalescing'?: Linter.RuleEntry<[]>
	/**
	 * Disallow non-null assertions after an optional chain expression
	 *
	 * @see https://typescript-eslint.io/rules/no-non-null-asserted-optional-chain/
	 */
	'ts/no-non-null-asserted-optional-chain'?: Linter.RuleEntry<[]>
	/**
	 * Disallow non-null assertions using the `!` postfix operator
	 *
	 * @see https://typescript-eslint.io/rules/no-non-null-assertion/
	 */
	'ts/no-non-null-assertion'?: Linter.RuleEntry<[]>
	/**
	 * Disallow variable redeclaration
	 *
	 * @see https://typescript-eslint.io/rules/no-redeclare/
	 */
	'ts/no-redeclare'?: Linter.RuleEntry<TsNoRedeclare>
	/**
	 * Disallow members of unions and intersections that do nothing or override
	 * type information
	 *
	 * @see https://typescript-eslint.io/rules/no-redundant-type-constituents/
	 */
	'ts/no-redundant-type-constituents'?: Linter.RuleEntry<[]>
	/**
	 * Disallow invocation of `require()`
	 *
	 * @see https://typescript-eslint.io/rules/no-require-imports/
	 */
	'ts/no-require-imports'?: Linter.RuleEntry<TsNoRequireImports>
	/**
	 * Disallow specified modules when loaded by `import`
	 *
	 * @deprecated
	 * @see https://typescript-eslint.io/rules/no-restricted-imports/
	 */
	'ts/no-restricted-imports'?: Linter.RuleEntry<TsNoRestrictedImports>
	/**
	 * Disallow certain types
	 *
	 * @see https://typescript-eslint.io/rules/no-restricted-types/
	 */
	'ts/no-restricted-types'?: Linter.RuleEntry<TsNoRestrictedTypes>
	/**
	 * Disallow variable declarations from shadowing variables declared in the
	 * outer scope
	 *
	 * @see https://typescript-eslint.io/rules/no-shadow/
	 */
	'ts/no-shadow'?: Linter.RuleEntry<TsNoShadow>
	/**
	 * Disallow aliasing `this`
	 *
	 * @see https://typescript-eslint.io/rules/no-this-alias/
	 */
	'ts/no-this-alias'?: Linter.RuleEntry<TsNoThisAlias>
	/**
	 * Disallow type aliases
	 *
	 * @deprecated
	 * @see https://typescript-eslint.io/rules/no-type-alias/
	 */
	'ts/no-type-alias'?: Linter.RuleEntry<TsNoTypeAlias>
	/**
	 * Disallow unnecessary equality comparisons against boolean literals
	 *
	 * @see https://typescript-eslint.io/rules/no-unnecessary-boolean-literal-compare/
	 */
	'ts/no-unnecessary-boolean-literal-compare'?: Linter.RuleEntry<TsNoUnnecessaryBooleanLiteralCompare>
	/**
	 * Disallow conditionals where the type is always truthy or always falsy
	 *
	 * @see https://typescript-eslint.io/rules/no-unnecessary-condition/
	 */
	'ts/no-unnecessary-condition'?: Linter.RuleEntry<TsNoUnnecessaryCondition>
	/**
	 * Disallow unnecessary assignment of constructor property parameter
	 *
	 * @see https://typescript-eslint.io/rules/no-unnecessary-parameter-property-assignment/
	 */
	'ts/no-unnecessary-parameter-property-assignment'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary namespace qualifiers
	 *
	 * @see https://typescript-eslint.io/rules/no-unnecessary-qualifier/
	 */
	'ts/no-unnecessary-qualifier'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary template expressions
	 *
	 * @see https://typescript-eslint.io/rules/no-unnecessary-template-expression/
	 */
	'ts/no-unnecessary-template-expression'?: Linter.RuleEntry<[]>
	/**
	 * Disallow type annotations that are the same as the type TypeScript would
	 * infer
	 *
	 * @see https://typescript-eslint.io/rules/no-unnecessary-type-annotations/
	 */
	'ts/no-unnecessary-type-annotations'?: Linter.RuleEntry<[]>
	/**
	 * Disallow type arguments that are equal to the default
	 *
	 * @see https://typescript-eslint.io/rules/no-unnecessary-type-arguments/
	 */
	'ts/no-unnecessary-type-arguments'?: Linter.RuleEntry<[]>
	/**
	 * Disallow type assertions that do not change the type of an expression
	 *
	 * @see https://typescript-eslint.io/rules/no-unnecessary-type-assertion/
	 */
	'ts/no-unnecessary-type-assertion'?: Linter.RuleEntry<TsNoUnnecessaryTypeAssertion>
	/**
	 * Disallow unnecessary constraints on generic types
	 *
	 * @see https://typescript-eslint.io/rules/no-unnecessary-type-constraint/
	 */
	'ts/no-unnecessary-type-constraint'?: Linter.RuleEntry<[]>
	/**
	 * Disallow conversion idioms when they do not change the type or value of the
	 * expression
	 *
	 * @see https://typescript-eslint.io/rules/no-unnecessary-type-conversion/
	 */
	'ts/no-unnecessary-type-conversion'?: Linter.RuleEntry<[]>
	/**
	 * Disallow type parameters that aren't used multiple times
	 *
	 * @see https://typescript-eslint.io/rules/no-unnecessary-type-parameters/
	 */
	'ts/no-unnecessary-type-parameters'?: Linter.RuleEntry<[]>
	/**
	 * Disallow calling a function with a value with type `any`
	 *
	 * @see https://typescript-eslint.io/rules/no-unsafe-argument/
	 */
	'ts/no-unsafe-argument'?: Linter.RuleEntry<[]>
	/**
	 * Disallow assigning a value with type `any` to variables and properties
	 *
	 * @see https://typescript-eslint.io/rules/no-unsafe-assignment/
	 */
	'ts/no-unsafe-assignment'?: Linter.RuleEntry<[]>
	/**
	 * Disallow calling a value with type `any`
	 *
	 * @see https://typescript-eslint.io/rules/no-unsafe-call/
	 */
	'ts/no-unsafe-call'?: Linter.RuleEntry<[]>
	/**
	 * Disallow assigning non-instance values to class instance typed locations
	 *
	 * @see https://typescript-eslint.io/rules/no-unsafe-class-instance-assignment/
	 */
	'ts/no-unsafe-class-instance-assignment'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unsafe declaration merging
	 *
	 * @see https://typescript-eslint.io/rules/no-unsafe-declaration-merging/
	 */
	'ts/no-unsafe-declaration-merging'?: Linter.RuleEntry<[]>
	/**
	 * Disallow assigning non-enum values to enum typed locations
	 *
	 * @see https://typescript-eslint.io/rules/no-unsafe-enum-assignment/
	 */
	'ts/no-unsafe-enum-assignment'?: Linter.RuleEntry<[]>
	/**
	 * Disallow comparing an enum value with a non-enum value
	 *
	 * @see https://typescript-eslint.io/rules/no-unsafe-enum-comparison/
	 */
	'ts/no-unsafe-enum-comparison'?: Linter.RuleEntry<[]>
	/**
	 * Disallow using the unsafe built-in Function type
	 *
	 * @see https://typescript-eslint.io/rules/no-unsafe-function-type/
	 */
	'ts/no-unsafe-function-type'?: Linter.RuleEntry<[]>
	/**
	 * Disallow member access on a value with type `any`
	 *
	 * @see https://typescript-eslint.io/rules/no-unsafe-member-access/
	 */
	'ts/no-unsafe-member-access'?: Linter.RuleEntry<TsNoUnsafeMemberAccess>
	/**
	 * Disallow using a value with type `never`
	 *
	 * @see https://typescript-eslint.io/rules/no-unsafe-never/
	 */
	'ts/no-unsafe-never'?: Linter.RuleEntry<[]>
	/**
	 * Disallow arithmetic, bitwise, and relational operations on a value with
	 * type `any`
	 *
	 * @see https://typescript-eslint.io/rules/no-unsafe-operand/
	 */
	'ts/no-unsafe-operand'?: Linter.RuleEntry<[]>
	/**
	 * Disallow returning a value with type `any` from a function
	 *
	 * @see https://typescript-eslint.io/rules/no-unsafe-return/
	 */
	'ts/no-unsafe-return'?: Linter.RuleEntry<[]>
	/**
	 * Disallow type assertions that narrow a type
	 *
	 * @see https://typescript-eslint.io/rules/no-unsafe-type-assertion/
	 */
	'ts/no-unsafe-type-assertion'?: Linter.RuleEntry<[]>
	/**
	 * Require unary negation to take a number
	 *
	 * @see https://typescript-eslint.io/rules/no-unsafe-unary-minus/
	 */
	'ts/no-unsafe-unary-minus'?: Linter.RuleEntry<[]>
	/**
	 * Disallow members of inline object types that are never destructured
	 *
	 * @see https://typescript-eslint.io/rules/no-unused-destructure-type-properties/
	 */
	'ts/no-unused-destructure-type-properties'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unused expressions
	 *
	 * @see https://typescript-eslint.io/rules/no-unused-expressions/
	 */
	'ts/no-unused-expressions'?: Linter.RuleEntry<TsNoUnusedExpressions>
	/**
	 * Disallow unused private class members
	 *
	 * @see https://typescript-eslint.io/rules/no-unused-private-class-members/
	 */
	'ts/no-unused-private-class-members'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unused variables
	 *
	 * @see https://typescript-eslint.io/rules/no-unused-vars/
	 */
	'ts/no-unused-vars'?: Linter.RuleEntry<TsNoUnusedVars>
	/**
	 * Disallow the use of variables before they are defined
	 *
	 * @see https://typescript-eslint.io/rules/no-use-before-define/
	 */
	'ts/no-use-before-define'?: Linter.RuleEntry<TsNoUseBeforeDefine>
	/**
	 * Disallow unnecessary constructors
	 *
	 * @see https://typescript-eslint.io/rules/no-useless-constructor/
	 */
	'ts/no-useless-constructor'?: Linter.RuleEntry<[]>
	/**
	 * Disallow default values that will never be used
	 *
	 * @see https://typescript-eslint.io/rules/no-useless-default-assignment/
	 */
	'ts/no-useless-default-assignment'?: Linter.RuleEntry<TsNoUselessDefaultAssignment>
	/**
	 * Disallow empty exports that don't change anything in a module file
	 *
	 * @see https://typescript-eslint.io/rules/no-useless-empty-export/
	 */
	'ts/no-useless-empty-export'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `require` statements except in import statements
	 *
	 * @deprecated
	 * @see https://typescript-eslint.io/rules/no-var-requires/
	 */
	'ts/no-var-requires'?: Linter.RuleEntry<TsNoVarRequires>
	/**
	 * Disallow using confusing built-in primitive class wrappers
	 *
	 * @see https://typescript-eslint.io/rules/no-wrapper-object-types/
	 */
	'ts/no-wrapper-object-types'?: Linter.RuleEntry<[]>
	/**
	 * Enforce non-null assertions over explicit type assertions
	 *
	 * @see https://typescript-eslint.io/rules/non-nullable-type-assertion-style/
	 */
	'ts/non-nullable-type-assertion-style'?: Linter.RuleEntry<[]>
	/**
	 * Disallow throwing non-`Error` values as exceptions
	 *
	 * @see https://typescript-eslint.io/rules/only-throw-error/
	 */
	'ts/only-throw-error'?: Linter.RuleEntry<TsOnlyThrowError>
	/**
	 * Require or disallow parameter properties in class constructors
	 *
	 * @see https://typescript-eslint.io/rules/parameter-properties/
	 */
	'ts/parameter-properties'?: Linter.RuleEntry<TsParameterProperties>
	/**
	 * Enforce the use of `as const` over literal type
	 *
	 * @see https://typescript-eslint.io/rules/prefer-as-const/
	 */
	'ts/prefer-as-const'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using `.at()` with a negative index over subtracting from `.length`
	 *
	 * @see https://typescript-eslint.io/rules/prefer-at/
	 */
	'ts/prefer-at'?: Linter.RuleEntry<TsPreferAt>
	/**
	 * Require destructuring from arrays and/or objects
	 *
	 * @see https://typescript-eslint.io/rules/prefer-destructuring/
	 */
	'ts/prefer-destructuring'?: Linter.RuleEntry<TsPreferDestructuring>
	/**
	 * Require each enum member value to be explicitly initialized
	 *
	 * @see https://typescript-eslint.io/rules/prefer-enum-initializers/
	 */
	'ts/prefer-enum-initializers'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of Array.prototype.find() over Array.prototype.filter()
	 * followed by [0] when looking for a single result
	 *
	 * @see https://typescript-eslint.io/rules/prefer-find/
	 */
	'ts/prefer-find'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of `for-of` loop over the standard `for` loop where
	 * possible
	 *
	 * @see https://typescript-eslint.io/rules/prefer-for-of/
	 */
	'ts/prefer-for-of'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using function types instead of interfaces with call signatures
	 *
	 * @see https://typescript-eslint.io/rules/prefer-function-type/
	 */
	'ts/prefer-function-type'?: Linter.RuleEntry<[]>
	/**
	 * Enforce `includes` method over `indexOf` method
	 *
	 * @see https://typescript-eslint.io/rules/prefer-includes/
	 */
	'ts/prefer-includes'?: Linter.RuleEntry<[]>
	/**
	 * Require all enum members to be literal values
	 *
	 * @see https://typescript-eslint.io/rules/prefer-literal-enum-member/
	 */
	'ts/prefer-literal-enum-member'?: Linter.RuleEntry<TsPreferLiteralEnumMember>
	/**
	 * Require using `namespace` keyword over `module` keyword to declare custom
	 * TypeScript modules
	 *
	 * @see https://typescript-eslint.io/rules/prefer-namespace-keyword/
	 */
	'ts/prefer-namespace-keyword'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using the nullish coalescing operator instead of logical
	 * assignments or chaining
	 *
	 * @see https://typescript-eslint.io/rules/prefer-nullish-coalescing/
	 */
	'ts/prefer-nullish-coalescing'?: Linter.RuleEntry<TsPreferNullishCoalescing>
	/**
	 * Enforce using concise optional chain expressions instead of chained logical
	 * ands, negated logical ors, or empty objects
	 *
	 * @see https://typescript-eslint.io/rules/prefer-optional-chain/
	 */
	'ts/prefer-optional-chain'?: Linter.RuleEntry<TsPreferOptionalChain>
	/**
	 * Require using Error objects as Promise rejection reasons
	 *
	 * @see https://typescript-eslint.io/rules/prefer-promise-reject-errors/
	 */
	'ts/prefer-promise-reject-errors'?: Linter.RuleEntry<TsPreferPromiseRejectErrors>
	/**
	 * Require private members to be marked as `readonly` if they're never
	 * modified outside of the constructor
	 *
	 * @see https://typescript-eslint.io/rules/prefer-readonly/
	 */
	'ts/prefer-readonly'?: Linter.RuleEntry<TsPreferReadonly>
	/**
	 * Require function parameters to be typed as `readonly` to prevent accidental
	 * mutation of inputs
	 *
	 * @see https://typescript-eslint.io/rules/prefer-readonly-parameter-types/
	 */
	'ts/prefer-readonly-parameter-types'?: Linter.RuleEntry<TsPreferReadonlyParameterTypes>
	/**
	 * Enforce using type parameter when calling `Array#reduce` instead of using a
	 * type assertion
	 *
	 * @see https://typescript-eslint.io/rules/prefer-reduce-type-parameter/
	 */
	'ts/prefer-reduce-type-parameter'?: Linter.RuleEntry<[]>
	/**
	 * Enforce `RegExp#exec` over `String#match` if no global flag is provided
	 *
	 * @see https://typescript-eslint.io/rules/prefer-regexp-exec/
	 */
	'ts/prefer-regexp-exec'?: Linter.RuleEntry<[]>
	/**
	 * Enforce that `this` is used when only `this` type is returned
	 *
	 * @see https://typescript-eslint.io/rules/prefer-return-this-type/
	 */
	'ts/prefer-return-this-type'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using `String#startsWith` and `String#endsWith` over other
	 * equivalent methods of checking substrings
	 *
	 * @see https://typescript-eslint.io/rules/prefer-string-starts-ends-with/
	 */
	'ts/prefer-string-starts-ends-with'?: Linter.RuleEntry<TsPreferStringStartsEndsWith>
	/**
	 * Enforce using `@ts-expect-error` over `@ts-ignore`
	 *
	 * @deprecated
	 * @see https://typescript-eslint.io/rules/prefer-ts-expect-error/
	 */
	'ts/prefer-ts-expect-error'?: Linter.RuleEntry<[]>
	/**
	 * Require any function or method that returns a Promise to be marked async
	 *
	 * @see https://typescript-eslint.io/rules/promise-function-async/
	 */
	'ts/promise-function-async'?: Linter.RuleEntry<TsPromiseFunctionAsync>
	/**
	 * Enforce that `get()` types should be assignable to their equivalent `set()`
	 * type
	 *
	 * @see https://typescript-eslint.io/rules/related-getter-setter-pairs/
	 */
	'ts/related-getter-setter-pairs'?: Linter.RuleEntry<[]>
	/**
	 * Require `Array#sort` and `Array#toSorted` calls to always provide a
	 * `compareFunction`
	 *
	 * @see https://typescript-eslint.io/rules/require-array-sort-compare/
	 */
	'ts/require-array-sort-compare'?: Linter.RuleEntry<TsRequireArraySortCompare>
	/**
	 * Disallow async functions which do not return promises and have no `await`
	 * expression
	 *
	 * @see https://typescript-eslint.io/rules/require-await/
	 */
	'ts/require-await'?: Linter.RuleEntry<[]>
	/**
	 * Require exporting types that are used in exports
	 *
	 * @see https://typescript-eslint.io/rules/require-types-exports/
	 */
	'ts/require-types-exports'?: Linter.RuleEntry<[]>
	/**
	 * Disallow using `<`, `<=`, `>`, and `>=` on objects that do not define how
	 * to convert to a primitive
	 *
	 * @see https://typescript-eslint.io/rules/restrict-comparison-operands/
	 */
	'ts/restrict-comparison-operands'?: Linter.RuleEntry<[]>
	/**
	 * Require both operands of addition to be the same type and be `bigint`,
	 * `number`, or `string`
	 *
	 * @see https://typescript-eslint.io/rules/restrict-plus-operands/
	 */
	'ts/restrict-plus-operands'?: Linter.RuleEntry<TsRestrictPlusOperands>
	/**
	 * Enforce template literal expressions to be of `string` type
	 *
	 * @see https://typescript-eslint.io/rules/restrict-template-expressions/
	 */
	'ts/restrict-template-expressions'?: Linter.RuleEntry<TsRestrictTemplateExpressions>
	/**
	 * Enforce consistent awaiting of returned promises
	 *
	 * @see https://typescript-eslint.io/rules/return-await/
	 */
	'ts/return-await'?: Linter.RuleEntry<TsReturnAwait>
	/**
	 * Enforce constituents of a type union/intersection to be sorted
	 * alphabetically
	 *
	 * @deprecated
	 * @see https://typescript-eslint.io/rules/sort-type-constituents/
	 */
	'ts/sort-type-constituents'?: Linter.RuleEntry<TsSortTypeConstituents>
	/**
	 * Disallow certain types in boolean expressions
	 *
	 * @see https://typescript-eslint.io/rules/strict-boolean-expressions/
	 */
	'ts/strict-boolean-expressions'?: Linter.RuleEntry<TsStrictBooleanExpressions>
	/**
	 * Disallow passing a value-returning function in a position accepting a void
	 * function
	 *
	 * @see https://typescript-eslint.io/rules/strict-void-return/
	 */
	'ts/strict-void-return'?: Linter.RuleEntry<TsStrictVoidReturn>
	/**
	 * Require switch-case statements to be exhaustive
	 *
	 * @see https://typescript-eslint.io/rules/switch-exhaustiveness-check/
	 */
	'ts/switch-exhaustiveness-check'?: Linter.RuleEntry<TsSwitchExhaustivenessCheck>
	/**
	 * Disallow certain triple slash directives in favor of ES6-style import
	 * declarations
	 *
	 * @see https://typescript-eslint.io/rules/triple-slash-reference/
	 */
	'ts/triple-slash-reference'?: Linter.RuleEntry<TsTripleSlashReference>
	/**
	 * Require type annotations in certain places
	 *
	 * @deprecated
	 * @see https://typescript-eslint.io/rules/typedef/
	 */
	'ts/typedef'?: Linter.RuleEntry<TsTypedef>
	/**
	 * Enforce unbound methods are called with their expected scope
	 *
	 * @see https://typescript-eslint.io/rules/unbound-method/
	 */
	'ts/unbound-method'?: Linter.RuleEntry<TsUnboundMethod>
	/**
	 * Disallow two overloads that could be unified into one with a union or an
	 * optional/rest parameter
	 *
	 * @see https://typescript-eslint.io/rules/unified-signatures/
	 */
	'ts/unified-signatures'?: Linter.RuleEntry<TsUnifiedSignatures>
	/**
	 * Enforce typing arguments in Promise rejection callbacks as `unknown`
	 *
	 * @see https://typescript-eslint.io/rules/use-unknown-in-catch-callback-variable/
	 */
	'ts/use-unknown-in-catch-callback-variable'?: Linter.RuleEntry<[]>
	/**
	 * Require or disallow Unicode byte order mark (BOM)
	 *
	 * @see https://eslint.org/docs/latest/rules/unicode-bom
	 */
	'unicode-bom'?: Linter.RuleEntry<UnicodeBom>
	/**
	 * Prefer better DOM traversal APIs.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/better-dom-traversing.md
	 */
	'unicorn/better-dom-traversing'?: Linter.RuleEntry<[]>
	/**
	 * Removed. Prefer `eslint-plugin-regexp`
	 *
	 * @deprecated
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/deleted-and-deprecated-rules.md#better-regex
	 */
	'unicorn/better-regex'?: Linter.RuleEntry<[]>
	/**
	 * Enforce a specific parameter name in catch clauses.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/catch-error-name.md
	 */
	'unicorn/catch-error-name'?: Linter.RuleEntry<UnicornCatchErrorName>
	/**
	 * Enforce consistent class references in static methods.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/class-reference-in-static-methods.md
	 */
	'unicorn/class-reference-in-static-methods'?: Linter.RuleEntry<UnicornClassReferenceInStaticMethods>
	/**
	 * Enforce consistent spacing before and after commas in JSON and SOML.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/comma-spacing.md
	 */
	'unicorn/comma-spacing'?: Linter.RuleEntry<[]>
	/**
	 * Enforce better comment content.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/comment-content.md
	 */
	'unicorn/comment-content'?: Linter.RuleEntry<UnicornCommentContent>
	/**
	 * Enforce a consistent return style for multiline arrow function bodies.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/consistent-arrow-return-style.md
	 */
	'unicorn/consistent-arrow-return-style'?: Linter.RuleEntry<[]>
	/**
	 * Enforce consistent assertion style with `node:assert`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/consistent-assert.md
	 */
	'unicorn/consistent-assert'?: Linter.RuleEntry<[]>
	/**
	 * Enforce consistent naming for boolean names.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/consistent-boolean-name.md
	 */
	'unicorn/consistent-boolean-name'?: Linter.RuleEntry<UnicornConsistentBooleanName>
	/**
	 * Enforce consistent class member order.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/consistent-class-member-order.md
	 */
	'unicorn/consistent-class-member-order'?: Linter.RuleEntry<UnicornConsistentClassMemberOrder>
	/**
	 * Enforce consistent spelling of compound words in identifiers.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/consistent-compound-words.md
	 */
	'unicorn/consistent-compound-words'?: Linter.RuleEntry<UnicornConsistentCompoundWords>
	/**
	 * Enforce consistent conditional object spread style.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/consistent-conditional-object-spread.md
	 */
	'unicorn/consistent-conditional-object-spread'?: Linter.RuleEntry<UnicornConsistentConditionalObjectSpread>
	/**
	 * Prefer passing `Date` directly to the constructor when cloning.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/consistent-date-clone.md
	 */
	'unicorn/consistent-date-clone'?: Linter.RuleEntry<[]>
	/**
	 * Use destructured variables over properties.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/consistent-destructuring.md
	 */
	'unicorn/consistent-destructuring'?: Linter.RuleEntry<[]>
	/**
	 * Prefer consistent types when spreading a ternary in an array literal.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/consistent-empty-array-spread.md
	 */
	'unicorn/consistent-empty-array-spread'?: Linter.RuleEntry<[]>
	/**
	 * Enforce consistent style for element existence checks with `indexOf()`,
	 * `lastIndexOf()`, `findIndex()`, and `findLastIndex()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/consistent-existence-index-check.md
	 */
	'unicorn/consistent-existence-index-check'?: Linter.RuleEntry<[]>
	/**
	 * Enforce consistent decorator position on exported classes.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/consistent-export-decorator-position.md
	 */
	'unicorn/consistent-export-decorator-position'?: Linter.RuleEntry<UnicornConsistentExportDecoratorPosition>
	/**
	 * Move function definitions to the highest possible scope.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/consistent-function-scoping.md
	 */
	'unicorn/consistent-function-scoping'?: Linter.RuleEntry<UnicornConsistentFunctionScoping>
	/**
	 * Enforce function syntax by role.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/consistent-function-style.md
	 */
	'unicorn/consistent-function-style'?: Linter.RuleEntry<UnicornConsistentFunctionStyle>
	/**
	 * Enforce consistent JSON file reads before `JSON.parse()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/consistent-json-file-read.md
	 */
	'unicorn/consistent-json-file-read'?: Linter.RuleEntry<UnicornConsistentJsonFileRead>
	/**
	 * Enforce consistent optional chaining for same-base member access.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/consistent-optional-chaining.md
	 */
	'unicorn/consistent-optional-chaining'?: Linter.RuleEntry<[]>
	/**
	 * Enforce consistent style for escaping `${` in template literals.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/consistent-template-literal-escape.md
	 */
	'unicorn/consistent-template-literal-escape'?: Linter.RuleEntry<[]>
	/**
	 * Enforce consistent labels on tuple type elements.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/consistent-tuple-labels.md
	 */
	'unicorn/consistent-tuple-labels'?: Linter.RuleEntry<[]>
	/**
	 * Enforce correct `Error` subclassing.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/custom-error-definition.md
	 */
	'unicorn/custom-error-definition'?: Linter.RuleEntry<UnicornCustomErrorDefinition>
	/**
	 * Enforce consistent default export declarations.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/default-export-style.md
	 */
	'unicorn/default-export-style'?: Linter.RuleEntry<UnicornDefaultExportStyle>
	/**
	 * Enforce consistent style for DOM element dataset access.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/dom-node-dataset.md
	 */
	'unicorn/dom-node-dataset'?: Linter.RuleEntry<UnicornDomNodeDataset>
	/**
	 * Enforce no spaces between braces.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/empty-brace-spaces.md
	 */
	'unicorn/empty-brace-spaces'?: Linter.RuleEntry<[]>
	/**
	 * Enforce passing a `message` value when creating a built-in error.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/error-message.md
	 */
	'unicorn/error-message'?: Linter.RuleEntry<[]>
	/**
	 * Require escape sequences to use uppercase or lowercase values.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/escape-case.md
	 */
	'unicorn/escape-case'?: Linter.RuleEntry<UnicornEscapeCase>
	/**
	 * Add expiration conditions to TODO comments.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/expiring-todo-comments.md
	 */
	'unicorn/expiring-todo-comments'?: Linter.RuleEntry<UnicornExpiringTodoComments>
	/**
	 * Enforce explicitly comparing the `length` or `size` property of a value.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/explicit-length-check.md
	 */
	'unicorn/explicit-length-check'?: Linter.RuleEntry<UnicornExplicitLengthCheck>
	/**
	 * Enforce or disallow explicit `delay` argument for `setTimeout()` and
	 * `setInterval()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/explicit-timer-delay.md
	 */
	'unicorn/explicit-timer-delay'?: Linter.RuleEntry<UnicornExplicitTimerDelay>
	/**
	 * Enforce a case style for filenames and directory names.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/filename-case.md
	 */
	'unicorn/filename-case'?: Linter.RuleEntry<UnicornFilenameCase>
	/**
	 * Require identifiers to match a specified regular expression.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/id-match.md
	 */
	'unicorn/id-match'?: Linter.RuleEntry<UnicornIdMatch>
	/**
	 * Enforce specific import styles per module.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/import-style.md
	 */
	'unicorn/import-style'?: Linter.RuleEntry<UnicornImportStyle>
	/**
	 * Enforce consistent indentation in JSON and CSS.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/indent.md
	 */
	'unicorn/indent'?: Linter.RuleEntry<UnicornIndent>
	/**
	 * Prevent usage of variables from outside the scope of isolated functions.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/isolated-functions.md
	 */
	'unicorn/isolated-functions'?: Linter.RuleEntry<UnicornIsolatedFunctions>
	/**
	 * Enforce a consistent style for optional loop sources.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/iteration-fallback-style.md
	 */
	'unicorn/iteration-fallback-style'?: Linter.RuleEntry<UnicornIterationFallbackStyle>
	/**
	 * Enforce a case style for data keys.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/key-name-casing.md
	 */
	'unicorn/key-name-casing'?: Linter.RuleEntry<UnicornKeyNameCasing>
	/**
	 * Require or disallow logical assignment operator shorthand
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/logical-assignment-operators.md
	 */
	'unicorn/logical-assignment-operators'?: Linter.RuleEntry<UnicornLogicalAssignmentOperators>
	/**
	 * Limit the depth of nested calls.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/max-nested-calls.md
	 */
	'unicorn/max-nested-calls'?: Linter.RuleEntry<UnicornMaxNestedCalls>
	/**
	 * Enforce replacements for variable, property, and filenames.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/name-replacements.md
	 */
	'unicorn/name-replacements'?: Linter.RuleEntry<UnicornNameReplacements>
	/**
	 * Enforce correct use of `new` for builtin constructors.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/new-for-builtins.md
	 */
	'unicorn/new-for-builtins'?: Linter.RuleEntry<[]>
	/**
	 * Enforce specifying rules to disable in `eslint-disable` comments.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-abusive-eslint-disable.md
	 */
	'unicorn/no-abusive-eslint-disable'?: Linter.RuleEntry<[]>
	/**
	 * Disallow recursive access to `this` within getters and setters.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-accessor-recursion.md
	 */
	'unicorn/no-accessor-recursion'?: Linter.RuleEntry<[]>
	/**
	 * Disallow bitwise operators where a logical operator was likely intended.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-accidental-bitwise-operator.md
	 */
	'unicorn/no-accidental-bitwise-operator'?: Linter.RuleEntry<[]>
	/**
	 * Disallow adjacent plain block comments that can be merged.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-adjacent-block-comments.md
	 */
	'unicorn/no-adjacent-block-comments'?: Linter.RuleEntry<UnicornNoAdjacentBlockComments>
	/**
	 * Disallow anonymous functions and classes as the default export.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-anonymous-default-export.md
	 */
	'unicorn/no-anonymous-default-export'?: Linter.RuleEntry<[]>
	/**
	 * Prevent passing a function reference directly to iterator methods.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-array-callback-reference.md
	 */
	'unicorn/no-array-callback-reference'?: Linter.RuleEntry<UnicornNoArrayCallbackReference>
	/**
	 * Disallow array accumulation with `Array#concat()` in loops.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-array-concat-in-loop.md
	 */
	'unicorn/no-array-concat-in-loop'?: Linter.RuleEntry<[]>
	/**
	 * Disallow using reference values as `Array#fill()` values.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-array-fill-with-reference-type.md
	 */
	'unicorn/no-array-fill-with-reference-type'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `.fill()` after `Array.from({length: …})`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-array-from-fill.md
	 */
	'unicorn/no-array-from-fill'?: Linter.RuleEntry<[]>
	/**
	 * Disallow front-of-array mutation.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-array-front-mutation.md
	 */
	'unicorn/no-array-front-mutation'?: Linter.RuleEntry<[]>
	/**
	 * Disallow using the `this` argument in array methods.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-array-method-this-argument.md
	 */
	'unicorn/no-array-method-this-argument'?: Linter.RuleEntry<[]>
	/**
	 * Replaced by `unicorn/prefer-single-call` which covers more cases.
	 *
	 * @deprecated
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/deleted-and-deprecated-rules.md#no-array-push-push
	 */
	'unicorn/no-array-push-push'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `Array#reduce()` and `Array#reduceRight()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-array-reduce.md
	 */
	'unicorn/no-array-reduce'?: Linter.RuleEntry<UnicornNoArrayReduce>
	/**
	 * Prefer `Array#toReversed()` over `Array#reverse()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-array-reverse.md
	 */
	'unicorn/no-array-reverse'?: Linter.RuleEntry<UnicornNoArrayReverse>
	/**
	 * Prefer `Array#toSorted()` over `Array#sort()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-array-sort.md
	 */
	'unicorn/no-array-sort'?: Linter.RuleEntry<UnicornNoArraySort>
	/**
	 * Disallow sorting arrays to get the minimum or maximum value.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-array-sort-for-min-max.md
	 */
	'unicorn/no-array-sort-for-min-max'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Array#toSpliced()` over `Array#splice()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-array-splice.md
	 */
	'unicorn/no-array-splice'?: Linter.RuleEntry<[]>
	/**
	 * Disallow asterisk prefixes and shared indentation in multiline comments.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-asterisk-prefix-in-documentation-comments.md
	 */
	'unicorn/no-asterisk-prefix-in-documentation-comments'?: Linter.RuleEntry<[]>
	/**
	 * Disallow asynchronous callbacks in synchronous iterator helpers.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-async-iterator-callback.md
	 */
	'unicorn/no-async-iterator-callback'?: Linter.RuleEntry<[]>
	/**
	 * Disallow async functions as `Promise#finally()` callbacks.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-async-promise-finally.md
	 */
	'unicorn/no-async-promise-finally'?: Linter.RuleEntry<[]>
	/**
	 * Disallow member access from await expression.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-await-expression-member.md
	 */
	'unicorn/no-await-expression-member'?: Linter.RuleEntry<[]>
	/**
	 * Disallow using `await` in `Promise` method parameters.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-await-in-promise-methods.md
	 */
	'unicorn/no-await-in-promise-methods'?: Linter.RuleEntry<[]>
	/**
	 * Disallow barrel files.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-barrel-files.md
	 */
	'unicorn/no-barrel-files'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary `Blob` to `File` conversion.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-blob-to-file.md
	 */
	'unicorn/no-blob-to-file'?: Linter.RuleEntry<[]>
	/**
	 * Disallow boolean-returning sort comparators.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-boolean-sort-comparator.md
	 */
	'unicorn/no-boolean-sort-comparator'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `break` and optionally `continue` in nested loops and switches
	 * inside loops.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-break-in-nested-loop.md
	 */
	'unicorn/no-break-in-nested-loop'?: Linter.RuleEntry<UnicornNoBreakInNestedLoop>
	/**
	 * Prefer drawing canvases directly instead of converting them to images.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-canvas-to-image.md
	 */
	'unicorn/no-canvas-to-image'?: Linter.RuleEntry<[]>
	/**
	 * Disallow rewriting the message of a caught error before rethrowing it.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-caught-error-message-rewrite.md
	 */
	'unicorn/no-caught-error-message-rewrite'?: Linter.RuleEntry<[]>
	/**
	 * Disallow chained comparisons such as `a < b < c`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-chained-comparison.md
	 */
	'unicorn/no-chained-comparison'?: Linter.RuleEntry<[]>
	/**
	 * Disallow accessing `Map`, `Set`, `WeakMap`, and `WeakSet` entries with
	 * bracket notation.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-collection-bracket-access.md
	 */
	'unicorn/no-collection-bracket-access'?: Linter.RuleEntry<[]>
	/**
	 * Disallow dynamic object property existence checks.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-computed-property-existence-check.md
	 */
	'unicorn/no-computed-property-existence-check'?: Linter.RuleEntry<[]>
	/**
	 * Disallow conflicting CSS query and HTML form constraints.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-conflicting-constraints.md
	 */
	'unicorn/no-conflicting-constraints'?: Linter.RuleEntry<[]>
	/**
	 * Disallow confusing uses of `Array#{splice,toSpliced}()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-confusing-array-splice.md
	 */
	'unicorn/no-confusing-array-splice'?: Linter.RuleEntry<[]>
	/**
	 * Disallow confusing uses of `Array#with()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-confusing-array-with.md
	 */
	'unicorn/no-confusing-array-with'?: Linter.RuleEntry<[]>
	/**
	 * Do not use leading/trailing space between `console.log` parameters.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-console-spaces.md
	 */
	'unicorn/no-console-spaces'?: Linter.RuleEntry<[]>
	/**
	 * Disallow arithmetic and bitwise operations that always evaluate to `0`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-constant-zero-expression.md
	 */
	'unicorn/no-constant-zero-expression'?: Linter.RuleEntry<[]>
	/**
	 * Disallow declarations before conditional early exits when they are only
	 * used after the exit.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-declarations-before-early-exit.md
	 */
	'unicorn/no-declarations-before-early-exit'?: Linter.RuleEntry<[]>
	/**
	 * Moved to `eslint-cssicorn` as `cssicorn/no-deprecated-features`.
	 *
	 * @deprecated
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/deleted-and-deprecated-rules.md#no-deprecated-css-features
	 */
	'unicorn/no-deprecated-css-features'?: Linter.RuleEntry<[]>
	/**
	 * Do not use `document.cookie` directly.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-document-cookie.md
	 */
	'unicorn/no-document-cookie'?: Linter.RuleEntry<[]>
	/**
	 * Disallow two comparisons of the same operands that can be combined into
	 * one.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-double-comparison.md
	 */
	'unicorn/no-double-comparison'?: Linter.RuleEntry<[]>
	/**
	 * Moved to `eslint-cssicorn` as `cssicorn/no-duplicate-selectors`.
	 *
	 * @deprecated
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/deleted-and-deprecated-rules.md#no-duplicate-css-selectors
	 */
	'unicorn/no-duplicate-css-selectors'?: Linter.RuleEntry<[]>
	/**
	 * Moved to `eslint-cssicorn` as `cssicorn/no-duplicate-font-family-names`.
	 *
	 * @deprecated
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/deleted-and-deprecated-rules.md#no-duplicate-font-family-names
	 */
	'unicorn/no-duplicate-font-family-names'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate adjacent branches in if chains.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-duplicate-if-branches.md
	 */
	'unicorn/no-duplicate-if-branches'?: Linter.RuleEntry<[]>
	/**
	 * Disallow adjacent duplicate operands in logical expressions.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-duplicate-logical-operands.md
	 */
	'unicorn/no-duplicate-logical-operands'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `.map()` and `.filter()` in `for…of` and `for await…of` loop
	 * headers.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-duplicate-loops.md
	 */
	'unicorn/no-duplicate-loops'?: Linter.RuleEntry<[]>
	/**
	 * Disallow duplicate values in `Set` constructor array literals.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-duplicate-set-values.md
	 */
	'unicorn/no-duplicate-set-values'?: Linter.RuleEntry<[]>
	/**
	 * Disallow empty files.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-empty-file.md
	 */
	'unicorn/no-empty-file'?: Linter.RuleEntry<UnicornNoEmptyFile>
	/**
	 * Disallow empty link text in Markdown.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-empty-link-text.md
	 */
	'unicorn/no-empty-link-text'?: Linter.RuleEntry<[]>
	/**
	 * Disallow assigning to built-in error properties.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-error-property-assignment.md
	 */
	'unicorn/no-error-property-assignment'?: Linter.RuleEntry<[]>
	/**
	 * Disallow exports in scripts.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-exports-in-scripts.md
	 */
	'unicorn/no-exports-in-scripts'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `for…of` over the `forEach` method.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-for-each.md
	 */
	'unicorn/no-for-each'?: Linter.RuleEntry<[]>
	/**
	 * Do not use a `for` loop that can be replaced with a `for-of` loop.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-for-loop.md
	 */
	'unicorn/no-for-loop'?: Linter.RuleEntry<[]>
	/**
	 * Disallow assigning properties on the global object.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-global-object-property-assignment.md
	 */
	'unicorn/no-global-object-property-assignment'?: Linter.RuleEntry<[]>
	/**
	 * Replaced by `unicorn/prefer-literal-ascii` and
	 * `unicorn/prefer-unicode-code-point-escapes`, which cover more cases.
	 *
	 * @deprecated
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/deleted-and-deprecated-rules.md#no-hex-escape
	 */
	'unicorn/no-hex-escape'?: Linter.RuleEntry<[]>
	/**
	 * Disallow immediate mutation after assignment and initialization immediately
	 * after declaration.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-immediate-mutation.md
	 */
	'unicorn/no-immediate-mutation'?: Linter.RuleEntry<UnicornNoImmediateMutation>
	/**
	 * Disallow impossible comparisons against `.length` or `.size`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-impossible-length-comparison.md
	 */
	'unicorn/no-impossible-length-comparison'?: Linter.RuleEntry<[]>
	/**
	 * Disallow class accessors that hide an inherited getter or setter.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-incomplete-accessor-override.md
	 */
	'unicorn/no-incomplete-accessor-override'?: Linter.RuleEntry<[]>
	/**
	 * Disallow incorrect `querySelector()` and `querySelectorAll()` usage.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-incorrect-query-selector.md
	 */
	'unicorn/no-incorrect-query-selector'?: Linter.RuleEntry<[]>
	/**
	 * Disallow incorrect template literal interpolation syntax.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-incorrect-template-string-interpolation.md
	 */
	'unicorn/no-incorrect-template-string-interpolation'?: Linter.RuleEntry<[]>
	/**
	 * Disallow ineffective CSP directives in `<meta>` elements.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-ineffective-csp-directives.md
	 */
	'unicorn/no-ineffective-csp-directives'?: Linter.RuleEntry<[]>
	/**
	 * Replaced by `unicorn/no-instanceof-builtins` which covers more cases.
	 *
	 * @deprecated
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/deleted-and-deprecated-rules.md#no-instanceof-array
	 */
	'unicorn/no-instanceof-array'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `instanceof` with built-in objects
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-instanceof-builtins.md
	 */
	'unicorn/no-instanceof-builtins'?: Linter.RuleEntry<UnicornNoInstanceofBuiltins>
	/**
	 * Disallow calling functions and constructors with an invalid number of
	 * arguments.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-invalid-argument-count.md
	 */
	'unicorn/no-invalid-argument-count'?: Linter.RuleEntry<UnicornNoInvalidArgumentCount>
	/**
	 * Disallow invalid values for HTML boolean attributes.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-invalid-boolean-attribute-value.md
	 */
	'unicorn/no-invalid-boolean-attribute-value'?: Linter.RuleEntry<[]>
	/**
	 * Disallow comparing a single character from a string to a multi-character
	 * string.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-invalid-character-comparison.md
	 */
	'unicorn/no-invalid-character-comparison'?: Linter.RuleEntry<[]>
	/**
	 * Disallow invalid DOM tokens.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-invalid-dom-token.md
	 */
	'unicorn/no-invalid-dom-token'?: Linter.RuleEntry<[]>
	/**
	 * Disallow invalid options in `fetch()` and `new Request()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-invalid-fetch-options.md
	 */
	'unicorn/no-invalid-fetch-options'?: Linter.RuleEntry<[]>
	/**
	 * Disallow invalid `accept` values on file inputs.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-invalid-file-input-accept.md
	 */
	'unicorn/no-invalid-file-input-accept'?: Linter.RuleEntry<[]>
	/**
	 * Disallow invalid subresource integrity metadata.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-invalid-integrity.md
	 */
	'unicorn/no-invalid-integrity'?: Linter.RuleEntry<[]>
	/**
	 * Disallow invalid or ignored Intl options.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-invalid-intl-options.md
	 */
	'unicorn/no-invalid-intl-options'?: Linter.RuleEntry<[]>
	/**
	 * Moved to `eslint-cssicorn` as `cssicorn/no-invalid-media-features`.
	 *
	 * @deprecated
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/deleted-and-deprecated-rules.md#no-invalid-media-features
	 */
	'unicorn/no-invalid-media-features'?: Linter.RuleEntry<[]>
	/**
	 * Disallow invalid property descriptors.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-invalid-property-descriptor.md
	 */
	'unicorn/no-invalid-property-descriptor'?: Linter.RuleEntry<[]>
	/**
	 * Prevent calling `EventTarget#removeEventListener()` with the result of an
	 * expression.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-invalid-remove-event-listener.md
	 */
	'unicorn/no-invalid-remove-event-listener'?: Linter.RuleEntry<[]>
	/**
	 * Disallow invalid options in `new Response()`, `Response.json()`, and
	 * `Response.redirect()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-invalid-response-options.md
	 */
	'unicorn/no-invalid-response-options'?: Linter.RuleEntry<[]>
	/**
	 * Disallow invalid arguments to `CSSStyleDeclaration#setProperty()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-invalid-style-set-property.md
	 */
	'unicorn/no-invalid-style-set-property'?: Linter.RuleEntry<[]>
	/**
	 * Disallow statically known invalid Temporal arithmetic.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-invalid-temporal-arithmetic.md
	 */
	'unicorn/no-invalid-temporal-arithmetic'?: Linter.RuleEntry<[]>
	/**
	 * Disallow invalid protocol strings in comparisons with `URL#protocol`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-invalid-url-protocol-comparison.md
	 */
	'unicorn/no-invalid-url-protocol-comparison'?: Linter.RuleEntry<[]>
	/**
	 * Disallow invalid implementations of well-known symbol methods.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-invalid-well-known-symbol-methods.md
	 */
	'unicorn/no-invalid-well-known-symbol-methods'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `javascript:` URLs in Markdown.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-javascript-url.md
	 */
	'unicorn/no-javascript-url'?: Linter.RuleEntry<[]>
	/**
	 * Disallow identifiers starting with `new` or `class`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-keyword-prefix.md
	 */
	'unicorn/no-keyword-prefix'?: Linter.RuleEntry<UnicornNoKeywordPrefix>
	/**
	 * Disallow accessing `event.currentTarget` after the synchronous event
	 * dispatch has finished.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-late-current-target-access.md
	 */
	'unicorn/no-late-current-target-access'?: Linter.RuleEntry<[]>
	/**
	 * Disallow event-control method calls after the synchronous event dispatch
	 * has finished.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-late-event-control.md
	 */
	'unicorn/no-late-event-control'?: Linter.RuleEntry<[]>
	/**
	 * Disallow empty lines at the beginning of a file.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-leading-empty-lines.md
	 */
	'unicorn/no-leading-empty-lines'?: Linter.RuleEntry<[]>
	/**
	 * Replaced by `unicorn/no-unnecessary-slice-end` which covers more cases.
	 *
	 * @deprecated
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/deleted-and-deprecated-rules.md#no-length-as-slice-end
	 */
	'unicorn/no-length-as-slice-end'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `if` statements as the only statement in `if` blocks without
	 * `else`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-lonely-if.md
	 */
	'unicorn/no-lonely-if'?: Linter.RuleEntry<[]>
	/**
	 * Disallow mutating a loop iterable during iteration.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-loop-iterable-mutation.md
	 */
	'unicorn/no-loop-iterable-mutation'?: Linter.RuleEntry<[]>
	/**
	 * Disallow numeric literals that lose precision when represented as IEEE 754
	 * binary64 values.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-loss-of-precision.md
	 */
	'unicorn/no-loss-of-precision'?: Linter.RuleEntry<[]>
	/**
	 * Disallow a magic number as the `depth` argument in `Array#flat(…).`
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-magic-array-flat-depth.md
	 */
	'unicorn/no-magic-array-flat-depth'?: Linter.RuleEntry<[]>
	/**
	 * Require names for numeric escape sequences in strings and JSX.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-magic-escape-sequences.md
	 */
	'unicorn/no-magic-escape-sequences'?: Linter.RuleEntry<[]>
	/**
	 * Disallow manually wrapped comments.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-manually-wrapped-comments.md
	 */
	'unicorn/no-manually-wrapped-comments'?: Linter.RuleEntry<[]>
	/**
	 * Disallow checking a Map key before accessing a different key.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-mismatched-map-key.md
	 */
	'unicorn/no-mismatched-map-key'?: Linter.RuleEntry<[]>
	/**
	 * Disallow misrefactored compound assignments where the target is duplicated
	 * in the right-hand side.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-misrefactored-assignment.md
	 */
	'unicorn/no-misrefactored-assignment'?: Linter.RuleEntry<[]>
	/**
	 * Disallow references to missing local resources.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-missing-local-resource.md
	 */
	'unicorn/no-missing-local-resource'?: Linter.RuleEntry<UnicornNoMissingLocalResource>
	/**
	 * Disallow calling Promise executor resolver functions more than once on the
	 * same execution path.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-multiple-promise-resolver-calls.md
	 */
	'unicorn/no-multiple-promise-resolver-calls'?: Linter.RuleEntry<[]>
	/**
	 * Disallow named usage of default import and export.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-named-default.md
	 */
	'unicorn/no-named-default'?: Linter.RuleEntry<[]>
	/**
	 * Disallow negated array predicate calls.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-negated-array-predicate.md
	 */
	'unicorn/no-negated-array-predicate'?: Linter.RuleEntry<[]>
	/**
	 * Disallow negated comparisons.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-negated-comparison.md
	 */
	'unicorn/no-negated-comparison'?: Linter.RuleEntry<UnicornNoNegatedComparison>
	/**
	 * Disallow negated conditions.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-negated-condition.md
	 */
	'unicorn/no-negated-condition'?: Linter.RuleEntry<[]>
	/**
	 * Disallow negated expression in equality check.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-negation-in-equality-check.md
	 */
	'unicorn/no-negation-in-equality-check'?: Linter.RuleEntry<[]>
	/**
	 * Disallow nested ternary expressions.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-nested-ternary.md
	 */
	'unicorn/no-nested-ternary'?: Linter.RuleEntry<[]>
	/**
	 * Moved to `eslint-cssicorn` as `cssicorn/no-nesting-with-mixed-specificity`.
	 *
	 * @deprecated
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/deleted-and-deprecated-rules.md#no-nesting-with-mixed-specificity
	 */
	'unicorn/no-nesting-with-mixed-specificity'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `new Array()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-new-array.md
	 */
	'unicorn/no-new-array'?: Linter.RuleEntry<[]>
	/**
	 * Enforce the use of `Buffer.from()` and `Buffer.alloc()` instead of the
	 * deprecated `new Buffer()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-new-buffer.md
	 */
	'unicorn/no-new-buffer'?: Linter.RuleEntry<[]>
	/**
	 * Disallow non-function values with function-style verb prefixes.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-non-function-verb-prefix.md
	 */
	'unicorn/no-non-function-verb-prefix'?: Linter.RuleEntry<UnicornNoNonFunctionVerbPrefix>
	/**
	 * Disallow non-standard properties on built-in objects.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-nonstandard-builtin-properties.md
	 */
	'unicorn/no-nonstandard-builtin-properties'?: Linter.RuleEntry<[]>
	/**
	 * Disallow the use of `null`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-null.md
	 */
	'unicorn/no-null'?: Linter.RuleEntry<UnicornNoNull>
	/**
	 * Disallow the use of objects as default parameters.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-object-as-default-parameter.md
	 */
	'unicorn/no-object-as-default-parameter'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `Object` methods with `Map` or `Set`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-object-methods-with-collections.md
	 */
	'unicorn/no-object-methods-with-collections'?: Linter.RuleEntry<[]>
	/**
	 * Disallow optional chaining on undeclared variables.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-optional-chaining-on-undeclared-variable.md
	 */
	'unicorn/no-optional-chaining-on-undeclared-variable'?: Linter.RuleEntry<[]>
	/**
	 * Disallow ineffective `preventDefault()` calls in passive event listeners.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-prevent-default-in-passive-listener.md
	 */
	'unicorn/no-prevent-default-in-passive-listener'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `process.exit()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-process-exit.md
	 */
	'unicorn/no-process-exit'?: Linter.RuleEntry<[]>
	/**
	 * Disallow comparisons made redundant by an equality check in the same
	 * logical AND.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-redundant-comparison.md
	 */
	'unicorn/no-redundant-comparison'?: Linter.RuleEntry<[]>
	/**
	 * Moved to `eslint-cssicorn` as `cssicorn/no-redundant-nested-style-rules`.
	 *
	 * @deprecated
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/deleted-and-deprecated-rules.md#no-redundant-nested-style-rules
	 */
	'unicorn/no-redundant-nested-style-rules'?: Linter.RuleEntry<[]>
	/**
	 * Disallow repeating the same wrapper at every call to a function.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-repeated-call-wrappers.md
	 */
	'unicorn/no-repeated-call-wrappers'?: Linter.RuleEntry<[]>
	/**
	 * Disallow using the return value of `Array#push()` and `Array#unshift()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-return-array-push.md
	 */
	'unicorn/no-return-array-push'?: Linter.RuleEntry<[]>
	/**
	 * Disallow selector syntax in DOM names.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-selector-as-dom-name.md
	 */
	'unicorn/no-selector-as-dom-name'?: Linter.RuleEntry<[]>
	/**
	 * Disallow shorthand properties that override related longhand properties.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-shorthand-property-overrides.md
	 */
	'unicorn/no-shorthand-property-overrides'?: Linter.RuleEntry<[]>
	/**
	 * Disallow passing single-element arrays to `Promise` methods.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-single-promise-in-promise-methods.md
	 */
	'unicorn/no-single-promise-in-promise-methods'?: Linter.RuleEntry<[]>
	/**
	 * Disallow classes that only have static members.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-static-only-class.md
	 */
	'unicorn/no-static-only-class'?: Linter.RuleEntry<[]>
	/**
	 * Prefer comparing values directly over subtracting and comparing to `0`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-subtraction-comparison.md
	 */
	'unicorn/no-subtraction-comparison'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `then` property.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-thenable.md
	 */
	'unicorn/no-thenable'?: Linter.RuleEntry<[]>
	/**
	 * Disallow assigning `this` to a variable.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-this-assignment.md
	 */
	'unicorn/no-this-assignment'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `this` outside of classes.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-this-outside-of-class.md
	 */
	'unicorn/no-this-outside-of-class'?: Linter.RuleEntry<[]>
	/**
	 * Disallow assigning to top-level variables from inside functions.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-top-level-assignment-in-function.md
	 */
	'unicorn/no-top-level-assignment-in-function'?: Linter.RuleEntry<[]>
	/**
	 * Disallow top-level side effects in exported modules.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-top-level-side-effects.md
	 */
	'unicorn/no-top-level-side-effects'?: Linter.RuleEntry<UnicornNoTopLevelSideEffects>
	/**
	 * Disallow `all` as a transition property.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-transition-all.md
	 */
	'unicorn/no-transition-all'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `for…of` loops over two-element array literals with a single
	 * expression statement.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-two-element-array-literal-loop.md
	 */
	'unicorn/no-two-element-array-literal-loop'?: Linter.RuleEntry<[]>
	/**
	 * Disallow comparing `undefined` using `typeof`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-typeof-undefined.md
	 */
	'unicorn/no-typeof-undefined'?: Linter.RuleEntry<UnicornNoTypeofUndefined>
	/**
	 * Disallow referencing methods without calling them.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-uncalled-method.md
	 */
	'unicorn/no-uncalled-method'?: Linter.RuleEntry<[]>
	/**
	 * Require class members to be declared.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-undeclared-class-members.md
	 */
	'unicorn/no-undeclared-class-members'?: Linter.RuleEntry<[]>
	/**
	 * Moved to `eslint-cssicorn` as `cssicorn/no-unknown-annotations`.
	 *
	 * @deprecated
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/deleted-and-deprecated-rules.md#no-unknown-css-annotations
	 */
	'unicorn/no-unknown-css-annotations'?: Linter.RuleEntry<[]>
	/**
	 * Moved to `eslint-cssicorn` as `cssicorn/no-unknown-pseudo-selectors`.
	 *
	 * @deprecated
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/deleted-and-deprecated-rules.md#no-unknown-pseudo-selectors
	 */
	'unicorn/no-unknown-pseudo-selectors'?: Linter.RuleEntry<[]>
	/**
	 * Disallow using `1` as the `depth` argument of `Array#flat()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unnecessary-array-flat-depth.md
	 */
	'unicorn/no-unnecessary-array-flat-depth'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary use of `Array#flatMap()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unnecessary-array-flat-map.md
	 */
	'unicorn/no-unnecessary-array-flat-map'?: Linter.RuleEntry<[]>
	/**
	 * Disallow using `.length` or `Infinity` as the `deleteCount` or `skipCount`
	 * argument of `Array#{splice,toSpliced}()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unnecessary-array-splice-count.md
	 */
	'unicorn/no-unnecessary-array-splice-count'?: Linter.RuleEntry<[]>
	/**
	 * Disallow awaiting non-promise values.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unnecessary-await.md
	 */
	'unicorn/no-unnecessary-await'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary comparisons against boolean literals.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unnecessary-boolean-comparison.md
	 */
	'unicorn/no-unnecessary-boolean-comparison'?: Linter.RuleEntry<[]>
	/**
	 * Disallow arguments and JSX props that match their defaults.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unnecessary-default-arguments.md
	 */
	'unicorn/no-unnecessary-default-arguments'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary options in `fetch()` and `new Request()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unnecessary-fetch-options.md
	 */
	'unicorn/no-unnecessary-fetch-options'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary `globalThis` references.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unnecessary-global-this.md
	 */
	'unicorn/no-unnecessary-global-this'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary nested ternary expressions.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unnecessary-nested-ternary.md
	 */
	'unicorn/no-unnecessary-nested-ternary'?: Linter.RuleEntry<[]>
	/**
	 * Disallow parameters that receive the same value at every call.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unnecessary-parameters.md
	 */
	'unicorn/no-unnecessary-parameters'?: Linter.RuleEntry<UnicornNoUnnecessaryParameters>
	/**
	 * Enforce the use of built-in methods instead of unnecessary polyfills.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unnecessary-polyfills.md
	 */
	'unicorn/no-unnecessary-polyfills'?: Linter.RuleEntry<UnicornNoUnnecessaryPolyfills>
	/**
	 * Disallow using `.length` or `Infinity` as the `end` argument of
	 * `{Array,String,TypedArray}#slice()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unnecessary-slice-end.md
	 */
	'unicorn/no-unnecessary-slice-end'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `Array#splice()` when simpler alternatives exist.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unnecessary-splice.md
	 */
	'unicorn/no-unnecessary-splice'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `String#trim()` before `String#startsWith()` or
	 * `String#endsWith()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unnecessary-string-trim.md
	 */
	'unicorn/no-unnecessary-string-trim'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unreadable array destructuring.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unreadable-array-destructuring.md
	 */
	'unicorn/no-unreadable-array-destructuring'?: Linter.RuleEntry<UnicornNoUnreadableArrayDestructuring>
	/**
	 * Disallow unreadable iterable expressions in `for…of` and `for await…of`
	 * loop headers.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unreadable-for-of-expression.md
	 */
	'unicorn/no-unreadable-for-of-expression'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unreadable IIFEs.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unreadable-iife.md
	 */
	'unicorn/no-unreadable-iife'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unreadable `new` expressions.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unreadable-new-expression.md
	 */
	'unicorn/no-unreadable-new-expression'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unreadable object destructuring.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unreadable-object-destructuring.md
	 */
	'unicorn/no-unreadable-object-destructuring'?: Linter.RuleEntry<[]>
	/**
	 * Prevent unsafe use of ArrayBuffer view `.buffer`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unsafe-buffer-conversion.md
	 */
	'unicorn/no-unsafe-buffer-conversion'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unsafe DOM HTML APIs.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unsafe-dom-html.md
	 */
	'unicorn/no-unsafe-dom-html'?: Linter.RuleEntry<[]>
	/**
	 * Disallow known values that JSON serialization cannot represent faithfully.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unsafe-json-serialization.md
	 */
	'unicorn/no-unsafe-json-serialization'?: Linter.RuleEntry<[]>
	/**
	 * Disallow reading `.value` from `Promise.allSettled()` results without a
	 * fulfilled status guard.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unsafe-promise-all-settled-values.md
	 */
	'unicorn/no-unsafe-promise-all-settled-values'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unsafe values as property keys.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unsafe-property-key.md
	 */
	'unicorn/no-unsafe-property-key'?: Linter.RuleEntry<[]>
	/**
	 * Disallow interpolation into SQL strings passed to Node’s `node:sqlite`
	 * APIs.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unsafe-sqlite-interpolation.md
	 */
	'unicorn/no-unsafe-sqlite-interpolation'?: Linter.RuleEntry<[]>
	/**
	 * Disallow non-literal replacement values in `String#replace()` and
	 * `String#replaceAll()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unsafe-string-replacement.md
	 */
	'unicorn/no-unsafe-string-replacement'?: Linter.RuleEntry<[]>
	/**
	 * Moved to `eslint-cssicorn` as `cssicorn/no-unscoped-nesting-selector`.
	 *
	 * @deprecated
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/deleted-and-deprecated-rules.md#no-unscoped-css-nesting-selector
	 */
	'unicorn/no-unscoped-css-nesting-selector'?: Linter.RuleEntry<[]>
	/**
	 * Replaced by `unicorn/no-unused-builtin-method-return` which covers more
	 * cases.
	 *
	 * @deprecated
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/deleted-and-deprecated-rules.md#no-unused-array-method-return
	 */
	'unicorn/no-unused-array-method-return'?: Linter.RuleEntry<[]>
	/**
	 * Disallow ignoring the return value of selected built-in methods.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unused-builtin-method-return.md
	 */
	'unicorn/no-unused-builtin-method-return'?: Linter.RuleEntry<[]>
	/**
	 * Disallow discarding lazy iterator helpers.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unused-iterator-helper.md
	 */
	'unicorn/no-unused-iterator-helper'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unused object properties.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-unused-properties.md
	 */
	'unicorn/no-unused-properties'?: Linter.RuleEntry<[]>
	/**
	 * Disallow passing full URLs to `URLSearchParams`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-url-in-search-params.md
	 */
	'unicorn/no-url-in-search-params'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary `Boolean()` and `!!` casts in array predicate
	 * callbacks.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-useless-boolean-cast.md
	 */
	'unicorn/no-useless-boolean-cast'?: Linter.RuleEntry<[]>
	/**
	 * Disallow useless type coercions of values that are already of the target
	 * type.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-useless-coercion.md
	 */
	'unicorn/no-useless-coercion'?: Linter.RuleEntry<[]>
	/**
	 * Disallow useless values or fallbacks in `Set`, `Map`, `WeakSet`, or
	 * `WeakMap`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-useless-collection-argument.md
	 */
	'unicorn/no-useless-collection-argument'?: Linter.RuleEntry<[]>
	/**
	 * Disallow useless compound assignments such as `x += 0`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-useless-compound-assignment.md
	 */
	'unicorn/no-useless-compound-assignment'?: Linter.RuleEntry<[]>
	/**
	 * Disallow useless concatenation of literals.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-useless-concat.md
	 */
	'unicorn/no-useless-concat'?: Linter.RuleEntry<[]>
	/**
	 * Disallow useless `continue` statements.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-useless-continue.md
	 */
	'unicorn/no-useless-continue'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary existence checks before deletion.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-useless-delete-check.md
	 */
	'unicorn/no-useless-delete-check'?: Linter.RuleEntry<[]>
	/**
	 * Disallow `else` after a statement that exits.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-useless-else.md
	 */
	'unicorn/no-useless-else'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary `Error.captureStackTrace(…)`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-useless-error-capture-stack-trace.md
	 */
	'unicorn/no-useless-error-capture-stack-trace'?: Linter.RuleEntry<[]>
	/**
	 * Disallow useless fallback when spreading in object literals.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-useless-fallback-in-spread.md
	 */
	'unicorn/no-useless-fallback-in-spread'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary `.toArray()` on iterators.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-useless-iterator-to-array.md
	 */
	'unicorn/no-useless-iterator-to-array'?: Linter.RuleEntry<[]>
	/**
	 * Disallow useless array length check.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-useless-length-check.md
	 */
	'unicorn/no-useless-length-check'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary operands in logical expressions involving boolean
	 * literals.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-useless-logical-operand.md
	 */
	'unicorn/no-useless-logical-operand'?: Linter.RuleEntry<[]>
	/**
	 * Disallow useless overrides of class methods.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-useless-override.md
	 */
	'unicorn/no-useless-override'?: Linter.RuleEntry<[]>
	/**
	 * Disallow returning/yielding `Promise.resolve/reject()` in async functions
	 * or promise callbacks
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-useless-promise-resolve-reject.md
	 */
	'unicorn/no-useless-promise-resolve-reject'?: Linter.RuleEntry<[]>
	/**
	 * Disallow redundant re-exports.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-useless-re-export.md
	 */
	'unicorn/no-useless-re-export'?: Linter.RuleEntry<[]>
	/**
	 * Disallow simple recursive function calls that can be replaced with a loop.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-useless-recursion.md
	 */
	'unicorn/no-useless-recursion'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary `Set` construction around `Set` methods.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-useless-set-construction.md
	 */
	'unicorn/no-useless-set-construction'?: Linter.RuleEntry<[]>
	/**
	 * Disallow unnecessary spread.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-useless-spread.md
	 */
	'unicorn/no-useless-spread'?: Linter.RuleEntry<UnicornNoUselessSpread>
	/**
	 * Disallow useless case in switch statements.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-useless-switch-case.md
	 */
	'unicorn/no-useless-switch-case'?: Linter.RuleEntry<[]>
	/**
	 * Disallow useless template literal expressions.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-useless-template-literals.md
	 */
	'unicorn/no-useless-template-literals'?: Linter.RuleEntry<[]>
	/**
	 * Disallow useless `undefined`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-useless-undefined.md
	 */
	'unicorn/no-useless-undefined'?: Linter.RuleEntry<UnicornNoUselessUndefined>
	/**
	 * Disallow returning or exporting resources declared with `using`, including
	 * through capturing functions.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-using-resource-escape.md
	 */
	'unicorn/no-using-resource-escape'?: Linter.RuleEntry<[]>
	/**
	 * Disallow the bitwise XOR operator where exponentiation was likely intended.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-xor-as-exponentiation.md
	 */
	'unicorn/no-xor-as-exponentiation'?: Linter.RuleEntry<[]>
	/**
	 * Require consistent decimal numbers without redundant zeros.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/no-zero-fractions.md
	 */
	'unicorn/no-zero-fractions'?: Linter.RuleEntry<[]>
	/**
	 * Enforce proper case for numeric literals.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/number-literal-case.md
	 */
	'unicorn/number-literal-case'?: Linter.RuleEntry<UnicornNumberLiteralCase>
	/**
	 * Enforce the style of numeric separators by correctly grouping digits.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/numeric-separators-style.md
	 */
	'unicorn/numeric-separators-style'?: Linter.RuleEntry<UnicornNumericSeparatorsStyle>
	/**
	 * Require assignment operator shorthand where possible.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/operator-assignment.md
	 */
	'unicorn/operator-assignment'?: Linter.RuleEntry<UnicornOperatorAssignment>
	/**
	 * Prefer `AbortSignal.any()` over manually forwarding abort events between
	 * signals.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-abort-signal-any.md
	 */
	'unicorn/prefer-abort-signal-any'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `AbortSignal.timeout()` over manually aborting an `AbortController`
	 * with `setTimeout()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-abort-signal-timeout.md
	 */
	'unicorn/prefer-abort-signal-timeout'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `.addEventListener()` and `.removeEventListener()` over
	 * `on`-functions.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-add-event-listener.md
	 */
	'unicorn/prefer-add-event-listener'?: Linter.RuleEntry<UnicornPreferAddEventListener>
	/**
	 * Prefer an options object over a boolean in `.addEventListener()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-add-event-listener-options.md
	 */
	'unicorn/prefer-add-event-listener-options'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `AggregateError` when throwing collected errors.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-aggregate-error.md
	 */
	'unicorn/prefer-aggregate-error'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `.find(…)` and `.findLast(…)` over the first or last element from
	 * `.filter(…)`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-array-find.md
	 */
	'unicorn/prefer-array-find'?: Linter.RuleEntry<UnicornPreferArrayFind>
	/**
	 * Prefer `Array#flat()` over legacy techniques to flatten arrays.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-array-flat.md
	 */
	'unicorn/prefer-array-flat'?: Linter.RuleEntry<UnicornPreferArrayFlat>
	/**
	 * Prefer `.flatMap(…)` over `.map(…).flat()` and `.filter(…).flatMap(…)`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-array-flat-map.md
	 */
	'unicorn/prefer-array-flat-map'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Array.fromAsync()` over array accumulation loops.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-array-from-async.md
	 */
	'unicorn/prefer-array-from-async'?: Linter.RuleEntry<[]>
	/**
	 * Prefer using the `Array.from()` mapping function argument.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-array-from-map.md
	 */
	'unicorn/prefer-array-from-map'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Array.from({length}, …)` when creating range arrays.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-array-from-range.md
	 */
	'unicorn/prefer-array-from-range'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Array#{indexOf,lastIndexOf}()` over
	 * `Array#{findIndex,findLastIndex}()` when looking for the index of an item.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-array-index-of.md
	 */
	'unicorn/prefer-array-index-of'?: Linter.RuleEntry<[]>
	/**
	 * Prefer iterating an array directly or with `Array#keys()` over
	 * `Array#entries()` when the index or value is unused.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-array-iterable-methods.md
	 */
	'unicorn/prefer-array-iterable-methods'?: Linter.RuleEntry<[]>
	/**
	 * Prefer last-oriented array methods over `Array#reverse()` or
	 * `Array#toReversed()` followed by a method.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-array-last-methods.md
	 */
	'unicorn/prefer-array-last-methods'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Array#slice()` over `Array#splice()` when reading from the returned
	 * array.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-array-slice.md
	 */
	'unicorn/prefer-array-slice'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `.some(…)` over `.filter(…).length` check and
	 * `.{find,findLast,findIndex,findLastIndex}(…)`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-array-some.md
	 */
	'unicorn/prefer-array-some'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `.at()` method for index access and `String#charAt()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-at.md
	 */
	'unicorn/prefer-at'?: Linter.RuleEntry<UnicornPreferAt>
	/**
	 * Prefer `await` over promise chaining.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-await.md
	 */
	'unicorn/prefer-await'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `BigInt` literals over the constructor.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-bigint-literals.md
	 */
	'unicorn/prefer-bigint-literals'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Blob#arrayBuffer()` over `FileReader#readAsArrayBuffer(…)` and
	 * `Blob#text()` over `FileReader#readAsText(…)`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-blob-reading-methods.md
	 */
	'unicorn/prefer-blob-reading-methods'?: Linter.RuleEntry<[]>
	/**
	 * Prefer block statements over IIFEs used only for scoping.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-block-statement-over-iife.md
	 */
	'unicorn/prefer-block-statement-over-iife'?: Linter.RuleEntry<[]>
	/**
	 * Prefer directly returning boolean expressions over `if` statements.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-boolean-return.md
	 */
	'unicorn/prefer-boolean-return'?: Linter.RuleEntry<[]>
	/**
	 * Prefer class field declarations over `this` assignments in constructors.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-class-fields.md
	 */
	'unicorn/prefer-class-fields'?: Linter.RuleEntry<[]>
	/**
	 * Prefer using `Element#classList.toggle()` to toggle class names.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-classlist-toggle.md
	 */
	'unicorn/prefer-classlist-toggle'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `String#codePointAt(…)` over `String#charCodeAt(…)` and
	 * `String.fromCodePoint(…)` over `String.fromCharCode(…)`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-code-point.md
	 */
	'unicorn/prefer-code-point'?: Linter.RuleEntry<[]>
	/**
	 * Prefer combining consecutive guards with identical exit statements.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-combined-guards.md
	 */
	'unicorn/prefer-combined-guards'?: Linter.RuleEntry<UnicornPreferCombinedGuards>
	/**
	 * Prefer early continues over conditionals wrapping the remainder of the loop
	 * body.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-continue.md
	 */
	'unicorn/prefer-continue'?: Linter.RuleEntry<UnicornPreferContinue>
	/**
	 * Prefer `Date.now()` to get the number of milliseconds since the Unix Epoch.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-date-now.md
	 */
	'unicorn/prefer-date-now'?: Linter.RuleEntry<[]>
	/**
	 * Prefer default parameters and destructuring defaults over reassignment and
	 * fallback expressions.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-default-parameters.md
	 */
	'unicorn/prefer-default-parameters'?: Linter.RuleEntry<UnicornPreferDefaultParameters>
	/**
	 * Prefer direct iteration over default iterator method calls.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-direct-iteration.md
	 */
	'unicorn/prefer-direct-iteration'?: Linter.RuleEntry<[]>
	/**
	 * Prefer using `using`/`await using` over manual `try`/`finally` resource
	 * disposal.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-dispose.md
	 */
	'unicorn/prefer-dispose'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Element#append()` over `Node#appendChild()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-dom-node-append.md
	 */
	'unicorn/prefer-dom-node-append'?: Linter.RuleEntry<[]>
	/**
	 * Renamed to `unicorn/dom-node-dataset`.
	 *
	 * @deprecated
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/deleted-and-deprecated-rules.md#prefer-dom-node-dataset
	 */
	'unicorn/prefer-dom-node-dataset'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `.getHTML()` and `.setHTML()` over `.innerHTML`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-dom-node-html-methods.md
	 */
	'unicorn/prefer-dom-node-html-methods'?: Linter.RuleEntry<UnicornPreferDomNodeHtmlMethods>
	/**
	 * Prefer `childNode.remove()` over `parentNode.removeChild(childNode)`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-dom-node-remove.md
	 */
	'unicorn/prefer-dom-node-remove'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `.replaceChildren()` when replacing DOM children.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-dom-node-replace-children.md
	 */
	'unicorn/prefer-dom-node-replace-children'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `.textContent` over `.innerText`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-dom-node-text-content.md
	 */
	'unicorn/prefer-dom-node-text-content'?: Linter.RuleEntry<[]>
	/**
	 * Prefer early returns over conditionals wrapping the remainder of the
	 * function body.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-early-return.md
	 */
	'unicorn/prefer-early-return'?: Linter.RuleEntry<UnicornPreferEarlyReturn>
	/**
	 * Prefer `else if` over adjacent `if` statements with related conditions.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-else-if.md
	 */
	'unicorn/prefer-else-if'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Error.isError()` when checking for errors.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-error-is-error.md
	 */
	'unicorn/prefer-error-is-error'?: Linter.RuleEntry<[]>
	/**
	 * Prefer escape sequences for irregular whitespace characters.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-escaped-irregular-whitespace.md
	 */
	'unicorn/prefer-escaped-irregular-whitespace'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `EventTarget` over `EventEmitter`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-event-target.md
	 */
	'unicorn/prefer-event-target'?: Linter.RuleEntry<[]>
	/**
	 * Moved to `eslint-cssicorn` as `cssicorn/prefer-explicit-viewport-units`.
	 *
	 * @deprecated
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/deleted-and-deprecated-rules.md#prefer-explicit-viewport-units
	 */
	'unicorn/prefer-explicit-viewport-units'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `export…from` when re-exporting.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-export-from.md
	 */
	'unicorn/prefer-export-from'?: Linter.RuleEntry<UnicornPreferExportFrom>
	/**
	 * Prefer flat `Math.min()` and `Math.max()` calls over nested calls.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-flat-math-min-max.md
	 */
	'unicorn/prefer-flat-math-min-max'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `.getOrInsertComputed()` when the default value has side effects.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-get-or-insert-computed.md
	 */
	'unicorn/prefer-get-or-insert-computed'?: Linter.RuleEntry<[]>
	/**
	 * Prefer global numeric constants over `Number` static properties.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-global-number-constants.md
	 */
	'unicorn/prefer-global-number-constants'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `globalThis` over `window`, `self`, and `global`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-global-this.md
	 */
	'unicorn/prefer-global-this'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Object.groupBy()` or `Map.groupBy()` over manual grouping.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-group-by.md
	 */
	'unicorn/prefer-group-by'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `.has()` when checking existence.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-has-check.md
	 */
	'unicorn/prefer-has-check'?: Linter.RuleEntry<[]>
	/**
	 * Prefer moving code shared by all branches of an `if` statement out of the
	 * branches.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-hoisting-branch-code.md
	 */
	'unicorn/prefer-hoisting-branch-code'?: Linter.RuleEntry<[]>
	/**
	 * Prefer HTTPS over HTTP.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-https.md
	 */
	'unicorn/prefer-https'?: Linter.RuleEntry<UnicornPreferHttps>
	/**
	 * Prefer identifiers over string literals in import and export specifiers.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-identifier-import-export-specifiers.md
	 */
	'unicorn/prefer-identifier-import-export-specifiers'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `import.meta.{dirname,filename}` over legacy techniques for getting
	 * file paths.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-import-meta-properties.md
	 */
	'unicorn/prefer-import-meta-properties'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `.includes()` over `.indexOf()`, `.lastIndexOf()`, and
	 * `Array#some()` when checking for existence or non-existence.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-includes.md
	 */
	'unicorn/prefer-includes'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `.includes()` over repeated equality comparisons.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-includes-over-repeated-comparisons.md
	 */
	'unicorn/prefer-includes-over-repeated-comparisons'?: Linter.RuleEntry<UnicornPreferIncludesOverRepeatedComparisons>
	/**
	 * Prefer passing iterables directly to constructors instead of filling empty
	 * collections.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-iterable-in-constructor.md
	 */
	'unicorn/prefer-iterable-in-constructor'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Iterator.concat(…)` over temporary spread arrays.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-iterator-concat.md
	 */
	'unicorn/prefer-iterator-concat'?: Linter.RuleEntry<[]>
	/**
	 * Prefer iterator helpers over temporary arrays from iterators.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-iterator-helpers.md
	 */
	'unicorn/prefer-iterator-helpers'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Iterator#toArray()` over temporary arrays from iterator spreads.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-iterator-to-array.md
	 */
	'unicorn/prefer-iterator-to-array'?: Linter.RuleEntry<[]>
	/**
	 * Prefer moving `.toArray()` to the end of iterator helper chains.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-iterator-to-array-at-end.md
	 */
	'unicorn/prefer-iterator-to-array-at-end'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Iterator.zip()` over parallel-array indexing.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-iterator-zip.md
	 */
	'unicorn/prefer-iterator-zip'?: Linter.RuleEntry<[]>
	/**
	 * Prefer JSON imports over reading and parsing JSON files.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-json-import.md
	 */
	'unicorn/prefer-json-import'?: Linter.RuleEntry<[]>
	/**
	 * Renamed to `unicorn/consistent-json-file-read`.
	 *
	 * @deprecated
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/deleted-and-deprecated-rules.md#prefer-json-parse-buffer
	 */
	'unicorn/prefer-json-parse-buffer'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `KeyboardEvent#key` over deprecated keyboard event properties.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-keyboard-event-key.md
	 */
	'unicorn/prefer-keyboard-event-key'?: Linter.RuleEntry<[]>
	/**
	 * Prefer literal printable ASCII characters over escape sequences.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-literal-ascii.md
	 */
	'unicorn/prefer-literal-ascii'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `location.assign()` over assigning to `location.href`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-location-assign.md
	 */
	'unicorn/prefer-location-assign'?: Linter.RuleEntry<[]>
	/**
	 * Prefer using a logical operator over a ternary.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-logical-operator-over-ternary.md
	 */
	'unicorn/prefer-logical-operator-over-ternary'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `new Map()` over `Object.fromEntries()` when using the result as a
	 * map.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-map-from-entries.md
	 */
	'unicorn/prefer-map-from-entries'?: Linter.RuleEntry<[]>
	/**
	 * Prefer reusing the result of `Map#get()` when checking and reading an
	 * entry.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-map-get.md
	 */
	'unicorn/prefer-map-get'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Math.abs()` over manual absolute value expressions and symmetric
	 * range checks.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-math-abs.md
	 */
	'unicorn/prefer-math-abs'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Math` constants over their approximate numeric values.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-math-constants.md
	 */
	'unicorn/prefer-math-constants'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Math.min()` and `Math.max()` over ternaries for simple comparisons.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-math-min-max.md
	 */
	'unicorn/prefer-math-min-max'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Math.trunc()` for truncating numbers.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-math-trunc.md
	 */
	'unicorn/prefer-math-trunc'?: Linter.RuleEntry<[]>
	/**
	 * Moved to `eslint-cssicorn` as `cssicorn/prefer-media-feature-range-syntax`.
	 *
	 * @deprecated
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/deleted-and-deprecated-rules.md#prefer-media-feature-range-syntax
	 */
	'unicorn/prefer-media-feature-range-syntax'?: Linter.RuleEntry<[]>
	/**
	 * Prefer moving ternaries into the minimal varying part of an expression.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-minimal-ternary.md
	 */
	'unicorn/prefer-minimal-ternary'?: Linter.RuleEntry<UnicornPreferMinimalTernary>
	/**
	 * Prefer modern DOM APIs.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-modern-dom-apis.md
	 */
	'unicorn/prefer-modern-dom-apis'?: Linter.RuleEntry<[]>
	/**
	 * Prefer modern `Math` APIs over legacy patterns.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-modern-math-apis.md
	 */
	'unicorn/prefer-modern-math-apis'?: Linter.RuleEntry<[]>
	/**
	 * Prefer JavaScript modules (ESM) over CommonJS.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-module.md
	 */
	'unicorn/prefer-module'?: Linter.RuleEntry<[]>
	/**
	 * Prefer named character references over numeric references.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-named-character-references.md
	 */
	'unicorn/prefer-named-character-references'?: Linter.RuleEntry<UnicornPreferNamedCharacterReferences>
	/**
	 * Prefer using `String`, `Number`, `BigInt`, `Boolean`, and `Symbol`
	 * directly.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-native-coercion-functions.md
	 */
	'unicorn/prefer-native-coercion-functions'?: Linter.RuleEntry<[]>
	/**
	 * Prefer negative index over `.length - index` when possible.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-negative-index.md
	 */
	'unicorn/prefer-negative-index'?: Linter.RuleEntry<[]>
	/**
	 * Prefer using the `node:` protocol when importing Node.js builtin modules.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-node-protocol.md
	 */
	'unicorn/prefer-node-protocol'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Number()` over `parseFloat()` and base-10 `parseInt()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-number-coercion.md
	 */
	'unicorn/prefer-number-coercion'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Number.isSafeInteger()` over integer checks.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-number-is-safe-integer.md
	 */
	'unicorn/prefer-number-is-safe-integer'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Number` static methods over global functions and optionally static
	 * properties over global constants.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-number-properties.md
	 */
	'unicorn/prefer-number-properties'?: Linter.RuleEntry<UnicornPreferNumberProperties>
	/**
	 * Prefer `Object.defineProperties()` over multiple `Object.defineProperty()`
	 * calls.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-object-define-properties.md
	 */
	'unicorn/prefer-object-define-properties'?: Linter.RuleEntry<[]>
	/**
	 * Prefer object destructuring defaults over default object literals with
	 * spread.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-object-destructuring-defaults.md
	 */
	'unicorn/prefer-object-destructuring-defaults'?: Linter.RuleEntry<[]>
	/**
	 * Prefer using `Object.fromEntries(…)` to transform a list of key-value pairs
	 * into an object.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-object-from-entries.md
	 */
	'unicorn/prefer-object-from-entries'?: Linter.RuleEntry<UnicornPreferObjectFromEntries>
	/**
	 * Prefer the most specific `Object` iterable method.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-object-iterable-methods.md
	 */
	'unicorn/prefer-object-iterable-methods'?: Linter.RuleEntry<[]>
	/**
	 * Prefer observer APIs over resize and scroll listeners with layout reads.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-observer-apis.md
	 */
	'unicorn/prefer-observer-apis'?: Linter.RuleEntry<[]>
	/**
	 * Prefer omitting the `catch` binding parameter.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-optional-catch-binding.md
	 */
	'unicorn/prefer-optional-catch-binding'?: Linter.RuleEntry<[]>
	/**
	 * Prefer an options object over optional positional parameters.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-options-parameter.md
	 */
	'unicorn/prefer-options-parameter'?: Linter.RuleEntry<UnicornPreferOptionsParameter>
	/**
	 * Prefer `Path2D` for repeatedly drawn canvas paths.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-path2d.md
	 */
	'unicorn/prefer-path2d'?: Linter.RuleEntry<[]>
	/**
	 * Prefer private class fields over the underscore-prefix convention.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-private-class-fields.md
	 */
	'unicorn/prefer-private-class-fields'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Promise.resolve()` and `Promise.reject()` over trivial `new
	 * Promise()` calls.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-promise-static-methods.md
	 */
	'unicorn/prefer-promise-static-methods'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Promise.try()` over promise-wrapping boilerplate.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-promise-try.md
	 */
	'unicorn/prefer-promise-try'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Promise.withResolvers()` when extracting resolver functions from
	 * `new Promise()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-promise-with-resolvers.md
	 */
	'unicorn/prefer-promise-with-resolvers'?: Linter.RuleEntry<[]>
	/**
	 * Prefer borrowing methods from the prototype instead of the instance.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-prototype-methods.md
	 */
	'unicorn/prefer-prototype-methods'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `.querySelector()` and `.querySelectorAll()` over older DOM query
	 * methods.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-query-selector.md
	 */
	'unicorn/prefer-query-selector'?: Linter.RuleEntry<UnicornPreferQuerySelector>
	/**
	 * Prefer `queueMicrotask()` over `process.nextTick()`, `setImmediate()`, and
	 * `setTimeout(…, 0)`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-queue-microtask.md
	 */
	'unicorn/prefer-queue-microtask'?: Linter.RuleEntry<UnicornPreferQueueMicrotask>
	/**
	 * Prefer `Reflect.apply()` over `Function#apply()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-reflect-apply.md
	 */
	'unicorn/prefer-reflect-apply'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `RegExp.escape()` for escaping strings to use in regular
	 * expressions.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-regexp-escape.md
	 */
	'unicorn/prefer-regexp-escape'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `RegExp#exec()` over `String#match()` for non-global regular
	 * expressions.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-regexp-exec.md
	 */
	'unicorn/prefer-regexp-exec'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `RegExp#test()` over `String#match()`, `String#search()`, and
	 * `RegExp#exec()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-regexp-test.md
	 */
	'unicorn/prefer-regexp-test'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Response.json()` over `new Response(JSON.stringify())`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-response-static-json.md
	 */
	'unicorn/prefer-response-static-json'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `:scope` when using element query selector methods.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-scoped-selector.md
	 */
	'unicorn/prefer-scoped-selector'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Set#has()` over `Array#includes()` when checking for existence or
	 * non-existence.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-set-has.md
	 */
	'unicorn/prefer-set-has'?: Linter.RuleEntry<UnicornPreferSetHas>
	/**
	 * Prefer `Set` methods for Set operations.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-set-methods.md
	 */
	'unicorn/prefer-set-methods'?: Linter.RuleEntry<[]>
	/**
	 * Prefer using `Set#size` instead of `Array#length`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-set-size.md
	 */
	'unicorn/prefer-set-size'?: Linter.RuleEntry<[]>
	/**
	 * Prefer arrow function properties over methods with a single return.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-short-arrow-method.md
	 */
	'unicorn/prefer-short-arrow-method'?: Linter.RuleEntry<UnicornPreferShortArrowMethod>
	/**
	 * Prefer shorter alternatives to Unicode escape sequences.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-short-escape-sequences.md
	 */
	'unicorn/prefer-short-escape-sequences'?: Linter.RuleEntry<[]>
	/**
	 * Prefer simple conditions first in logical expressions.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-simple-condition-first.md
	 */
	'unicorn/prefer-simple-condition-first'?: Linter.RuleEntry<[]>
	/**
	 * Prefer a simple comparison function for `Array#sort()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-simple-sort-comparator.md
	 */
	'unicorn/prefer-simple-sort-comparator'?: Linter.RuleEntry<[]>
	/**
	 * Prefer simplified conditions.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-simplified-conditions.md
	 */
	'unicorn/prefer-simplified-conditions'?: Linter.RuleEntry<UnicornPreferSimplifiedConditions>
	/**
	 * Prefer a single `Array#some()` or `Array#every()` with a combined
	 * predicate.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-single-array-predicate.md
	 */
	'unicorn/prefer-single-array-predicate'?: Linter.RuleEntry<[]>
	/**
	 * Enforce combining multiple `Array#{push,unshift}()`,
	 * `Element#classList.{add,remove}()`, and `importScripts()` into one call.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-single-call.md
	 */
	'unicorn/prefer-single-call'?: Linter.RuleEntry<UnicornPreferSingleCall>
	/**
	 * Prefer a single object destructuring declaration per local const source.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-single-object-destructuring.md
	 */
	'unicorn/prefer-single-object-destructuring'?: Linter.RuleEntry<[]>
	/**
	 * Enforce combining multiple single-character replacements into a single
	 * `String#replaceAll()` with a regular expression.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-single-replace.md
	 */
	'unicorn/prefer-single-replace'?: Linter.RuleEntry<[]>
	/**
	 * Prefer declaring variables and type aliases in the smallest possible scope.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-smaller-scope.md
	 */
	'unicorn/prefer-smaller-scope'?: Linter.RuleEntry<UnicornPreferSmallerScope>
	/**
	 * Prefer `String#split()` with a limit.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-split-limit.md
	 */
	'unicorn/prefer-split-limit'?: Linter.RuleEntry<[]>
	/**
	 * Prefer the spread operator over `Array.from(…)`, `Array#concat(…)`,
	 * `Array#{slice,toSpliced}()`, and trivial `for…of` copies.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-spread.md
	 */
	'unicorn/prefer-spread'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `String()` for decimal string conversion of numbers.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-string-coercion.md
	 */
	'unicorn/prefer-string-coercion'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `String#matchAll()` over `RegExp#exec()` loops.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-string-match-all.md
	 */
	'unicorn/prefer-string-match-all'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `String#padStart()` and `String#padEnd()` over manual string
	 * padding.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-string-pad-start-end.md
	 */
	'unicorn/prefer-string-pad-start-end'?: Linter.RuleEntry<[]>
	/**
	 * Prefer using the `String.raw` tag to avoid escaping `\`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-string-raw.md
	 */
	'unicorn/prefer-string-raw'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `String#repeat()` for repeated whitespace.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-string-repeat.md
	 */
	'unicorn/prefer-string-repeat'?: Linter.RuleEntry<UnicornPreferStringRepeat>
	/**
	 * Prefer `String#replaceAll()` over regex searches with the global flag and
	 * `String#split().join()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-string-replace-all.md
	 */
	'unicorn/prefer-string-replace-all'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `String#slice()` over `String#substr()` and `String#substring()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-string-slice.md
	 */
	'unicorn/prefer-string-slice'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `String#startsWith()` & `String#endsWith()` over regexes,
	 * `String#indexOf() === 0`, and slice checks.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-string-starts-ends-with.md
	 */
	'unicorn/prefer-string-starts-ends-with'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `String#trimStart()` / `String#trimEnd()` over `String#trimLeft()` /
	 * `String#trimRight()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-string-trim-start-end.md
	 */
	'unicorn/prefer-string-trim-start-end'?: Linter.RuleEntry<[]>
	/**
	 * Prefer using `structuredClone` to create a deep clone.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-structured-clone.md
	 */
	'unicorn/prefer-structured-clone'?: Linter.RuleEntry<UnicornPreferStructuredClone>
	/**
	 * Prefer `switch` over multiple `else-if`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-switch.md
	 */
	'unicorn/prefer-switch'?: Linter.RuleEntry<UnicornPreferSwitch>
	/**
	 * Prefer `Temporal` over `Date`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-temporal.md
	 */
	'unicorn/prefer-temporal'?: Linter.RuleEntry<UnicornPreferTemporal>
	/**
	 * Prefer direct Temporal conversion methods.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-temporal-conversion.md
	 */
	'unicorn/prefer-temporal-conversion'?: Linter.RuleEntry<[]>
	/**
	 * Prefer ternary expressions over simple `if` statements.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-ternary.md
	 */
	'unicorn/prefer-ternary'?: Linter.RuleEntry<UnicornPreferTernary>
	/**
	 * Prefer `.then().catch()` over `.then(…, …)` for error handling.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-then-catch.md
	 */
	'unicorn/prefer-then-catch'?: Linter.RuleEntry<[]>
	/**
	 * Prefer using `Element#toggleAttribute()` to toggle attributes.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-toggle-attribute.md
	 */
	'unicorn/prefer-toggle-attribute'?: Linter.RuleEntry<[]>
	/**
	 * Prefer top-level await over top-level promises and async function calls.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-top-level-await.md
	 */
	'unicorn/prefer-top-level-await'?: Linter.RuleEntry<[]>
	/**
	 * Enforce throwing `TypeError` in type checking conditions.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-type-error.md
	 */
	'unicorn/prefer-type-error'?: Linter.RuleEntry<[]>
	/**
	 * Require type literals to be last in union types.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-type-literal-last.md
	 */
	'unicorn/prefer-type-literal-last'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `Uint8Array#toBase64()` and `Uint8Array.fromBase64()` over legacy
	 * base64 conversions and manual postprocessing.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-uint8array-base64.md
	 */
	'unicorn/prefer-uint8array-base64'?: Linter.RuleEntry<UnicornPreferUint8ArrayBase64>
	/**
	 * Prefer `Uint8Array#toHex()` and `Uint8Array.fromHex()` over manual and
	 * Buffer hex conversions.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-uint8array-hex.md
	 */
	'unicorn/prefer-uint8array-hex'?: Linter.RuleEntry<UnicornPreferUint8ArrayHex>
	/**
	 * Prefer the unary minus operator over multiplying or dividing by `-1`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-unary-minus.md
	 */
	'unicorn/prefer-unary-minus'?: Linter.RuleEntry<[]>
	/**
	 * Prefer Unicode code point escapes over legacy escape sequences.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-unicode-code-point-escapes.md
	 */
	'unicorn/prefer-unicode-code-point-escapes'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `URL.canParse()` over constructing a `URL` in a try/catch for
	 * validation.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-url-can-parse.md
	 */
	'unicorn/prefer-url-can-parse'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `URL#href` over stringifying a `URL`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-url-href.md
	 */
	'unicorn/prefer-url-href'?: Linter.RuleEntry<[]>
	/**
	 * Prefer `URLSearchParams` over manually splitting query strings.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-url-search-parameters.md
	 */
	'unicorn/prefer-url-search-parameters'?: Linter.RuleEntry<[]>
	/**
	 * Prefer putting the condition in the while statement.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/prefer-while-loop-condition.md
	 */
	'unicorn/prefer-while-loop-condition'?: Linter.RuleEntry<[]>
	/**
	 * Renamed to `unicorn/name-replacements`.
	 *
	 * @deprecated
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/deleted-and-deprecated-rules.md#prevent-abbreviations
	 */
	'unicorn/prevent-abbreviations'?: Linter.RuleEntry<[]>
	/**
	 * Enforce consistent relative URL style.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/relative-url-style.md
	 */
	'unicorn/relative-url-style'?: Linter.RuleEntry<UnicornRelativeUrlStyle>
	/**
	 * Enforce using the separator argument with `Array#join()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/require-array-join-separator.md
	 */
	'unicorn/require-array-join-separator'?: Linter.RuleEntry<[]>
	/**
	 * Require a compare function when calling `Array#sort()` or
	 * `Array#toSorted()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/require-array-sort-compare.md
	 */
	'unicorn/require-array-sort-compare'?: Linter.RuleEntry<[]>
	/**
	 * Require `CSS.escape()` for interpolated values in CSS selectors.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/require-css-escape.md
	 */
	'unicorn/require-css-escape'?: Linter.RuleEntry<UnicornRequireCssEscape>
	/**
	 * Require configured YAML frontmatter fields.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/require-frontmatter-fields.md
	 */
	'unicorn/require-frontmatter-fields'?: Linter.RuleEntry<UnicornRequireFrontmatterFields>
	/**
	 * Require non-empty module attributes for imports and exports
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/require-module-attributes.md
	 */
	'unicorn/require-module-attributes'?: Linter.RuleEntry<[]>
	/**
	 * Require non-empty specifier list in import and export statements.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/require-module-specifiers.md
	 */
	'unicorn/require-module-specifiers'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using the digits argument with `Number#toFixed()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/require-number-to-fixed-digits-argument.md
	 */
	'unicorn/require-number-to-fixed-digits-argument'?: Linter.RuleEntry<[]>
	/**
	 * Require passive event listeners for high-frequency events.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/require-passive-events.md
	 */
	'unicorn/require-passive-events'?: Linter.RuleEntry<[]>
	/**
	 * Enforce using the `targetOrigin` argument with `window.postMessage()`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/require-post-message-target-origin.md
	 */
	'unicorn/require-post-message-target-origin'?: Linter.RuleEntry<[]>
	/**
	 * Require boolean-returning Proxy traps to return booleans.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/require-proxy-trap-boolean-return.md
	 */
	'unicorn/require-proxy-trap-boolean-return'?: Linter.RuleEntry<[]>
	/**
	 * Require parentheses around complex spread arguments.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/require-spread-parentheses.md
	 */
	'unicorn/require-spread-parentheses'?: Linter.RuleEntry<[]>
	/**
	 * Require streaming decoding of fetch-body chunks with `TextDecoder`.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/require-text-decoder-streaming.md
	 */
	'unicorn/require-text-decoder-streaming'?: Linter.RuleEntry<[]>
	/**
	 * Enforce a consistent style for single-line block comments.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/single-line-block-comment-style.md
	 */
	'unicorn/single-line-block-comment-style'?: Linter.RuleEntry<UnicornSingleLineBlockCommentStyle>
	/**
	 * Enforce better string content.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/string-content.md
	 */
	'unicorn/string-content'?: Linter.RuleEntry<UnicornStringContent>
	/**
	 * Enforce consistent brace style for `case` clauses.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/switch-case-braces.md
	 */
	'unicorn/switch-case-braces'?: Linter.RuleEntry<UnicornSwitchCaseBraces>
	/**
	 * Enforce consistent `break`/`return`/`continue`/`throw` position in `case`
	 * clauses.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/switch-case-break-position.md
	 */
	'unicorn/switch-case-break-position'?: Linter.RuleEntry<[]>
	/**
	 * Fix whitespace-insensitive template indentation.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/template-indent.md
	 */
	'unicorn/template-indent'?: Linter.RuleEntry<UnicornTemplateIndent>
	/**
	 * Enforce consistent case for text encoding identifiers.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/text-encoding-identifier-case.md
	 */
	'unicorn/text-encoding-identifier-case'?: Linter.RuleEntry<UnicornTextEncodingIdentifierCase>
	/**
	 * Require `new` when creating an error.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/throw-new-error.md
	 */
	'unicorn/throw-new-error'?: Linter.RuleEntry<[]>
	/**
	 * Limit the complexity of `try` blocks.
	 *
	 * @see https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/rules/try-complexity.md
	 */
	'unicorn/try-complexity'?: Linter.RuleEntry<UnicornTryComplexity>
	/**
	 * Require calls to `isNaN()` when checking for `NaN`
	 *
	 * @see https://eslint.org/docs/latest/rules/use-isnan
	 */
	'use-isnan'?: Linter.RuleEntry<UseIsnan>
	/**
	 * Enforce comparing `typeof` expressions against valid strings
	 *
	 * @see https://eslint.org/docs/latest/rules/valid-typeof
	 */
	'valid-typeof'?: Linter.RuleEntry<ValidTypeof>
	/**
	 * Require `var` declarations be placed at the top of their containing scope
	 *
	 * @see https://eslint.org/docs/latest/rules/vars-on-top
	 */
	'vars-on-top'?: Linter.RuleEntry<[]>
	/**
	 * Require parentheses around immediate `function` invocations
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/wrap-iife
	 */
	'wrap-iife'?: Linter.RuleEntry<WrapIife>
	/**
	 * Require parenthesis around regex literals
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/wrap-regex
	 */
	'wrap-regex'?: Linter.RuleEntry<[]>
	/**
	 * Require or disallow block style mappings.
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/block-mapping.html
	 */
	'yaml/block-mapping'?: Linter.RuleEntry<YamlBlockMapping>
	/**
	 * Enforce consistent line breaks after `:` indicator
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/block-mapping-colon-indicator-newline.html
	 */
	'yaml/block-mapping-colon-indicator-newline'?: Linter.RuleEntry<YamlBlockMappingColonIndicatorNewline>
	/**
	 * Enforce consistent line breaks after `?` indicator
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/block-mapping-question-indicator-newline.html
	 */
	'yaml/block-mapping-question-indicator-newline'?: Linter.RuleEntry<YamlBlockMappingQuestionIndicatorNewline>
	/**
	 * Require or disallow block style sequences.
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/block-sequence.html
	 */
	'yaml/block-sequence'?: Linter.RuleEntry<YamlBlockSequence>
	/**
	 * Enforce consistent line breaks after `-` indicator
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/block-sequence-hyphen-indicator-newline.html
	 */
	'yaml/block-sequence-hyphen-indicator-newline'?: Linter.RuleEntry<YamlBlockSequenceHyphenIndicatorNewline>
	/**
	 * Enforce YAML file extension
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/file-extension.html
	 */
	'yaml/file-extension'?: Linter.RuleEntry<YamlFileExtension>
	/**
	 * Enforce consistent line breaks inside braces
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/flow-mapping-curly-newline.html
	 */
	'yaml/flow-mapping-curly-newline'?: Linter.RuleEntry<YamlFlowMappingCurlyNewline>
	/**
	 * Enforce consistent spacing inside braces
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/flow-mapping-curly-spacing.html
	 */
	'yaml/flow-mapping-curly-spacing'?: Linter.RuleEntry<YamlFlowMappingCurlySpacing>
	/**
	 * Enforce linebreaks after opening and before closing flow sequence brackets
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/flow-sequence-bracket-newline.html
	 */
	'yaml/flow-sequence-bracket-newline'?: Linter.RuleEntry<YamlFlowSequenceBracketNewline>
	/**
	 * Enforce consistent spacing inside flow sequence brackets
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/flow-sequence-bracket-spacing.html
	 */
	'yaml/flow-sequence-bracket-spacing'?: Linter.RuleEntry<YamlFlowSequenceBracketSpacing>
	/**
	 * Enforce consistent indentation
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/indent.html
	 */
	'yaml/indent'?: Linter.RuleEntry<YamlIndent>
	/**
	 * Enforce naming convention to key names
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/key-name-casing.html
	 */
	'yaml/key-name-casing'?: Linter.RuleEntry<YamlKeyNameCasing>
	/**
	 * Enforce consistent spacing between keys and values in mapping pairs
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/key-spacing.html
	 */
	'yaml/key-spacing'?: Linter.RuleEntry<YamlKeySpacing>
	/**
	 * Enforce a maximum line length
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/max-len.html
	 */
	'yaml/max-len'?: Linter.RuleEntry<YamlMaxLen>
	/**
	 * Disallow boolean mapping keys
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/no-boolean-key.html
	 */
	'yaml/no-boolean-key'?: Linter.RuleEntry<[]>
	/**
	 * Disallow empty document
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/no-empty-document.html
	 */
	'yaml/no-empty-document'?: Linter.RuleEntry<[]>
	/**
	 * Disallow empty mapping keys
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/no-empty-key.html
	 */
	'yaml/no-empty-key'?: Linter.RuleEntry<[]>
	/**
	 * Disallow empty mapping values
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/no-empty-mapping-value.html
	 */
	'yaml/no-empty-mapping-value'?: Linter.RuleEntry<[]>
	/**
	 * Disallow empty sequence entries
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/no-empty-sequence-entry.html
	 */
	'yaml/no-empty-sequence-entry'?: Linter.RuleEntry<[]>
	/**
	 * Disallow irregular whitespace
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/no-irregular-whitespace.html
	 */
	'yaml/no-irregular-whitespace'?: Linter.RuleEntry<YamlNoIrregularWhitespace>
	/**
	 * Disallow multiple empty lines
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/no-multiple-empty-lines.html
	 */
	'yaml/no-multiple-empty-lines'?: Linter.RuleEntry<YamlNoMultipleEmptyLines>
	/**
	 * Disallow tabs for indentation.
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/no-tab-indent.html
	 */
	'yaml/no-tab-indent'?: Linter.RuleEntry<[]>
	/**
	 * Disallow trailing whitespace at the end of lines
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/no-trailing-spaces.html
	 */
	'yaml/no-trailing-spaces'?: Linter.RuleEntry<YamlNoTrailingSpaces>
	/**
	 * Disallow trailing zeros for floats
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/no-trailing-zeros.html
	 */
	'yaml/no-trailing-zeros'?: Linter.RuleEntry<[]>
	/**
	 * Require or disallow plain style scalar.
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/plain-scalar.html
	 */
	'yaml/plain-scalar'?: Linter.RuleEntry<YamlPlainScalar>
	/**
	 * Enforce the consistent use of either double, or single quotes
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/quotes.html
	 */
	'yaml/quotes'?: Linter.RuleEntry<YamlQuotes>
	/**
	 * Disallow mapping keys other than strings
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/require-string-key.html
	 */
	'yaml/require-string-key'?: Linter.RuleEntry<[]>
	/**
	 * Require mapping keys to be sorted
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/sort-keys.html
	 */
	'yaml/sort-keys'?: Linter.RuleEntry<YamlSortKeys>
	/**
	 * Require sequence values to be sorted
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/sort-sequence-values.html
	 */
	'yaml/sort-sequence-values'?: Linter.RuleEntry<YamlSortSequenceValues>
	/**
	 * Enforce consistent spacing after the `#` in a comment
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/spaced-comment.html
	 */
	'yaml/spaced-comment'?: Linter.RuleEntry<YamlSpacedComment>
	/**
	 * Disallow parsing errors in Vue custom blocks
	 *
	 * @see https://ota-meshi.github.io/eslint-plugin-yml/rules/vue-custom-block/no-parsing-error.html
	 */
	'yaml/vue-custom-block/no-parsing-error'?: Linter.RuleEntry<[]>
	/**
	 * Require or disallow spacing around the `*` in `yield*` expressions
	 *
	 * @deprecated
	 * @see https://eslint.org/docs/latest/rules/yield-star-spacing
	 */
	'yield-star-spacing'?: Linter.RuleEntry<YieldStarSpacing>
	/**
	 * Require or disallow "Yoda" conditions
	 *
	 * @see https://eslint.org/docs/latest/rules/yoda
	 */
	yoda?: Linter.RuleEntry<Yoda>
}

/* ======= Declarations ======= */
// ----- accessor-pairs -----
type AccessorPairs =
	| []
	| [
			{
				getWithoutSet?: boolean
				setWithoutGet?: boolean
				enforceForClassMembers?: boolean
				enforceForTSTypes?: boolean
			},
	  ]
// ----- array-bracket-newline -----
type ArrayBracketNewline =
	| []
	| [
			| ('always' | 'never' | 'consistent')
			| {
					multiline?: boolean
					minItems?: number | null
			  },
	  ]
// ----- array-bracket-spacing -----
type ArrayBracketSpacing =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				singleValue?: boolean
				objectsInArrays?: boolean
				arraysInArrays?: boolean
			},
	  ]
// ----- array-callback-return -----
type ArrayCallbackReturn =
	| []
	| [
			{
				allowImplicit?: boolean
				checkForEach?: boolean
				allowVoid?: boolean
			},
	  ]
// ----- array-element-newline -----
type ArrayElementNewline =
	| []
	| [
			| _ArrayElementNewlineBasicConfig
			| {
					ArrayExpression?: _ArrayElementNewlineBasicConfig
					ArrayPattern?: _ArrayElementNewlineBasicConfig
			  },
	  ]
type _ArrayElementNewlineBasicConfig =
	| ('always' | 'never' | 'consistent')
	| {
			multiline?: boolean
			minItems?: number | null
	  }
// ----- arrow-body-style -----
type ArrowBodyStyle =
	| []
	| ['always' | 'never']
	| []
	| ['as-needed']
	| [
			'as-needed',
			{
				requireReturnForObjectLiteral?: boolean
			},
	  ]
// ----- arrow-parens -----
type ArrowParens =
	| []
	| ['always' | 'as-needed']
	| [
			'always' | 'as-needed',
			{
				requireForBlockBody?: boolean
			},
	  ]
// ----- arrow-spacing -----
type ArrowSpacing =
	| []
	| [
			{
				before?: boolean
				after?: boolean
			},
	  ]
// ----- astro/jsx-a11y/alt-text -----
type AstroJsxA11YAltText =
	| []
	| [
			{
				elements?: string[]
				img?: string[]
				object?: string[]
				area?: string[]
				'input[type="image"]'?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/anchor-ambiguous-text -----
type AstroJsxA11YAnchorAmbiguousText =
	| []
	| [
			{
				words?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/anchor-has-content -----
type AstroJsxA11YAnchorHasContent =
	| []
	| [
			{
				components?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/anchor-is-valid -----
type AstroJsxA11YAnchorIsValid =
	| []
	| [
			{
				components?: string[]
				specialLink?: string[]

				aspects?: [
					'noHref' | 'invalidHref' | 'preferButton',
					...('noHref' | 'invalidHref' | 'preferButton')[],
				]
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/aria-activedescendant-has-tabindex -----
type AstroJsxA11YAriaActivedescendantHasTabindex =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/aria-props -----
type AstroJsxA11YAriaProps =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/aria-proptypes -----
type AstroJsxA11YAriaProptypes =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/aria-role -----
type AstroJsxA11YAriaRole =
	| []
	| [
			{
				allowedInvalidRoles?: string[]
				ignoreNonDOM?: boolean
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/aria-unsupported-elements -----
type AstroJsxA11YAriaUnsupportedElements =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/autocomplete-valid -----
type AstroJsxA11YAutocompleteValid =
	| []
	| [
			{
				inputComponents?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/click-events-have-key-events -----
type AstroJsxA11YClickEventsHaveKeyEvents =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/control-has-associated-label -----
type AstroJsxA11YControlHasAssociatedLabel =
	| []
	| [
			{
				labelAttributes?: string[]
				controlComponents?: string[]
				ignoreElements?: string[]
				ignoreRoles?: string[]

				depth?: number
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/heading-has-content -----
type AstroJsxA11YHeadingHasContent =
	| []
	| [
			{
				components?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/html-has-lang -----
type AstroJsxA11YHtmlHasLang =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/iframe-has-title -----
type AstroJsxA11YIframeHasTitle =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/img-redundant-alt -----
type AstroJsxA11YImgRedundantAlt =
	| []
	| [
			{
				components?: string[]
				words?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/interactive-supports-focus -----
type AstroJsxA11YInteractiveSupportsFocus =
	| []
	| [
			{
				tabbable?: (
					| 'button'
					| 'checkbox'
					| 'columnheader'
					| 'combobox'
					| 'grid'
					| 'gridcell'
					| 'link'
					| 'listbox'
					| 'menu'
					| 'menubar'
					| 'menuitem'
					| 'menuitemcheckbox'
					| 'menuitemradio'
					| 'option'
					| 'progressbar'
					| 'radio'
					| 'radiogroup'
					| 'row'
					| 'rowheader'
					| 'scrollbar'
					| 'searchbox'
					| 'slider'
					| 'spinbutton'
					| 'switch'
					| 'tab'
					| 'tablist'
					| 'textbox'
					| 'tree'
					| 'treegrid'
					| 'treeitem'
					| 'doc-backlink'
					| 'doc-biblioref'
					| 'doc-glossref'
					| 'doc-noteref'
				)[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/label-has-associated-control -----
type AstroJsxA11YLabelHasAssociatedControl =
	| []
	| [
			{
				labelComponents?: string[]
				labelAttributes?: string[]
				controlComponents?: string[]

				assert?: 'htmlFor' | 'nesting' | 'both' | 'either'

				depth?: number
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/lang -----
type AstroJsxA11YLang =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/media-has-caption -----
type AstroJsxA11YMediaHasCaption =
	| []
	| [
			{
				audio?: string[]
				video?: string[]
				track?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/mouse-events-have-key-events -----
type AstroJsxA11YMouseEventsHaveKeyEvents =
	| []
	| [
			{
				hoverInHandlers?: string[]

				hoverOutHandlers?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/no-access-key -----
type AstroJsxA11YNoAccessKey =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/no-aria-hidden-on-focusable -----
type AstroJsxA11YNoAriaHiddenOnFocusable =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/no-autofocus -----
type AstroJsxA11YNoAutofocus =
	| []
	| [
			{
				ignoreNonDOM?: boolean
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/no-distracting-elements -----
type AstroJsxA11YNoDistractingElements =
	| []
	| [
			{
				elements?: ('marquee' | 'blink')[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/no-interactive-element-to-noninteractive-role -----
type AstroJsxA11YNoInteractiveElementToNoninteractiveRole =
	| []
	| [
			{
				[k: string]: string[] | undefined
			},
	  ]
// ----- astro/jsx-a11y/no-noninteractive-element-interactions -----
type AstroJsxA11YNoNoninteractiveElementInteractions =
	| []
	| [
			{
				handlers?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/no-noninteractive-element-to-interactive-role -----
type AstroJsxA11YNoNoninteractiveElementToInteractiveRole =
	| []
	| [
			{
				[k: string]: string[] | undefined
			},
	  ]
// ----- astro/jsx-a11y/no-noninteractive-tabindex -----
type AstroJsxA11YNoNoninteractiveTabindex =
	| []
	| [
			{
				roles?: string[]

				tags?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/no-redundant-roles -----
type AstroJsxA11YNoRedundantRoles =
	| []
	| [
			{
				[k: string]: string[] | undefined
			},
	  ]
// ----- astro/jsx-a11y/no-static-element-interactions -----
type AstroJsxA11YNoStaticElementInteractions =
	| []
	| [
			{
				handlers?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/prefer-tag-over-role -----
type AstroJsxA11YPreferTagOverRole =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/role-has-required-aria-props -----
type AstroJsxA11YRoleHasRequiredAriaProps =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/role-supports-aria-props -----
type AstroJsxA11YRoleSupportsAriaProps =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/scope -----
type AstroJsxA11YScope =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/jsx-a11y/tabindex-no-positive -----
type AstroJsxA11YTabindexNoPositive =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- astro/no-unsafe-inline-scripts -----
type AstroNoUnsafeInlineScripts =
	| []
	| [
			{
				allowDefineVars?: boolean
				allowModuleScripts?: boolean
				allowNonExecutingTypes?: string[]
				allowNonce?: boolean
			},
	  ]
// ----- astro/prefer-split-class-list -----
type AstroPreferSplitClassList =
	| []
	| [
			{
				splitLiteral?: boolean
			},
	  ]
// ----- astro/semi -----
type AstroSemi =
	| []
	| ['never']
	| [
			'never',
			{
				beforeStatementContinuationChars?: 'always' | 'any' | 'never'
			},
	  ]
	| []
	| ['always']
	| [
			'always',
			{
				omitLastInOneLineBlock?: boolean
				omitLastInOneLineClassBody?: boolean
			},
	  ]
// ----- astro/sort-attributes -----
type AstroSortAttributes =
	| []
	| [
			{
				type?: 'alphabetical' | 'line-length'
				ignoreCase?: boolean
				order?: 'asc' | 'desc'
			},
	  ]
// ----- block-spacing -----
type BlockSpacing = [] | ['always' | 'never']
// ----- brace-style -----
type BraceStyle =
	| []
	| ['1tbs' | 'stroustrup' | 'allman']
	| [
			'1tbs' | 'stroustrup' | 'allman',
			{
				allowSingleLine?: boolean
			},
	  ]
// ----- callback-return -----
type CallbackReturn = [] | [string[]]
// ----- camelcase -----
type Camelcase =
	| []
	| [
			{
				ignoreDestructuring?: boolean
				ignoreImports?: boolean
				ignoreGlobals?: boolean
				properties?: 'always' | 'never'

				allow?: string[]
			},
	  ]
// ----- capitalized-comments -----
type CapitalizedComments =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			(
				| {
						ignorePattern?: string
						ignoreInlineComments?: boolean
						ignoreConsecutiveComments?: boolean
				  }
				| {
						line?: {
							ignorePattern?: string
							ignoreInlineComments?: boolean
							ignoreConsecutiveComments?: boolean
						}
						block?: {
							ignorePattern?: string
							ignoreInlineComments?: boolean
							ignoreConsecutiveComments?: boolean
						}
				  }
			),
	  ]
// ----- class-methods-use-this -----
type ClassMethodsUseThis =
	| []
	| [
			{
				exceptMethods?: string[]
				enforceForClassFields?: boolean
				ignoreOverrideMethods?: boolean
				ignoreClassesWithImplements?: 'all' | 'public-fields'
			},
	  ]
// ----- comma-dangle -----
type CommaDangle =
	| []
	| [
			| _CommaDangleValue
			| {
					arrays?: _CommaDangleValueWithIgnore
					objects?: _CommaDangleValueWithIgnore
					imports?: _CommaDangleValueWithIgnore
					exports?: _CommaDangleValueWithIgnore
					functions?: _CommaDangleValueWithIgnore
			  },
	  ]
type _CommaDangleValue = 'always-multiline' | 'always' | 'never' | 'only-multiline'
type _CommaDangleValueWithIgnore =
	'always-multiline' | 'always' | 'ignore' | 'never' | 'only-multiline'
// ----- comma-spacing -----
type CommaSpacing =
	| []
	| [
			{
				before?: boolean
				after?: boolean
			},
	  ]
// ----- comma-style -----
type CommaStyle =
	| []
	| ['first' | 'last']
	| [
			'first' | 'last',
			{
				exceptions?: {
					[k: string]: boolean | undefined
				}
			},
	  ]
// ----- complexity -----
type Complexity =
	| []
	| [
			| number
			| {
					maximum?: number
					max?: number
					variant?: 'classic' | 'modified'
			  },
	  ]
// ----- computed-property-spacing -----
type ComputedPropertySpacing =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				enforceForClassMembers?: boolean
			},
	  ]
// ----- consistent-return -----
type ConsistentReturn =
	| []
	| [
			{
				treatUndefinedAsUnspecified?: boolean
			},
	  ]
// ----- consistent-this -----
type ConsistentThis = string[]
// ----- curly -----
type Curly =
	| []
	| ['all']
	| []
	| ['multi' | 'multi-line' | 'multi-or-nest']
	| ['multi' | 'multi-line' | 'multi-or-nest', 'consistent']
// ----- de-morgan/no-negated-disjunction -----
type DeMorganNoNegatedDisjunction =
	| []
	| [
			{
				enforceForMixedOperators?: boolean
			},
	  ]
// ----- default-case -----
type DefaultCase =
	| []
	| [
			{
				commentPattern?: string
			},
	  ]
// ----- depend/ban-dependencies -----
type DependBanDependencies =
	| []
	| [
			{
				presets?: string[]

				modules?: string[]

				allowed?: string[]
			},
	  ]
// ----- dot-location -----
type DotLocation = [] | ['object' | 'property']
// ----- dot-notation -----
type DotNotation =
	| []
	| [
			{
				allowKeywords?: boolean
				allowPattern?: string
			},
	  ]
// ----- e18e/ban-dependencies -----
type E18EBanDependencies =
	| []
	| [
			{
				presets?: string[]

				modules?: string[]

				allowed?: string[]
			},
	  ]
// ----- eol-last -----
type EolLast = [] | ['always' | 'never' | 'unix' | 'windows']
// ----- eqeqeq -----
type Eqeqeq =
	| []
	| ['always']
	| [
			'always',
			{
				null?: 'always' | 'never' | 'ignore'
			},
	  ]
	| []
	| ['smart' | 'allow-null']
// ----- eslint-comments/disable-enable-pair -----
type EslintCommentsDisableEnablePair =
	| []
	| [
			{
				allowWholeFile?: boolean
			},
	  ]
// ----- eslint-comments/no-restricted-disable -----
type EslintCommentsNoRestrictedDisable = string[]
// ----- eslint-comments/no-use -----
type EslintCommentsNoUse =
	| []
	| [
			{
				additionalDirectives?: string[]
				allow?: string[]
			},
	  ]
// ----- eslint-comments/require-description -----
type EslintCommentsRequireDescription =
	| []
	| [
			{
				additionalDirectives?: string[]
				ignore?: (
					| 'eslint'
					| 'eslint-disable'
					| 'eslint-disable-line'
					| 'eslint-disable-next-line'
					| 'eslint-enable'
					| 'eslint-env'
					| 'exported'
					| 'global'
					| 'globals'
				)[]
			},
	  ]
// ----- func-call-spacing -----
type FuncCallSpacing =
	| []
	| ['never']
	| []
	| ['always']
	| [
			'always',
			{
				allowNewlines?: boolean
			},
	  ]
// ----- func-name-matching -----
type FuncNameMatching =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				considerPropertyDescriptor?: boolean
				includeCommonJSModuleExports?: boolean
			},
	  ]
	| []
	| [
			{
				considerPropertyDescriptor?: boolean
				includeCommonJSModuleExports?: boolean
			},
	  ]
// ----- func-names -----
type FuncNames =
	| []
	| [_FuncNamesValue]
	| [
			_FuncNamesValue,
			{
				generators?: _FuncNamesValue
			},
	  ]
type _FuncNamesValue = 'always' | 'as-needed' | 'never'
// ----- func-style -----
type FuncStyle =
	| []
	| ['declaration' | 'expression']
	| [
			'declaration' | 'expression',
			{
				allowArrowFunctions?: boolean
				allowTypeAnnotation?: boolean
				overrides?: {
					namedExports?: 'declaration' | 'expression' | 'ignore'
				}
			},
	  ]
// ----- function-call-argument-newline -----
type FunctionCallArgumentNewline = [] | ['always' | 'never' | 'consistent']
// ----- function-paren-newline -----
type FunctionParenNewline =
	| []
	| [
			| ('always' | 'never' | 'consistent' | 'multiline' | 'multiline-arguments')
			| {
					minItems?: number
			  },
	  ]
// ----- generator-star-spacing -----
type GeneratorStarSpacing =
	| []
	| [
			| ('before' | 'after' | 'both' | 'neither')
			| {
					before?: boolean
					after?: boolean
					named?:
						| ('before' | 'after' | 'both' | 'neither')
						| {
								before?: boolean
								after?: boolean
						  }
					anonymous?:
						| ('before' | 'after' | 'both' | 'neither')
						| {
								before?: boolean
								after?: boolean
						  }
					method?:
						| ('before' | 'after' | 'both' | 'neither')
						| {
								before?: boolean
								after?: boolean
						  }
			  },
	  ]
// ----- getter-return -----
type GetterReturn =
	| []
	| [
			{
				allowImplicit?: boolean
			},
	  ]
// ----- grouped-accessor-pairs -----
type GroupedAccessorPairs =
	| []
	| ['anyOrder' | 'getBeforeSet' | 'setBeforeGet']
	| [
			'anyOrder' | 'getBeforeSet' | 'setBeforeGet',
			{
				enforceForTSTypes?: boolean
			},
	  ]
// ----- handle-callback-err -----
type HandleCallbackErr = [] | [string]
// ----- html/attrs-newline -----
type HtmlAttrsNewline =
	| []
	| [
			{
				closeStyle?: 'newline' | 'sameline'
				ifAttrsMoreThan?: number
				maxLen?: number
				skip?: string[]
				inline?: string[]
			},
	  ]
// ----- html/element-newline -----
type HtmlElementNewline =
	| []
	| [
			{
				inline?: string[]
				skip?: string[]
			},
	  ]
// ----- html/head-order -----
type HtmlHeadOrder =
	| []
	| [
			{
				ignores?: {
					tagPattern?: string
					attrKeyPattern?: string
					attrValuePattern?: string
				}[]
				enforceMetaOrder?: boolean
			},
	  ]
// ----- html/id-naming-convention -----
type HtmlIdNamingConvention =
	| []
	| ['camelCase' | 'snake_case' | 'PascalCase' | 'kebab-case' | 'regex']
	| [
			'camelCase' | 'snake_case' | 'PascalCase' | 'kebab-case' | 'regex',
			{
				pattern?: string
				flags?: string
			},
	  ]
// ----- html/indent -----
type HtmlIndent =
	| []
	| ['tab' | number]
	| [
			'tab' | number,
			{
				Attribute?: number
				tagChildrenIndent?: {
					[k: string]: number
				}
				ignoreComment?: boolean
				templateIndentBase?: 'first' | 'templateTag'
			},
	  ]
// ----- html/max-element-depth -----
type HtmlMaxElementDepth =
	| []
	| [
			{
				max: number
			},
	  ]
// ----- html/no-extra-spacing-attrs -----
type HtmlNoExtraSpacingAttrs =
	| []
	| [
			{
				disallowInAssignment?: boolean
				disallowMissing?: boolean
				disallowTabs?: boolean
				enforceBeforeSelfClose?: boolean
			},
	  ]
// ----- html/no-extra-spacing-tags -----
type HtmlNoExtraSpacingTags =
	| []
	| [
			{
				disallowInAssignment?: boolean
				disallowMissing?: boolean
				disallowTabs?: boolean
				enforceBeforeSelfClose?: boolean
			},
	  ]
// ----- html/no-extra-spacing-text -----
type HtmlNoExtraSpacingText =
	| []
	| [
			{
				skip?: string[]
				skipComments?: boolean
			},
	  ]
// ----- html/no-inline-styles -----
type HtmlNoInlineStyles =
	| []
	| [
			{
				allowExpressions?: boolean
			},
	  ]
// ----- html/no-invalid-attr-value -----
type HtmlNoInvalidAttrValue =
	| []
	| [
			{
				allow?: {
					tag: string
					attr: string
					valuePattern?: string
				}[]
			},
	  ]
// ----- html/no-multiple-empty-lines -----
type HtmlNoMultipleEmptyLines =
	| []
	| [
			{
				max: number
			},
	  ]
// ----- html/no-restricted-attr-values -----
type HtmlNoRestrictedAttrValues = {
	attrPatterns: string[]
	attrValuePatterns: string[]
	message?: string
}[]
// ----- html/no-restricted-attrs -----
type HtmlNoRestrictedAttrs = {
	tagPatterns: string[]
	attrPatterns: string[]
	message?: string
}[]
// ----- html/no-restricted-tags -----
type HtmlNoRestrictedTags = {
	tagPatterns: string[]
	message?: string
}[]
// ----- html/no-whitespace-only-children -----
type HtmlNoWhitespaceOnlyChildren =
	| []
	| [
			{
				tagPatterns?: string[]
			},
	  ]
// ----- html/quotes -----
type HtmlQuotes =
	| []
	| ['single' | 'double']
	| [
			'single' | 'double',
			{
				enforceTemplatedAttrValue?: boolean
			},
	  ]
// ----- html/require-attrs -----
type HtmlRequireAttrs = {
	tag: string
	attr: string
	value?: string
	message?: string
	conditions?: {
		attr: string
		value?: string
		kind: 'present' | 'absent' | 'equal' | 'not-equal'
	}[]
}[]
// ----- html/require-closing-tags -----
type HtmlRequireClosingTags =
	| []
	| [
			{
				selfClosing?: 'always' | 'never'
				selfClosingCustomPatterns?: string[]
			},
	  ]
// ----- html/require-explicit-size -----
type HtmlRequireExplicitSize =
	| []
	| [
			{
				allowClass?: string[]
				allowId?: string[]
			},
	  ]
// ----- html/require-img-alt -----
type HtmlRequireImgAlt =
	| []
	| [
			{
				substitute?: string[]
			},
	  ]
// ----- html/require-open-graph-protocol -----
type HtmlRequireOpenGraphProtocol = [] | [string[]]
// ----- html/sort-attrs -----
type HtmlSortAttrs =
	| []
	| [
			{
				priority?: (
					| string
					| {
							pattern: string
							order?: 'preserve' | 'alphabetically'
					  }
				)[]
			},
	  ]
// ----- html/use-baseline -----
type HtmlUseBaseline =
	| []
	| [
			{
				available?: ('widely' | 'newly') | number
			},
	  ]
// ----- id-blacklist -----
type IdBlacklist = string[]
// ----- id-denylist -----
type IdDenylist = string[]
// ----- id-length -----
type IdLength =
	| []
	| [
			{
				min?: number
				max?: number
				exceptions?: string[]
				exceptionPatterns?: string[]
				properties?: 'always' | 'never'
			},
	  ]
// ----- id-match -----
type IdMatch =
	| []
	| [string]
	| [
			string,
			{
				properties?: boolean
				classFields?: boolean
				onlyDeclarations?: boolean
				ignoreDestructuring?: boolean
			},
	  ]
// ----- implicit-arrow-linebreak -----
type ImplicitArrowLinebreak = [] | ['beside' | 'below']
// ----- import/avoid-barrel-files -----
type ImportAvoidBarrelFiles =
	| []
	| [
			{
				amountOfExportsToConsiderModuleAsBarrel?: number
			},
	  ]
// ----- import/avoid-importing-barrel-files -----
type ImportAvoidImportingBarrelFiles =
	| []
	| [
			{
				allowList?: string[]

				maxModuleGraphSizeAllowed?: number

				amountOfExportsToConsiderModuleAsBarrel?: number
			},
	  ]
// ----- import/avoid-namespace-import -----
type ImportAvoidNamespaceImport =
	| []
	| [
			{
				allowList?: string[]
			},
	  ]
// ----- import/consistent-type-specifier-style -----
type ImportConsistentTypeSpecifierStyle =
	| []
	| [
			| 'prefer-top-level'
			| 'prefer-inline'
			| 'prefer-top-level-if-only-type-imports'
			| 'top-level'
			| 'inline',
	  ]
// ----- import/dynamic-import-chunkname -----
type ImportDynamicImportChunkname =
	| []
	| [
			{
				importFunctions?: string[]
				allowEmpty?: boolean
				webpackChunknameFormat?: string
			},
	  ]
// ----- import/extensions -----
type ImportExtensions =
	| []
	| ['always' | 'ignorePackages' | 'never']
	| []
	| ['always' | 'ignorePackages' | 'never']
	| [
			'always' | 'ignorePackages' | 'never',
			{
				pattern?: {
					[k: string]: 'always' | 'ignorePackages' | 'never'
				}
				ignorePackages?: boolean
				checkTypeImports?: boolean
				checkSelfReference?: boolean
				pathGroupOverrides?: {
					pattern: string
					patternOptions?: {
						[k: string]: unknown | undefined
					}
					action: 'enforce' | 'ignore'
				}[]
				fix?: boolean
			},
	  ]
	| []
	| [
			{
				pattern?: {
					[k: string]: 'always' | 'ignorePackages' | 'never'
				}
				ignorePackages?: boolean
				checkTypeImports?: boolean
				checkSelfReference?: boolean
				pathGroupOverrides?: {
					pattern: string
					patternOptions?: {
						[k: string]: unknown | undefined
					}
					action: 'enforce' | 'ignore'
				}[]
				fix?: boolean
			},
	  ]
	| []
	| ['always' | 'ignorePackages' | 'never']
	| [
			'always' | 'ignorePackages' | 'never',
			{
				[k: string]: 'always' | 'ignorePackages' | 'never'
			},
	  ]
	| []
	| [
			{
				[k: string]: 'always' | 'ignorePackages' | 'never'
			},
	  ]
// ----- import/first -----
type ImportFirst = [] | ['absolute-first' | 'disable-absolute-first']
// ----- import/imports-first -----
type ImportImportsFirst = [] | ['absolute-first' | 'disable-absolute-first']
// ----- import/max-dependencies -----
type ImportMaxDependencies =
	| []
	| [
			{
				max?: number
				ignoreTypeImports?: boolean
			},
	  ]
// ----- import/named -----
type ImportNamed =
	| []
	| [
			{
				commonjs?: boolean
			},
	  ]
// ----- import/namespace -----
type ImportNamespace =
	| []
	| [
			{
				allowComputed?: boolean
			},
	  ]
// ----- import/newline-after-import -----
type ImportNewlineAfterImport =
	| []
	| [
			{
				count?: number
				exactCount?: boolean
				considerComments?: boolean
			},
	  ]
// ----- import/no-absolute-path -----
type ImportNoAbsolutePath =
	| []
	| [
			{
				commonjs?: boolean
				amd?: boolean
				esmodule?: boolean

				ignore?: [
					(
						| string
						| {
								[k: string]: unknown | undefined
						  }
					),
					...(
						| string
						| {
								[k: string]: unknown | undefined
						  }
					)[],
				]
			},
	  ]
// ----- import/no-anonymous-default-export -----
type ImportNoAnonymousDefaultExport =
	| []
	| [
			{
				allowArray?: boolean

				allowArrowFunction?: boolean

				allowCallExpression?: boolean

				allowAnonymousClass?: boolean

				allowAnonymousFunction?: boolean

				allowLiteral?: boolean

				allowObject?: boolean

				allowNew?: boolean
			},
	  ]
// ----- import/no-commonjs -----
type ImportNoCommonjs =
	| []
	| ['allow-primitive-modules']
	| []
	| [
			{
				allowPrimitiveModules?: boolean
				allowRequire?: boolean
				allowConditionalRequire?: boolean
			},
	  ]
// ----- import/no-cycle -----
type ImportNoCycle =
	| []
	| [
			{
				commonjs?: boolean
				amd?: boolean
				esmodule?: boolean

				ignore?: [
					(
						| string
						| {
								[k: string]: unknown | undefined
						  }
					),
					...(
						| string
						| {
								[k: string]: unknown | undefined
						  }
					)[],
				]
				maxDepth?: number | '∞'

				ignoreExternal?: boolean

				allowUnsafeDynamicCyclicDependency?: boolean

				includeTypes?: boolean
			},
	  ]
// ----- import/no-duplicates -----
type ImportNoDuplicates =
	| []
	| [
			{
				considerQueryString?: boolean
				considerReexports?: boolean
				'prefer-inline'?: boolean
				whitelist?: string[][]
			},
	  ]
// ----- import/no-dynamic-require -----
type ImportNoDynamicRequire =
	| []
	| [
			{
				esmodule?: boolean
			},
	  ]
// ----- import/no-extraneous-dependencies -----
type ImportNoExtraneousDependencies =
	| []
	| [
			{
				devDependencies?: boolean | unknown[]
				optionalDependencies?: boolean | unknown[]
				peerDependencies?: boolean | unknown[]
				bundledDependencies?: boolean | unknown[]
				packageDir?: string | unknown[]
				includeInternal?: boolean
				includeTypes?: boolean
				whitelist?: unknown[]
				transitiveDependencies?: {
					[k: string]: string[] | undefined
				}
			},
	  ]
// ----- import/no-import-module-exports -----
type ImportNoImportModuleExports =
	| []
	| [
			{
				exceptions?: unknown[]
			},
	  ]
// ----- import/no-internal-modules -----
type ImportNoInternalModules =
	| []
	| [
			| {
					allow?: string[]
			  }
			| {
					forbid?: string[]
			  },
	  ]
// ----- import/no-namespace -----
type ImportNoNamespace =
	| []
	| [
			{
				ignore?: string[]
			},
	  ]
// ----- import/no-nodejs-modules -----
type ImportNoNodejsModules =
	| []
	| [
			{
				allow?: string[]
			},
	  ]
// ----- import/no-relative-packages -----
type ImportNoRelativePackages =
	| []
	| [
			{
				commonjs?: boolean
				amd?: boolean
				esmodule?: boolean

				ignore?: [
					(
						| string
						| {
								[k: string]: unknown | undefined
						  }
					),
					...(
						| string
						| {
								[k: string]: unknown | undefined
						  }
					)[],
				]
			},
	  ]
// ----- import/no-relative-parent-imports -----
type ImportNoRelativeParentImports =
	| []
	| [
			{
				commonjs?: boolean
				amd?: boolean
				esmodule?: boolean

				ignore?: [
					(
						| string
						| {
								[k: string]: unknown | undefined
						  }
					),
					...(
						| string
						| {
								[k: string]: unknown | undefined
						  }
					)[],
				]
				maxLevels?: number
				ignorePrivateImports?: boolean
			},
	  ]
// ----- import/no-rename-default -----
type ImportNoRenameDefault =
	| []
	| [
			{
				commonjs?: boolean
				preventRenamingBindings?: boolean
				whitelist?: string[]
			},
	  ]
// ----- import/no-restricted-paths -----
type ImportNoRestrictedPaths =
	| []
	| [
			{
				zones?: [
					{
						target?: string | [string, ...string[]]
						from?: string | [string, ...string[]]
						except?: string[]
						message?: string
					},
					...{
						target?: string | [string, ...string[]]
						from?: string | [string, ...string[]]
						except?: string[]
						message?: string
					}[],
				]
				basePath?: string
			},
	  ]
// ----- import/no-self-package-import -----
type ImportNoSelfPackageImport =
	| []
	| [
			{
				allowInFiles?: string[]
				ignoreTypeImports?: boolean
			},
	  ]
// ----- import/no-unassigned-import -----
type ImportNoUnassignedImport =
	| []
	| [
			{
				devDependencies?: boolean | unknown[]
				optionalDependencies?: boolean | unknown[]
				peerDependencies?: boolean | unknown[]
				allow?: string[]
			},
	  ]
// ----- import/no-unresolved -----
type ImportNoUnresolved =
	| []
	| [
			{
				commonjs?: boolean
				amd?: boolean
				esmodule?: boolean

				ignore?: [
					(
						| string
						| {
								[k: string]: unknown | undefined
						  }
					),
					...(
						| string
						| {
								[k: string]: unknown | undefined
						  }
					)[],
				]
				caseSensitive?: boolean
				caseSensitiveStrict?: boolean
				includeTypes?: boolean
			},
	  ]
// ----- import/no-unused-modules -----
type ImportNoUnusedModules =
	| []
	| [
			| {
					src?: [string, ...string[]]

					ignoreExports?: string[]

					missingExports?: boolean

					unusedExports: boolean

					ignoreUnusedTypeExports?: boolean

					suppressMissingFileEnumeratorAPIWarning?: boolean
			  }
			| {
					src?: string[]

					ignoreExports?: string[]

					missingExports: boolean

					unusedExports?: boolean

					ignoreUnusedTypeExports?: boolean

					suppressMissingFileEnumeratorAPIWarning?: boolean
			  },
	  ]
// ----- import/no-useless-path-segments -----
type ImportNoUselessPathSegments =
	| []
	| [
			{
				commonjs?: boolean
				noUselessIndex?: boolean
			},
	  ]
// ----- import/order -----
type ImportOrder =
	| []
	| [
			{
				groups?: unknown[]
				pathGroupsExcludedImportTypes?: unknown[]
				distinctGroup?: boolean
				pathGroups?: {
					pattern: string
					patternOptions?: {
						[k: string]: unknown | undefined
					}
					group:
						| 'builtin'
						| 'external'
						| 'internal'
						| 'unknown'
						| 'parent'
						| 'sibling'
						| 'index'
						| 'object'
						| 'type'
					position?: 'after' | 'before'
				}[]
				'newlines-between'?: 'ignore' | 'always' | 'always-and-inside-groups' | 'never'
				'newlines-between-types'?: 'ignore' | 'always' | 'always-and-inside-groups' | 'never'
				consolidateIslands?: 'inside-groups' | 'never'
				sortTypesGroup?: boolean
				forceFix?: boolean
				named?:
					| boolean
					| {
							enabled?: boolean
							import?: boolean
							export?: boolean
							require?: boolean
							cjsExports?: boolean
							types?: 'mixed' | 'types-first' | 'types-last'
					  }
				alphabetize?: {
					caseInsensitive?: boolean
					order?: 'ignore' | 'asc' | 'desc'
					orderImportKind?: 'ignore' | 'asc' | 'desc'
				}
				warnOnUnassignedImports?: boolean | 'top'
			},
	  ]
// ----- import/prefer-default-export -----
type ImportPreferDefaultExport =
	| []
	| [
			{
				target?: 'single' | 'any'
			},
	  ]
// ----- import/prefer-namespace-import -----
type ImportPreferNamespaceImport =
	| []
	| [
			{
				patterns?: string[]
			},
	  ]
// ----- indent -----
type Indent =
	| []
	| ['tab' | number]
	| [
			'tab' | number,
			{
				SwitchCase?: number
				VariableDeclarator?:
					| (number | ('first' | 'off'))
					| {
							var?: number | ('first' | 'off')
							let?: number | ('first' | 'off')
							const?: number | ('first' | 'off')
					  }
				outerIIFEBody?: number | 'off'
				MemberExpression?: number | 'off'
				FunctionDeclaration?: {
					parameters?: number | ('first' | 'off')
					body?: number
				}
				FunctionExpression?: {
					parameters?: number | ('first' | 'off')
					body?: number
				}
				StaticBlock?: {
					body?: number
				}
				CallExpression?: {
					arguments?: number | ('first' | 'off')
				}
				ArrayExpression?: number | ('first' | 'off')
				ObjectExpression?: number | ('first' | 'off')
				ImportDeclaration?: number | ('first' | 'off')
				flatTernaryExpressions?: boolean
				offsetTernaryExpressions?: boolean
				ignoredNodes?: string[]
				ignoreComments?: boolean
			},
	  ]
// ----- indent-legacy -----
type IndentLegacy =
	| []
	| ['tab' | number]
	| [
			'tab' | number,
			{
				SwitchCase?: number
				VariableDeclarator?:
					| number
					| {
							var?: number
							let?: number
							const?: number
							[k: string]: unknown | undefined
					  }
				outerIIFEBody?: number
				MemberExpression?: number
				FunctionDeclaration?: {
					parameters?: number | 'first'
					body?: number
					[k: string]: unknown | undefined
				}
				FunctionExpression?: {
					parameters?: number | 'first'
					body?: number
					[k: string]: unknown | undefined
				}
				CallExpression?: {
					parameters?: number | 'first'
					[k: string]: unknown | undefined
				}
				ArrayExpression?: number | 'first'
				ObjectExpression?: number | 'first'
			},
	  ]
// ----- init-declarations -----
type InitDeclarations =
	| []
	| ['always']
	| []
	| ['never']
	| [
			'never',
			{
				ignoreForLoopInit?: boolean
			},
	  ]
// ----- jsdoc/check-alignment -----
type JsdocCheckAlignment =
	| []
	| [
			{
				ignoreEmptyLines?: boolean

				innerIndent?: number
			},
	  ]
// ----- jsdoc/check-examples -----
type JsdocCheckExamples =
	| []
	| [
			{
				allowInlineConfig?: boolean
				baseConfig?: {
					[k: string]: unknown | undefined
				}
				captionRequired?: boolean
				checkDefaults?: boolean
				checkEslintrc?: boolean
				checkParams?: boolean
				checkProperties?: boolean
				configFile?: string
				exampleCodeRegex?: string
				matchingFileName?: string
				matchingFileNameDefaults?: string
				matchingFileNameParams?: string
				matchingFileNameProperties?: string
				noDefaultExampleRules?: boolean
				paddedIndent?: number
				rejectExampleCodeRegex?: string
				reportUnusedDisableDirectives?: boolean
			},
	  ]
// ----- jsdoc/check-indentation -----
type JsdocCheckIndentation =
	| []
	| [
			{
				allowIndentedSections?: boolean

				allowNoSpaceAfterAsterisk?: boolean

				excludeTags?: string[]
			},
	  ]
// ----- jsdoc/check-line-alignment -----
type JsdocCheckLineAlignment =
	| []
	| ['always' | 'never' | 'any']
	| [
			'always' | 'never' | 'any',
			{
				customSpacings?: {
					postDelimiter?: number

					postHyphen?: number

					postName?: number

					postTag?: number

					postType?: number
				}

				disableWrapIndent?: boolean

				preserveMainDescriptionPostDelimiter?: boolean

				tags?: string[]

				wrapIndent?: string
			},
	  ]
// ----- jsdoc/check-param-names -----
type JsdocCheckParamNames =
	| []
	| [
			{
				allowCommentedOutParams?: boolean

				allowExtraTrailingParamDocs?: boolean

				badParamNames?: boolean

				badParamOrder?: boolean

				checkDestructured?: boolean

				checkRestProperty?: boolean

				checkTypesPattern?: string

				disableExtraPropertyReporting?: boolean

				disableMissingParamChecks?: boolean

				disallowedRootTypes?: string[]

				duplicateParams?: boolean

				enableFixer?: boolean

				extraParams?: boolean

				useDefaultObjectProperties?: boolean
			},
	  ]
// ----- jsdoc/check-property-names -----
type JsdocCheckPropertyNames =
	| []
	| [
			{
				disallowedRootTypes?: string[]

				enableFixer?: boolean
			},
	  ]
// ----- jsdoc/check-syntax -----
type JsdocCheckSyntax =
	| []
	| [
			{
				enableFixer?: boolean
			},
	  ]
// ----- jsdoc/check-tag-names -----
type JsdocCheckTagNames =
	| []
	| [
			{
				definedTags?: string[]

				enableFixer?: boolean

				inlineTags?: string[]

				jsxTags?: boolean

				typed?: boolean
			},
	  ]
// ----- jsdoc/check-types -----
type JsdocCheckTypes =
	| []
	| [
			{
				exemptTagContexts?: {
					tag?: string

					types?: boolean | string[]
				}[]

				noDefaults?: boolean

				unifyParentAndChildTypeChecks?: boolean
			},
	  ]
// ----- jsdoc/check-values -----
type JsdocCheckValues =
	| []
	| [
			{
				allowedAuthors?: string[]

				allowedLicenses?: string[] | boolean

				licensePattern?: string

				numericOnlyVariation?: boolean
			},
	  ]
// ----- jsdoc/convert-to-jsdoc-comments -----
type JsdocConvertToJsdocComments =
	| []
	| [
			{
				allowedPrefixes?: string[]

				contexts?: (
					| string
					| {
							context?: string
							inlineCommentBlock?: boolean
					  }
				)[]

				contextsAfter?: (
					| string
					| {
							context?: string
							inlineCommentBlock?: boolean
					  }
				)[]

				contextsBeforeAndAfter?: (
					| string
					| {
							context?: string
							inlineCommentBlock?: boolean
					  }
				)[]

				enableFixer?: boolean

				enforceJsdocLineStyle?: 'multi' | 'single'

				lineOrBlockStyle?: 'block' | 'line' | 'both'
			},
	  ]
// ----- jsdoc/empty-tags -----
type JsdocEmptyTags =
	| []
	| [
			{
				tags?: string[]
			},
	  ]
// ----- jsdoc/escape-inline-tags -----
type JsdocEscapeInlineTags =
	| []
	| [
			{
				allowedInlineTags?: string[]

				enableFixer?: boolean

				fixType?: 'backticks' | 'backslash'
			},
	  ]
// ----- jsdoc/implements-on-classes -----
type JsdocImplementsOnClasses =
	| []
	| [
			{
				contexts?: (
					| string
					| {
							comment?: string
							context?: string
					  }
				)[]

				fix?: 'remove' | 'type'
			},
	  ]
// ----- jsdoc/imports-as-dependencies -----
type JsdocImportsAsDependencies =
	| []
	| [
			{
				dependencies?: boolean

				devDependencies?: boolean

				peerDependencies?: boolean
			},
	  ]
// ----- jsdoc/informative-docs -----
type JsdocInformativeDocs =
	| []
	| [
			{
				aliases?: {
					[k: string]: string[]
				}

				excludedTags?: string[]

				uselessWords?: string[]
			},
	  ]
// ----- jsdoc/lines-before-block -----
type JsdocLinesBeforeBlock =
	| []
	| [
			{
				checkBlockStarts?: boolean

				excludedTags?: string[]

				ignoreSameLine?: boolean

				ignoreSingleLines?: boolean

				lines?: number
			},
	  ]
// ----- jsdoc/match-description -----
type JsdocMatchDescription =
	| []
	| [
			{
				contexts?: (
					| string
					| {
							comment?: string
							context?: string
					  }
				)[]

				mainDescription?:
					| string
					| boolean
					| {
							match?: string | boolean
							message?: string
					  }

				matchDescription?: string

				message?: string

				nonemptyTags?: boolean

				tags?: {
					[k: string]:
						| string
						| true
						| {
								match?: string | true
								message?: string
						  }
				}
			},
	  ]
// ----- jsdoc/match-name -----
type JsdocMatchName =
	| []
	| [
			{
				match: {
					allowName?: string

					comment?: string

					context?: string

					disallowName?: string

					message?: string

					replacement?: string

					tags?: string[]
				}[]
			},
	  ]
// ----- jsdoc/multiline-blocks -----
type JsdocMultilineBlocks =
	| []
	| [
			{
				allowMultipleTags?: boolean

				minimumLengthForMultiline?: number

				multilineTags?: '*' | string[]

				noFinalLineText?: boolean

				noMultilineBlocks?: boolean

				noSingleLineBlocks?: boolean

				noZeroLineText?: boolean

				requireSingleLineUnderCount?: number

				singleLineTags?: string[]
			},
	  ]
// ----- jsdoc/no-bad-blocks -----
type JsdocNoBadBlocks =
	| []
	| [
			{
				ignore?: string[]

				preventAllMultiAsteriskBlocks?: boolean
			},
	  ]
// ----- jsdoc/no-blank-blocks -----
type JsdocNoBlankBlocks =
	| []
	| [
			{
				enableFixer?: boolean
			},
	  ]
// ----- jsdoc/no-defaults -----
type JsdocNoDefaults =
	| []
	| [
			{
				contexts?: (
					| string
					| {
							comment?: string
							context?: string
					  }
				)[]

				noOptionalParamNames?: boolean
			},
	  ]
// ----- jsdoc/no-missing-syntax -----
type JsdocNoMissingSyntax =
	| []
	| [
			{
				contexts?: (
					| string
					| {
							comment?: string
							context?: string
							message?: string
							minimum?: number
					  }
				)[]
			},
	  ]
// ----- jsdoc/no-multi-asterisks -----
type JsdocNoMultiAsterisks =
	| []
	| [
			{
				allowWhitespace?: boolean

				preventAtEnd?: boolean

				preventAtMiddleLines?: boolean
			},
	  ]
// ----- jsdoc/no-restricted-syntax -----
type JsdocNoRestrictedSyntax =
	| []
	| [
			{
				contexts: (
					| string
					| {
							comment?: string
							context?: string
							message?: string
					  }
				)[]
			},
	  ]
// ----- jsdoc/no-types -----
type JsdocNoTypes =
	| []
	| [
			{
				contexts?: (
					| string
					| {
							comment?: string
							context?: string
					  }
				)[]
			},
	  ]
// ----- jsdoc/no-undefined-types -----
type JsdocNoUndefinedTypes =
	| []
	| [
			{
				checkUsedTypedefs?: boolean

				definedTypes?: string[]

				disableReporting?: boolean

				markVariablesAsUsed?: boolean
			},
	  ]
// ----- jsdoc/no-unnecessary-type-assertion -----
type JsdocNoUnnecessaryTypeAssertion =
	| []
	| [
			{
				checkLiteralConstAssertions?: boolean

				enableFixer?: boolean

				fixTypeChangingCasts?: boolean

				preferConstToLiteralTuples?: boolean

				treatAnyAsRedundant?: boolean

				typesToIgnore?: string[]
			},
	  ]
// ----- jsdoc/normalize-see-links -----
type JsdocNormalizeSeeLinks =
	| []
	| [
			{
				canonicalForm?: 'pipe' | 'prefix'

				enableFixer?: boolean

				wrapBareUrls?: boolean
			},
	  ]
// ----- jsdoc/prefer-import-tag -----
type JsdocPreferImportTag =
	| []
	| [
			{
				enableFixer?: boolean

				exemptTypedefs?: boolean

				outputType?: 'named-import' | 'namespaced-import'
			},
	  ]
// ----- jsdoc/require-asterisk-prefix -----
type JsdocRequireAsteriskPrefix =
	| []
	| ['always' | 'never' | 'any']
	| [
			'always' | 'never' | 'any',
			{
				tags?: {
					always?: string[]

					any?: string[]

					never?: string[]
				}
			},
	  ]
// ----- jsdoc/require-description -----
type JsdocRequireDescription =
	| []
	| [
			{
				checkConstructors?: boolean

				checkGetters?: boolean

				checkSetters?: boolean

				contexts?: (
					| string
					| {
							comment?: string
							context?: string
					  }
				)[]

				descriptionStyle?: 'body' | 'tag' | 'any'

				exemptedBy?: string[]

				publicOnly?:
					| boolean
					| {
							ancestorsOnly?: boolean
							cjs?: boolean
							esm?: boolean
							window?: boolean
					  }
			},
	  ]
// ----- jsdoc/require-description-complete-sentence -----
type JsdocRequireDescriptionCompleteSentence =
	| []
	| [
			{
				abbreviations?: string[]

				newlineBeforeCapsAssumesBadSentenceEnd?: boolean

				tags?: string[]
			},
	  ]
// ----- jsdoc/require-example -----
type JsdocRequireExample =
	| []
	| [
			{
				checkConstructors?: boolean

				checkGetters?: boolean

				checkSetters?: boolean

				contexts?: (
					| string
					| {
							comment?: string
							context?: string
					  }
				)[]

				enableFixer?: boolean

				exemptedBy?: string[]

				exemptNoArguments?: boolean
			},
	  ]
// ----- jsdoc/require-file-overview -----
type JsdocRequireFileOverview =
	| []
	| [
			{
				tags?: {
					[k: string]: {
						initialCommentsOnly?: boolean
						mustExist?: boolean
						preventDuplicates?: boolean
					}
				}
			},
	  ]
// ----- jsdoc/require-hyphen-before-param-description -----
type JsdocRequireHyphenBeforeParamDescription =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				tags?:
					| {
							[k: string]: 'always' | 'never'
					  }
					| 'any'
			},
	  ]
// ----- jsdoc/require-jsdoc -----
type JsdocRequireJsdoc =
	| []
	| [
			{
				checkAllFunctionExpressions?: boolean

				checkConstructors?: boolean

				checkGetters?: boolean | 'no-setter'

				checkSetters?: boolean | 'no-getter'

				contexts?: (
					| string
					| {
							context?: string
							inlineCommentBlock?: boolean
							minLineCount?: number
					  }
				)[]

				enableFixer?: boolean

				exemptEmptyConstructors?: boolean

				exemptEmptyFunctions?: boolean

				exemptOverloadedImplementations?: boolean

				fixerMessage?: string

				minLineCount?: number

				publicOnly?:
					| boolean
					| {
							ancestorsOnly?: boolean
							cjs?: boolean
							esm?: boolean
							window?: boolean
					  }

				require?: {
					ArrowFunctionExpression?: boolean

					ClassDeclaration?: boolean

					ClassExpression?: boolean

					FunctionDeclaration?: boolean

					FunctionExpression?: boolean

					MethodDefinition?: boolean
				}

				skipInterveningOverloadedDeclarations?: boolean
			},
	  ]
// ----- jsdoc/require-param -----
type JsdocRequireParam =
	| []
	| [
			{
				autoIncrementBase?: number

				checkConstructors?: boolean

				checkDestructured?: boolean

				checkDestructuredRoots?: boolean

				checkGetters?: boolean

				checkRestProperty?: boolean

				checkSetters?: boolean

				checkTypesPattern?: string

				contexts?: (
					| string
					| {
							comment?: string
							context?: string
					  }
				)[]

				enableFixer?: boolean

				enableRestElementFixer?: boolean

				enableRootFixer?: boolean

				exemptedBy?: string[]

				ignoreWhenAllParamsMissing?: boolean

				interfaceExemptsParamsCheck?: boolean

				unnamedRootBase?: string[]

				useDefaultObjectProperties?: boolean

				useObjectTypeForDestructuredRoots?: boolean
			},
	  ]
// ----- jsdoc/require-param-description -----
type JsdocRequireParamDescription =
	| []
	| [
			{
				contexts?: (
					| string
					| {
							comment?: string
							context?: string
					  }
				)[]

				defaultDestructuredRootDescription?: string

				publicOnly?:
					| boolean
					| {
							ancestorsOnly?: boolean
							cjs?: boolean
							esm?: boolean
							window?: boolean
					  }

				setDefaultDestructuredRootDescription?: boolean
			},
	  ]
// ----- jsdoc/require-param-name -----
type JsdocRequireParamName =
	| []
	| [
			{
				contexts?: (
					| string
					| {
							comment?: string
							context?: string
					  }
				)[]
			},
	  ]
// ----- jsdoc/require-param-type -----
type JsdocRequireParamType =
	| []
	| [
			{
				contexts?: (
					| string
					| {
							comment?: string
							context?: string
					  }
				)[]

				defaultDestructuredRootType?: string

				setDefaultDestructuredRootType?: boolean
			},
	  ]
// ----- jsdoc/require-rejects -----
type JsdocRequireRejects =
	| []
	| [
			{
				contexts?: (
					| string
					| {
							comment?: string
							context?: string
					  }
				)[]

				exemptedBy?: string[]
			},
	  ]
// ----- jsdoc/require-returns -----
type JsdocRequireReturns =
	| []
	| [
			{
				checkConstructors?: boolean

				checkGetters?: boolean

				contexts?: (
					| string
					| {
							comment?: string
							context?: string
							forceRequireReturn?: boolean
					  }
				)[]

				enableFixer?: boolean

				exemptedBy?: string[]

				forceRequireReturn?: boolean

				forceReturnsWithAsync?: boolean

				publicOnly?:
					| boolean
					| {
							ancestorsOnly?: boolean
							cjs?: boolean
							esm?: boolean
							window?: boolean
					  }
			},
	  ]
// ----- jsdoc/require-returns-check -----
type JsdocRequireReturnsCheck =
	| []
	| [
			{
				exemptAsync?: boolean

				exemptGenerators?: boolean

				noNativeTypes?: boolean

				reportMissingReturnForUndefinedTypes?: boolean
			},
	  ]
// ----- jsdoc/require-returns-description -----
type JsdocRequireReturnsDescription =
	| []
	| [
			{
				contexts?: (
					| string
					| {
							comment?: string
							context?: string
					  }
				)[]

				publicOnly?:
					| boolean
					| {
							ancestorsOnly?: boolean
							cjs?: boolean
							esm?: boolean
							window?: boolean
					  }
			},
	  ]
// ----- jsdoc/require-returns-type -----
type JsdocRequireReturnsType =
	| []
	| [
			{
				contexts?: (
					| string
					| {
							comment?: string
							context?: string
					  }
				)[]
			},
	  ]
// ----- jsdoc/require-tags -----
type JsdocRequireTags =
	| []
	| [
			{
				tags?: (
					| string
					| {
							context?: string
							tag?: string
					  }
				)[]
			},
	  ]
// ----- jsdoc/require-template -----
type JsdocRequireTemplate =
	| []
	| [
			{
				exemptedBy?: string[]

				requireSeparateTemplates?: boolean
			},
	  ]
// ----- jsdoc/require-throws -----
type JsdocRequireThrows =
	| []
	| [
			{
				checkLocalCalls?: boolean

				contexts?: (
					| string
					| {
							comment?: string
							context?: string
					  }
				)[]

				exemptedBy?: string[]

				publicOnly?:
					| boolean
					| {
							ancestorsOnly?: boolean
							cjs?: boolean
							esm?: boolean
							window?: boolean
					  }
			},
	  ]
// ----- jsdoc/require-yields -----
type JsdocRequireYields =
	| []
	| [
			{
				contexts?: (
					| string
					| {
							comment?: string
							context?: string
					  }
				)[]

				exemptedBy?: string[]

				forceRequireNext?: boolean

				forceRequireYields?: boolean

				next?: boolean

				nextWithGeneratorTag?: boolean

				withGeneratorTag?: boolean
			},
	  ]
// ----- jsdoc/require-yields-check -----
type JsdocRequireYieldsCheck =
	| []
	| [
			{
				checkGeneratorsOnly?: boolean

				contexts?: (
					| string
					| {
							comment?: string
							context?: string
					  }
				)[]

				next?: boolean
			},
	  ]
// ----- jsdoc/sort-tags -----
type JsdocSortTags =
	| []
	| [
			{
				alphabetizeExtras?: boolean

				linesBetween?: number

				reportIntraTagGroupSpacing?: boolean

				reportTagGroupSpacing?: boolean

				tagExceptions?: {
					[k: string]: number
				}

				tagSequence?: {
					tags?: string[]
				}[]
			},
	  ]
// ----- jsdoc/tag-lines -----
type JsdocTagLines =
	| []
	| ['always' | 'any' | 'never']
	| [
			'always' | 'any' | 'never',
			{
				applyToEndTag?: boolean

				count?: number

				endLines?: number | null

				maxBlockLines?: number | null

				startLines?: number | null

				startLinesWithNoTags?: number

				tags?: {
					[k: string]: {
						count?: number
						lines?: 'always' | 'never' | 'any'
					}
				}
			},
	  ]
// ----- jsdoc/text-escaping -----
type JsdocTextEscaping =
	| []
	| [
			{
				escapeHTML?: boolean

				escapeMarkdown?: boolean
			},
	  ]
// ----- jsdoc/ts-ban-ts-comment -----
type JsdocTsBanTsComment =
	| []
	| [
			{
				minimumDescriptionLength?: number

				'ts-check'?:
					| boolean
					| 'allow-with-description'
					| {
							descriptionFormat?: string
					  }

				'ts-expect-error'?:
					| boolean
					| 'allow-with-description'
					| {
							descriptionFormat?: string
					  }

				'ts-ignore'?:
					| boolean
					| 'allow-with-description'
					| {
							descriptionFormat?: string
					  }

				'ts-nocheck'?:
					| boolean
					| 'allow-with-description'
					| {
							descriptionFormat?: string
					  }
			},
	  ]
// ----- jsdoc/ts-method-signature-style -----
type JsdocTsMethodSignatureStyle =
	| []
	| ['method' | 'property']
	| [
			'method' | 'property',
			{
				enableFixer?: boolean
			},
	  ]
// ----- jsdoc/ts-no-unnecessary-template-expression -----
type JsdocTsNoUnnecessaryTemplateExpression =
	| []
	| [
			{
				enableFixer?: boolean
			},
	  ]
// ----- jsdoc/ts-prefer-function-type -----
type JsdocTsPreferFunctionType =
	| []
	| [
			{
				enableFixer?: boolean
			},
	  ]
// ----- jsdoc/type-formatting -----
type JsdocTypeFormatting =
	| []
	| [
			{
				arrayBrackets?: 'angle' | 'square'

				arrowFunctionPostReturnMarkerSpacing?: string

				arrowFunctionPreReturnMarkerSpacing?: string

				enableFixer?: boolean

				functionOrClassParameterSpacing?: string

				functionOrClassPostGenericSpacing?: string

				functionOrClassPostReturnMarkerSpacing?: string

				functionOrClassPreReturnMarkerSpacing?: string

				functionOrClassTypeParameterSpacing?: string

				genericAndTupleElementSpacing?: string

				genericDot?: boolean

				ignoreMultilineTuples?: boolean

				keyValuePostColonSpacing?: string

				keyValuePostKeySpacing?: string

				keyValuePostOptionalSpacing?: string

				keyValuePostVariadicSpacing?: string

				methodQuotes?: 'double' | 'single'

				objectFieldIndent?: string

				objectFieldQuote?: 'double' | 'single' | null

				objectFieldSeparator?:
					'comma' | 'comma-and-linebreak' | 'linebreak' | 'semicolon' | 'semicolon-and-linebreak'

				objectFieldSeparatorOptionalLinebreak?: boolean

				objectFieldSeparatorTrailingPunctuation?: boolean

				objectTypeBracketSpacing?: string

				parameterDefaultValueSpacing?: string

				postMethodNameSpacing?: string

				postNewSpacing?: string

				separatorForSingleObjectField?: boolean

				stringQuotes?: 'double' | 'single'

				trailingPunctuationMultilineOnly?: boolean

				typeBracketSpacing?: string

				unionSpacing?: string
			},
	  ]
// ----- jsdoc/valid-types -----
type JsdocValidTypes =
	| []
	| [
			{
				allowEmptyNamepaths?: boolean
			},
	  ]
// ----- json-package/consistent-package-manager-declaration -----
type JsonPackageConsistentPackageManagerDeclaration =
	| []
	| [
			{
				prefer?: 'devEngines' | 'packageManager'
			},
	  ]
// ----- json-package/consistent-property-aliases -----
type JsonPackageConsistentPropertyAliases =
	| []
	| [
			{
				prefer?: {
					bundleDependencies?: boolean | ('bundleDependencies' | 'bundledDependencies')

					license?: boolean | ('license' | 'licence')
				}
			},
	  ]
// ----- json-package/exports-subpaths-style -----
type JsonPackageExportsSubpathsStyle =
	| []
	| [
			{
				prefer?: 'implicit' | 'explicit'
			},
	  ]
// ----- json-package/no-empty-fields -----
type JsonPackageNoEmptyFields =
	| []
	| [
			{
				ignoreProperties?: string[]
			},
	  ]
// ----- json-package/no-local-dependencies -----
type JsonPackageNoLocalDependencies =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/no-nonportable-scripts -----
type JsonPackageNoNonportableScripts =
	| []
	| [
			{
				ignoreCommands?: string[]

				ignoreScriptPatterns?: string[]

				ignoreScripts?: string[]

				platforms?: ['darwin' | 'linux' | 'win32', ...('darwin' | 'linux' | 'win32')[]]

				runner?:
					| ('aube' | 'node' | 'npm' | 'pnpm' | 'pnpm-10' | 'upm' | 'yarn' | 'yarn-classic')
					| [
							'aube' | 'node' | 'npm' | 'pnpm' | 'pnpm-10' | 'upm' | 'yarn' | 'yarn-classic',
							...('aube' | 'node' | 'npm' | 'pnpm' | 'pnpm-10' | 'upm' | 'yarn' | 'yarn-classic')[],
					  ]

				shellEmulator?: boolean
			},
	  ]
// ----- json-package/order-properties -----
type JsonPackageOrderProperties =
	| []
	| [
			{
				order?: 'sort-package-json' | string[]
			},
	  ]
// ----- json-package/prefer-rolling-workspace-spec -----
type JsonPackagePreferRollingWorkspaceSpec =
	| []
	| [
			{
				ignoreDependencies?: string[]

				ignorePatterns?: string[]
			},
	  ]
// ----- json-package/prefer-scoped-name -----
type JsonPackagePreferScopedName =
	| []
	| [
			{
				allowed?: string[]

				preferred?: string
			},
	  ]
// ----- json-package/repository-shorthand -----
type JsonPackageRepositoryShorthand =
	| []
	| [
			{
				form?: 'object' | 'shorthand'
			},
	  ]
// ----- json-package/require-attribution -----
type JsonPackageRequireAttribution =
	| []
	| [
			{
				ignorePrivate?: boolean

				preferContributorsOnly?: boolean
			},
	  ]
// ----- json-package/require-author -----
type JsonPackageRequireAuthor =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-bin -----
type JsonPackageRequireBin =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-browser -----
type JsonPackageRequireBrowser =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-bugs -----
type JsonPackageRequireBugs =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-bundleDependencies -----
type JsonPackageRequireBundleDependencies =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-config -----
type JsonPackageRequireConfig =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-contributors -----
type JsonPackageRequireContributors =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-cpu -----
type JsonPackageRequireCpu =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-dependencies -----
type JsonPackageRequireDependencies =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-description -----
type JsonPackageRequireDescription =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-devDependencies -----
type JsonPackageRequireDevDependencies =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-devEngines -----
type JsonPackageRequireDevEngines =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-directories -----
type JsonPackageRequireDirectories =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-engines -----
type JsonPackageRequireEngines =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-exports -----
type JsonPackageRequireExports =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-files -----
type JsonPackageRequireFiles =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-funding -----
type JsonPackageRequireFunding =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-gypfile -----
type JsonPackageRequireGypfile =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-homepage -----
type JsonPackageRequireHomepage =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-keywords -----
type JsonPackageRequireKeywords =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-libc -----
type JsonPackageRequireLibc =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-license -----
type JsonPackageRequireLicense =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-main -----
type JsonPackageRequireMain =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-man -----
type JsonPackageRequireMan =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-module -----
type JsonPackageRequireModule =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-name -----
type JsonPackageRequireName =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-optionalDependencies -----
type JsonPackageRequireOptionalDependencies =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-os -----
type JsonPackageRequireOs =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-packageManager -----
type JsonPackageRequirePackageManager =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-peerDependencies -----
type JsonPackageRequirePeerDependencies =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-peerDependenciesMeta -----
type JsonPackageRequirePeerDependenciesMeta =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-publishConfig -----
type JsonPackageRequirePublishConfig =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-repository -----
type JsonPackageRequireRepository =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-scripts -----
type JsonPackageRequireScripts =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-sideEffects -----
type JsonPackageRequireSideEffects =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-type -----
type JsonPackageRequireType =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-types -----
type JsonPackageRequireTypes =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/require-version -----
type JsonPackageRequireVersion =
	| []
	| [
			{
				ignorePrivate?: boolean
			},
	  ]
// ----- json-package/restrict-dependency-ranges -----
type JsonPackageRestrictDependencyRanges =
	| []
	| [
			| {
					forDependencyTypes?: (
						'dependencies' | 'devDependencies' | 'optionalDependencies' | 'peerDependencies'
					)[]

					forPackages?: string[]

					forVersions?: string

					rangeType:
						| (
								| '^'
								| '~'
								| '<'
								| '<='
								| '>'
								| '>='
								| 'caret'
								| 'pin'
								| 'tilde'
								| 'lt'
								| 'le'
								| 'gt'
								| 'ge'
						  )
						| (
								| '^'
								| '~'
								| '<'
								| '<='
								| '>'
								| '>='
								| 'caret'
								| 'pin'
								| 'tilde'
								| 'lt'
								| 'le'
								| 'gt'
								| 'ge'
						  )[]
			  }
			| {
					forDependencyTypes?: (
						'dependencies' | 'devDependencies' | 'optionalDependencies' | 'peerDependencies'
					)[]

					forPackages?: string[]

					forVersions?: string

					rangeType:
						| (
								| '^'
								| '~'
								| '<'
								| '<='
								| '>'
								| '>='
								| 'caret'
								| 'pin'
								| 'tilde'
								| 'lt'
								| 'le'
								| 'gt'
								| 'ge'
						  )
						| (
								| '^'
								| '~'
								| '<'
								| '<='
								| '>'
								| '>='
								| 'caret'
								| 'pin'
								| 'tilde'
								| 'lt'
								| 'le'
								| 'gt'
								| 'ge'
						  )[]
			  }[],
	  ]
// ----- json-package/restrict-dist-tags -----
type JsonPackageRestrictDistTags =
	| []
	| [
			{
				allowed?: string[]

				allowedFor?: (
					'dependencies' | 'devDependencies' | 'optionalDependencies' | 'peerDependencies'
				)[]
			},
	  ]
// ----- json-package/restrict-private-properties -----
type JsonPackageRestrictPrivateProperties =
	| []
	| [
			{
				blockedProperties?: string[]
			},
	  ]
// ----- json-package/restrict-top-level-properties -----
type JsonPackageRestrictTopLevelProperties =
	| []
	| [
			{
				ban?: (
					| string
					| {
							message?: string

							property: string
					  }
				)[]
			},
	  ]
// ----- json-package/scripts-name-casing -----
type JsonPackageScriptsNameCasing =
	| []
	| [
			{
				ignoreNames?: string[]

				ignorePatterns?: string[]
			},
	  ]
// ----- json-package/sort-collections -----
type JsonPackageSortCollections =
	| []
	| [
			(
				| string
				| {
						key: string

						order: string[]
				  }
			)[],
	  ]
// ----- json/array-bracket-newline -----
type JsonArrayBracketNewline =
	| []
	| [
			| ('always' | 'never' | 'consistent')
			| {
					multiline?: boolean
					minItems?: number | null
			  },
	  ]
// ----- json/array-bracket-spacing -----
type JsonArrayBracketSpacing =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				singleValue?: boolean
				objectsInArrays?: boolean
				arraysInArrays?: boolean
			},
	  ]
// ----- json/array-element-newline -----
type JsonArrayElementNewline =
	| []
	| [
			| _JsonArrayElementNewlineBasicConfig
			| {
					ArrayExpression?: _JsonArrayElementNewlineBasicConfig
					JSONArrayExpression?: _JsonArrayElementNewlineBasicConfig
					ArrayPattern?: _JsonArrayElementNewlineBasicConfig
			  },
	  ]
type _JsonArrayElementNewlineBasicConfig =
	| ('always' | 'never' | 'consistent')
	| {
			multiline?: boolean
			minItems?: number | null
	  }
// ----- json/comma-dangle -----
type JsonCommaDangle =
	| []
	| [
			| _JsonCommaDangleValue
			| {
					arrays?: _JsonCommaDangleValueWithIgnore
					objects?: _JsonCommaDangleValueWithIgnore
					imports?: _JsonCommaDangleValueWithIgnore
					exports?: _JsonCommaDangleValueWithIgnore
					functions?: _JsonCommaDangleValueWithIgnore
			  },
	  ]
type _JsonCommaDangleValue = 'always-multiline' | 'always' | 'never' | 'only-multiline'
type _JsonCommaDangleValueWithIgnore =
	'always-multiline' | 'always' | 'ignore' | 'never' | 'only-multiline'
// ----- json/comma-style -----
type JsonCommaStyle =
	| []
	| ['first' | 'last']
	| [
			'first' | 'last',
			{
				exceptions?: {
					[k: string]: boolean | undefined
				}
			},
	  ]
// ----- json/indent -----
type JsonIndent =
	| []
	| ['tab' | number]
	| [
			'tab' | number,
			{
				SwitchCase?: number
				VariableDeclarator?:
					| (number | ('first' | 'off'))
					| {
							var?: number | ('first' | 'off')
							let?: number | ('first' | 'off')
							const?: number | ('first' | 'off')
					  }
				outerIIFEBody?: number | 'off'
				MemberExpression?: number | 'off'
				FunctionDeclaration?: {
					parameters?: number | ('first' | 'off')
					body?: number
				}
				FunctionExpression?: {
					parameters?: number | ('first' | 'off')
					body?: number
				}
				StaticBlock?: {
					body?: number
				}
				CallExpression?: {
					arguments?: number | ('first' | 'off')
				}
				ArrayExpression?: number | ('first' | 'off')
				ObjectExpression?: number | ('first' | 'off')
				ImportDeclaration?: number | ('first' | 'off')
				flatTernaryExpressions?: boolean
				offsetTernaryExpressions?: boolean
				ignoredNodes?: string[]
				ignoreComments?: boolean
			},
	  ]
// ----- json/key-name-casing -----
type JsonKeyNameCasing =
	| []
	| [
			{
				camelCase?: boolean
				PascalCase?: boolean
				SCREAMING_SNAKE_CASE?: boolean
				'kebab-case'?: boolean
				snake_case?: boolean
				ignores?: string[]
			},
	  ]
// ----- json/key-spacing -----
type JsonKeySpacing =
	| []
	| [
			| {
					align?:
						| ('colon' | 'value')
						| {
								mode?: 'strict' | 'minimum'
								on?: 'colon' | 'value'
								beforeColon?: boolean
								afterColon?: boolean
						  }
					mode?: 'strict' | 'minimum'
					beforeColon?: boolean
					afterColon?: boolean
			  }
			| {
					singleLine?: {
						mode?: 'strict' | 'minimum'
						beforeColon?: boolean
						afterColon?: boolean
					}
					multiLine?: {
						align?:
							| ('colon' | 'value')
							| {
									mode?: 'strict' | 'minimum'
									on?: 'colon' | 'value'
									beforeColon?: boolean
									afterColon?: boolean
							  }
						mode?: 'strict' | 'minimum'
						beforeColon?: boolean
						afterColon?: boolean
					}
			  }
			| {
					singleLine?: {
						mode?: 'strict' | 'minimum'
						beforeColon?: boolean
						afterColon?: boolean
					}
					multiLine?: {
						mode?: 'strict' | 'minimum'
						beforeColon?: boolean
						afterColon?: boolean
					}
					align?: {
						mode?: 'strict' | 'minimum'
						on?: 'colon' | 'value'
						beforeColon?: boolean
						afterColon?: boolean
					}
			  },
	  ]
// ----- json/no-irregular-whitespace -----
type JsonNoIrregularWhitespace =
	| []
	| [
			{
				skipComments?: boolean
				skipStrings?: boolean
				skipTemplates?: boolean
				skipRegExps?: boolean
				skipJSXText?: boolean
			},
	  ]
// ----- json/no-useless-escape -----
type JsonNoUselessEscape =
	| []
	| [
			{
				allowRegexCharacters?: string[]
			},
	  ]
// ----- json/object-curly-newline -----
type JsonObjectCurlyNewline =
	| []
	| [
			| (
					| ('always' | 'never')
					| {
							multiline?: boolean
							minProperties?: number
							consistent?: boolean
					  }
			  )
			| {
					ObjectExpression?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minProperties?: number
								consistent?: boolean
						  }
					ObjectPattern?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minProperties?: number
								consistent?: boolean
						  }
					ImportDeclaration?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minProperties?: number
								consistent?: boolean
						  }
					ExportDeclaration?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minProperties?: number
								consistent?: boolean
						  }
			  },
	  ]
// ----- json/object-curly-spacing -----
type JsonObjectCurlySpacing =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				arraysInObjects?: boolean
				objectsInObjects?: boolean
				emptyObjects?: 'ignore' | 'always' | 'never'
			},
	  ]
// ----- json/object-property-newline -----
type JsonObjectPropertyNewline =
	| []
	| [
			{
				allowAllPropertiesOnSameLine?: boolean
				allowMultiplePropertiesPerLine?: boolean
			},
	  ]
// ----- json/quote-props -----
type JsonQuoteProps =
	| []
	| ['always' | 'as-needed' | 'consistent' | 'consistent-as-needed']
	| []
	| ['always' | 'as-needed' | 'consistent' | 'consistent-as-needed']
	| [
			'always' | 'as-needed' | 'consistent' | 'consistent-as-needed',
			{
				keywords?: boolean
				unnecessary?: boolean
				numbers?: boolean
			},
	  ]
// ----- json/quotes -----
type JsonQuotes =
	| []
	| ['single' | 'double' | 'backtick']
	| [
			'single' | 'double' | 'backtick',
			(
				| 'avoid-escape'
				| {
						avoidEscape?: boolean
						allowTemplateLiterals?: boolean
				  }
			),
	  ]
// ----- json/sort-array-values -----
type JsonSortArrayValues = [
	{
		pathPattern: string
		order:
			| (
					| string
					| {
							valuePattern?: string
							order?: {
								type?: 'asc' | 'desc'
								caseSensitive?: boolean
								natural?: boolean
								key?: string
							}
					  }
			  )[]
			| {
					type?: 'asc' | 'desc'
					caseSensitive?: boolean
					natural?: boolean
					key?: string
			  }
		minValues?: number
	},
	...{
		pathPattern: string
		order:
			| (
					| string
					| {
							valuePattern?: string
							order?: {
								type?: 'asc' | 'desc'
								caseSensitive?: boolean
								natural?: boolean
								key?: string
							}
					  }
			  )[]
			| {
					type?: 'asc' | 'desc'
					caseSensitive?: boolean
					natural?: boolean
					key?: string
			  }
		minValues?: number
	}[],
]
// ----- json/sort-keys -----
type JsonSortKeys =
	| [
			{
				pathPattern: string
				hasProperties?: string[]
				order:
					| (
							| string
							| {
									keyPattern?: string
									order?:
										| {
												type?: 'asc' | 'desc'
												caseSensitive?: boolean
												natural?: boolean
										  }
										| {
												type: 'ignore'
										  }
							  }
					  )[]
					| {
							type?: 'asc' | 'desc'
							caseSensitive?: boolean
							natural?: boolean
					  }
					| {
							type: 'ignore'
					  }
				minKeys?: number
				allowLineSeparatedGroups?: boolean
			},
			...{
				pathPattern: string
				hasProperties?: string[]
				order:
					| (
							| string
							| {
									keyPattern?: string
									order?:
										| {
												type?: 'asc' | 'desc'
												caseSensitive?: boolean
												natural?: boolean
										  }
										| {
												type: 'ignore'
										  }
							  }
					  )[]
					| {
							type?: 'asc' | 'desc'
							caseSensitive?: boolean
							natural?: boolean
					  }
					| {
							type: 'ignore'
					  }
				minKeys?: number
				allowLineSeparatedGroups?: boolean
			}[],
	  ]
	| []
	| ['asc' | 'desc']
	| [
			'asc' | 'desc',
			{
				caseSensitive?: boolean
				natural?: boolean
				minKeys?: number
				allowLineSeparatedGroups?: boolean
			},
	  ]
// ----- json/space-unary-ops -----
type JsonSpaceUnaryOps =
	| []
	| [
			{
				words?: boolean
				nonwords?: boolean
				overrides?: {
					[k: string]: boolean | undefined
				}
			},
	  ]
// ----- jsx-a11y/accessible-emoji -----
type JsxA11YAccessibleEmoji =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/alt-text -----
type JsxA11YAltText =
	| []
	| [
			{
				elements?: string[]
				img?: string[]
				object?: string[]
				area?: string[]
				'input[type="image"]'?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/anchor-ambiguous-text -----
type JsxA11YAnchorAmbiguousText =
	| []
	| [
			{
				words?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/anchor-has-content -----
type JsxA11YAnchorHasContent =
	| []
	| [
			{
				components?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/anchor-is-valid -----
type JsxA11YAnchorIsValid =
	| []
	| [
			{
				components?: string[]
				specialLink?: string[]

				aspects?: [
					'noHref' | 'invalidHref' | 'preferButton',
					...('noHref' | 'invalidHref' | 'preferButton')[],
				]
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/aria-activedescendant-has-tabindex -----
type JsxA11YAriaActivedescendantHasTabindex =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/aria-props -----
type JsxA11YAriaProps =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/aria-proptypes -----
type JsxA11YAriaProptypes =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/aria-role -----
type JsxA11YAriaRole =
	| []
	| [
			{
				allowedInvalidRoles?: string[]
				ignoreNonDOM?: boolean
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/aria-unsupported-elements -----
type JsxA11YAriaUnsupportedElements =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/autocomplete-valid -----
type JsxA11YAutocompleteValid =
	| []
	| [
			{
				inputComponents?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/click-events-have-key-events -----
type JsxA11YClickEventsHaveKeyEvents =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/control-has-associated-label -----
type JsxA11YControlHasAssociatedLabel =
	| []
	| [
			{
				labelAttributes?: string[]
				controlComponents?: string[]
				ignoreElements?: string[]
				ignoreRoles?: string[]

				depth?: number
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/heading-has-content -----
type JsxA11YHeadingHasContent =
	| []
	| [
			{
				components?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/html-has-lang -----
type JsxA11YHtmlHasLang =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/iframe-has-title -----
type JsxA11YIframeHasTitle =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/img-redundant-alt -----
type JsxA11YImgRedundantAlt =
	| []
	| [
			{
				components?: string[]
				words?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/interactive-supports-focus -----
type JsxA11YInteractiveSupportsFocus =
	| []
	| [
			{
				tabbable?: (
					| 'button'
					| 'checkbox'
					| 'columnheader'
					| 'combobox'
					| 'grid'
					| 'gridcell'
					| 'link'
					| 'listbox'
					| 'menu'
					| 'menubar'
					| 'menuitem'
					| 'menuitemcheckbox'
					| 'menuitemradio'
					| 'option'
					| 'progressbar'
					| 'radio'
					| 'radiogroup'
					| 'row'
					| 'rowheader'
					| 'scrollbar'
					| 'searchbox'
					| 'slider'
					| 'spinbutton'
					| 'switch'
					| 'tab'
					| 'tablist'
					| 'textbox'
					| 'tree'
					| 'treegrid'
					| 'treeitem'
					| 'doc-backlink'
					| 'doc-biblioref'
					| 'doc-glossref'
					| 'doc-noteref'
				)[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/label-has-associated-control -----
type JsxA11YLabelHasAssociatedControl =
	| []
	| [
			{
				labelComponents?: string[]
				labelAttributes?: string[]
				controlComponents?: string[]

				assert?: 'htmlFor' | 'nesting' | 'both' | 'either'

				depth?: number
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/label-has-for -----
type JsxA11YLabelHasFor =
	| []
	| [
			{
				components?: string[]
				required?:
					| ('nesting' | 'id')
					| {
							some: ('nesting' | 'id')[]
							[k: string]: unknown | undefined
					  }
					| {
							every: ('nesting' | 'id')[]
							[k: string]: unknown | undefined
					  }
				allowChildren?: boolean
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/lang -----
type JsxA11YLang =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/media-has-caption -----
type JsxA11YMediaHasCaption =
	| []
	| [
			{
				audio?: string[]
				video?: string[]
				track?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/mouse-events-have-key-events -----
type JsxA11YMouseEventsHaveKeyEvents =
	| []
	| [
			{
				hoverInHandlers?: string[]

				hoverOutHandlers?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/no-access-key -----
type JsxA11YNoAccessKey =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/no-aria-hidden-on-focusable -----
type JsxA11YNoAriaHiddenOnFocusable =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/no-autofocus -----
type JsxA11YNoAutofocus =
	| []
	| [
			{
				ignoreNonDOM?: boolean
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/no-distracting-elements -----
type JsxA11YNoDistractingElements =
	| []
	| [
			{
				elements?: ('marquee' | 'blink')[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/no-interactive-element-to-noninteractive-role -----
type JsxA11YNoInteractiveElementToNoninteractiveRole =
	| []
	| [
			{
				[k: string]: string[] | undefined
			},
	  ]
// ----- jsx-a11y/no-noninteractive-element-interactions -----
type JsxA11YNoNoninteractiveElementInteractions =
	| []
	| [
			{
				handlers?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/no-noninteractive-element-to-interactive-role -----
type JsxA11YNoNoninteractiveElementToInteractiveRole =
	| []
	| [
			{
				[k: string]: string[] | undefined
			},
	  ]
// ----- jsx-a11y/no-noninteractive-tabindex -----
type JsxA11YNoNoninteractiveTabindex =
	| []
	| [
			{
				roles?: string[]

				tags?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/no-onchange -----
type JsxA11YNoOnchange =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/no-redundant-roles -----
type JsxA11YNoRedundantRoles =
	| []
	| [
			{
				[k: string]: string[] | undefined
			},
	  ]
// ----- jsx-a11y/no-static-element-interactions -----
type JsxA11YNoStaticElementInteractions =
	| []
	| [
			{
				handlers?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/prefer-tag-over-role -----
type JsxA11YPreferTagOverRole =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/role-has-required-aria-props -----
type JsxA11YRoleHasRequiredAriaProps =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/role-supports-aria-props -----
type JsxA11YRoleSupportsAriaProps =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/scope -----
type JsxA11YScope =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-a11y/tabindex-no-positive -----
type JsxA11YTabindexNoPositive =
	| []
	| [
			{
				[k: string]: unknown | undefined
			},
	  ]
// ----- jsx-quotes -----
type JsxQuotes = [] | ['prefer-single' | 'prefer-double']
// ----- key-spacing -----
type KeySpacing =
	| []
	| [
			| {
					align?:
						| ('colon' | 'value')
						| {
								mode?: 'strict' | 'minimum'
								on?: 'colon' | 'value'
								beforeColon?: boolean
								afterColon?: boolean
						  }
					mode?: 'strict' | 'minimum'
					beforeColon?: boolean
					afterColon?: boolean
			  }
			| {
					singleLine?: {
						mode?: 'strict' | 'minimum'
						beforeColon?: boolean
						afterColon?: boolean
					}
					multiLine?: {
						align?:
							| ('colon' | 'value')
							| {
									mode?: 'strict' | 'minimum'
									on?: 'colon' | 'value'
									beforeColon?: boolean
									afterColon?: boolean
							  }
						mode?: 'strict' | 'minimum'
						beforeColon?: boolean
						afterColon?: boolean
					}
			  }
			| {
					singleLine?: {
						mode?: 'strict' | 'minimum'
						beforeColon?: boolean
						afterColon?: boolean
					}
					multiLine?: {
						mode?: 'strict' | 'minimum'
						beforeColon?: boolean
						afterColon?: boolean
					}
					align?: {
						mode?: 'strict' | 'minimum'
						on?: 'colon' | 'value'
						beforeColon?: boolean
						afterColon?: boolean
					}
			  },
	  ]
// ----- keyword-spacing -----
type KeywordSpacing =
	| []
	| [
			{
				before?: boolean
				after?: boolean
				overrides?: {
					abstract?: {
						before?: boolean
						after?: boolean
					}
					as?: {
						before?: boolean
						after?: boolean
					}
					async?: {
						before?: boolean
						after?: boolean
					}
					await?: {
						before?: boolean
						after?: boolean
					}
					boolean?: {
						before?: boolean
						after?: boolean
					}
					break?: {
						before?: boolean
						after?: boolean
					}
					byte?: {
						before?: boolean
						after?: boolean
					}
					case?: {
						before?: boolean
						after?: boolean
					}
					catch?: {
						before?: boolean
						after?: boolean
					}
					char?: {
						before?: boolean
						after?: boolean
					}
					class?: {
						before?: boolean
						after?: boolean
					}
					const?: {
						before?: boolean
						after?: boolean
					}
					continue?: {
						before?: boolean
						after?: boolean
					}
					debugger?: {
						before?: boolean
						after?: boolean
					}
					default?: {
						before?: boolean
						after?: boolean
					}
					delete?: {
						before?: boolean
						after?: boolean
					}
					do?: {
						before?: boolean
						after?: boolean
					}
					double?: {
						before?: boolean
						after?: boolean
					}
					else?: {
						before?: boolean
						after?: boolean
					}
					enum?: {
						before?: boolean
						after?: boolean
					}
					export?: {
						before?: boolean
						after?: boolean
					}
					extends?: {
						before?: boolean
						after?: boolean
					}
					false?: {
						before?: boolean
						after?: boolean
					}
					final?: {
						before?: boolean
						after?: boolean
					}
					finally?: {
						before?: boolean
						after?: boolean
					}
					float?: {
						before?: boolean
						after?: boolean
					}
					for?: {
						before?: boolean
						after?: boolean
					}
					from?: {
						before?: boolean
						after?: boolean
					}
					function?: {
						before?: boolean
						after?: boolean
					}
					get?: {
						before?: boolean
						after?: boolean
					}
					goto?: {
						before?: boolean
						after?: boolean
					}
					if?: {
						before?: boolean
						after?: boolean
					}
					implements?: {
						before?: boolean
						after?: boolean
					}
					import?: {
						before?: boolean
						after?: boolean
					}
					in?: {
						before?: boolean
						after?: boolean
					}
					instanceof?: {
						before?: boolean
						after?: boolean
					}
					int?: {
						before?: boolean
						after?: boolean
					}
					interface?: {
						before?: boolean
						after?: boolean
					}
					let?: {
						before?: boolean
						after?: boolean
					}
					long?: {
						before?: boolean
						after?: boolean
					}
					native?: {
						before?: boolean
						after?: boolean
					}
					new?: {
						before?: boolean
						after?: boolean
					}
					null?: {
						before?: boolean
						after?: boolean
					}
					of?: {
						before?: boolean
						after?: boolean
					}
					package?: {
						before?: boolean
						after?: boolean
					}
					private?: {
						before?: boolean
						after?: boolean
					}
					protected?: {
						before?: boolean
						after?: boolean
					}
					public?: {
						before?: boolean
						after?: boolean
					}
					return?: {
						before?: boolean
						after?: boolean
					}
					set?: {
						before?: boolean
						after?: boolean
					}
					short?: {
						before?: boolean
						after?: boolean
					}
					static?: {
						before?: boolean
						after?: boolean
					}
					super?: {
						before?: boolean
						after?: boolean
					}
					switch?: {
						before?: boolean
						after?: boolean
					}
					synchronized?: {
						before?: boolean
						after?: boolean
					}
					this?: {
						before?: boolean
						after?: boolean
					}
					throw?: {
						before?: boolean
						after?: boolean
					}
					throws?: {
						before?: boolean
						after?: boolean
					}
					transient?: {
						before?: boolean
						after?: boolean
					}
					true?: {
						before?: boolean
						after?: boolean
					}
					try?: {
						before?: boolean
						after?: boolean
					}
					typeof?: {
						before?: boolean
						after?: boolean
					}
					var?: {
						before?: boolean
						after?: boolean
					}
					void?: {
						before?: boolean
						after?: boolean
					}
					volatile?: {
						before?: boolean
						after?: boolean
					}
					while?: {
						before?: boolean
						after?: boolean
					}
					with?: {
						before?: boolean
						after?: boolean
					}
					yield?: {
						before?: boolean
						after?: boolean
					}
				}
			},
	  ]
// ----- line-comment-position -----
type LineCommentPosition =
	| []
	| [
			| ('above' | 'beside')
			| {
					position?: 'above' | 'beside'
					ignorePattern?: string
					applyDefaultPatterns?: boolean
					applyDefaultIgnorePatterns?: boolean
			  },
	  ]
// ----- linebreak-style -----
type LinebreakStyle = [] | ['unix' | 'windows']
// ----- lines-around-comment -----
type LinesAroundComment =
	| []
	| [
			{
				beforeBlockComment?: boolean
				afterBlockComment?: boolean
				beforeLineComment?: boolean
				afterLineComment?: boolean
				allowBlockStart?: boolean
				allowBlockEnd?: boolean
				allowClassStart?: boolean
				allowClassEnd?: boolean
				allowObjectStart?: boolean
				allowObjectEnd?: boolean
				allowArrayStart?: boolean
				allowArrayEnd?: boolean
				ignorePattern?: string
				applyDefaultIgnorePatterns?: boolean
				afterHashbangComment?: boolean
			},
	  ]
// ----- lines-around-directive -----
type LinesAroundDirective =
	| []
	| [
			| ('always' | 'never')
			| {
					before?: 'always' | 'never'
					after?: 'always' | 'never'
			  },
	  ]
// ----- lines-between-class-members -----
type LinesBetweenClassMembers =
	| []
	| [
			| {
					enforce: [
						{
							blankLine: 'always' | 'never'
							prev: 'method' | 'field' | '*'
							next: 'method' | 'field' | '*'
						},
						...{
							blankLine: 'always' | 'never'
							prev: 'method' | 'field' | '*'
							next: 'method' | 'field' | '*'
						}[],
					]
			  }
			| ('always' | 'never'),
	  ]
	| [
			(
				| {
						enforce: [
							{
								blankLine: 'always' | 'never'
								prev: 'method' | 'field' | '*'
								next: 'method' | 'field' | '*'
							},
							...{
								blankLine: 'always' | 'never'
								prev: 'method' | 'field' | '*'
								next: 'method' | 'field' | '*'
							}[],
						]
				  }
				| ('always' | 'never')
			),
			{
				exceptAfterSingleLine?: boolean
			},
	  ]
// ----- logical-assignment-operators -----
type LogicalAssignmentOperators = (
	| []
	| ['always']
	| [
			'always',
			{
				enforceForIfStatements?: boolean
			},
	  ]
	| ['never']
) &
	unknown[]
// ----- math/abs -----
type MathAbs =
	| []
	| [
			{
				prefer?: 'Math.abs' | 'expression'
				aggressive?: boolean
			},
	  ]
// ----- math/prefer-math-sum-precise -----
type MathPreferMathSumPrecise =
	| []
	| [
			{
				aggressive?: boolean
			},
	  ]
// ----- math/prefer-math-trunc -----
type MathPreferMathTrunc =
	| []
	| [
			{
				reportBitwise?: boolean
			},
	  ]
// ----- max-classes-per-file -----
type MaxClassesPerFile =
	| []
	| [
			| number
			| {
					ignoreExpressions?: boolean
					max?: number
			  },
	  ]
// ----- max-depth -----
type MaxDepth =
	| []
	| [
			| number
			| {
					maximum?: number
					max?: number
			  },
	  ]
// ----- max-len -----
type MaxLen =
	| []
	| [
			| {
					code?: number
					comments?: number
					tabWidth?: number
					ignorePattern?: string
					ignoreComments?: boolean
					ignoreStrings?: boolean
					ignoreUrls?: boolean
					ignoreTemplateLiterals?: boolean
					ignoreRegExpLiterals?: boolean
					ignoreTrailingComments?: boolean
			  }
			| number,
	  ]
	| [
			(
				| {
						code?: number
						comments?: number
						tabWidth?: number
						ignorePattern?: string
						ignoreComments?: boolean
						ignoreStrings?: boolean
						ignoreUrls?: boolean
						ignoreTemplateLiterals?: boolean
						ignoreRegExpLiterals?: boolean
						ignoreTrailingComments?: boolean
				  }
				| number
			),
			(
				| {
						code?: number
						comments?: number
						tabWidth?: number
						ignorePattern?: string
						ignoreComments?: boolean
						ignoreStrings?: boolean
						ignoreUrls?: boolean
						ignoreTemplateLiterals?: boolean
						ignoreRegExpLiterals?: boolean
						ignoreTrailingComments?: boolean
				  }
				| number
			),
	  ]
	| [
			(
				| {
						code?: number
						comments?: number
						tabWidth?: number
						ignorePattern?: string
						ignoreComments?: boolean
						ignoreStrings?: boolean
						ignoreUrls?: boolean
						ignoreTemplateLiterals?: boolean
						ignoreRegExpLiterals?: boolean
						ignoreTrailingComments?: boolean
				  }
				| number
			),
			(
				| {
						code?: number
						comments?: number
						tabWidth?: number
						ignorePattern?: string
						ignoreComments?: boolean
						ignoreStrings?: boolean
						ignoreUrls?: boolean
						ignoreTemplateLiterals?: boolean
						ignoreRegExpLiterals?: boolean
						ignoreTrailingComments?: boolean
				  }
				| number
			),
			{
				code?: number
				comments?: number
				tabWidth?: number
				ignorePattern?: string
				ignoreComments?: boolean
				ignoreStrings?: boolean
				ignoreUrls?: boolean
				ignoreTemplateLiterals?: boolean
				ignoreRegExpLiterals?: boolean
				ignoreTrailingComments?: boolean
			},
	  ]
// ----- max-lines -----
type MaxLines =
	| []
	| [
			| number
			| {
					max?: number
					skipComments?: boolean
					skipBlankLines?: boolean
			  },
	  ]
// ----- max-lines-per-function -----
type MaxLinesPerFunction =
	| []
	| [
			| {
					max?: number
					skipComments?: boolean
					skipBlankLines?: boolean
					IIFEs?: boolean
			  }
			| number,
	  ]
// ----- max-nested-callbacks -----
type MaxNestedCallbacks =
	| []
	| [
			| number
			| {
					maximum?: number
					max?: number
					checkConstructorCallCallbacks?: boolean
			  },
	  ]
// ----- max-params -----
type MaxParams =
	| []
	| [
			| number
			| {
					maximum?: number
					max?: number

					countVoidThis?: boolean

					countThis?: 'never' | 'except-void' | 'always'
			  },
	  ]
// ----- max-statements -----
type MaxStatements =
	| []
	| [
			| number
			| {
					maximum?: number
					max?: number
			  },
	  ]
	| [
			(
				| number
				| {
						maximum?: number
						max?: number
				  }
			),
			{
				ignoreTopLevelFunctions?: boolean
			},
	  ]
// ----- max-statements-per-line -----
type MaxStatementsPerLine =
	| []
	| [
			{
				max?: number
			},
	  ]
// ----- mdx/blockquote-indentation -----
type MdxBlockquoteIndentation = [] | [number | string]
// ----- mdx/checkbox-character-style -----
type MdxCheckboxCharacterStyle =
	| []
	| [
			| 'consistent'
			| {
					checked?: 'consistent' | 'X' | 'x'
					unchecked?: ' ' | '\t' | 'consistent'
			  },
	  ]
// ----- mdx/code-block-style -----
type MdxCodeBlockStyle = [] | ['consistent' | 'fenced' | 'indented']
// ----- mdx/definition-case -----
type MdxDefinitionCase =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/definition-spacing -----
type MdxDefinitionSpacing =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/emphasis-marker -----
type MdxEmphasisMarker = [] | ['_' | '*' | 'consistent']
// ----- mdx/fenced-code-flag -----
type MdxFencedCodeFlag =
	| []
	| [
			| string[]
			| {
					allowEmpty?: boolean
					flags?: string[]
			  },
	  ]
// ----- mdx/fenced-code-marker -----
type MdxFencedCodeMarker = [] | ['`' | '~' | 'consistent']
// ----- mdx/final-definition -----
type MdxFinalDefinition =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/final-newline -----
type MdxFinalNewline =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/hard-break-spaces -----
type MdxHardBreakSpaces =
	| []
	| [
			{
				allowSpaces?: boolean
			},
	  ]
// ----- mdx/heading-increment -----
type MdxHeadingIncrement =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/heading-style -----
type MdxHeadingStyle = [] | ['atx-closed' | 'atx' | 'consistent' | 'setext']
// ----- mdx/link-title-style -----
type MdxLinkTitleStyle = [] | ['"' | "'" | '()' | 'consistent']
// ----- mdx/list-item-bullet-indent -----
type MdxListItemBulletIndent =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/list-item-content-indent -----
type MdxListItemContentIndent =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/list-item-indent -----
type MdxListItemIndent = [] | ['mixed' | 'one' | 'tab']
// ----- mdx/list-item-spacing -----
type MdxListItemSpacing =
	| []
	| [
			{
				checkBlanks?: boolean
			},
	  ]
// ----- mdx/maximum-heading-length -----
type MdxMaximumHeadingLength =
	| []
	| [
			| number
			| {
					size?: number | null
					stringLength?: unknown
			  },
	  ]
// ----- mdx/maximum-line-length -----
type MdxMaximumLineLength =
	| []
	| [
			| number
			| {
					size?: number | null
			  },
	  ]
// ----- mdx/no-blockquote-without-marker -----
type MdxNoBlockquoteWithoutMarker =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/no-consecutive-blank-lines -----
type MdxNoConsecutiveBlankLines =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/no-duplicate-definitions -----
type MdxNoDuplicateDefinitions =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/no-duplicate-headings -----
type MdxNoDuplicateHeadings =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/no-duplicate-headings-in-section -----
type MdxNoDuplicateHeadingsInSection =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/no-emphasis-as-heading -----
type MdxNoEmphasisAsHeading =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/no-file-name-articles -----
type MdxNoFileNameArticles =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/no-file-name-consecutive-dashes -----
type MdxNoFileNameConsecutiveDashes =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/no-file-name-irregular-characters -----
type MdxNoFileNameIrregularCharacters =
	| []
	| [
			| string
			| {
					[k: string]: unknown | undefined
			  }
			| null,
	  ]
// ----- mdx/no-file-name-mixed-case -----
type MdxNoFileNameMixedCase =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/no-file-name-outer-dashes -----
type MdxNoFileNameOuterDashes =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/no-heading-content-indent -----
type MdxNoHeadingContentIndent =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/no-heading-punctuation -----
type MdxNoHeadingPunctuation =
	| []
	| [
			| string
			| {
					[k: string]: unknown | undefined
			  }
			| null,
	  ]
// ----- mdx/no-literal-urls -----
type MdxNoLiteralUrls =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/no-multiple-toplevel-headings -----
type MdxNoMultipleToplevelHeadings = [] | [number]
// ----- mdx/no-shell-dollars -----
type MdxNoShellDollars =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/no-shortcut-reference-image -----
type MdxNoShortcutReferenceImage =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/no-shortcut-reference-link -----
type MdxNoShortcutReferenceLink =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/no-table-indentation -----
type MdxNoTableIndentation =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/no-undefined-references -----
type MdxNoUndefinedReferences =
	| []
	| [
			{
				allow?: (
					| string
					| {
							[k: string]: unknown | undefined
					  }
				)[]
				allowShortcutLink?: boolean
			},
	  ]
// ----- mdx/no-unused-definitions -----
type MdxNoUnusedDefinitions =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/ordered-list-marker-style -----
type MdxOrderedListMarkerStyle = [] | ['.' | ')' | 'consistent']
// ----- mdx/ordered-list-marker-value -----
type MdxOrderedListMarkerValue = [] | ['one' | 'ordered' | 'single']
// ----- mdx/remark -----
type MdxRemark =
	| []
	| [
			{
				deprecationWarnings?: boolean
				native?: boolean
			},
	  ]
// ----- mdx/rule-style -----
type MdxRuleStyle = [] | [string]
// ----- mdx/strong-marker -----
type MdxStrongMarker = [] | ['_' | '*' | 'consistent']
// ----- mdx/table-cell-padding -----
type MdxTableCellPadding = [] | ['compact' | 'consistent' | 'padded']
// ----- mdx/table-pipe-alignment -----
type MdxTablePipeAlignment =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/table-pipes -----
type MdxTablePipes =
	| []
	| [
			{
				enabled: true
			},
	  ]
// ----- mdx/unordered-list-marker-style -----
type MdxUnorderedListMarkerStyle = [] | ['-' | '*' | '+' | 'consistent']
// ----- multiline-comment-style -----
type MultilineCommentStyle =
	| []
	| ['starred-block' | 'bare-block']
	| []
	| ['separate-lines']
	| [
			'separate-lines',
			{
				checkJSDoc?: boolean
			},
	  ]
// ----- multiline-ternary -----
type MultilineTernary = [] | ['always' | 'always-multiline' | 'never']
// ----- new-cap -----
type NewCap =
	| []
	| [
			{
				newIsCap?: boolean
				capIsNew?: boolean
				newIsCapExceptions?: string[]
				newIsCapExceptionPattern?: string
				capIsNewExceptions?: string[]
				capIsNewExceptionPattern?: string
				properties?: boolean
			},
	  ]
// ----- new-parens -----
type NewParens = [] | ['always' | 'never']
// ----- newline-after-var -----
type NewlineAfterVar = [] | ['never' | 'always']
// ----- newline-per-chained-call -----
type NewlinePerChainedCall =
	| []
	| [
			{
				ignoreChainWithDepth?: number
			},
	  ]
// ----- no-bitwise -----
type NoBitwise =
	| []
	| [
			{
				allow?: (
					'^' | '|' | '&' | '<<' | '>>' | '>>>' | '^=' | '|=' | '&=' | '<<=' | '>>=' | '>>>=' | '~'
				)[]
				int32Hint?: boolean
			},
	  ]
// ----- no-cond-assign -----
type NoCondAssign = [] | ['except-parens' | 'always']
// ----- no-confusing-arrow -----
type NoConfusingArrow =
	| []
	| [
			{
				allowParens?: boolean
				onlyOneSimpleParam?: boolean
			},
	  ]
// ----- no-console -----
type NoConsole =
	| []
	| [
			{
				allow?: [string, ...string[]]
			},
	  ]
// ----- no-constant-binary-expression -----
type NoConstantBinaryExpression =
	| []
	| [
			{
				checkRelationalComparisons?: boolean
			},
	  ]
// ----- no-constant-condition -----
type NoConstantCondition =
	| []
	| [
			{
				checkLoops?: 'all' | 'allExceptWhileTrue' | 'none' | true | false
			},
	  ]
// ----- no-duplicate-imports -----
type NoDuplicateImports =
	| []
	| [
			{
				includeExports?: boolean
				allowSeparateTypeImports?: boolean
			},
	  ]
// ----- no-else-return -----
type NoElseReturn =
	| []
	| [
			{
				allowElseIf?: boolean
			},
	  ]
// ----- no-empty -----
type NoEmpty =
	| []
	| [
			{
				allowEmptyCatch?: boolean
			},
	  ]
// ----- no-empty-function -----
type NoEmptyFunction =
	| []
	| [
			{
				allow?: (
					| 'functions'
					| 'arrowFunctions'
					| 'generatorFunctions'
					| 'methods'
					| 'generatorMethods'
					| 'getters'
					| 'setters'
					| 'constructors'
					| 'asyncFunctions'
					| 'asyncMethods'
					| 'privateConstructors'
					| 'protectedConstructors'
					| 'decoratedFunctions'
					| 'overrideMethods'
				)[]
			},
	  ]
// ----- no-empty-pattern -----
type NoEmptyPattern =
	| []
	| [
			{
				allowObjectPatternsAsParameters?: boolean
			},
	  ]
// ----- no-eval -----
type NoEval =
	| []
	| [
			{
				allowIndirect?: boolean
			},
	  ]
// ----- no-extend-native -----
type NoExtendNative =
	| []
	| [
			{
				exceptions?: string[]
			},
	  ]
// ----- no-extra-boolean-cast -----
type NoExtraBooleanCast =
	| []
	| [
			| {
					enforceForInnerExpressions?: boolean
			  }
			| {
					enforceForLogicalOperands?: boolean
			  },
	  ]
// ----- no-extra-parens -----
type NoExtraParens =
	| []
	| ['functions']
	| []
	| ['all']
	| [
			'all',
			{
				conditionalAssign?: boolean
				ternaryOperandBinaryExpressions?: boolean
				nestedBinaryExpressions?: boolean
				returnAssign?: boolean
				ignoreJSX?: 'none' | 'all' | 'single-line' | 'multi-line'
				enforceForArrowConditionals?: boolean
				enforceForSequenceExpressions?: boolean
				enforceForNewInMemberExpressions?: boolean
				enforceForFunctionPrototypeMethods?: boolean
				allowParensAfterCommentPattern?: string
			},
	  ]
// ----- no-fallthrough -----
type NoFallthrough =
	| []
	| [
			{
				commentPattern?: string
				allowEmptyCase?: boolean
				reportUnusedFallthroughComment?: boolean
			},
	  ]
// ----- no-global-assign -----
type NoGlobalAssign =
	| []
	| [
			{
				exceptions?: string[]
			},
	  ]
// ----- no-implicit-coercion -----
type NoImplicitCoercion =
	| []
	| [
			{
				boolean?: boolean
				number?: boolean
				string?: boolean
				disallowTemplateShorthand?: boolean
				allow?: ('~' | '!!' | '+' | '- -' | '-' | '*')[]
			},
	  ]
// ----- no-implicit-globals -----
type NoImplicitGlobals =
	| []
	| [
			{
				lexicalBindings?: boolean
			},
	  ]
// ----- no-inline-comments -----
type NoInlineComments =
	| []
	| [
			{
				ignorePattern?: string
			},
	  ]
// ----- no-inner-declarations -----
type NoInnerDeclarations =
	| []
	| ['functions' | 'both']
	| [
			'functions' | 'both',
			{
				blockScopedFunctions?: 'allow' | 'disallow'
			},
	  ]
// ----- no-invalid-regexp -----
type NoInvalidRegexp =
	| []
	| [
			{
				allowConstructorFlags?: string[]
			},
	  ]
// ----- no-invalid-this -----
type NoInvalidThis =
	| []
	| [
			{
				capIsConstructor?: boolean
			},
	  ]
// ----- no-irregular-whitespace -----
type NoIrregularWhitespace =
	| []
	| [
			{
				skipComments?: boolean
				skipStrings?: boolean
				skipTemplates?: boolean
				skipRegExps?: boolean
				skipJSXText?: boolean
			},
	  ]
// ----- no-labels -----
type NoLabels =
	| []
	| [
			{
				allowLoop?: boolean
				allowSwitch?: boolean
			},
	  ]
// ----- no-magic-numbers -----
type NoMagicNumbers =
	| []
	| [
			{
				detectObjects?: boolean
				enforceConst?: boolean
				ignore?: (number | string)[]
				ignoreArrayIndexes?: boolean
				ignoreDefaultValues?: boolean
				ignoreClassFieldInitialValues?: boolean
				ignoreEnums?: boolean
				ignoreNumericLiteralTypes?: boolean
				ignoreReadonlyClassProperties?: boolean
				ignoreTypeIndexes?: boolean
			},
	  ]
// ----- no-misleading-character-class -----
type NoMisleadingCharacterClass =
	| []
	| [
			{
				allowEscape?: boolean
			},
	  ]
// ----- no-mixed-operators -----
type NoMixedOperators =
	| []
	| [
			{
				groups?: [
					(
						| '+'
						| '-'
						| '*'
						| '/'
						| '%'
						| '**'
						| '&'
						| '|'
						| '^'
						| '~'
						| '<<'
						| '>>'
						| '>>>'
						| '=='
						| '!='
						| '==='
						| '!=='
						| '>'
						| '>='
						| '<'
						| '<='
						| '&&'
						| '||'
						| 'in'
						| 'instanceof'
						| '?:'
						| '??'
					),
					(
						| '+'
						| '-'
						| '*'
						| '/'
						| '%'
						| '**'
						| '&'
						| '|'
						| '^'
						| '~'
						| '<<'
						| '>>'
						| '>>>'
						| '=='
						| '!='
						| '==='
						| '!=='
						| '>'
						| '>='
						| '<'
						| '<='
						| '&&'
						| '||'
						| 'in'
						| 'instanceof'
						| '?:'
						| '??'
					),
					...(
						| '+'
						| '-'
						| '*'
						| '/'
						| '%'
						| '**'
						| '&'
						| '|'
						| '^'
						| '~'
						| '<<'
						| '>>'
						| '>>>'
						| '=='
						| '!='
						| '==='
						| '!=='
						| '>'
						| '>='
						| '<'
						| '<='
						| '&&'
						| '||'
						| 'in'
						| 'instanceof'
						| '?:'
						| '??'
					)[],
				][]
				allowSamePrecedence?: boolean
			},
	  ]
// ----- no-mixed-requires -----
type NoMixedRequires =
	| []
	| [
			| boolean
			| {
					grouping?: boolean
					allowCall?: boolean
			  },
	  ]
// ----- no-mixed-spaces-and-tabs -----
type NoMixedSpacesAndTabs = [] | ['smart-tabs' | true | false]
// ----- no-multi-assign -----
type NoMultiAssign =
	| []
	| [
			{
				ignoreNonDeclaration?: boolean
			},
	  ]
// ----- no-multi-spaces -----
type NoMultiSpaces =
	| []
	| [
			{
				exceptions?: {
					[k: string]: boolean
				}
				ignoreEOLComments?: boolean
			},
	  ]
// ----- no-multiple-empty-lines -----
type NoMultipleEmptyLines =
	| []
	| [
			{
				max: number
				maxEOF?: number
				maxBOF?: number
			},
	  ]
// ----- no-native-reassign -----
type NoNativeReassign =
	| []
	| [
			{
				exceptions?: string[]
			},
	  ]
// ----- no-param-reassign -----
type NoParamReassign =
	| []
	| [
			| {
					props?: false
			  }
			| {
					props?: true
					ignorePropertyModificationsFor?: string[]
					ignorePropertyModificationsForRegex?: string[]
			  },
	  ]
// ----- no-plusplus -----
type NoPlusplus =
	| []
	| [
			{
				allowForLoopAfterthoughts?: boolean
			},
	  ]
// ----- no-promise-executor-return -----
type NoPromiseExecutorReturn =
	| []
	| [
			{
				allowVoid?: boolean
			},
	  ]
// ----- no-redeclare -----
type NoRedeclare =
	| []
	| [
			{
				builtinGlobals?: boolean
			},
	  ]
// ----- no-restricted-exports -----
type NoRestrictedExports =
	| []
	| [
			| {
					restrictedNamedExports?: string[]
					restrictedNamedExportsPattern?: string
			  }
			| {
					restrictedNamedExports?: string[]
					restrictedNamedExportsPattern?: string
					restrictDefaultExports?: {
						direct?: boolean
						named?: boolean
						defaultFrom?: boolean
						namedFrom?: boolean
						namespaceFrom?: boolean
					}
			  },
	  ]
// ----- no-restricted-globals -----
type NoRestrictedGlobals =
	| (
			| string
			| {
					name: string
					message?: string
			  }
	  )[]
	| []
	| [
			{
				globals: (
					| string
					| {
							name: string
							message?: string
					  }
				)[]
				checkGlobalObject?: boolean
				globalObjects?: string[]
			},
	  ]
// ----- no-restricted-imports -----
type NoRestrictedImports =
	| (
			| string
			| {
					name: string
					message?: string
					importNames?: string[]
					allowImportNames?: string[]

					allowTypeImports?: boolean
			  }
	  )[]
	| []
	| [
			{
				paths?: (
					| string
					| {
							name: string
							message?: string
							importNames?: string[]
							allowImportNames?: string[]

							allowTypeImports?: boolean
					  }
				)[]
				patterns?:
					| string[]
					| (
							| {
									[k: string]: unknown | undefined
							  }
							| {
									[k: string]: unknown | undefined
							  }
					  )[]
			},
	  ]
// ----- no-restricted-modules -----
type NoRestrictedModules =
	| (
			| string
			| {
					name: string
					message?: string
			  }
	  )[]
	| {
			paths?: (
				| string
				| {
						name: string
						message?: string
				  }
			)[]
			patterns?: string[]
	  }[]
// ----- no-restricted-properties -----
type NoRestrictedProperties = (
	| {
			[k: string]: unknown | undefined
	  }
	| {
			[k: string]: unknown | undefined
	  }
)[]
// ----- no-restricted-syntax -----
type NoRestrictedSyntax = (
	| string
	| {
			selector: string
			message?: string
	  }
)[]
// ----- no-return-assign -----
type NoReturnAssign = [] | ['except-parens' | 'always']
// ----- no-self-assign -----
type NoSelfAssign =
	| []
	| [
			{
				props?: boolean
			},
	  ]
// ----- no-sequences -----
type NoSequences =
	| []
	| [
			{
				allowInParentheses?: boolean
			},
	  ]
// ----- no-shadow -----
type NoShadow =
	| []
	| [
			{
				builtinGlobals?: boolean
				hoist?: 'all' | 'functions' | 'never' | 'types' | 'functions-and-types'
				allow?: string[]
				ignoreOnInitialization?: boolean
				ignoreTypeValueShadow?: boolean
				ignoreFunctionTypeParameterNameValueShadow?: boolean
			},
	  ]
// ----- no-shadow-restricted-names -----
type NoShadowRestrictedNames =
	| []
	| [
			{
				reportGlobalThis?: boolean
			},
	  ]
// ----- no-sync -----
type NoSync =
	| []
	| [
			{
				allowAtRootLevel?: boolean
			},
	  ]
// ----- no-tabs -----
type NoTabs =
	| []
	| [
			{
				allowIndentationTabs?: boolean
			},
	  ]
// ----- no-trailing-spaces -----
type NoTrailingSpaces =
	| []
	| [
			{
				skipBlankLines?: boolean
				ignoreComments?: boolean
			},
	  ]
// ----- no-undef -----
type NoUndef =
	| []
	| [
			{
				typeof?: boolean
			},
	  ]
// ----- no-underscore-dangle -----
type NoUnderscoreDangle =
	| []
	| [
			{
				allow?: string[]
				allowAfterThis?: boolean
				allowAfterSuper?: boolean
				allowAfterThisConstructor?: boolean
				enforceInMethodNames?: boolean
				allowFunctionParams?: boolean
				enforceInClassFields?: boolean
				allowInArrayDestructuring?: boolean
				allowInObjectDestructuring?: boolean
			},
	  ]
// ----- no-unmodified-loop-condition -----
type NoUnmodifiedLoopCondition =
	| []
	| [
			{
				checkConditionalExpressions?: boolean
			},
	  ]
// ----- no-unneeded-ternary -----
type NoUnneededTernary =
	| []
	| [
			{
				defaultAssignment?: boolean
			},
	  ]
// ----- no-unreachable-loop -----
type NoUnreachableLoop =
	| []
	| [
			{
				ignore?: (
					| 'WhileStatement'
					| 'DoWhileStatement'
					| 'ForStatement'
					| 'ForInStatement'
					| 'ForOfStatement'
				)[]
			},
	  ]
// ----- no-unsafe-negation -----
type NoUnsafeNegation =
	| []
	| [
			{
				enforceForOrderingRelations?: boolean
			},
	  ]
// ----- no-unsafe-optional-chaining -----
type NoUnsafeOptionalChaining =
	| []
	| [
			{
				disallowArithmeticOperators?: boolean
			},
	  ]
// ----- no-unused-expressions -----
type NoUnusedExpressions =
	| []
	| [
			{
				allowShortCircuit?: boolean
				allowTernary?: boolean
				allowTaggedTemplates?: boolean
				enforceForJSX?: boolean
				ignoreDirectives?: boolean
			},
	  ]
// ----- no-unused-vars -----
type NoUnusedVars =
	| []
	| [
			| ('all' | 'local')
			| {
					vars?: 'all' | 'local'
					varsIgnorePattern?: string
					args?: 'all' | 'after-used' | 'none'
					ignoreRestSiblings?: boolean
					argsIgnorePattern?: string
					caughtErrors?: 'all' | 'none'
					caughtErrorsIgnorePattern?: string
					destructuredArrayIgnorePattern?: string
					ignoreClassWithStaticInitBlock?: boolean
					ignoreUsingDeclarations?: boolean
					reportUsedIgnorePattern?: boolean
			  },
	  ]
// ----- no-use-before-define -----
type NoUseBeforeDefine =
	| []
	| [
			| 'nofunc'
			| {
					functions?: boolean
					classes?: boolean
					variables?: boolean
					allowNamedExports?: boolean
					enums?: boolean
					typedefs?: boolean
					ignoreTypeReferences?: boolean
			  },
	  ]
// ----- no-useless-computed-key -----
type NoUselessComputedKey =
	| []
	| [
			{
				enforceForClassMembers?: boolean
			},
	  ]
// ----- no-useless-escape -----
type NoUselessEscape =
	| []
	| [
			{
				allowRegexCharacters?: string[]
			},
	  ]
// ----- no-useless-rename -----
type NoUselessRename =
	| []
	| [
			{
				ignoreDestructuring?: boolean
				ignoreImport?: boolean
				ignoreExport?: boolean
			},
	  ]
// ----- no-void -----
type NoVoid =
	| []
	| [
			{
				allowAsStatement?: boolean
			},
	  ]
// ----- no-warning-comments -----
type NoWarningComments =
	| []
	| [
			{
				terms?: string[]
				location?: 'start' | 'anywhere'

				decoration?: [string, ...string[]]
			},
	  ]
// ----- node/callback-return -----
type NodeCallbackReturn = [] | [string[]]
// ----- node/exports-style -----
type NodeExportsStyle =
	| []
	| ['module.exports' | 'exports']
	| [
			'module.exports' | 'exports',
			{
				allowBatchAssign?: boolean
			},
	  ]
// ----- node/file-extension-in-import -----
type NodeFileExtensionInImport =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				[k: string]: ('always' | 'never') | undefined
			},
	  ]
// ----- node/handle-callback-err -----
type NodeHandleCallbackErr = [] | [string]
// ----- node/hashbang -----
type NodeHashbang =
	| []
	| [
			{
				convertPath?:
					| {
							[k: string]: [string, string]
					  }
					| [
							{
								include: [string, ...string[]]
								exclude?: string[]

								replace: [string, string]
							},
							...{
								include: [string, ...string[]]
								exclude?: string[]

								replace: [string, string]
							}[],
					  ]
				ignoreUnpublished?: boolean
				additionalExecutables?: string[]
				executableMap?: {
					[k: string]: string
				}
			},
	  ]
// ----- node/no-deprecated-api -----
type NodeNoDeprecatedApi =
	| []
	| [
			{
				version?: string
				ignoreModuleItems?: (
					| '_linklist'
					| '_stream_wrap'
					| 'async_hooks.currentId'
					| 'async_hooks.triggerId'
					| 'buffer.Buffer()'
					| 'new buffer.Buffer()'
					| 'buffer.SlowBuffer'
					| 'constants'
					| 'crypto._toBuf'
					| 'crypto.Credentials'
					| 'crypto.DEFAULT_ENCODING'
					| 'crypto.createCipher'
					| 'crypto.createCredentials'
					| 'crypto.createDecipher'
					| 'crypto.fips'
					| 'crypto.prng'
					| 'crypto.pseudoRandomBytes'
					| 'crypto.rng'
					| 'domain'
					| 'events.EventEmitter.listenerCount'
					| 'events.listenerCount'
					| 'freelist'
					| 'fs.SyncWriteStream'
					| 'fs.exists'
					| 'fs.lchmod'
					| 'fs.lchmodSync'
					| 'http.createClient'
					| 'module.Module.createRequireFromPath'
					| 'module.Module.requireRepl'
					| 'module.Module._debug'
					| 'module.createRequireFromPath'
					| 'module.requireRepl'
					| 'module._debug'
					| 'net._setSimultaneousAccepts'
					| 'os.getNetworkInterfaces'
					| 'os.tmpDir'
					| 'path._makeLong'
					| 'process.EventEmitter'
					| 'process.assert'
					| 'process.binding'
					| 'process.env.NODE_REPL_HISTORY_FILE'
					| 'process.report.triggerReport'
					| 'punycode'
					| 'readline.codePointAt'
					| 'readline.getStringWidth'
					| 'readline.isFullWidthCodePoint'
					| 'readline.stripVTControlCharacters'
					| 'repl.REPLServer'
					| 'repl.Recoverable'
					| 'repl.REPL_MODE_MAGIC'
					| 'repl.builtinModules'
					| 'safe-buffer.Buffer()'
					| 'new safe-buffer.Buffer()'
					| 'safe-buffer.SlowBuffer'
					| 'sys'
					| 'timers.enroll'
					| 'timers.unenroll'
					| 'tls.CleartextStream'
					| 'tls.CryptoStream'
					| 'tls.SecurePair'
					| 'tls.convertNPNProtocols'
					| 'tls.createSecurePair'
					| 'tls.parseCertString'
					| 'tty.setRawMode'
					| 'url.parse'
					| 'url.resolve'
					| 'util.debug'
					| 'util.error'
					| 'util.isArray'
					| 'util.isBoolean'
					| 'util.isBuffer'
					| 'util.isDate'
					| 'util.isError'
					| 'util.isFunction'
					| 'util.isNull'
					| 'util.isNullOrUndefined'
					| 'util.isNumber'
					| 'util.isObject'
					| 'util.isPrimitive'
					| 'util.isRegExp'
					| 'util.isString'
					| 'util.isSymbol'
					| 'util.isUndefined'
					| 'util.log'
					| 'util.print'
					| 'util.pump'
					| 'util.puts'
					| 'util._extend'
					| 'vm.runInDebugContext'
					| 'zlib.BrotliCompress()'
					| 'zlib.BrotliDecompress()'
					| 'zlib.Deflate()'
					| 'zlib.DeflateRaw()'
					| 'zlib.Gunzip()'
					| 'zlib.Gzip()'
					| 'zlib.Inflate()'
					| 'zlib.InflateRaw()'
					| 'zlib.Unzip()'
				)[]
				ignoreGlobalItems?: (
					| 'Buffer()'
					| 'new Buffer()'
					| 'COUNTER_NET_SERVER_CONNECTION'
					| 'COUNTER_NET_SERVER_CONNECTION_CLOSE'
					| 'COUNTER_HTTP_SERVER_REQUEST'
					| 'COUNTER_HTTP_SERVER_RESPONSE'
					| 'COUNTER_HTTP_CLIENT_REQUEST'
					| 'COUNTER_HTTP_CLIENT_RESPONSE'
					| 'GLOBAL'
					| 'Intl.v8BreakIterator'
					| 'require.extensions'
					| 'root'
					| 'process.EventEmitter'
					| 'process.assert'
					| 'process.binding'
					| 'process.env.NODE_REPL_HISTORY_FILE'
					| 'process.report.triggerReport'
				)[]
				ignoreIndirectDependencies?: boolean
			},
	  ]
// ----- node/no-extraneous-import -----
type NodeNoExtraneousImport =
	| []
	| [
			{
				allowModules?: string[]
				convertPath?:
					| {
							[k: string]: [string, string]
					  }
					| [
							{
								include: [string, ...string[]]
								exclude?: string[]

								replace: [string, string]
							},
							...{
								include: [string, ...string[]]
								exclude?: string[]

								replace: [string, string]
							}[],
					  ]
				resolvePaths?: string[]
				resolverConfig?: {
					[k: string]: unknown | undefined
				}
			},
	  ]
// ----- node/no-extraneous-require -----
type NodeNoExtraneousRequire =
	| []
	| [
			{
				allowModules?: string[]
				convertPath?:
					| {
							[k: string]: [string, string]
					  }
					| [
							{
								include: [string, ...string[]]
								exclude?: string[]

								replace: [string, string]
							},
							...{
								include: [string, ...string[]]
								exclude?: string[]

								replace: [string, string]
							}[],
					  ]
				resolvePaths?: string[]
				resolverConfig?: {
					[k: string]: unknown | undefined
				}
				tryExtensions?: string[]
			},
	  ]
// ----- node/no-hide-core-modules -----
type NodeNoHideCoreModules =
	| []
	| [
			{
				allow?: (
					| 'assert'
					| 'buffer'
					| 'child_process'
					| 'cluster'
					| 'console'
					| 'constants'
					| 'crypto'
					| 'dgram'
					| 'dns'
					| 'events'
					| 'fs'
					| 'http'
					| 'https'
					| 'module'
					| 'net'
					| 'os'
					| 'path'
					| 'querystring'
					| 'readline'
					| 'repl'
					| 'stream'
					| 'string_decoder'
					| 'timers'
					| 'tls'
					| 'tty'
					| 'url'
					| 'util'
					| 'vm'
					| 'zlib'
				)[]
				ignoreDirectDependencies?: boolean
				ignoreIndirectDependencies?: boolean
			},
	  ]
// ----- node/no-missing-import -----
type NodeNoMissingImport =
	| []
	| [
			{
				allowModules?: string[]
				resolvePaths?: string[]
				resolverConfig?: {
					[k: string]: unknown | undefined
				}
				tryExtensions?: string[]
				ignoreTypeImport?: boolean
				tsconfigPath?: string
				typescriptExtensionMap?:
					unknown[][] | ('react' | 'react-jsx' | 'react-jsxdev' | 'react-native' | 'preserve')
			},
	  ]
// ----- node/no-missing-require -----
type NodeNoMissingRequire =
	| []
	| [
			{
				allowModules?: string[]
				tryExtensions?: string[]
				resolvePaths?: string[]
				resolverConfig?: {
					[k: string]: unknown | undefined
				}
				typescriptExtensionMap?:
					unknown[][] | ('react' | 'react-jsx' | 'react-jsxdev' | 'react-native' | 'preserve')
				tsconfigPath?: string
			},
	  ]
// ----- node/no-mixed-requires -----
type NodeNoMixedRequires =
	| []
	| [
			| boolean
			| {
					grouping?: boolean
					allowCall?: boolean
			  },
	  ]
// ----- node/no-process-env -----
type NodeNoProcessEnv =
	| []
	| [
			{
				allowedVariables?: string[]
			},
	  ]
// ----- node/no-restricted-import -----
type NodeNoRestrictedImport =
	| []
	| [
			(
				| string
				| {
						name: string | string[]
						message?: string
				  }
			)[],
	  ]
// ----- node/no-restricted-require -----
type NodeNoRestrictedRequire =
	| []
	| [
			(
				| string
				| {
						name: string | string[]
						message?: string
				  }
			)[],
	  ]
// ----- node/no-sync -----
type NodeNoSync =
	| []
	| [
			{
				allowAtRootLevel?: boolean
				ignores?: (
					| string
					| {
							from?: 'file'
							path?: string
							name?: string[]
					  }
					| {
							from?: 'lib'
							name?: string[]
					  }
					| {
							from?: 'package'
							package?: string
							name?: string[]
					  }
				)[]
			},
	  ]
// ----- node/no-top-level-await -----
type NodeNoTopLevelAwait =
	| []
	| [
			{
				ignoreBin?: boolean
				convertPath?:
					| {
							[k: string]: [string, string]
					  }
					| [
							{
								include: [string, ...string[]]
								exclude?: string[]

								replace: [string, string]
							},
							...{
								include: [string, ...string[]]
								exclude?: string[]

								replace: [string, string]
							}[],
					  ]
			},
	  ]
// ----- node/no-unpublished-bin -----
type NodeNoUnpublishedBin =
	| []
	| [
			{
				convertPath?:
					| {
							[k: string]: [string, string]
					  }
					| [
							{
								include: [string, ...string[]]
								exclude?: string[]

								replace: [string, string]
							},
							...{
								include: [string, ...string[]]
								exclude?: string[]

								replace: [string, string]
							}[],
					  ]
			},
	  ]
// ----- node/no-unpublished-import -----
type NodeNoUnpublishedImport =
	| []
	| [
			{
				allowModules?: string[]
				convertPath?:
					| {
							[k: string]: [string, string]
					  }
					| [
							{
								include: [string, ...string[]]
								exclude?: string[]

								replace: [string, string]
							},
							...{
								include: [string, ...string[]]
								exclude?: string[]

								replace: [string, string]
							}[],
					  ]
				resolvePaths?: string[]
				resolverConfig?: {
					[k: string]: unknown | undefined
				}
				tryExtensions?: string[]
				ignoreTypeImport?: boolean
				ignorePrivate?: boolean
			},
	  ]
// ----- node/no-unpublished-require -----
type NodeNoUnpublishedRequire =
	| []
	| [
			{
				allowModules?: string[]
				convertPath?:
					| {
							[k: string]: [string, string]
					  }
					| [
							{
								include: [string, ...string[]]
								exclude?: string[]

								replace: [string, string]
							},
							...{
								include: [string, ...string[]]
								exclude?: string[]

								replace: [string, string]
							}[],
					  ]
				resolvePaths?: string[]
				resolverConfig?: {
					[k: string]: unknown | undefined
				}
				tryExtensions?: string[]
				ignorePrivate?: boolean
			},
	  ]
// ----- node/no-unsupported-features/es-builtins -----
type NodeNoUnsupportedFeaturesEsBuiltins =
	| []
	| [
			{
				version?: string
				ignores?: (
					| 'AggregateError'
					| 'Array'
					| 'Array.from'
					| 'Array.isArray'
					| 'Array.length'
					| 'Array.of'
					| 'Array.toLocaleString'
					| 'ArrayBuffer'
					| 'ArrayBuffer.isView'
					| 'Atomics'
					| 'Atomics.add'
					| 'Atomics.and'
					| 'Atomics.compareExchange'
					| 'Atomics.exchange'
					| 'Atomics.isLockFree'
					| 'Atomics.load'
					| 'Atomics.notify'
					| 'Atomics.or'
					| 'Atomics.store'
					| 'Atomics.sub'
					| 'Atomics.wait'
					| 'Atomics.waitAsync'
					| 'Atomics.xor'
					| 'BigInt'
					| 'BigInt.asIntN'
					| 'BigInt.asUintN'
					| 'BigInt64Array'
					| 'BigInt64Array.BYTES_PER_ELEMENT'
					| 'BigInt64Array.from'
					| 'BigInt64Array.name'
					| 'BigInt64Array.of'
					| 'BigUint64Array'
					| 'BigUint64Array.BYTES_PER_ELEMENT'
					| 'BigUint64Array.from'
					| 'BigUint64Array.name'
					| 'BigUint64Array.of'
					| 'Boolean'
					| 'DataView'
					| 'Date'
					| 'Date.UTC'
					| 'Date.now'
					| 'Date.parse'
					| 'Date.toLocaleDateString'
					| 'Date.toLocaleString'
					| 'Date.toLocaleTimeString'
					| 'Error'
					| 'Error.cause'
					| 'EvalError'
					| 'FinalizationRegistry'
					| 'Float32Array'
					| 'Float32Array.BYTES_PER_ELEMENT'
					| 'Float32Array.from'
					| 'Float32Array.name'
					| 'Float32Array.of'
					| 'Float64Array'
					| 'Float64Array.BYTES_PER_ELEMENT'
					| 'Float64Array.from'
					| 'Float64Array.name'
					| 'Float64Array.of'
					| 'Function'
					| 'Function.length'
					| 'Function.name'
					| 'Infinity'
					| 'Int16Array'
					| 'Int16Array.BYTES_PER_ELEMENT'
					| 'Int16Array.from'
					| 'Int16Array.name'
					| 'Int16Array.of'
					| 'Int32Array'
					| 'Int32Array.BYTES_PER_ELEMENT'
					| 'Int32Array.from'
					| 'Int32Array.name'
					| 'Int32Array.of'
					| 'Int8Array'
					| 'Int8Array.BYTES_PER_ELEMENT'
					| 'Int8Array.from'
					| 'Int8Array.name'
					| 'Int8Array.of'
					| 'Intl'
					| 'Intl.Collator'
					| 'Intl.DateTimeFormat'
					| 'Intl.DisplayNames'
					| 'Intl.ListFormat'
					| 'Intl.Locale'
					| 'Intl.NumberFormat'
					| 'Intl.PluralRules'
					| 'Intl.RelativeTimeFormat'
					| 'Intl.Segmenter'
					| 'Intl.Segments'
					| 'Intl.getCanonicalLocales'
					| 'Intl.supportedValuesOf'
					| 'JSON'
					| 'JSON.parse'
					| 'JSON.stringify'
					| 'Map'
					| 'Map.groupBy'
					| 'Math'
					| 'Math.E'
					| 'Math.LN10'
					| 'Math.LN2'
					| 'Math.LOG10E'
					| 'Math.LOG2E'
					| 'Math.PI'
					| 'Math.SQRT1_2'
					| 'Math.SQRT2'
					| 'Math.abs'
					| 'Math.acos'
					| 'Math.acosh'
					| 'Math.asin'
					| 'Math.asinh'
					| 'Math.atan'
					| 'Math.atan2'
					| 'Math.atanh'
					| 'Math.cbrt'
					| 'Math.ceil'
					| 'Math.clz32'
					| 'Math.cos'
					| 'Math.cosh'
					| 'Math.exp'
					| 'Math.expm1'
					| 'Math.floor'
					| 'Math.fround'
					| 'Math.hypot'
					| 'Math.imul'
					| 'Math.log'
					| 'Math.log10'
					| 'Math.log1p'
					| 'Math.log2'
					| 'Math.max'
					| 'Math.min'
					| 'Math.pow'
					| 'Math.random'
					| 'Math.round'
					| 'Math.sign'
					| 'Math.sin'
					| 'Math.sinh'
					| 'Math.sqrt'
					| 'Math.tan'
					| 'Math.tanh'
					| 'Math.trunc'
					| 'NaN'
					| 'Number.EPSILON'
					| 'Number.MAX_SAFE_INTEGER'
					| 'Number.MAX_VALUE'
					| 'Number.MIN_SAFE_INTEGER'
					| 'Number.MIN_VALUE'
					| 'Number.NEGATIVE_INFINITY'
					| 'Number.NaN'
					| 'Number.POSITIVE_INFINITY'
					| 'Number.isFinite'
					| 'Number.isInteger'
					| 'Number.isNaN'
					| 'Number.isSafeInteger'
					| 'Number.parseFloat'
					| 'Number.parseInt'
					| 'Number.toLocaleString'
					| 'Object.assign'
					| 'Object.create'
					| 'Object.defineGetter'
					| 'Object.defineProperties'
					| 'Object.defineProperty'
					| 'Object.defineSetter'
					| 'Object.entries'
					| 'Object.freeze'
					| 'Object.fromEntries'
					| 'Object.getOwnPropertyDescriptor'
					| 'Object.getOwnPropertyDescriptors'
					| 'Object.getOwnPropertyNames'
					| 'Object.getOwnPropertySymbols'
					| 'Object.getPrototypeOf'
					| 'Object.groupBy'
					| 'Object.hasOwn'
					| 'Object.is'
					| 'Object.isExtensible'
					| 'Object.isFrozen'
					| 'Object.isSealed'
					| 'Object.keys'
					| 'Object.lookupGetter'
					| 'Object.lookupSetter'
					| 'Object.preventExtensions'
					| 'Object.proto'
					| 'Object.seal'
					| 'Object.setPrototypeOf'
					| 'Object.values'
					| 'Promise'
					| 'Promise.all'
					| 'Promise.allSettled'
					| 'Promise.any'
					| 'Promise.race'
					| 'Promise.reject'
					| 'Promise.resolve'
					| 'Proxy'
					| 'Proxy.revocable'
					| 'RangeError'
					| 'ReferenceError'
					| 'Reflect'
					| 'Reflect.apply'
					| 'Reflect.construct'
					| 'Reflect.defineProperty'
					| 'Reflect.deleteProperty'
					| 'Reflect.get'
					| 'Reflect.getOwnPropertyDescriptor'
					| 'Reflect.getPrototypeOf'
					| 'Reflect.has'
					| 'Reflect.isExtensible'
					| 'Reflect.ownKeys'
					| 'Reflect.preventExtensions'
					| 'Reflect.set'
					| 'Reflect.setPrototypeOf'
					| 'RegExp'
					| 'RegExp.dotAll'
					| 'RegExp.hasIndices'
					| 'RegExp.input'
					| 'RegExp.lastIndex'
					| 'RegExp.lastMatch'
					| 'RegExp.lastParen'
					| 'RegExp.leftContext'
					| 'RegExp.n'
					| 'RegExp.rightContext'
					| 'Set'
					| 'SharedArrayBuffer'
					| 'String'
					| 'String.fromCharCode'
					| 'String.fromCodePoint'
					| 'String.length'
					| 'String.localeCompare'
					| 'String.raw'
					| 'String.toLocaleLowerCase'
					| 'String.toLocaleUpperCase'
					| 'Symbol'
					| 'Symbol.asyncIterator'
					| 'Symbol.for'
					| 'Symbol.hasInstance'
					| 'Symbol.isConcatSpreadable'
					| 'Symbol.iterator'
					| 'Symbol.keyFor'
					| 'Symbol.match'
					| 'Symbol.matchAll'
					| 'Symbol.replace'
					| 'Symbol.search'
					| 'Symbol.species'
					| 'Symbol.split'
					| 'Symbol.toPrimitive'
					| 'Symbol.toStringTag'
					| 'Symbol.unscopables'
					| 'SyntaxError'
					| 'TypeError'
					| 'URIError'
					| 'Uint16Array'
					| 'Uint16Array.BYTES_PER_ELEMENT'
					| 'Uint16Array.from'
					| 'Uint16Array.name'
					| 'Uint16Array.of'
					| 'Uint32Array'
					| 'Uint32Array.BYTES_PER_ELEMENT'
					| 'Uint32Array.from'
					| 'Uint32Array.name'
					| 'Uint32Array.of'
					| 'Uint8Array'
					| 'Uint8Array.BYTES_PER_ELEMENT'
					| 'Uint8Array.from'
					| 'Uint8Array.name'
					| 'Uint8Array.of'
					| 'Uint8ClampedArray'
					| 'Uint8ClampedArray.BYTES_PER_ELEMENT'
					| 'Uint8ClampedArray.from'
					| 'Uint8ClampedArray.name'
					| 'Uint8ClampedArray.of'
					| 'WeakMap'
					| 'WeakRef'
					| 'WeakSet'
					| 'decodeURI'
					| 'decodeURIComponent'
					| 'encodeURI'
					| 'encodeURIComponent'
					| 'escape'
					| 'eval'
					| 'globalThis'
					| 'isFinite'
					| 'isNaN'
					| 'parseFloat'
					| 'parseInt'
					| 'unescape'
				)[]
			},
	  ]
// ----- node/no-unsupported-features/es-syntax -----
type NodeNoUnsupportedFeaturesEsSyntax =
	| []
	| [
			{
				version?: string
				ignores?: (
					| 'no-accessor-properties'
					| 'accessor-properties'
					| 'accessorProperties'
					| 'no-arbitrary-module-namespace-names'
					| 'arbitrary-module-namespace-names'
					| 'arbitraryModuleNamespaceNames'
					| 'no-array-from'
					| 'array-from'
					| 'arrayFrom'
					| 'no-array-isarray'
					| 'array-isarray'
					| 'arrayIsarray'
					| 'no-array-of'
					| 'array-of'
					| 'arrayOf'
					| 'no-array-prototype-copywithin'
					| 'array-prototype-copywithin'
					| 'arrayPrototypeCopywithin'
					| 'no-array-prototype-entries'
					| 'array-prototype-entries'
					| 'arrayPrototypeEntries'
					| 'no-array-prototype-every'
					| 'array-prototype-every'
					| 'arrayPrototypeEvery'
					| 'no-array-prototype-fill'
					| 'array-prototype-fill'
					| 'arrayPrototypeFill'
					| 'no-array-prototype-filter'
					| 'array-prototype-filter'
					| 'arrayPrototypeFilter'
					| 'no-array-prototype-find'
					| 'array-prototype-find'
					| 'arrayPrototypeFind'
					| 'no-array-prototype-findindex'
					| 'array-prototype-findindex'
					| 'arrayPrototypeFindindex'
					| 'no-array-prototype-findlast-findlastindex'
					| 'array-prototype-findlast-findlastindex'
					| 'arrayPrototypeFindlastFindlastindex'
					| 'no-array-prototype-flat'
					| 'array-prototype-flat'
					| 'arrayPrototypeFlat'
					| 'no-array-prototype-foreach'
					| 'array-prototype-foreach'
					| 'arrayPrototypeForeach'
					| 'no-array-prototype-includes'
					| 'array-prototype-includes'
					| 'arrayPrototypeIncludes'
					| 'no-array-prototype-indexof'
					| 'array-prototype-indexof'
					| 'arrayPrototypeIndexof'
					| 'no-array-prototype-keys'
					| 'array-prototype-keys'
					| 'arrayPrototypeKeys'
					| 'no-array-prototype-lastindexof'
					| 'array-prototype-lastindexof'
					| 'arrayPrototypeLastindexof'
					| 'no-array-prototype-map'
					| 'array-prototype-map'
					| 'arrayPrototypeMap'
					| 'no-array-prototype-reduce'
					| 'array-prototype-reduce'
					| 'arrayPrototypeReduce'
					| 'no-array-prototype-reduceright'
					| 'array-prototype-reduceright'
					| 'arrayPrototypeReduceright'
					| 'no-array-prototype-some'
					| 'array-prototype-some'
					| 'arrayPrototypeSome'
					| 'no-array-prototype-toreversed'
					| 'array-prototype-toreversed'
					| 'arrayPrototypeToreversed'
					| 'no-array-prototype-tosorted'
					| 'array-prototype-tosorted'
					| 'arrayPrototypeTosorted'
					| 'no-array-prototype-tospliced'
					| 'array-prototype-tospliced'
					| 'arrayPrototypeTospliced'
					| 'no-array-prototype-values'
					| 'array-prototype-values'
					| 'arrayPrototypeValues'
					| 'no-array-prototype-with'
					| 'array-prototype-with'
					| 'arrayPrototypeWith'
					| 'no-array-string-prototype-at'
					| 'array-string-prototype-at'
					| 'arrayStringPrototypeAt'
					| 'no-arrow-functions'
					| 'arrow-functions'
					| 'arrowFunctions'
					| 'no-async-functions'
					| 'async-functions'
					| 'asyncFunctions'
					| 'no-async-iteration'
					| 'async-iteration'
					| 'asyncIteration'
					| 'no-atomics-waitasync'
					| 'atomics-waitasync'
					| 'atomicsWaitasync'
					| 'no-atomics'
					| 'atomics'
					| 'no-bigint'
					| 'bigint'
					| 'no-binary-numeric-literals'
					| 'binary-numeric-literals'
					| 'binaryNumericLiterals'
					| 'no-block-scoped-functions'
					| 'block-scoped-functions'
					| 'blockScopedFunctions'
					| 'no-block-scoped-variables'
					| 'block-scoped-variables'
					| 'blockScopedVariables'
					| 'no-class-fields'
					| 'class-fields'
					| 'classFields'
					| 'no-class-static-block'
					| 'class-static-block'
					| 'classStaticBlock'
					| 'no-classes'
					| 'classes'
					| 'no-computed-properties'
					| 'computed-properties'
					| 'computedProperties'
					| 'no-date-now'
					| 'date-now'
					| 'dateNow'
					| 'no-date-prototype-getyear-setyear'
					| 'date-prototype-getyear-setyear'
					| 'datePrototypeGetyearSetyear'
					| 'no-date-prototype-togmtstring'
					| 'date-prototype-togmtstring'
					| 'datePrototypeTogmtstring'
					| 'no-default-parameters'
					| 'default-parameters'
					| 'defaultParameters'
					| 'no-destructuring'
					| 'destructuring'
					| 'no-dynamic-import'
					| 'dynamic-import'
					| 'dynamicImport'
					| 'no-error-cause'
					| 'error-cause'
					| 'errorCause'
					| 'no-escape-unescape'
					| 'escape-unescape'
					| 'escapeUnescape'
					| 'no-exponential-operators'
					| 'exponential-operators'
					| 'exponentialOperators'
					| 'no-export-ns-from'
					| 'export-ns-from'
					| 'exportNsFrom'
					| 'no-for-of-loops'
					| 'for-of-loops'
					| 'forOfLoops'
					| 'no-function-declarations-in-if-statement-clauses-without-block'
					| 'function-declarations-in-if-statement-clauses-without-block'
					| 'functionDeclarationsInIfStatementClausesWithoutBlock'
					| 'no-function-prototype-bind'
					| 'function-prototype-bind'
					| 'functionPrototypeBind'
					| 'no-generators'
					| 'generators'
					| 'no-global-this'
					| 'global-this'
					| 'globalThis'
					| 'no-hashbang'
					| 'hashbang'
					| 'no-import-meta'
					| 'import-meta'
					| 'importMeta'
					| 'no-initializers-in-for-in'
					| 'initializers-in-for-in'
					| 'initializersInForIn'
					| 'no-intl-datetimeformat-prototype-formatrange'
					| 'intl-datetimeformat-prototype-formatrange'
					| 'intlDatetimeformatPrototypeFormatrange'
					| 'no-intl-datetimeformat-prototype-formattoparts'
					| 'intl-datetimeformat-prototype-formattoparts'
					| 'intlDatetimeformatPrototypeFormattoparts'
					| 'no-intl-displaynames'
					| 'intl-displaynames'
					| 'intlDisplaynames'
					| 'no-intl-getcanonicallocales'
					| 'intl-getcanonicallocales'
					| 'intlGetcanonicallocales'
					| 'no-intl-listformat'
					| 'intl-listformat'
					| 'intlListformat'
					| 'no-intl-locale'
					| 'intl-locale'
					| 'intlLocale'
					| 'no-intl-numberformat-prototype-formatrange'
					| 'intl-numberformat-prototype-formatrange'
					| 'intlNumberformatPrototypeFormatrange'
					| 'no-intl-numberformat-prototype-formatrangetoparts'
					| 'intl-numberformat-prototype-formatrangetoparts'
					| 'intlNumberformatPrototypeFormatrangetoparts'
					| 'no-intl-numberformat-prototype-formattoparts'
					| 'intl-numberformat-prototype-formattoparts'
					| 'intlNumberformatPrototypeFormattoparts'
					| 'no-intl-pluralrules-prototype-selectrange'
					| 'intl-pluralrules-prototype-selectrange'
					| 'intlPluralrulesPrototypeSelectrange'
					| 'no-intl-pluralrules'
					| 'intl-pluralrules'
					| 'intlPluralrules'
					| 'no-intl-relativetimeformat'
					| 'intl-relativetimeformat'
					| 'intlRelativetimeformat'
					| 'no-intl-segmenter'
					| 'intl-segmenter'
					| 'intlSegmenter'
					| 'no-intl-supportedvaluesof'
					| 'intl-supportedvaluesof'
					| 'intlSupportedvaluesof'
					| 'no-json-superset'
					| 'json-superset'
					| 'jsonSuperset'
					| 'no-json'
					| 'json'
					| 'no-keyword-properties'
					| 'keyword-properties'
					| 'keywordProperties'
					| 'no-labelled-function-declarations'
					| 'labelled-function-declarations'
					| 'labelledFunctionDeclarations'
					| 'no-legacy-object-prototype-accessor-methods'
					| 'legacy-object-prototype-accessor-methods'
					| 'legacyObjectPrototypeAccessorMethods'
					| 'no-logical-assignment-operators'
					| 'logical-assignment-operators'
					| 'logicalAssignmentOperators'
					| 'no-malformed-template-literals'
					| 'malformed-template-literals'
					| 'malformedTemplateLiterals'
					| 'no-map'
					| 'map'
					| 'no-math-acosh'
					| 'math-acosh'
					| 'mathAcosh'
					| 'no-math-asinh'
					| 'math-asinh'
					| 'mathAsinh'
					| 'no-math-atanh'
					| 'math-atanh'
					| 'mathAtanh'
					| 'no-math-cbrt'
					| 'math-cbrt'
					| 'mathCbrt'
					| 'no-math-clz32'
					| 'math-clz32'
					| 'mathClz32'
					| 'no-math-cosh'
					| 'math-cosh'
					| 'mathCosh'
					| 'no-math-expm1'
					| 'math-expm1'
					| 'mathExpm1'
					| 'no-math-fround'
					| 'math-fround'
					| 'mathFround'
					| 'no-math-hypot'
					| 'math-hypot'
					| 'mathHypot'
					| 'no-math-imul'
					| 'math-imul'
					| 'mathImul'
					| 'no-math-log10'
					| 'math-log10'
					| 'mathLog10'
					| 'no-math-log1p'
					| 'math-log1p'
					| 'mathLog1p'
					| 'no-math-log2'
					| 'math-log2'
					| 'mathLog2'
					| 'no-math-sign'
					| 'math-sign'
					| 'mathSign'
					| 'no-math-sinh'
					| 'math-sinh'
					| 'mathSinh'
					| 'no-math-tanh'
					| 'math-tanh'
					| 'mathTanh'
					| 'no-math-trunc'
					| 'math-trunc'
					| 'mathTrunc'
					| 'no-modules'
					| 'modules'
					| 'no-new-target'
					| 'new-target'
					| 'newTarget'
					| 'new.target'
					| 'no-nullish-coalescing-operators'
					| 'nullish-coalescing-operators'
					| 'nullishCoalescingOperators'
					| 'no-number-epsilon'
					| 'number-epsilon'
					| 'numberEpsilon'
					| 'no-number-isfinite'
					| 'number-isfinite'
					| 'numberIsfinite'
					| 'no-number-isinteger'
					| 'number-isinteger'
					| 'numberIsinteger'
					| 'no-number-isnan'
					| 'number-isnan'
					| 'numberIsnan'
					| 'no-number-issafeinteger'
					| 'number-issafeinteger'
					| 'numberIssafeinteger'
					| 'no-number-maxsafeinteger'
					| 'number-maxsafeinteger'
					| 'numberMaxsafeinteger'
					| 'no-number-minsafeinteger'
					| 'number-minsafeinteger'
					| 'numberMinsafeinteger'
					| 'no-number-parsefloat'
					| 'number-parsefloat'
					| 'numberParsefloat'
					| 'no-number-parseint'
					| 'number-parseint'
					| 'numberParseint'
					| 'no-numeric-separators'
					| 'numeric-separators'
					| 'numericSeparators'
					| 'no-object-assign'
					| 'object-assign'
					| 'objectAssign'
					| 'no-object-create'
					| 'object-create'
					| 'objectCreate'
					| 'no-object-defineproperties'
					| 'object-defineproperties'
					| 'objectDefineproperties'
					| 'no-object-defineproperty'
					| 'object-defineproperty'
					| 'objectDefineproperty'
					| 'no-object-entries'
					| 'object-entries'
					| 'objectEntries'
					| 'no-object-freeze'
					| 'object-freeze'
					| 'objectFreeze'
					| 'no-object-fromentries'
					| 'object-fromentries'
					| 'objectFromentries'
					| 'no-object-getownpropertydescriptor'
					| 'object-getownpropertydescriptor'
					| 'objectGetownpropertydescriptor'
					| 'no-object-getownpropertydescriptors'
					| 'object-getownpropertydescriptors'
					| 'objectGetownpropertydescriptors'
					| 'no-object-getownpropertynames'
					| 'object-getownpropertynames'
					| 'objectGetownpropertynames'
					| 'no-object-getownpropertysymbols'
					| 'object-getownpropertysymbols'
					| 'objectGetownpropertysymbols'
					| 'no-object-getprototypeof'
					| 'object-getprototypeof'
					| 'objectGetprototypeof'
					| 'no-object-hasown'
					| 'object-hasown'
					| 'objectHasown'
					| 'no-object-is'
					| 'object-is'
					| 'objectIs'
					| 'no-object-isextensible'
					| 'object-isextensible'
					| 'objectIsextensible'
					| 'no-object-isfrozen'
					| 'object-isfrozen'
					| 'objectIsfrozen'
					| 'no-object-issealed'
					| 'object-issealed'
					| 'objectIssealed'
					| 'no-object-keys'
					| 'object-keys'
					| 'objectKeys'
					| 'no-object-map-groupby'
					| 'object-map-groupby'
					| 'objectMapGroupby'
					| 'no-object-preventextensions'
					| 'object-preventextensions'
					| 'objectPreventextensions'
					| 'no-object-seal'
					| 'object-seal'
					| 'objectSeal'
					| 'no-object-setprototypeof'
					| 'object-setprototypeof'
					| 'objectSetprototypeof'
					| 'no-object-super-properties'
					| 'object-super-properties'
					| 'objectSuperProperties'
					| 'no-object-values'
					| 'object-values'
					| 'objectValues'
					| 'no-octal-numeric-literals'
					| 'octal-numeric-literals'
					| 'octalNumericLiterals'
					| 'no-optional-catch-binding'
					| 'optional-catch-binding'
					| 'optionalCatchBinding'
					| 'no-optional-chaining'
					| 'optional-chaining'
					| 'optionalChaining'
					| 'no-private-in'
					| 'private-in'
					| 'privateIn'
					| 'no-promise-all-settled'
					| 'promise-all-settled'
					| 'promiseAllSettled'
					| 'no-promise-any'
					| 'promise-any'
					| 'promiseAny'
					| 'no-promise-prototype-finally'
					| 'promise-prototype-finally'
					| 'promisePrototypeFinally'
					| 'no-promise-withresolvers'
					| 'promise-withresolvers'
					| 'promiseWithresolvers'
					| 'no-promise'
					| 'promise'
					| 'no-property-shorthands'
					| 'property-shorthands'
					| 'propertyShorthands'
					| 'no-proxy'
					| 'proxy'
					| 'no-reflect'
					| 'reflect'
					| 'no-regexp-d-flag'
					| 'regexp-d-flag'
					| 'regexpDFlag'
					| 'no-regexp-lookbehind-assertions'
					| 'regexp-lookbehind-assertions'
					| 'regexpLookbehindAssertions'
					| 'regexpLookbehind'
					| 'no-regexp-named-capture-groups'
					| 'regexp-named-capture-groups'
					| 'regexpNamedCaptureGroups'
					| 'no-regexp-prototype-compile'
					| 'regexp-prototype-compile'
					| 'regexpPrototypeCompile'
					| 'no-regexp-prototype-flags'
					| 'regexp-prototype-flags'
					| 'regexpPrototypeFlags'
					| 'no-regexp-s-flag'
					| 'regexp-s-flag'
					| 'regexpSFlag'
					| 'regexpS'
					| 'no-regexp-u-flag'
					| 'regexp-u-flag'
					| 'regexpUFlag'
					| 'regexpU'
					| 'no-regexp-unicode-property-escapes-2019'
					| 'regexp-unicode-property-escapes-2019'
					| 'regexpUnicodePropertyEscapes2019'
					| 'no-regexp-unicode-property-escapes-2020'
					| 'regexp-unicode-property-escapes-2020'
					| 'regexpUnicodePropertyEscapes2020'
					| 'no-regexp-unicode-property-escapes-2021'
					| 'regexp-unicode-property-escapes-2021'
					| 'regexpUnicodePropertyEscapes2021'
					| 'no-regexp-unicode-property-escapes-2022'
					| 'regexp-unicode-property-escapes-2022'
					| 'regexpUnicodePropertyEscapes2022'
					| 'no-regexp-unicode-property-escapes-2023'
					| 'regexp-unicode-property-escapes-2023'
					| 'regexpUnicodePropertyEscapes2023'
					| 'no-regexp-unicode-property-escapes'
					| 'regexp-unicode-property-escapes'
					| 'regexpUnicodePropertyEscapes'
					| 'regexpUnicodeProperties'
					| 'no-regexp-v-flag'
					| 'regexp-v-flag'
					| 'regexpVFlag'
					| 'no-regexp-y-flag'
					| 'regexp-y-flag'
					| 'regexpYFlag'
					| 'regexpY'
					| 'no-resizable-and-growable-arraybuffers'
					| 'resizable-and-growable-arraybuffers'
					| 'resizableAndGrowableArraybuffers'
					| 'no-rest-parameters'
					| 'rest-parameters'
					| 'restParameters'
					| 'no-rest-spread-properties'
					| 'rest-spread-properties'
					| 'restSpreadProperties'
					| 'no-set'
					| 'set'
					| 'no-shadow-catch-param'
					| 'shadow-catch-param'
					| 'shadowCatchParam'
					| 'no-shared-array-buffer'
					| 'shared-array-buffer'
					| 'sharedArrayBuffer'
					| 'no-spread-elements'
					| 'spread-elements'
					| 'spreadElements'
					| 'no-string-create-html-methods'
					| 'string-create-html-methods'
					| 'stringCreateHtmlMethods'
					| 'no-string-fromcodepoint'
					| 'string-fromcodepoint'
					| 'stringFromcodepoint'
					| 'no-string-prototype-codepointat'
					| 'string-prototype-codepointat'
					| 'stringPrototypeCodepointat'
					| 'no-string-prototype-endswith'
					| 'string-prototype-endswith'
					| 'stringPrototypeEndswith'
					| 'no-string-prototype-includes'
					| 'string-prototype-includes'
					| 'stringPrototypeIncludes'
					| 'no-string-prototype-iswellformed-towellformed'
					| 'string-prototype-iswellformed-towellformed'
					| 'stringPrototypeIswellformedTowellformed'
					| 'no-string-prototype-matchall'
					| 'string-prototype-matchall'
					| 'stringPrototypeMatchall'
					| 'no-string-prototype-normalize'
					| 'string-prototype-normalize'
					| 'stringPrototypeNormalize'
					| 'no-string-prototype-padstart-padend'
					| 'string-prototype-padstart-padend'
					| 'stringPrototypePadstartPadend'
					| 'no-string-prototype-repeat'
					| 'string-prototype-repeat'
					| 'stringPrototypeRepeat'
					| 'no-string-prototype-replaceall'
					| 'string-prototype-replaceall'
					| 'stringPrototypeReplaceall'
					| 'no-string-prototype-startswith'
					| 'string-prototype-startswith'
					| 'stringPrototypeStartswith'
					| 'no-string-prototype-substr'
					| 'string-prototype-substr'
					| 'stringPrototypeSubstr'
					| 'no-string-prototype-trim'
					| 'string-prototype-trim'
					| 'stringPrototypeTrim'
					| 'no-string-prototype-trimleft-trimright'
					| 'string-prototype-trimleft-trimright'
					| 'stringPrototypeTrimleftTrimright'
					| 'no-string-prototype-trimstart-trimend'
					| 'string-prototype-trimstart-trimend'
					| 'stringPrototypeTrimstartTrimend'
					| 'no-string-raw'
					| 'string-raw'
					| 'stringRaw'
					| 'no-subclassing-builtins'
					| 'subclassing-builtins'
					| 'subclassingBuiltins'
					| 'no-symbol-prototype-description'
					| 'symbol-prototype-description'
					| 'symbolPrototypeDescription'
					| 'no-symbol'
					| 'symbol'
					| 'no-template-literals'
					| 'template-literals'
					| 'templateLiterals'
					| 'no-top-level-await'
					| 'top-level-await'
					| 'topLevelAwait'
					| 'no-trailing-commas'
					| 'trailing-commas'
					| 'trailingCommas'
					| 'no-trailing-function-commas'
					| 'trailing-function-commas'
					| 'trailingFunctionCommas'
					| 'trailingCommasInFunctions'
					| 'no-typed-arrays'
					| 'typed-arrays'
					| 'typedArrays'
					| 'no-unicode-codepoint-escapes'
					| 'unicode-codepoint-escapes'
					| 'unicodeCodepointEscapes'
					| 'unicodeCodePointEscapes'
					| 'no-weak-map'
					| 'weak-map'
					| 'weakMap'
					| 'no-weak-set'
					| 'weak-set'
					| 'weakSet'
					| 'no-weakrefs'
					| 'weakrefs'
				)[]
			},
	  ]
// ----- node/no-unsupported-features/node-builtins -----
type NodeNoUnsupportedFeaturesNodeBuiltins =
	| []
	| [
			{
				version?: string
				allowExperimental?: boolean
				allowUnflagged?: boolean
				ignores?: (
					| '__filename'
					| '__dirname'
					| 'require'
					| 'require.cache'
					| 'require.extensions'
					| 'require.main'
					| 'require.resolve'
					| 'require.resolve.paths'
					| 'module'
					| 'module.children'
					| 'module.exports'
					| 'module.filename'
					| 'module.id'
					| 'module.isPreloading'
					| 'module.loaded'
					| 'module.parent'
					| 'module.path'
					| 'module.paths'
					| 'module.require'
					| 'exports'
					| 'AbortController'
					| 'AbortSignal'
					| 'AbortSignal.abort'
					| 'AbortSignal.timeout'
					| 'AbortSignal.any'
					| 'DOMException'
					| 'QuotaExceededError'
					| 'FormData'
					| 'Headers'
					| 'MessageEvent'
					| 'Navigator'
					| 'Request'
					| 'Response'
					| 'WebAssembly'
					| 'Worker'
					| 'WebSocket'
					| 'fetch'
					| 'global'
					| 'queueMicrotask'
					| 'navigator'
					| 'navigator.hardwareConcurrency'
					| 'navigator.language'
					| 'navigator.languages'
					| 'navigator.locks'
					| 'navigator.locks.request'
					| 'navigator.locks.query'
					| 'navigator.platform'
					| 'navigator.userAgent'
					| 'structuredClone'
					| 'localStorage'
					| 'sessionStorage'
					| 'Storage'
					| 'Blob'
					| 'new Buffer()'
					| 'Buffer'
					| 'Buffer.alloc'
					| 'Buffer.allocUnsafe'
					| 'Buffer.allocUnsafeSlow'
					| 'Buffer.byteLength'
					| 'Buffer.compare'
					| 'Buffer.concat'
					| 'Buffer.copyBytesFrom'
					| 'Buffer.from'
					| 'Buffer.isBuffer'
					| 'Buffer.isEncoding'
					| 'Buffer.stringLength'
					| 'File'
					| 'atob'
					| 'btoa'
					| 'console'
					| 'console.profile'
					| 'console.profileEnd'
					| 'console.timeStamp'
					| 'console.Console'
					| 'console.assert'
					| 'console.clear'
					| 'console.count'
					| 'console.countReset'
					| 'console.debug'
					| 'console.dir'
					| 'console.dirxml'
					| 'console.error'
					| 'console.group'
					| 'console.groupCollapsed'
					| 'console.groupEnd'
					| 'console.info'
					| 'console.log'
					| 'console.table'
					| 'console.time'
					| 'console.timeEnd'
					| 'console.timeLog'
					| 'console.trace'
					| 'console.warn'
					| 'crypto'
					| 'crypto.subtle'
					| 'crypto.subtle.decapsulateBits'
					| 'crypto.subtle.decapsulateKey'
					| 'crypto.subtle.decrypt'
					| 'crypto.subtle.deriveBits'
					| 'crypto.subtle.deriveKey'
					| 'crypto.subtle.digest'
					| 'crypto.subtle.encapsulateBits'
					| 'crypto.subtle.encapsulateKey'
					| 'crypto.subtle.encrypt'
					| 'crypto.subtle.exportKey'
					| 'crypto.subtle.generateKey'
					| 'crypto.subtle.getPublicKey'
					| 'crypto.subtle.importKey'
					| 'crypto.subtle.sign'
					| 'crypto.subtle.unwrapKey'
					| 'crypto.subtle.verify'
					| 'crypto.subtle.wrapKey'
					| 'crypto.getRandomValues'
					| 'crypto.randomUUID'
					| 'Crypto'
					| 'CryptoKey'
					| 'SubtleCrypto'
					| 'SubtleCrypto.supports'
					| 'CloseEvent'
					| 'CustomEvent'
					| 'ErrorEvent'
					| 'Event'
					| 'EventSource'
					| 'EventTarget'
					| 'PerformanceEntry'
					| 'PerformanceMark'
					| 'PerformanceMeasure'
					| 'PerformanceObserver'
					| 'PerformanceObserverEntryList'
					| 'PerformanceResourceTiming'
					| 'performance'
					| 'performance.clearMarks'
					| 'performance.clearMeasures'
					| 'performance.clearResourceTimings'
					| 'performance.eventLoopUtilization'
					| 'performance.getEntries'
					| 'performance.getEntriesByName'
					| 'performance.getEntriesByType'
					| 'performance.mark'
					| 'performance.markResourceTiming'
					| 'performance.measure'
					| 'performance.nodeTiming'
					| 'performance.nodeTiming.bootstrapComplete'
					| 'performance.nodeTiming.environment'
					| 'performance.nodeTiming.idleTime'
					| 'performance.nodeTiming.loopExit'
					| 'performance.nodeTiming.loopStart'
					| 'performance.nodeTiming.nodeStart'
					| 'performance.nodeTiming.uvMetricsInfo'
					| 'performance.nodeTiming.v8Start'
					| 'performance.now'
					| 'performance.onresourcetimingbufferfull'
					| 'performance.setResourceTimingBufferSize'
					| 'performance.timeOrigin'
					| 'performance.timerify'
					| 'performance.toJSON'
					| 'process'
					| 'process.allowedNodeEnvironmentFlags'
					| 'process.availableMemory'
					| 'process.arch'
					| 'process.argv'
					| 'process.argv0'
					| 'process.channel'
					| 'process.config'
					| 'process.connected'
					| 'process.debugPort'
					| 'process.env'
					| 'process.execArgv'
					| 'process.execPath'
					| 'process.execve'
					| 'process.exitCode'
					| 'process.features.cached_builtins'
					| 'process.features.debug'
					| 'process.features.inspector'
					| 'process.features.ipv6'
					| 'process.features.require_module'
					| 'process.features.tls'
					| 'process.features.tls_alpn'
					| 'process.features.tls_ocsp'
					| 'process.features.tls_sni'
					| 'process.features.typescript'
					| 'process.features.uv'
					| 'process.finalization.register'
					| 'process.finalization.registerBeforeExit'
					| 'process.finalization.unregister'
					| 'process.getBuiltinModule'
					| 'process.mainModule'
					| 'process.noDeprecation'
					| 'process.permission'
					| 'process.permission.drop'
					| 'process.pid'
					| 'process.platform'
					| 'process.ppid'
					| 'process.ref'
					| 'process.release'
					| 'process.report'
					| 'process.report.excludeEnv'
					| 'process.sourceMapsEnabled'
					| 'process.stdin'
					| 'process.stdin.isRaw'
					| 'process.stdin.isTTY'
					| 'process.stdin.setRawMode'
					| 'process.stdout'
					| 'process.stdout.clearLine'
					| 'process.stdout.clearScreenDown'
					| 'process.stdout.columns'
					| 'process.stdout.cursorTo'
					| 'process.stdout.getColorDepth'
					| 'process.stdout.getWindowSize'
					| 'process.stdout.hasColors'
					| 'process.stdout.isTTY'
					| 'process.stdout.moveCursor'
					| 'process.stdout.rows'
					| 'process.stderr'
					| 'process.stderr.clearLine'
					| 'process.stderr.clearScreenDown'
					| 'process.stderr.columns'
					| 'process.stderr.cursorTo'
					| 'process.stderr.getColorDepth'
					| 'process.stderr.getWindowSize'
					| 'process.stderr.hasColors'
					| 'process.stderr.isTTY'
					| 'process.stderr.moveCursor'
					| 'process.stderr.rows'
					| 'process.threadCpuUsage'
					| 'process.throwDeprecation'
					| 'process.title'
					| 'process.traceDeprecation'
					| 'process.version'
					| 'process.versions'
					| 'process.abort'
					| 'process.addUncaughtExceptionCaptureCallback'
					| 'process.chdir'
					| 'process.constrainedMemory'
					| 'process.cpuUsage'
					| 'process.cwd'
					| 'process.disconnect'
					| 'process.dlopen'
					| 'process.emitWarning'
					| 'process.exit'
					| 'process.getActiveResourcesInfo'
					| 'process.getegid'
					| 'process.geteuid'
					| 'process.getgid'
					| 'process.getgroups'
					| 'process.getuid'
					| 'process.hasUncaughtExceptionCaptureCallback'
					| 'process.hrtime'
					| 'process.hrtime.bigint'
					| 'process.initgroups'
					| 'process.kill'
					| 'process.loadEnvFile'
					| 'process.memoryUsage'
					| 'process.rss'
					| 'process.nextTick'
					| 'process.resourceUsage'
					| 'process.send'
					| 'process.setegid'
					| 'process.seteuid'
					| 'process.setgid'
					| 'process.setgroups'
					| 'process.setuid'
					| 'process.setSourceMapsEnabled'
					| 'process.setUncaughtExceptionCaptureCallback'
					| 'process.umask'
					| 'process.unref'
					| 'process.uptime'
					| 'ReadableStream'
					| 'ReadableStream.from'
					| 'ReadableStreamDefaultReader'
					| 'ReadableStreamBYOBReader'
					| 'ReadableStreamDefaultController'
					| 'ReadableByteStreamController'
					| 'ReadableStreamBYOBRequest'
					| 'WritableStream'
					| 'WritableStreamDefaultWriter'
					| 'WritableStreamDefaultController'
					| 'TransformStream'
					| 'TransformStreamDefaultController'
					| 'ByteLengthQueuingStrategy'
					| 'CountQueuingStrategy'
					| 'TextEncoderStream'
					| 'TextDecoderStream'
					| 'CompressionStream'
					| 'DecompressionStream'
					| 'setInterval'
					| 'clearInterval'
					| 'setTimeout'
					| 'clearTimeout'
					| 'setImmediate'
					| 'clearImmediate'
					| 'URL'
					| 'URL.canParse'
					| 'URL.createObjectURL'
					| 'URL.revokeObjectURL'
					| 'URLSearchParams'
					| 'TextDecoder'
					| 'TextEncoder'
					| 'BroadcastChannel'
					| 'MessageChannel'
					| 'MessagePort'
					| 'assert'
					| 'assert.Assert'
					| 'assert.assert'
					| 'assert.deepEqual'
					| 'assert.deepStrictEqual'
					| 'assert.doesNotMatch'
					| 'assert.doesNotReject'
					| 'assert.doesNotThrow'
					| 'assert.equal'
					| 'assert.fail'
					| 'assert.ifError'
					| 'assert.match'
					| 'assert.notDeepEqual'
					| 'assert.notDeepStrictEqual'
					| 'assert.notEqual'
					| 'assert.notStrictEqual'
					| 'assert.ok'
					| 'assert.partialDeepStrictEqual'
					| 'assert.rejects'
					| 'assert.strictEqual'
					| 'assert.throws'
					| 'assert.CallTracker'
					| 'assert.strict'
					| 'assert.strict.Assert'
					| 'assert.strict.assert'
					| 'assert.strict.deepEqual'
					| 'assert.strict.deepStrictEqual'
					| 'assert.strict.doesNotMatch'
					| 'assert.strict.doesNotReject'
					| 'assert.strict.doesNotThrow'
					| 'assert.strict.equal'
					| 'assert.strict.fail'
					| 'assert.strict.ifError'
					| 'assert.strict.match'
					| 'assert.strict.notDeepEqual'
					| 'assert.strict.notDeepStrictEqual'
					| 'assert.strict.notEqual'
					| 'assert.strict.notStrictEqual'
					| 'assert.strict.ok'
					| 'assert.strict.partialDeepStrictEqual'
					| 'assert.strict.rejects'
					| 'assert.strict.strictEqual'
					| 'assert.strict.throws'
					| 'assert.strict.CallTracker'
					| 'assert/strict'
					| 'assert/strict.Assert'
					| 'assert/strict.assert'
					| 'assert/strict.deepEqual'
					| 'assert/strict.deepStrictEqual'
					| 'assert/strict.doesNotMatch'
					| 'assert/strict.doesNotReject'
					| 'assert/strict.doesNotThrow'
					| 'assert/strict.equal'
					| 'assert/strict.fail'
					| 'assert/strict.ifError'
					| 'assert/strict.match'
					| 'assert/strict.notDeepEqual'
					| 'assert/strict.notDeepStrictEqual'
					| 'assert/strict.notEqual'
					| 'assert/strict.notStrictEqual'
					| 'assert/strict.ok'
					| 'assert/strict.partialDeepStrictEqual'
					| 'assert/strict.rejects'
					| 'assert/strict.strictEqual'
					| 'assert/strict.throws'
					| 'assert/strict.CallTracker'
					| 'async_hooks'
					| 'async_hooks.createHook'
					| 'async_hooks.executionAsyncResource'
					| 'async_hooks.executionAsyncId'
					| 'async_hooks.triggerAsyncId'
					| 'async_hooks.AsyncLocalStorage'
					| 'async_hooks.AsyncLocalStorage.bind'
					| 'async_hooks.AsyncLocalStorage.snapshot'
					| 'async_hooks.AsyncResource'
					| 'async_hooks.AsyncResource.bind'
					| 'bench'
					| 'bench.after'
					| 'bench.afterEach'
					| 'bench.before'
					| 'bench.beforeEach'
					| 'bench.bench'
					| 'bench.bench.only'
					| 'bench.bench.skip'
					| 'bench.createRunner'
					| 'bench.describe'
					| 'bench.only'
					| 'bench.run'
					| 'bench.runFile'
					| 'bench.skip'
					| 'bench.suite'
					| 'bench/reporters'
					| 'bench/reporters.json'
					| 'bench/reporters.spec'
					| 'buffer'
					| 'buffer.constants'
					| 'buffer.INSPECT_MAX_BYTES'
					| 'buffer.kMaxLength'
					| 'buffer.kStringMaxLength'
					| 'buffer.atob'
					| 'buffer.btoa'
					| 'buffer.isAscii'
					| 'buffer.isLatin1'
					| 'buffer.isUtf8'
					| 'buffer.resolveObjectURL'
					| 'buffer.transcode'
					| 'buffer.SlowBuffer'
					| 'buffer.Blob'
					| 'new buffer.Buffer()'
					| 'buffer.Buffer'
					| 'buffer.Buffer.alloc'
					| 'buffer.Buffer.allocUnsafe'
					| 'buffer.Buffer.allocUnsafeSlow'
					| 'buffer.Buffer.byteLength'
					| 'buffer.Buffer.compare'
					| 'buffer.Buffer.concat'
					| 'buffer.Buffer.copyBytesFrom'
					| 'buffer.Buffer.from'
					| 'buffer.Buffer.isBuffer'
					| 'buffer.Buffer.isEncoding'
					| 'buffer.Buffer.stringLength'
					| 'buffer.File'
					| 'child_process'
					| 'child_process.exec'
					| 'child_process.execFile'
					| 'child_process.fork'
					| 'child_process.spawn'
					| 'child_process.execFileSync'
					| 'child_process.execSync'
					| 'child_process.spawnSync'
					| 'child_process.ChildProcess'
					| 'cluster'
					| 'cluster.isMaster'
					| 'cluster.isPrimary'
					| 'cluster.isWorker'
					| 'cluster.schedulingPolicy'
					| 'cluster.settings'
					| 'cluster.worker'
					| 'cluster.workers'
					| 'cluster.disconnect'
					| 'cluster.fork'
					| 'cluster.setupMaster'
					| 'cluster.setupPrimary'
					| 'cluster.Worker'
					| 'crypto.constants'
					| 'crypto.fips'
					| 'crypto.webcrypto'
					| 'crypto.webcrypto.subtle'
					| 'crypto.webcrypto.subtle.decapsulateBits'
					| 'crypto.webcrypto.subtle.decapsulateKey'
					| 'crypto.webcrypto.subtle.decrypt'
					| 'crypto.webcrypto.subtle.deriveBits'
					| 'crypto.webcrypto.subtle.deriveKey'
					| 'crypto.webcrypto.subtle.digest'
					| 'crypto.webcrypto.subtle.encapsulateBits'
					| 'crypto.webcrypto.subtle.encapsulateKey'
					| 'crypto.webcrypto.subtle.encrypt'
					| 'crypto.webcrypto.subtle.exportKey'
					| 'crypto.webcrypto.subtle.generateKey'
					| 'crypto.webcrypto.subtle.getPublicKey'
					| 'crypto.webcrypto.subtle.importKey'
					| 'crypto.webcrypto.subtle.sign'
					| 'crypto.webcrypto.subtle.unwrapKey'
					| 'crypto.webcrypto.subtle.verify'
					| 'crypto.webcrypto.subtle.wrapKey'
					| 'crypto.webcrypto.getRandomValues'
					| 'crypto.webcrypto.randomUUID'
					| 'crypto.argon2'
					| 'crypto.argon2Sync'
					| 'crypto.checkPrime'
					| 'crypto.checkPrimeSync'
					| 'crypto.createCipher'
					| 'crypto.createCipheriv'
					| 'crypto.createDecipher'
					| 'crypto.createDecipheriv'
					| 'crypto.createDiffieHellman'
					| 'crypto.createDiffieHellmanGroup'
					| 'crypto.createECDH'
					| 'crypto.createHash'
					| 'crypto.createHmac'
					| 'crypto.createMac'
					| 'crypto.createPrivateKey'
					| 'crypto.createPublicKey'
					| 'crypto.createSecretKey'
					| 'crypto.createSign'
					| 'crypto.createVerify'
					| 'crypto.decapsulate'
					| 'crypto.diffieHellman'
					| 'crypto.encapsulate'
					| 'crypto.generateKey'
					| 'crypto.generateKeyPair'
					| 'crypto.generateKeyPairSync'
					| 'crypto.generateKeySync'
					| 'crypto.generatePrime'
					| 'crypto.generatePrimeSync'
					| 'crypto.getCipherInfo'
					| 'crypto.getCiphers'
					| 'crypto.getCurves'
					| 'crypto.getDiffieHellman'
					| 'crypto.getFips'
					| 'crypto.getHashes'
					| 'crypto.getMacs'
					| 'crypto.hash'
					| 'crypto.hkdf'
					| 'crypto.hkdfSync'
					| 'crypto.parsePKCS12'
					| 'crypto.pbkdf2'
					| 'crypto.pbkdf2Sync'
					| 'crypto.privateDecrypt'
					| 'crypto.privateEncrypt'
					| 'crypto.publicDecrypt'
					| 'crypto.publicEncrypt'
					| 'crypto.randomBytes'
					| 'crypto.randomFillSync'
					| 'crypto.randomFill'
					| 'crypto.randomInt'
					| 'crypto.randomUUIDv7'
					| 'crypto.scrypt'
					| 'crypto.scryptSync'
					| 'crypto.secureHeapUsed'
					| 'crypto.setEngine'
					| 'crypto.setFips'
					| 'crypto.sign'
					| 'crypto.timingSafeEqual'
					| 'crypto.verify'
					| 'crypto.Certificate'
					| 'crypto.Certificate.exportChallenge'
					| 'crypto.Certificate.exportPublicKey'
					| 'crypto.Certificate.verifySpkac'
					| 'crypto.Cipher'
					| 'crypto.Decipher'
					| 'crypto.DiffieHellman'
					| 'crypto.DiffieHellmanGroup'
					| 'crypto.ECDH'
					| 'crypto.ECDH.convertKey'
					| 'crypto.Hash()'
					| 'new crypto.Hash()'
					| 'crypto.Hash'
					| 'crypto.Hmac()'
					| 'new crypto.Hmac()'
					| 'crypto.Hmac'
					| 'crypto.KeyObject'
					| 'crypto.KeyObject.from'
					| 'crypto.Sign'
					| 'crypto.Verify'
					| 'crypto.X509Certificate'
					| 'dgram'
					| 'dgram.createSocket'
					| 'dgram.Socket'
					| 'diagnostics_channel'
					| 'diagnostics_channel.hasSubscribers'
					| 'diagnostics_channel.channel'
					| 'diagnostics_channel.subscribe'
					| 'diagnostics_channel.unsubscribe'
					| 'diagnostics_channel.tracingChannel'
					| 'diagnostics_channel.boundedChannel'
					| 'diagnostics_channel.Channel'
					| 'diagnostics_channel.TracingChannel'
					| 'diagnostics_channel.BoundedChannel'
					| 'dns'
					| 'dns.Resolver'
					| 'dns.getServers'
					| 'dns.lookup'
					| 'dns.lookupService'
					| 'dns.resolve'
					| 'dns.resolve4'
					| 'dns.resolve6'
					| 'dns.resolveAny'
					| 'dns.resolveCname'
					| 'dns.resolveCaa'
					| 'dns.resolveMx'
					| 'dns.resolveNaptr'
					| 'dns.resolveNs'
					| 'dns.resolvePtr'
					| 'dns.resolveSoa'
					| 'dns.resolveSrv'
					| 'dns.resolveTlsa'
					| 'dns.resolveTxt'
					| 'dns.reverse'
					| 'dns.setDefaultResultOrder'
					| 'dns.getDefaultResultOrder'
					| 'dns.setServers'
					| 'dns.promises'
					| 'dns.promises.Resolver'
					| 'dns.promises.cancel'
					| 'dns.promises.getServers'
					| 'dns.promises.lookup'
					| 'dns.promises.lookupService'
					| 'dns.promises.resolve'
					| 'dns.promises.resolve4'
					| 'dns.promises.resolve6'
					| 'dns.promises.resolveAny'
					| 'dns.promises.resolveCaa'
					| 'dns.promises.resolveCname'
					| 'dns.promises.resolveMx'
					| 'dns.promises.resolveNaptr'
					| 'dns.promises.resolveNs'
					| 'dns.promises.resolvePtr'
					| 'dns.promises.resolveSoa'
					| 'dns.promises.resolveSrv'
					| 'dns.promises.resolveTlsa'
					| 'dns.promises.resolveTxt'
					| 'dns.promises.reverse'
					| 'dns.promises.setDefaultResultOrder'
					| 'dns.promises.getDefaultResultOrder'
					| 'dns.promises.setServers'
					| 'dns/promises'
					| 'dns/promises.Resolver'
					| 'dns/promises.cancel'
					| 'dns/promises.getServers'
					| 'dns/promises.lookup'
					| 'dns/promises.lookupService'
					| 'dns/promises.resolve'
					| 'dns/promises.resolve4'
					| 'dns/promises.resolve6'
					| 'dns/promises.resolveAny'
					| 'dns/promises.resolveCaa'
					| 'dns/promises.resolveCname'
					| 'dns/promises.resolveMx'
					| 'dns/promises.resolveNaptr'
					| 'dns/promises.resolveNs'
					| 'dns/promises.resolvePtr'
					| 'dns/promises.resolveSoa'
					| 'dns/promises.resolveSrv'
					| 'dns/promises.resolveTlsa'
					| 'dns/promises.resolveTxt'
					| 'dns/promises.reverse'
					| 'dns/promises.setDefaultResultOrder'
					| 'dns/promises.getDefaultResultOrder'
					| 'dns/promises.setServers'
					| 'dtls'
					| 'dtls.connect'
					| 'dtls.createSecureContext'
					| 'dtls.listen'
					| 'domain'
					| 'domain.create'
					| 'domain.Domain'
					| 'events'
					| 'events.Event'
					| 'events.EventTarget'
					| 'events.CustomEvent'
					| 'events.NodeEventTarget'
					| 'events.EventEmitter'
					| 'events.EventEmitter.defaultMaxListeners'
					| 'events.EventEmitter.errorMonitor'
					| 'events.EventEmitter.captureRejections'
					| 'events.EventEmitter.captureRejectionSymbol'
					| 'events.EventEmitter.getEventListeners'
					| 'events.EventEmitter.getMaxListeners'
					| 'events.EventEmitter.once'
					| 'events.EventEmitter.listenerCount'
					| 'events.EventEmitter.on'
					| 'events.EventEmitter.setMaxListeners'
					| 'events.EventEmitter.addAbortListener'
					| 'events.EventEmitterAsyncResource'
					| 'events.EventEmitterAsyncResource.defaultMaxListeners'
					| 'events.EventEmitterAsyncResource.errorMonitor'
					| 'events.EventEmitterAsyncResource.captureRejections'
					| 'events.EventEmitterAsyncResource.captureRejectionSymbol'
					| 'events.EventEmitterAsyncResource.getEventListeners'
					| 'events.EventEmitterAsyncResource.getMaxListeners'
					| 'events.EventEmitterAsyncResource.once'
					| 'events.EventEmitterAsyncResource.listenerCount'
					| 'events.EventEmitterAsyncResource.on'
					| 'events.EventEmitterAsyncResource.setMaxListeners'
					| 'events.EventEmitterAsyncResource.addAbortListener'
					| 'events.defaultMaxListeners'
					| 'events.errorMonitor'
					| 'events.captureRejections'
					| 'events.captureRejectionSymbol'
					| 'events.getEventListeners'
					| 'events.getMaxListeners'
					| 'events.once'
					| 'events.listenerCount'
					| 'events.on'
					| 'events.setMaxListeners'
					| 'events.addAbortListener'
					| 'ffi'
					| 'ffi.DynamicLibrary'
					| 'ffi.dlclose'
					| 'ffi.dlopen'
					| 'ffi.dlsym'
					| 'ffi.exportArrayBuffer'
					| 'ffi.exportArrayBufferView'
					| 'ffi.exportBuffer'
					| 'ffi.exportString'
					| 'ffi.getCurrentEventLoop'
					| 'ffi.getFloat32'
					| 'ffi.getFloat64'
					| 'ffi.getInt16'
					| 'ffi.getInt32'
					| 'ffi.getInt64'
					| 'ffi.getInt8'
					| 'ffi.getRawPointer'
					| 'ffi.getUint16'
					| 'ffi.getUint32'
					| 'ffi.getUint64'
					| 'ffi.getUint8'
					| 'ffi.setFloat32'
					| 'ffi.setFloat64'
					| 'ffi.setInt16'
					| 'ffi.setInt32'
					| 'ffi.setInt64'
					| 'ffi.setInt8'
					| 'ffi.setUint16'
					| 'ffi.setUint32'
					| 'ffi.setUint64'
					| 'ffi.setUint8'
					| 'ffi.suffix'
					| 'ffi.toArrayBuffer'
					| 'ffi.toBuffer'
					| 'ffi.toString'
					| 'ffi.types'
					| 'fs'
					| 'fs.promises'
					| 'fs.promises.FileHandle'
					| 'fs.promises.access'
					| 'fs.promises.appendFile'
					| 'fs.promises.chmod'
					| 'fs.promises.chown'
					| 'fs.promises.constants'
					| 'fs.promises.copyFile'
					| 'fs.promises.cp'
					| 'fs.promises.glob'
					| 'fs.promises.lchmod'
					| 'fs.promises.lchown'
					| 'fs.promises.link'
					| 'fs.promises.lstat'
					| 'fs.promises.lutimes'
					| 'fs.promises.mkdir'
					| 'fs.promises.mkdtemp'
					| 'fs.promises.mkdtempDisposable'
					| 'fs.promises.open'
					| 'fs.promises.opendir'
					| 'fs.promises.readFile'
					| 'fs.promises.readdir'
					| 'fs.promises.readlink'
					| 'fs.promises.realpath'
					| 'fs.promises.rename'
					| 'fs.promises.rm'
					| 'fs.promises.rmdir'
					| 'fs.promises.stat'
					| 'fs.promises.statfs'
					| 'fs.promises.symlink'
					| 'fs.promises.truncate'
					| 'fs.promises.unlink'
					| 'fs.promises.utimes'
					| 'fs.promises.watch'
					| 'fs.promises.writeFile'
					| 'fs.access'
					| 'fs.appendFile'
					| 'fs.chmod'
					| 'fs.chown'
					| 'fs.close'
					| 'fs.copyFile'
					| 'fs.cp'
					| 'fs.createReadStream'
					| 'fs.createWriteStream'
					| 'fs.exists'
					| 'fs.fchmod'
					| 'fs.fchown'
					| 'fs.fdatasync'
					| 'fs.fstat'
					| 'fs.fsync'
					| 'fs.ftruncate'
					| 'fs.futimes'
					| 'fs.glob'
					| 'fs.lchmod'
					| 'fs.lchown'
					| 'fs.link'
					| 'fs.lstat'
					| 'fs.lutimes'
					| 'fs.mkdir'
					| 'fs.mkdtemp'
					| 'fs.native'
					| 'fs.open'
					| 'fs.openAsBlob'
					| 'fs.opendir'
					| 'fs.read'
					| 'fs.readdir'
					| 'fs.readFile'
					| 'fs.readlink'
					| 'fs.readv'
					| 'fs.realpath'
					| 'fs.realpath.native'
					| 'fs.rename'
					| 'fs.rm'
					| 'fs.rmdir'
					| 'fs.stat'
					| 'fs.statfs'
					| 'fs.symlink'
					| 'fs.truncate'
					| 'fs.unlink'
					| 'fs.unwatchFile'
					| 'fs.utimes'
					| 'fs.watch'
					| 'fs.watchFile'
					| 'fs.write'
					| 'fs.writeFile'
					| 'fs.writev'
					| 'fs.accessSync'
					| 'fs.appendFileSync'
					| 'fs.chmodSync'
					| 'fs.chownSync'
					| 'fs.closeSync'
					| 'fs.copyFileSync'
					| 'fs.cpSync'
					| 'fs.existsSync'
					| 'fs.fchmodSync'
					| 'fs.fchownSync'
					| 'fs.fdatasyncSync'
					| 'fs.fstatSync'
					| 'fs.fsyncSync'
					| 'fs.ftruncateSync'
					| 'fs.futimesSync'
					| 'fs.globSync'
					| 'fs.lchmodSync'
					| 'fs.lchownSync'
					| 'fs.linkSync'
					| 'fs.lstatSync'
					| 'fs.lutimesSync'
					| 'fs.mkdirSync'
					| 'fs.mkdtempSync'
					| 'fs.mkdtempDisposableSync'
					| 'fs.opendirSync'
					| 'fs.openSync'
					| 'fs.openAsBlobSync'
					| 'fs.readdirSync'
					| 'fs.readFileSync'
					| 'fs.readlinkSync'
					| 'fs.readSync'
					| 'fs.readvSync'
					| 'fs.realpathSync'
					| 'fs.realpathSync.native'
					| 'fs.renameSync'
					| 'fs.rmdirSync'
					| 'fs.rmSync'
					| 'fs.statfsSync'
					| 'fs.statSync'
					| 'fs.symlinkSync'
					| 'fs.truncateSync'
					| 'fs.unlinkSync'
					| 'fs.utimesSync'
					| 'fs.writeFileSync'
					| 'fs.writeSync'
					| 'fs.writevSync'
					| 'fs.constants'
					| 'fs.F_OK'
					| 'fs.R_OK'
					| 'fs.W_OK'
					| 'fs.X_OK'
					| 'fs.Dir'
					| 'fs.Dirent'
					| 'fs.FSWatcher'
					| 'fs.StatWatcher'
					| 'fs.ReadStream'
					| 'fs.Stats()'
					| 'new fs.Stats()'
					| 'fs.Stats'
					| 'fs.StatFs'
					| 'fs.WriteStream'
					| 'fs.Utf8Stream'
					| 'fs.common_objects'
					| 'fs/promises'
					| 'fs/promises.FileHandle'
					| 'fs/promises.access'
					| 'fs/promises.appendFile'
					| 'fs/promises.chmod'
					| 'fs/promises.chown'
					| 'fs/promises.constants'
					| 'fs/promises.copyFile'
					| 'fs/promises.cp'
					| 'fs/promises.glob'
					| 'fs/promises.lchmod'
					| 'fs/promises.lchown'
					| 'fs/promises.link'
					| 'fs/promises.lstat'
					| 'fs/promises.lutimes'
					| 'fs/promises.mkdir'
					| 'fs/promises.mkdtemp'
					| 'fs/promises.mkdtempDisposable'
					| 'fs/promises.open'
					| 'fs/promises.opendir'
					| 'fs/promises.readFile'
					| 'fs/promises.readdir'
					| 'fs/promises.readlink'
					| 'fs/promises.realpath'
					| 'fs/promises.rename'
					| 'fs/promises.rm'
					| 'fs/promises.rmdir'
					| 'fs/promises.stat'
					| 'fs/promises.statfs'
					| 'fs/promises.symlink'
					| 'fs/promises.truncate'
					| 'fs/promises.unlink'
					| 'fs/promises.utimes'
					| 'fs/promises.watch'
					| 'fs/promises.writeFile'
					| 'http2'
					| 'http2.constants'
					| 'http2.sensitiveHeaders'
					| 'http2.createServer'
					| 'http2.createSecureServer'
					| 'http2.connect'
					| 'http2.getDefaultSettings'
					| 'http2.getPackedSettings'
					| 'http2.getUnpackedSettings'
					| 'http2.performServerHandshake'
					| 'http2.Http2Session'
					| 'http2.ServerHttp2Session'
					| 'http2.ClientHttp2Session'
					| 'http2.Http2Stream'
					| 'http2.ClientHttp2Stream'
					| 'http2.ServerHttp2Stream'
					| 'http2.Http2Server'
					| 'http2.Http2SecureServer'
					| 'http2.Http2ServerRequest'
					| 'http2.Http2ServerResponse'
					| 'http'
					| 'http.METHODS'
					| 'http.STATUS_CODES'
					| 'http.globalAgent'
					| 'http.maxHeaderSize'
					| 'http.createServer'
					| 'http.get'
					| 'http.request'
					| 'http.validateHeaderName'
					| 'http.validateHeaderValue'
					| 'http.isValidHeaderName'
					| 'http.isValidHeaderValue'
					| 'http.websocketMask'
					| 'http.websocketUnmask'
					| 'http.setMaxIdleHTTPParsers'
					| 'http.setGlobalProxyFromEnv'
					| 'http.Agent()'
					| 'http.Agent'
					| 'http.ClientRequest()'
					| 'http.ClientRequest'
					| 'http.Server()'
					| 'http.Server'
					| 'http.ServerResponse()'
					| 'http.ServerResponse'
					| 'http.IncomingMessage()'
					| 'http.IncomingMessage'
					| 'http.OutgoingMessage()'
					| 'http.OutgoingMessage'
					| 'http.WebSocket()'
					| 'http.WebSocket'
					| '_http_agent'
					| '_http_client'
					| '_http_common'
					| '_http_incoming'
					| '_http_outgoing'
					| '_http_server'
					| 'https'
					| 'https.globalAgent'
					| 'https.createServer'
					| 'https.get'
					| 'https.request'
					| 'https.Agent'
					| 'https.Server'
					| 'inspector'
					| 'inspector.Session'
					| 'inspector.DOMStorage.domStorageItemAdded'
					| 'inspector.DOMStorage.domStorageItemRemoved'
					| 'inspector.DOMStorage.domStorageItemUpdated'
					| 'inspector.DOMStorage.domStorageItemsCleared'
					| 'inspector.DOMStorage.registerStorage'
					| 'inspector.Network.dataReceived'
					| 'inspector.Network.dataSent'
					| 'inspector.Network.loadingFailed'
					| 'inspector.Network.loadingFinished'
					| 'inspector.Network.requestWillBeSent'
					| 'inspector.Network.responseReceived'
					| 'inspector.Network.webSocketCreated'
					| 'inspector.Network.webSocketHandshakeResponseReceived'
					| 'inspector.Network.webSocketClosed'
					| 'inspector.NetworkResources.put'
					| 'inspector.console'
					| 'inspector.close'
					| 'inspector.open'
					| 'inspector.url'
					| 'inspector.waitForDebugger'
					| 'inspector/promises'
					| 'inspector/promises.Session'
					| 'inspector/promises.DOMStorage.domStorageItemAdded'
					| 'inspector/promises.DOMStorage.domStorageItemRemoved'
					| 'inspector/promises.DOMStorage.domStorageItemUpdated'
					| 'inspector/promises.DOMStorage.domStorageItemsCleared'
					| 'inspector/promises.DOMStorage.registerStorage'
					| 'inspector/promises.Network.dataReceived'
					| 'inspector/promises.Network.dataSent'
					| 'inspector/promises.Network.loadingFailed'
					| 'inspector/promises.Network.loadingFinished'
					| 'inspector/promises.Network.requestWillBeSent'
					| 'inspector/promises.Network.responseReceived'
					| 'inspector/promises.Network.webSocketCreated'
					| 'inspector/promises.Network.webSocketHandshakeResponseReceived'
					| 'inspector/promises.Network.webSocketClosed'
					| 'inspector/promises.NetworkResources.put'
					| 'inspector/promises.console'
					| 'inspector/promises.close'
					| 'inspector/promises.open'
					| 'inspector/promises.url'
					| 'inspector/promises.waitForDebugger'
					| 'module._debug'
					| 'module.builtinModules'
					| 'module.constants.compileCacheStatus'
					| 'module.createRequire'
					| 'module.createRequireFromPath'
					| 'module.enableCompileCache'
					| 'module.findPackageJSON'
					| 'module.flushCompileCache'
					| 'module.getCompileCacheDir'
					| 'module.getSourceMapsSupport'
					| 'module.isBuiltin'
					| 'module.registerHooks'
					| 'module.register'
					| 'module.setSourceMapsSupport'
					| 'module.stripTypeScriptTypes'
					| 'module.syncBuiltinESMExports'
					| 'module.findSourceMap'
					| 'module.SourceMap'
					| 'module.Module._debug'
					| 'module.Module.builtinModules'
					| 'module.Module.createRequire'
					| 'module.Module.createRequireFromPath'
					| 'module.Module.enableCompileCache'
					| 'module.Module.findPackageJSON'
					| 'module.Module.flushCompileCache'
					| 'module.Module.getCompileCacheDir'
					| 'module.Module.getSourceMapsSupport'
					| 'module.Module.isBuiltin'
					| 'module.Module.registerHooks'
					| 'module.Module.register'
					| 'module.Module.setSourceMapsSupport'
					| 'module.Module.stripTypeScriptTypes'
					| 'module.Module.syncBuiltinESMExports'
					| 'module.Module.findSourceMap'
					| 'module.Module.SourceMap'
					| 'net'
					| 'net.connect'
					| 'net.createConnection'
					| 'net.createServer'
					| 'net.getDefaultAutoSelectFamily'
					| 'net.setDefaultAutoSelectFamily'
					| 'net.getDefaultAutoSelectFamilyAttemptTimeout'
					| 'net.setDefaultAutoSelectFamilyAttemptTimeout'
					| 'net.isIP'
					| 'net.isIPv4'
					| 'net.isIPv6'
					| 'net.BoundSocket'
					| 'net.BlockList'
					| 'net.BlockList.isBlockList'
					| 'net.BlockList.PRIVATE_RANGES'
					| 'net.SocketAddress'
					| 'net.SocketAddress.parse'
					| 'net.Server'
					| 'net.Socket'
					| 'os'
					| 'os.EOL'
					| 'os.constants'
					| 'os.constants.priority'
					| 'os.devNull'
					| 'os.availableParallelism'
					| 'os.arch'
					| 'os.cpus'
					| 'os.endianness'
					| 'os.freemem'
					| 'os.getPriority'
					| 'os.homedir'
					| 'os.hostname'
					| 'os.loadavg'
					| 'os.machine'
					| 'os.networkInterfaces'
					| 'os.platform'
					| 'os.release'
					| 'os.setPriority'
					| 'os.tmpdir'
					| 'os.totalmem'
					| 'os.type'
					| 'os.uptime'
					| 'os.userInfo'
					| 'os.version'
					| 'path'
					| 'path.posix'
					| 'path.posix.delimiter'
					| 'path.posix.sep'
					| 'path.posix.basename'
					| 'path.posix.dirname'
					| 'path.posix.extname'
					| 'path.posix.format'
					| 'path.posix.matchesGlob'
					| 'path.posix.isAbsolute'
					| 'path.posix.join'
					| 'path.posix.normalize'
					| 'path.posix.parse'
					| 'path.posix.relative'
					| 'path.posix.resolve'
					| 'path.posix.toNamespacedPath'
					| 'path.win32'
					| 'path.win32.delimiter'
					| 'path.win32.sep'
					| 'path.win32.basename'
					| 'path.win32.dirname'
					| 'path.win32.extname'
					| 'path.win32.format'
					| 'path.win32.matchesGlob'
					| 'path.win32.isAbsolute'
					| 'path.win32.join'
					| 'path.win32.normalize'
					| 'path.win32.parse'
					| 'path.win32.relative'
					| 'path.win32.resolve'
					| 'path.win32.toNamespacedPath'
					| 'path.delimiter'
					| 'path.sep'
					| 'path.basename'
					| 'path.dirname'
					| 'path.extname'
					| 'path.format'
					| 'path.matchesGlob'
					| 'path.isAbsolute'
					| 'path.join'
					| 'path.normalize'
					| 'path.parse'
					| 'path.relative'
					| 'path.resolve'
					| 'path.toNamespacedPath'
					| 'path/posix'
					| 'path/posix.delimiter'
					| 'path/posix.sep'
					| 'path/posix.basename'
					| 'path/posix.dirname'
					| 'path/posix.extname'
					| 'path/posix.format'
					| 'path/posix.matchesGlob'
					| 'path/posix.isAbsolute'
					| 'path/posix.join'
					| 'path/posix.normalize'
					| 'path/posix.parse'
					| 'path/posix.relative'
					| 'path/posix.resolve'
					| 'path/posix.toNamespacedPath'
					| 'path/win32'
					| 'path/win32.delimiter'
					| 'path/win32.sep'
					| 'path/win32.basename'
					| 'path/win32.dirname'
					| 'path/win32.extname'
					| 'path/win32.format'
					| 'path/win32.matchesGlob'
					| 'path/win32.isAbsolute'
					| 'path/win32.join'
					| 'path/win32.normalize'
					| 'path/win32.parse'
					| 'path/win32.relative'
					| 'path/win32.resolve'
					| 'path/win32.toNamespacedPath'
					| 'perf_hooks'
					| 'perf_hooks.performance'
					| 'perf_hooks.performance.clearMarks'
					| 'perf_hooks.performance.clearMeasures'
					| 'perf_hooks.performance.clearResourceTimings'
					| 'perf_hooks.performance.eventLoopUtilization'
					| 'perf_hooks.performance.getEntries'
					| 'perf_hooks.performance.getEntriesByName'
					| 'perf_hooks.performance.getEntriesByType'
					| 'perf_hooks.performance.mark'
					| 'perf_hooks.performance.markResourceTiming'
					| 'perf_hooks.performance.measure'
					| 'perf_hooks.performance.nodeTiming'
					| 'perf_hooks.performance.nodeTiming.bootstrapComplete'
					| 'perf_hooks.performance.nodeTiming.environment'
					| 'perf_hooks.performance.nodeTiming.idleTime'
					| 'perf_hooks.performance.nodeTiming.loopExit'
					| 'perf_hooks.performance.nodeTiming.loopStart'
					| 'perf_hooks.performance.nodeTiming.nodeStart'
					| 'perf_hooks.performance.nodeTiming.uvMetricsInfo'
					| 'perf_hooks.performance.nodeTiming.v8Start'
					| 'perf_hooks.performance.now'
					| 'perf_hooks.performance.onresourcetimingbufferfull'
					| 'perf_hooks.performance.setResourceTimingBufferSize'
					| 'perf_hooks.performance.timeOrigin'
					| 'perf_hooks.performance.timerify'
					| 'perf_hooks.performance.toJSON'
					| 'perf_hooks.createHistogram'
					| 'perf_hooks.createSlidingWindowHistogram'
					| 'perf_hooks.eventLoopUtilization'
					| 'perf_hooks.importHistogram'
					| 'perf_hooks.timerify'
					| 'perf_hooks.monitorEventLoopDelay'
					| 'perf_hooks.PerformanceEntry'
					| 'perf_hooks.PerformanceMark'
					| 'perf_hooks.PerformanceMeasure'
					| 'perf_hooks.PerformanceNodeEntry'
					| 'perf_hooks.PerformanceNodeTiming'
					| 'perf_hooks.PerformanceResourceTiming'
					| 'perf_hooks.PerformanceObserver'
					| 'perf_hooks.PerformanceObserverEntryList'
					| 'perf_hooks.Histogram'
					| 'perf_hooks.IntervalHistogram'
					| 'perf_hooks.RecordableHistogram'
					| 'punycode'
					| 'punycode.ucs2'
					| 'punycode.version'
					| 'punycode.decode'
					| 'punycode.encode'
					| 'punycode.toASCII'
					| 'punycode.toUnicode'
					| 'querystring'
					| 'querystring.decode'
					| 'querystring.encode'
					| 'querystring.escape'
					| 'querystring.parse'
					| 'querystring.stringify'
					| 'querystring.unescape'
					| 'readline'
					| 'readline.promises'
					| 'readline.promises.createInterface'
					| 'readline.promises.Interface'
					| 'readline.promises.Readline'
					| 'readline.clearLine'
					| 'readline.clearScreenDown'
					| 'readline.createInterface'
					| 'readline.cursorTo'
					| 'readline.moveCursor'
					| 'readline.Interface'
					| 'readline.emitKeypressEvents'
					| 'readline.InterfaceConstructor'
					| 'readline/promises'
					| 'readline/promises.createInterface'
					| 'readline/promises.Interface'
					| 'readline/promises.Readline'
					| 'repl'
					| 'repl.start'
					| 'repl.writer'
					| 'repl.REPLServer()'
					| 'repl.REPLServer'
					| 'repl.REPL_MODE_MAGIC'
					| 'repl.REPL_MODE_SLOPPY'
					| 'repl.REPL_MODE_STRICT'
					| 'repl.Recoverable()'
					| 'repl.Recoverable'
					| 'repl.builtinModules'
					| 'sea'
					| 'sea.isSea'
					| 'sea.getAsset'
					| 'sea.getAssetAsBlob'
					| 'sea.getAssetKeys'
					| 'sea.getRawAsset'
					| 'sea.sea.isSea'
					| 'sea.sea.getAsset'
					| 'sea.sea.getAssetAsBlob'
					| 'sea.sea.getAssetKeys'
					| 'sea.sea.getRawAsset'
					| 'stream'
					| 'stream.promises'
					| 'stream.promises.pipeline'
					| 'stream.promises.finished'
					| 'stream.finished'
					| 'stream.pipeline'
					| 'stream.compose'
					| 'stream.duplexPair'
					| 'stream.Readable'
					| 'stream.Readable.from'
					| 'stream.Readable.isDisturbed'
					| 'stream.Readable.fromWeb'
					| 'stream.Readable.toWeb'
					| 'stream.Writable'
					| 'stream.Writable.fromWeb'
					| 'stream.Writable.toWeb'
					| 'stream.Duplex'
					| 'stream.Duplex.from'
					| 'stream.Duplex.fromWeb'
					| 'stream.Duplex.toWeb'
					| 'stream.Transform'
					| 'stream.isErrored'
					| 'stream.isReadable'
					| 'stream.addAbortSignal'
					| 'stream.getDefaultHighWaterMark'
					| 'stream.setDefaultHighWaterMark'
					| 'stream/promises.pipeline'
					| 'stream/promises.finished'
					| 'stream/web'
					| 'stream/web.ReadableStream'
					| 'stream/web.ReadableStream.from'
					| 'stream/web.ReadableStreamDefaultReader'
					| 'stream/web.ReadableStreamBYOBReader'
					| 'stream/web.ReadableStreamDefaultController'
					| 'stream/web.ReadableByteStreamController'
					| 'stream/web.ReadableStreamBYOBRequest'
					| 'stream/web.ReadableStreamTee'
					| 'stream/web.WritableStream'
					| 'stream/web.WritableStreamDefaultWriter'
					| 'stream/web.WritableStreamDefaultController'
					| 'stream/web.TransformStream'
					| 'stream/web.TransformStreamDefaultController'
					| 'stream/web.ByteLengthQueuingStrategy'
					| 'stream/web.CountQueuingStrategy'
					| 'stream/web.TextEncoderStream'
					| 'stream/web.TextDecoderStream'
					| 'stream/web.CompressionStream'
					| 'stream/web.DecompressionStream'
					| 'stream/consumers'
					| 'stream/consumers.arrayBuffer'
					| 'stream/consumers.blob'
					| 'stream/consumers.buffer'
					| 'stream/consumers.bytes'
					| 'stream/consumers.json'
					| 'stream/consumers.text'
					| 'stream/iter'
					| 'stream/iter.array'
					| 'stream/iter.arrayBuffer'
					| 'stream/iter.arrayBufferSync'
					| 'stream/iter.arraySync'
					| 'stream/iter.broadcast'
					| 'stream/iter.broadcastProtocol'
					| 'stream/iter.bytes'
					| 'stream/iter.bytesSync'
					| 'stream/iter.drainableProtocol'
					| 'stream/iter.dump'
					| 'stream/iter.dumpSync'
					| 'stream/iter.duplex'
					| 'stream/iter.from'
					| 'stream/iter.fromSync'
					| 'stream/iter.merge'
					| 'stream/iter.ondrain'
					| 'stream/iter.pipeTo'
					| 'stream/iter.pipeToSync'
					| 'stream/iter.pull'
					| 'stream/iter.pullSync'
					| 'stream/iter.push'
					| 'stream/iter.share'
					| 'stream/iter.shareProtocol'
					| 'stream/iter.shareSync'
					| 'stream/iter.shareSyncProtocol'
					| 'stream/iter.tap'
					| 'stream/iter.tapSync'
					| 'stream/iter.text'
					| 'stream/iter.textSync'
					| 'stream/iter.toAsyncStreamable'
					| 'stream/iter.toStreamable'
					| 'stream/iter.fromReadable'
					| 'stream/iter.fromWritable'
					| 'stream/iter.toReadable'
					| 'stream/iter.toReadableSync'
					| 'stream/iter.toWritable'
					| 'stream/iter.Broadcast'
					| 'stream/iter.Broadcast.from'
					| 'stream/iter.Share'
					| 'stream/iter.Share.from'
					| 'stream/iter.Stream'
					| 'stream/iter.Stream.array'
					| 'stream/iter.Stream.arrayBuffer'
					| 'stream/iter.Stream.arrayBufferSync'
					| 'stream/iter.Stream.arraySync'
					| 'stream/iter.Stream.broadcast'
					| 'stream/iter.Stream.broadcastProtocol'
					| 'stream/iter.Stream.bytes'
					| 'stream/iter.Stream.bytesSync'
					| 'stream/iter.Stream.drainableProtocol'
					| 'stream/iter.Stream.dump'
					| 'stream/iter.Stream.dumpSync'
					| 'stream/iter.Stream.duplex'
					| 'stream/iter.Stream.from'
					| 'stream/iter.Stream.fromSync'
					| 'stream/iter.Stream.merge'
					| 'stream/iter.Stream.ondrain'
					| 'stream/iter.Stream.pipeTo'
					| 'stream/iter.Stream.pipeToSync'
					| 'stream/iter.Stream.pull'
					| 'stream/iter.Stream.pullSync'
					| 'stream/iter.Stream.push'
					| 'stream/iter.Stream.share'
					| 'stream/iter.Stream.shareProtocol'
					| 'stream/iter.Stream.shareSync'
					| 'stream/iter.Stream.shareSyncProtocol'
					| 'stream/iter.Stream.tap'
					| 'stream/iter.Stream.tapSync'
					| 'stream/iter.Stream.text'
					| 'stream/iter.Stream.textSync'
					| 'stream/iter.Stream.toAsyncStreamable'
					| 'stream/iter.Stream.toStreamable'
					| 'stream/iter.SyncShare'
					| 'stream/iter.SyncShare.fromSync'
					| '_stream_duplex'
					| '_stream_passthrough'
					| '_stream_readable'
					| '_stream_transform'
					| '_stream_wrap'
					| '_stream_writable'
					| 'string_decoder'
					| 'string_decoder.StringDecoder'
					| 'sqlite'
					| 'sqlite.constants'
					| 'sqlite.constants.SQLITE_CHANGESET_OMIT'
					| 'sqlite.constants.SQLITE_CHANGESET_REPLACE'
					| 'sqlite.constants.SQLITE_CHANGESET_ABORT'
					| 'sqlite.backup'
					| 'sqlite.Database'
					| 'sqlite.DatabaseSync'
					| 'sqlite.Session'
					| 'sqlite.Statement'
					| 'sqlite.StatementSync'
					| 'sqlite.SQLITE_CHANGESET_OMIT'
					| 'sqlite.SQLITE_CHANGESET_REPLACE'
					| 'sqlite.SQLITE_CHANGESET_ABORT'
					| 'test'
					| 'test.after'
					| 'test.afterEach'
					| 'test.assert'
					| 'test.assert.register'
					| 'test.before'
					| 'test.beforeEach'
					| 'test.describe'
					| 'test.describe.only'
					| 'test.describe.skip'
					| 'test.describe.todo'
					| 'test.getTestContext'
					| 'test.it'
					| 'test.it.only'
					| 'test.it.skip'
					| 'test.it.todo'
					| 'test.mock'
					| 'test.mock.fn'
					| 'test.mock.getter'
					| 'test.mock.method'
					| 'test.mock.module'
					| 'test.mock.property'
					| 'test.mock.reset'
					| 'test.mock.restoreAll'
					| 'test.mock.setter'
					| 'test.mock.timers'
					| 'test.mock.timers.enable'
					| 'test.mock.timers.reset'
					| 'test.mock.timers.tick'
					| 'test.only'
					| 'test.run'
					| 'test.snapshot'
					| 'test.snapshot.setDefaultSnapshotSerializers'
					| 'test.snapshot.setResolveSnapshotPath'
					| 'test.skip'
					| 'test.suite'
					| 'test.test'
					| 'test.test.only'
					| 'test.test.skip'
					| 'test.test.todo'
					| 'test.todo'
					| 'timers'
					| 'timers.Immediate'
					| 'timers.Timeout'
					| 'timers.setImmediate'
					| 'timers.clearImmediate'
					| 'timers.setInterval'
					| 'timers.clearInterval'
					| 'timers.setTimeout'
					| 'timers.clearTimeout'
					| 'timers.promises'
					| 'timers.promises.setTimeout'
					| 'timers.promises.setImmediate'
					| 'timers.promises.setInterval'
					| 'timers.promises.scheduler.wait'
					| 'timers.promises.scheduler.yield'
					| 'timers/promises'
					| 'timers/promises.setTimeout'
					| 'timers/promises.setImmediate'
					| 'timers/promises.setInterval'
					| 'timers/promises.scheduler.wait'
					| 'timers/promises.scheduler.yield'
					| 'tls'
					| 'tls.checkServerIdentity'
					| 'tls.connect'
					| 'tls.createSecureContext'
					| 'tls.createSecurePair'
					| 'tls.createServer'
					| 'tls.CryptoStream'
					| 'tls.DEFAULT_CIPHERS'
					| 'tls.DEFAULT_ECDH_CURVE'
					| 'tls.DEFAULT_MAX_VERSION'
					| 'tls.DEFAULT_MIN_VERSION'
					| 'tls.getCertificateCompressionAlgorithms'
					| 'tls.getCACertificates'
					| 'tls.getCiphers'
					| 'tls.rootCertificates'
					| 'tls.SecureContext'
					| 'tls.SecurePair'
					| 'tls.Server'
					| 'tls.setDefaultCACertificates'
					| 'tls.TLSSocket'
					| '_tls_common'
					| '_tls_wrap'
					| 'trace_events'
					| 'trace_events.createTracing'
					| 'trace_events.getEnabledCategories'
					| 'tty'
					| 'tty.isatty'
					| 'tty.ReadStream'
					| 'tty.WriteStream'
					| 'url'
					| 'url.domainToASCII'
					| 'url.domainToUnicode'
					| 'url.fileURLToPath'
					| 'url.format'
					| 'url.pathToFileURL'
					| 'url.urlToHttpOptions'
					| 'url.URL'
					| 'url.URL.canParse'
					| 'url.URL.createObjectURL'
					| 'url.URL.revokeObjectURL'
					| 'url.URLPattern'
					| 'url.URLSearchParams'
					| 'url.Url'
					| 'util.promisify'
					| 'util.promisify.custom'
					| 'util.callbackify'
					| 'util.convertProcessSignalToExitCode'
					| 'util.debounce'
					| 'util.debuglog'
					| 'util.debug'
					| 'util.deprecate'
					| 'util.diff'
					| 'util.format'
					| 'util.formatWithOptions'
					| 'util.getCallSite'
					| 'util.getCallSites'
					| 'util.getSystemErrorName'
					| 'util.getSystemErrorMap'
					| 'util.getSystemErrorMessage'
					| 'util.inherits'
					| 'util.inspect'
					| 'util.inspect.custom'
					| 'util.inspect.defaultOptions'
					| 'util.inspect.replDefaults'
					| 'util.isDeepStrictEqual'
					| 'util.isPartialDeepStrictEqual'
					| 'util.markPromiseAsHandled'
					| 'util.parseArgs'
					| 'util.parseEnv'
					| 'util.setTraceSigInt'
					| 'util.stripVTControlCharacters'
					| 'util.styleText'
					| 'util.throttle'
					| 'util.toUSVString'
					| 'util.transferableAbortController'
					| 'util.transferableAbortSignal'
					| 'util.aborted'
					| 'util.MIMEType'
					| 'util.MIMEType.parse'
					| 'util.MIMEParams'
					| 'util.TextDecoder'
					| 'util.TextEncoder'
					| 'util.types'
					| 'util.types.isExternal'
					| 'util.types.isDate'
					| 'util.types.isArgumentsObject'
					| 'util.types.isBigIntObject'
					| 'util.types.isBooleanObject'
					| 'util.types.isNumberObject'
					| 'util.types.isStringObject'
					| 'util.types.isSymbolObject'
					| 'util.types.isNativeError'
					| 'util.types.isRegExp'
					| 'util.types.isAsyncFunction'
					| 'util.types.isGeneratorFunction'
					| 'util.types.isGeneratorObject'
					| 'util.types.isPromise'
					| 'util.types.isMap'
					| 'util.types.isSet'
					| 'util.types.isMapIterator'
					| 'util.types.isSetIterator'
					| 'util.types.isWeakMap'
					| 'util.types.isWeakSet'
					| 'util.types.isArrayBuffer'
					| 'util.types.isDataView'
					| 'util.types.isSharedArrayBuffer'
					| 'util.types.isProxy'
					| 'util.types.isModuleNamespaceObject'
					| 'util.types.isAnyArrayBuffer'
					| 'util.types.isBoxedPrimitive'
					| 'util.types.isArrayBufferView'
					| 'util.types.isTypedArray'
					| 'util.types.isUint8Array'
					| 'util.types.isUint8ClampedArray'
					| 'util.types.isUint16Array'
					| 'util.types.isUint32Array'
					| 'util.types.isInt8Array'
					| 'util.types.isInt16Array'
					| 'util.types.isInt32Array'
					| 'util.types.isFloat16Array'
					| 'util.types.isFloat32Array'
					| 'util.types.isFloat64Array'
					| 'util.types.isBigInt64Array'
					| 'util.types.isBigUint64Array'
					| 'util.types.isKeyObject'
					| 'util.types.isCryptoKey'
					| 'util.types.isWebAssemblyCompiledModule'
					| 'util._extend'
					| 'util.isArray'
					| 'util.isBoolean'
					| 'util.isBuffer'
					| 'util.isDate'
					| 'util.isError'
					| 'util.isFunction'
					| 'util.isNull'
					| 'util.isNullOrUndefined'
					| 'util.isNumber'
					| 'util.isObject'
					| 'util.isPrimitive'
					| 'util.isRegExp'
					| 'util.isString'
					| 'util.isSymbol'
					| 'util.isUndefined'
					| 'util.log'
					| 'util'
					| 'util/types'
					| 'util/types.isExternal'
					| 'util/types.isDate'
					| 'util/types.isArgumentsObject'
					| 'util/types.isBigIntObject'
					| 'util/types.isBooleanObject'
					| 'util/types.isNumberObject'
					| 'util/types.isStringObject'
					| 'util/types.isSymbolObject'
					| 'util/types.isNativeError'
					| 'util/types.isRegExp'
					| 'util/types.isAsyncFunction'
					| 'util/types.isGeneratorFunction'
					| 'util/types.isGeneratorObject'
					| 'util/types.isPromise'
					| 'util/types.isMap'
					| 'util/types.isSet'
					| 'util/types.isMapIterator'
					| 'util/types.isSetIterator'
					| 'util/types.isWeakMap'
					| 'util/types.isWeakSet'
					| 'util/types.isArrayBuffer'
					| 'util/types.isDataView'
					| 'util/types.isSharedArrayBuffer'
					| 'util/types.isProxy'
					| 'util/types.isModuleNamespaceObject'
					| 'util/types.isAnyArrayBuffer'
					| 'util/types.isBoxedPrimitive'
					| 'util/types.isArrayBufferView'
					| 'util/types.isTypedArray'
					| 'util/types.isUint8Array'
					| 'util/types.isUint8ClampedArray'
					| 'util/types.isUint16Array'
					| 'util/types.isUint32Array'
					| 'util/types.isInt8Array'
					| 'util/types.isInt16Array'
					| 'util/types.isInt32Array'
					| 'util/types.isFloat16Array'
					| 'util/types.isFloat32Array'
					| 'util/types.isFloat64Array'
					| 'util/types.isBigInt64Array'
					| 'util/types.isBigUint64Array'
					| 'util/types.isKeyObject'
					| 'util/types.isCryptoKey'
					| 'util/types.isWebAssemblyCompiledModule'
					| 'v8'
					| 'v8.serialize'
					| 'v8.deserialize'
					| 'v8.Serializer'
					| 'v8.Deserializer'
					| 'v8.DefaultSerializer'
					| 'v8.DefaultDeserializer'
					| 'v8.promiseHooks'
					| 'v8.promiseHooks.onInit'
					| 'v8.promiseHooks.onSettled'
					| 'v8.promiseHooks.onBefore'
					| 'v8.promiseHooks.onAfter'
					| 'v8.promiseHooks.createHook'
					| 'v8.startupSnapshot'
					| 'v8.startupSnapshot.addSerializeCallback'
					| 'v8.startupSnapshot.addDeserializeCallback'
					| 'v8.startupSnapshot.setDeserializeMainFunction'
					| 'v8.startupSnapshot.isBuildingSnapshot'
					| 'v8.cachedDataVersionTag'
					| 'v8.getHeapCodeStatistics'
					| 'v8.getHeapSnapshot'
					| 'v8.getHeapSpaceStatistics'
					| 'v8.getHeapStatistics'
					| 'v8.isStringOneByteRepresentation'
					| 'v8.queryObjects'
					| 'v8.setFlagsFromString'
					| 'v8.stopCoverage'
					| 'v8.takeCoverage'
					| 'v8.writeHeapSnapshot'
					| 'v8.setHeapSnapshotNearHeapLimit'
					| 'v8.setHeapProfileNearHeapLimit'
					| 'v8.GCProfiler'
					| 'v8.startCpuProfile'
					| 'v8.startHeapProfile'
					| 'vfs'
					| 'vfs.ComposableProvider'
					| 'vfs.create'
					| 'vfs.MemoryProvider'
					| 'vfs.registerProvider'
					| 'vfs.RealFSProvider'
					| 'vfs.vfsBase'
					| 'vfs.VirtualFileSystem'
					| 'vfs.VirtualProvider'
					| 'vfs.ZipProvider'
					| 'vm.constants'
					| 'vm.compileFunction'
					| 'vm.createContext'
					| 'vm.isContext'
					| 'vm.measureMemory'
					| 'vm.runInContext'
					| 'vm.runInNewContext'
					| 'vm.runInThisContext'
					| 'vm.Script'
					| 'vm.Module'
					| 'vm.SourceTextModule'
					| 'vm.SyntheticModule'
					| 'vm'
					| 'wasi.WASI'
					| 'wasi'
					| 'worker_threads'
					| 'worker_threads.parentPort'
					| 'worker_threads.resourceLimits'
					| 'worker_threads.SHARE_ENV'
					| 'worker_threads.threadId'
					| 'worker_threads.threadName'
					| 'worker_threads.workerData'
					| 'worker_threads.getEnvironmentData'
					| 'worker_threads.getHeapStatistics'
					| 'worker_threads.markAsUncloneable'
					| 'worker_threads.markAsUntransferable'
					| 'worker_threads.isInternalThread'
					| 'worker_threads.isMainThread'
					| 'worker_threads.isMarkedAsUntransferable'
					| 'worker_threads.locks'
					| 'worker_threads.locks.request'
					| 'worker_threads.locks.query'
					| 'worker_threads.moveMessagePortToContext'
					| 'worker_threads.postMessageToThread'
					| 'worker_threads.receiveMessageOnPort'
					| 'worker_threads.setEnvironmentData'
					| 'worker_threads.BroadcastChannel'
					| 'worker_threads.MessageChannel'
					| 'worker_threads.MessagePort'
					| 'worker_threads.Worker'
					| 'zlib.brotliCompress'
					| 'zlib.brotliCompressSync'
					| 'zlib.brotliDecompress'
					| 'zlib.brotliDecompressSync'
					| 'zlib.constants'
					| 'zlib.constants.ZSTD_e_continue'
					| 'zlib.constants.ZSTD_e_flush'
					| 'zlib.constants.ZSTD_e_end'
					| 'zlib.constants.ZSTD_fast'
					| 'zlib.constants.ZSTD_dfast'
					| 'zlib.constants.ZSTD_greedy'
					| 'zlib.constants.ZSTD_lazy'
					| 'zlib.constants.ZSTD_lazy2'
					| 'zlib.constants.ZSTD_btlazy2'
					| 'zlib.constants.ZSTD_btopt'
					| 'zlib.constants.ZSTD_btultra'
					| 'zlib.constants.ZSTD_btultra2'
					| 'zlib.constants.ZSTD_c_compressionLevel'
					| 'zlib.constants.ZSTD_c_windowLog'
					| 'zlib.constants.ZSTD_c_hashLog'
					| 'zlib.constants.ZSTD_c_chainLog'
					| 'zlib.constants.ZSTD_c_searchLog'
					| 'zlib.constants.ZSTD_c_minMatch'
					| 'zlib.constants.ZSTD_c_targetLength'
					| 'zlib.constants.ZSTD_c_strategy'
					| 'zlib.constants.ZSTD_c_enableLongDistanceMatching'
					| 'zlib.constants.ZSTD_c_ldmHashLog'
					| 'zlib.constants.ZSTD_c_ldmMinMatch'
					| 'zlib.constants.ZSTD_c_ldmBucketSizeLog'
					| 'zlib.constants.ZSTD_c_ldmHashRateLog'
					| 'zlib.constants.ZSTD_c_contentSizeFlag'
					| 'zlib.constants.ZSTD_c_checksumFlag'
					| 'zlib.constants.ZSTD_c_dictIDFlag'
					| 'zlib.constants.ZSTD_c_nbWorkers'
					| 'zlib.constants.ZSTD_c_jobSize'
					| 'zlib.constants.ZSTD_c_overlapLog'
					| 'zlib.constants.ZSTD_d_windowLogMax'
					| 'zlib.constants.ZSTD_CLEVEL_DEFAULT'
					| 'zlib.constants.ZSTD_error_no_error'
					| 'zlib.constants.ZSTD_error_GENERIC'
					| 'zlib.constants.ZSTD_error_prefix_unknown'
					| 'zlib.constants.ZSTD_error_version_unsupported'
					| 'zlib.constants.ZSTD_error_frameParameter_unsupported'
					| 'zlib.constants.ZSTD_error_frameParameter_windowTooLarge'
					| 'zlib.constants.ZSTD_error_corruption_detected'
					| 'zlib.constants.ZSTD_error_checksum_wrong'
					| 'zlib.constants.ZSTD_error_literals_headerWrong'
					| 'zlib.constants.ZSTD_error_dictionary_corrupted'
					| 'zlib.constants.ZSTD_error_dictionary_wrong'
					| 'zlib.constants.ZSTD_error_dictionaryCreation_failed'
					| 'zlib.constants.ZSTD_error_parameter_unsupported'
					| 'zlib.constants.ZSTD_error_parameter_combination_unsupported'
					| 'zlib.constants.ZSTD_error_parameter_outOfBound'
					| 'zlib.constants.ZSTD_error_tableLog_tooLarge'
					| 'zlib.constants.ZSTD_error_maxSymbolValue_tooLarge'
					| 'zlib.constants.ZSTD_error_maxSymbolValue_tooSmall'
					| 'zlib.constants.ZSTD_error_stabilityCondition_notRespected'
					| 'zlib.constants.ZSTD_error_stage_wrong'
					| 'zlib.constants.ZSTD_error_init_missing'
					| 'zlib.constants.ZSTD_error_memory_allocation'
					| 'zlib.constants.ZSTD_error_workSpace_tooSmall'
					| 'zlib.constants.ZSTD_error_dstSize_tooSmall'
					| 'zlib.constants.ZSTD_error_srcSize_wrong'
					| 'zlib.constants.ZSTD_error_dstBuffer_null'
					| 'zlib.constants.ZSTD_error_noForwardProgress_destFull'
					| 'zlib.constants.ZSTD_error_noForwardProgress_inputEmpty'
					| 'zlib.crc32'
					| 'zlib.createBrotliCompress'
					| 'zlib.createBrotliDecompress'
					| 'zlib.createDeflate'
					| 'zlib.createDeflateRaw'
					| 'zlib.createGunzip'
					| 'zlib.createGzip'
					| 'zlib.createInflate'
					| 'zlib.createInflateRaw'
					| 'zlib.createUnzip'
					| 'zlib.createZstdCompress'
					| 'zlib.createZstdDecompress'
					| 'zlib.deflate'
					| 'zlib.deflateRaw'
					| 'zlib.deflateRawSync'
					| 'zlib.deflateSync'
					| 'zlib.gunzip'
					| 'zlib.gunzipSync'
					| 'zlib.gzip'
					| 'zlib.gzipSync'
					| 'zlib.inflate'
					| 'zlib.inflateRaw'
					| 'zlib.inflateRawSync'
					| 'zlib.inflateSync'
					| 'zlib.unzip'
					| 'zlib.unzipSync'
					| 'zlib.zstdCompress'
					| 'zlib.zstdCompressSync'
					| 'zlib.zstdDecompress'
					| 'zlib.zstdDecompressSync'
					| 'zlib.createZipArchive'
					| 'zlib.createZipArchiveSync'
					| 'zlib.getMaxZipContentSize'
					| 'zlib.setMaxZipContentSize'
					| 'zlib.zipFiles'
					| 'zlib.BrotliCompress()'
					| 'zlib.BrotliCompress'
					| 'zlib.BrotliDecompress()'
					| 'zlib.BrotliDecompress'
					| 'zlib.Deflate()'
					| 'zlib.Deflate'
					| 'zlib.DeflateRaw()'
					| 'zlib.DeflateRaw'
					| 'zlib.Gunzip()'
					| 'zlib.Gunzip'
					| 'zlib.Gzip()'
					| 'zlib.Gzip'
					| 'zlib.Inflate()'
					| 'zlib.Inflate'
					| 'zlib.InflateRaw()'
					| 'zlib.InflateRaw'
					| 'zlib.Unzip()'
					| 'zlib.Unzip'
					| 'zlib.ZstdCompress'
					| 'zlib.ZstdDecompress'
					| 'zlib.ZstdOptions'
					| 'zlib.ZipBuffer'
					| 'zlib.ZipEntry'
					| 'zlib.ZipEntry.create'
					| 'zlib.ZipEntry.createStream'
					| 'zlib.ZipEntry.createSymlink'
					| 'zlib.ZipEntry.createSync'
					| 'zlib.ZipEntry.read'
					| 'zlib.ZipFile'
					| 'zlib.ZipFile.open'
					| 'zlib.ZipFile.openSync'
					| 'zlib'
					| 'zlib/iter'
					| 'zlib/iter.compressBrotli'
					| 'zlib/iter.compressBrotliSync'
					| 'zlib/iter.compressDeflate'
					| 'zlib/iter.compressDeflateSync'
					| 'zlib/iter.compressGzip'
					| 'zlib/iter.compressGzipSync'
					| 'zlib/iter.compressZstd'
					| 'zlib/iter.compressZstdSync'
					| 'zlib/iter.decompressBrotli'
					| 'zlib/iter.decompressBrotliSync'
					| 'zlib/iter.decompressDeflate'
					| 'zlib/iter.decompressDeflateSync'
					| 'zlib/iter.decompressGzip'
					| 'zlib/iter.decompressGzipSync'
					| 'zlib/iter.decompressZstd'
					| 'zlib/iter.decompressZstdSync'
					| 'import.meta.resolve'
					| 'import.meta.dirname'
					| 'import.meta.filename'
					| 'import.meta.main'
				)[]
			},
	  ]
// ----- node/prefer-global/buffer -----
type NodePreferGlobalBuffer = [] | ['always' | 'never']
// ----- node/prefer-global/console -----
type NodePreferGlobalConsole = [] | ['always' | 'never']
// ----- node/prefer-global/crypto -----
type NodePreferGlobalCrypto = [] | ['always' | 'never']
// ----- node/prefer-global/process -----
type NodePreferGlobalProcess = [] | ['always' | 'never']
// ----- node/prefer-global/text-decoder -----
type NodePreferGlobalTextDecoder = [] | ['always' | 'never']
// ----- node/prefer-global/text-encoder -----
type NodePreferGlobalTextEncoder = [] | ['always' | 'never']
// ----- node/prefer-global/timers -----
type NodePreferGlobalTimers = [] | ['always' | 'never']
// ----- node/prefer-global/url -----
type NodePreferGlobalUrl = [] | ['always' | 'never']
// ----- node/prefer-global/url-search-params -----
type NodePreferGlobalUrlSearchParams = [] | ['always' | 'never']
// ----- node/prefer-node-protocol -----
type NodePreferNodeProtocol =
	| []
	| [
			{
				version?: string
			},
	  ]
// ----- node/prefer-process-get-builtin-module -----
type NodePreferProcessGetBuiltinModule =
	| []
	| [
			{
				version?: string
			},
	  ]
// ----- node/shebang -----
type NodeShebang =
	| []
	| [
			{
				convertPath?:
					| {
							[k: string]: [string, string]
					  }
					| [
							{
								include: [string, ...string[]]
								exclude?: string[]

								replace: [string, string]
							},
							...{
								include: [string, ...string[]]
								exclude?: string[]

								replace: [string, string]
							}[],
					  ]
				ignoreUnpublished?: boolean
				additionalExecutables?: string[]
				executableMap?: {
					[k: string]: string
				}
			},
	  ]
// ----- nonblock-statement-body-position -----
type NonblockStatementBodyPosition =
	| []
	| ['beside' | 'below' | 'any']
	| [
			'beside' | 'below' | 'any',
			{
				overrides?: {
					if?: 'beside' | 'below' | 'any'
					else?: 'beside' | 'below' | 'any'
					while?: 'beside' | 'below' | 'any'
					do?: 'beside' | 'below' | 'any'
					for?: 'beside' | 'below' | 'any'
				}
			},
	  ]
// ----- object-curly-newline -----
type ObjectCurlyNewline =
	| []
	| [
			| (
					| ('always' | 'never')
					| {
							multiline?: boolean
							minProperties?: number
							consistent?: boolean
					  }
			  )
			| {
					ObjectExpression?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minProperties?: number
								consistent?: boolean
						  }
					ObjectPattern?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minProperties?: number
								consistent?: boolean
						  }
					ImportDeclaration?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minProperties?: number
								consistent?: boolean
						  }
					ExportDeclaration?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minProperties?: number
								consistent?: boolean
						  }
			  },
	  ]
// ----- object-curly-spacing -----
type ObjectCurlySpacing =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				arraysInObjects?: boolean
				objectsInObjects?: boolean
			},
	  ]
// ----- object-property-newline -----
type ObjectPropertyNewline =
	| []
	| [
			{
				allowAllPropertiesOnSameLine?: boolean
				allowMultiplePropertiesPerLine?: boolean
			},
	  ]
// ----- object-shorthand -----
type ObjectShorthand =
	| []
	| ['always' | 'methods' | 'properties' | 'never' | 'consistent' | 'consistent-as-needed']
	| []
	| ['always' | 'methods' | 'properties']
	| [
			'always' | 'methods' | 'properties',
			{
				avoidQuotes?: boolean
			},
	  ]
	| []
	| ['always' | 'methods']
	| [
			'always' | 'methods',
			{
				ignoreConstructors?: boolean
				methodsIgnorePattern?: string
				avoidQuotes?: boolean
				avoidExplicitReturnArrows?: boolean
			},
	  ]
// ----- one-var -----
type OneVar =
	| []
	| [
			| ('always' | 'never' | 'consecutive')
			| {
					separateRequires?: boolean
					var?: 'always' | 'never' | 'consecutive'
					let?: 'always' | 'never' | 'consecutive'
					const?: 'always' | 'never' | 'consecutive'
					using?: 'always' | 'never' | 'consecutive'
					awaitUsing?: 'always' | 'never' | 'consecutive'
			  }
			| {
					initialized?: 'always' | 'never' | 'consecutive'
					uninitialized?: 'always' | 'never' | 'consecutive'
			  },
	  ]
// ----- one-var-declaration-per-line -----
type OneVarDeclarationPerLine = [] | ['always' | 'initializations']
// ----- operator-assignment -----
type OperatorAssignment = [] | ['always' | 'never']
// ----- operator-linebreak -----
type OperatorLinebreak =
	| []
	| ['after' | 'before' | 'none' | null]
	| [
			'after' | 'before' | 'none' | null,
			{
				overrides?: {
					[k: string]: ('after' | 'before' | 'none' | 'ignore') | undefined
				}
			},
	  ]
// ----- padded-blocks -----
type PaddedBlocks =
	| []
	| [
			| ('always' | 'never')
			| {
					blocks?: 'always' | 'never'
					switches?: 'always' | 'never'
					classes?: 'always' | 'never'
			  },
	  ]
	| [
			(
				| ('always' | 'never')
				| {
						blocks?: 'always' | 'never'
						switches?: 'always' | 'never'
						classes?: 'always' | 'never'
				  }
			),
			{
				allowSingleLineBlocks?: boolean
			},
	  ]
// ----- padding-line-between-statements -----
type _PaddingLineBetweenStatementsPaddingType = 'any' | 'never' | 'always'
type _PaddingLineBetweenStatementsStatementType =
	| (
			| '*'
			| 'block-like'
			| 'cjs-export'
			| 'cjs-import'
			| 'directive'
			| 'expression'
			| 'iife'
			| 'multiline-block-like'
			| 'multiline-expression'
			| 'multiline-const'
			| 'multiline-let'
			| 'multiline-var'
			| 'singleline-const'
			| 'singleline-let'
			| 'singleline-var'
			| 'block'
			| 'empty'
			| 'function'
			| 'break'
			| 'case'
			| 'class'
			| 'const'
			| 'continue'
			| 'debugger'
			| 'default'
			| 'do'
			| 'export'
			| 'for'
			| 'if'
			| 'import'
			| 'let'
			| 'return'
			| 'switch'
			| 'throw'
			| 'try'
			| 'var'
			| 'while'
			| 'with'
	  )
	| [
			(
				| '*'
				| 'block-like'
				| 'cjs-export'
				| 'cjs-import'
				| 'directive'
				| 'expression'
				| 'iife'
				| 'multiline-block-like'
				| 'multiline-expression'
				| 'multiline-const'
				| 'multiline-let'
				| 'multiline-var'
				| 'singleline-const'
				| 'singleline-let'
				| 'singleline-var'
				| 'block'
				| 'empty'
				| 'function'
				| 'break'
				| 'case'
				| 'class'
				| 'const'
				| 'continue'
				| 'debugger'
				| 'default'
				| 'do'
				| 'export'
				| 'for'
				| 'if'
				| 'import'
				| 'let'
				| 'return'
				| 'switch'
				| 'throw'
				| 'try'
				| 'var'
				| 'while'
				| 'with'
			),
			...(
				| '*'
				| 'block-like'
				| 'cjs-export'
				| 'cjs-import'
				| 'directive'
				| 'expression'
				| 'iife'
				| 'multiline-block-like'
				| 'multiline-expression'
				| 'multiline-const'
				| 'multiline-let'
				| 'multiline-var'
				| 'singleline-const'
				| 'singleline-let'
				| 'singleline-var'
				| 'block'
				| 'empty'
				| 'function'
				| 'break'
				| 'case'
				| 'class'
				| 'const'
				| 'continue'
				| 'debugger'
				| 'default'
				| 'do'
				| 'export'
				| 'for'
				| 'if'
				| 'import'
				| 'let'
				| 'return'
				| 'switch'
				| 'throw'
				| 'try'
				| 'var'
				| 'while'
				| 'with'
			)[],
	  ]
type PaddingLineBetweenStatements = {
	blankLine: _PaddingLineBetweenStatementsPaddingType
	prev: _PaddingLineBetweenStatementsStatementType
	next: _PaddingLineBetweenStatementsStatementType
}[]
// ----- perfectionist/sort-array-includes -----
type PerfectionistSortArrayIncludes = {
	fallbackSort?: {
		type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		order?: 'asc' | 'desc'
	}

	type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

	specialCharacters?: 'remove' | 'trim' | 'keep'

	ignoreCase?: boolean

	alphabet?: string

	locales?: string | string[]

	order?: 'asc' | 'desc'

	customGroups?: (
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				anyOf: [
					{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						selector?: 'literal'
					},
					...{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						selector?: 'literal'
					}[],
				]
		  }
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				elementNamePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )

				selector?: 'literal'
		  }
	)[]
	newlinesInside?: ('ignore' | number) | 'newlinesBetween'

	groups?: (
		| string
		| [string, ...string[]]
		| {
				newlinesBetween: 'ignore' | number
		  }
		| {
				group: string | [string, ...string[]]

				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				commentAbove?: string

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
		  }
	)[]
	newlinesBetween?: 'ignore' | number

	useConfigurationIf?: {
		allNamesMatchPattern?:
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )

		matchesAstSelector?: string
	}

	partitionByComment?:
		| boolean
		| (
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )
		  )
		| {
				block?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )

				line?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )
		  }

	partitionByNewLine?: boolean
}[]
// ----- perfectionist/sort-arrays -----
type PerfectionistSortArrays = [
	{
		fallbackSort?: {
			type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

			order?: 'asc' | 'desc'
		}

		type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		specialCharacters?: 'remove' | 'trim' | 'keep'

		ignoreCase?: boolean

		alphabet?: string

		locales?: string | string[]

		order?: 'asc' | 'desc'

		customGroups?: (
			| {
					fallbackSort?: {
						type:
							'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

						order?: 'asc' | 'desc'
					}

					type?:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					groupName: string
					newlinesInside?: 'ignore' | number

					order?: 'asc' | 'desc'

					anyOf: [
						{
							elementNamePattern?:
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )[]
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )

							selector?: 'literal'
						},
						...{
							elementNamePattern?:
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )[]
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )

							selector?: 'literal'
						}[],
					]
			  }
			| {
					fallbackSort?: {
						type:
							'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

						order?: 'asc' | 'desc'
					}

					type?:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					groupName: string
					newlinesInside?: 'ignore' | number

					order?: 'asc' | 'desc'

					elementNamePattern?:
						| (
								| {
										pattern: string

										flags?: string
								  }
								| string
						  )[]
						| (
								| {
										pattern: string

										flags?: string
								  }
								| string
						  )

					selector?: 'literal'
			  }
		)[]
		newlinesInside?: ('ignore' | number) | 'newlinesBetween'

		groups?: (
			| string
			| [string, ...string[]]
			| {
					newlinesBetween: 'ignore' | number
			  }
			| {
					group: string | [string, ...string[]]

					fallbackSort?: {
						type:
							'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

						order?: 'asc' | 'desc'
					}

					commentAbove?: string

					type?:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
					newlinesInside?: 'ignore' | number

					order?: 'asc' | 'desc'
			  }
		)[]
		newlinesBetween?: 'ignore' | number

		useConfigurationIf: {
			allNamesMatchPattern?:
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )

			matchesAstSelector?: string
		}

		partitionByComment?:
			| boolean
			| (
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )
			  )
			| {
					block?:
						| boolean
						| (
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )[]
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )
						  )

					line?:
						| boolean
						| (
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )[]
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )
						  )
			  }

		partitionByNewLine?: boolean
	},
	...{
		fallbackSort?: {
			type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

			order?: 'asc' | 'desc'
		}

		type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		specialCharacters?: 'remove' | 'trim' | 'keep'

		ignoreCase?: boolean

		alphabet?: string

		locales?: string | string[]

		order?: 'asc' | 'desc'

		customGroups?: (
			| {
					fallbackSort?: {
						type:
							'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

						order?: 'asc' | 'desc'
					}

					type?:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					groupName: string
					newlinesInside?: 'ignore' | number

					order?: 'asc' | 'desc'

					anyOf: [
						{
							elementNamePattern?:
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )[]
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )

							selector?: 'literal'
						},
						...{
							elementNamePattern?:
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )[]
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )

							selector?: 'literal'
						}[],
					]
			  }
			| {
					fallbackSort?: {
						type:
							'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

						order?: 'asc' | 'desc'
					}

					type?:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					groupName: string
					newlinesInside?: 'ignore' | number

					order?: 'asc' | 'desc'

					elementNamePattern?:
						| (
								| {
										pattern: string

										flags?: string
								  }
								| string
						  )[]
						| (
								| {
										pattern: string

										flags?: string
								  }
								| string
						  )

					selector?: 'literal'
			  }
		)[]
		newlinesInside?: ('ignore' | number) | 'newlinesBetween'

		groups?: (
			| string
			| [string, ...string[]]
			| {
					newlinesBetween: 'ignore' | number
			  }
			| {
					group: string | [string, ...string[]]

					fallbackSort?: {
						type:
							'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

						order?: 'asc' | 'desc'
					}

					commentAbove?: string

					type?:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
					newlinesInside?: 'ignore' | number

					order?: 'asc' | 'desc'
			  }
		)[]
		newlinesBetween?: 'ignore' | number

		useConfigurationIf: {
			allNamesMatchPattern?:
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )

			matchesAstSelector?: string
		}

		partitionByComment?:
			| boolean
			| (
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )
			  )
			| {
					block?:
						| boolean
						| (
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )[]
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )
						  )

					line?:
						| boolean
						| (
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )[]
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )
						  )
			  }

		partitionByNewLine?: boolean
	}[],
]
// ----- perfectionist/sort-classes -----
type PerfectionistSortClasses = {
	fallbackSort?: {
		type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		order?: 'asc' | 'desc'
	}

	type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

	specialCharacters?: 'remove' | 'trim' | 'keep'

	ignoreCase?: boolean

	alphabet?: string

	locales?: string | string[]

	order?: 'asc' | 'desc'

	customGroups?: (
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				anyOf: [
					{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						modifiers?: (
							| 'static'
							| 'declare'
							| 'abstract'
							| 'decorated'
							| 'override'
							| 'readonly'
							| 'protected'
							| 'private'
							| 'public'
							| 'optional'
							| 'async'
						)[]

						selector?:
							| 'function-property'
							| 'accessor-property'
							| 'property'
							| 'constructor'
							| 'get-method'
							| 'set-method'
							| 'method'
							| 'index-signature'
							| 'static-block'

						decoratorNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						elementValuePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					},
					...{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						modifiers?: (
							| 'static'
							| 'declare'
							| 'abstract'
							| 'decorated'
							| 'override'
							| 'readonly'
							| 'protected'
							| 'private'
							| 'public'
							| 'optional'
							| 'async'
						)[]

						selector?:
							| 'function-property'
							| 'accessor-property'
							| 'property'
							| 'constructor'
							| 'get-method'
							| 'set-method'
							| 'method'
							| 'index-signature'
							| 'static-block'

						decoratorNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						elementValuePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					}[],
				]
		  }
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				elementNamePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )

				modifiers?: (
					| 'static'
					| 'declare'
					| 'abstract'
					| 'decorated'
					| 'override'
					| 'readonly'
					| 'protected'
					| 'private'
					| 'public'
					| 'optional'
					| 'async'
				)[]

				selector?:
					| 'function-property'
					| 'accessor-property'
					| 'property'
					| 'constructor'
					| 'get-method'
					| 'set-method'
					| 'method'
					| 'index-signature'
					| 'static-block'

				decoratorNamePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )

				elementValuePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )
		  }
	)[]
	newlinesInside?: ('ignore' | number) | 'newlinesBetween'

	groups?: (
		| string
		| [string, ...string[]]
		| {
				newlinesBetween: 'ignore' | number
		  }
		| {
				group: string | [string, ...string[]]

				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				commentAbove?: string

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
		  }
	)[]
	newlinesBetween?: 'ignore' | number

	useConfigurationIf?: {
		allNamesMatchPattern?:
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )

		matchesAstSelector?: string
	}

	useExperimentalDependencyDetection?: boolean
	newlinesBetweenOverloadSignatures?: 'ignore' | number

	ignoreCallbackDependenciesPatterns?:
		| (
				| {
						pattern: string

						flags?: string
				  }
				| string
		  )[]
		| (
				| {
						pattern: string

						flags?: string
				  }
				| string
		  )

	partitionByComment?:
		| boolean
		| (
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )
		  )
		| {
				block?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )

				line?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )
		  }

	partitionByNewLine?: boolean
}[]
// ----- perfectionist/sort-constructor-parameters -----
type PerfectionistSortConstructorParameters = [
	{
		fallbackSort?: {
			type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

			order?: 'asc' | 'desc'
		}

		type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		specialCharacters?: 'remove' | 'trim' | 'keep'

		ignoreCase?: boolean

		alphabet?: string

		locales?: string | string[]

		order?: 'asc' | 'desc'

		customGroups?: (
			| {
					fallbackSort?: {
						type:
							'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

						order?: 'asc' | 'desc'
					}

					type?:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					groupName: string
					newlinesInside?: 'ignore' | number

					order?: 'asc' | 'desc'

					anyOf: [
						{
							elementNamePattern?:
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )[]
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )

							modifiers?: (
								'decorated' | 'override' | 'readonly' | 'protected' | 'private' | 'public'
							)[]

							selector?: 'parameter'

							decoratorNamePattern?:
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )[]
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )
						},
						...{
							elementNamePattern?:
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )[]
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )

							modifiers?: (
								'decorated' | 'override' | 'readonly' | 'protected' | 'private' | 'public'
							)[]

							selector?: 'parameter'

							decoratorNamePattern?:
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )[]
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )
						}[],
					]
			  }
			| {
					fallbackSort?: {
						type:
							'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

						order?: 'asc' | 'desc'
					}

					type?:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					groupName: string
					newlinesInside?: 'ignore' | number

					order?: 'asc' | 'desc'

					elementNamePattern?:
						| (
								| {
										pattern: string

										flags?: string
								  }
								| string
						  )[]
						| (
								| {
										pattern: string

										flags?: string
								  }
								| string
						  )

					modifiers?: ('decorated' | 'override' | 'readonly' | 'protected' | 'private' | 'public')[]

					selector?: 'parameter'

					decoratorNamePattern?:
						| (
								| {
										pattern: string

										flags?: string
								  }
								| string
						  )[]
						| (
								| {
										pattern: string

										flags?: string
								  }
								| string
						  )
			  }
		)[]
		newlinesInside?: ('ignore' | number) | 'newlinesBetween'

		groups?: (
			| string
			| [string, ...string[]]
			| {
					newlinesBetween: 'ignore' | number
			  }
			| {
					group: string | [string, ...string[]]

					fallbackSort?: {
						type:
							'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

						order?: 'asc' | 'desc'
					}

					commentAbove?: string

					type?:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
					newlinesInside?: 'ignore' | number

					order?: 'asc' | 'desc'
			  }
		)[]
		newlinesBetween?: 'ignore' | number

		useConfigurationIf: {
			allNamesMatchPattern?:
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )

			matchesAstSelector?: string
		}

		partitionByComment?:
			| boolean
			| (
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )
			  )
			| {
					block?:
						| boolean
						| (
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )[]
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )
						  )

					line?:
						| boolean
						| (
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )[]
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )
						  )
			  }

		partitionByNewLine?: boolean
	},
	...{
		fallbackSort?: {
			type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

			order?: 'asc' | 'desc'
		}

		type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		specialCharacters?: 'remove' | 'trim' | 'keep'

		ignoreCase?: boolean

		alphabet?: string

		locales?: string | string[]

		order?: 'asc' | 'desc'

		customGroups?: (
			| {
					fallbackSort?: {
						type:
							'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

						order?: 'asc' | 'desc'
					}

					type?:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					groupName: string
					newlinesInside?: 'ignore' | number

					order?: 'asc' | 'desc'

					anyOf: [
						{
							elementNamePattern?:
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )[]
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )

							modifiers?: (
								'decorated' | 'override' | 'readonly' | 'protected' | 'private' | 'public'
							)[]

							selector?: 'parameter'

							decoratorNamePattern?:
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )[]
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )
						},
						...{
							elementNamePattern?:
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )[]
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )

							modifiers?: (
								'decorated' | 'override' | 'readonly' | 'protected' | 'private' | 'public'
							)[]

							selector?: 'parameter'

							decoratorNamePattern?:
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )[]
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )
						}[],
					]
			  }
			| {
					fallbackSort?: {
						type:
							'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

						order?: 'asc' | 'desc'
					}

					type?:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					groupName: string
					newlinesInside?: 'ignore' | number

					order?: 'asc' | 'desc'

					elementNamePattern?:
						| (
								| {
										pattern: string

										flags?: string
								  }
								| string
						  )[]
						| (
								| {
										pattern: string

										flags?: string
								  }
								| string
						  )

					modifiers?: ('decorated' | 'override' | 'readonly' | 'protected' | 'private' | 'public')[]

					selector?: 'parameter'

					decoratorNamePattern?:
						| (
								| {
										pattern: string

										flags?: string
								  }
								| string
						  )[]
						| (
								| {
										pattern: string

										flags?: string
								  }
								| string
						  )
			  }
		)[]
		newlinesInside?: ('ignore' | number) | 'newlinesBetween'

		groups?: (
			| string
			| [string, ...string[]]
			| {
					newlinesBetween: 'ignore' | number
			  }
			| {
					group: string | [string, ...string[]]

					fallbackSort?: {
						type:
							'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

						order?: 'asc' | 'desc'
					}

					commentAbove?: string

					type?:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
					newlinesInside?: 'ignore' | number

					order?: 'asc' | 'desc'
			  }
		)[]
		newlinesBetween?: 'ignore' | number

		useConfigurationIf: {
			allNamesMatchPattern?:
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )

			matchesAstSelector?: string
		}

		partitionByComment?:
			| boolean
			| (
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )
			  )
			| {
					block?:
						| boolean
						| (
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )[]
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )
						  )

					line?:
						| boolean
						| (
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )[]
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )
						  )
			  }

		partitionByNewLine?: boolean
	}[],
]
// ----- perfectionist/sort-decorators -----
type PerfectionistSortDecorators = {
	fallbackSort?: {
		type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		order?: 'asc' | 'desc'
	}

	type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

	specialCharacters?: 'remove' | 'trim' | 'keep'

	ignoreCase?: boolean

	alphabet?: string

	locales?: string | string[]

	order?: 'asc' | 'desc'

	customGroups?: (
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				anyOf: [
					{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					},
					...{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					}[],
				]
		  }
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				elementNamePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )
		  }
	)[]
	newlinesInside?: ('ignore' | number) | 'newlinesBetween'

	groups?: (
		| string
		| [string, ...string[]]
		| {
				newlinesBetween: 'ignore' | number
		  }
		| {
				group: string | [string, ...string[]]

				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				commentAbove?: string

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
		  }
	)[]
	newlinesBetween?: 'ignore' | number

	sortOnParameters?: boolean

	sortOnProperties?: boolean

	sortOnAccessors?: boolean

	sortOnMethods?: boolean

	sortOnClasses?: boolean

	partitionByComment?:
		| boolean
		| (
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )
		  )
		| {
				block?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )

				line?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )
		  }

	partitionByNewLine?: boolean
}[]
// ----- perfectionist/sort-enums -----
type PerfectionistSortEnums = {
	fallbackSort?: {
		type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		order?: 'asc' | 'desc'
	}

	type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

	specialCharacters?: 'remove' | 'trim' | 'keep'

	ignoreCase?: boolean

	alphabet?: string

	locales?: string | string[]

	order?: 'asc' | 'desc'

	customGroups?: (
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				anyOf: [
					{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						elementValuePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					},
					...{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						elementValuePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					}[],
				]
		  }
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				elementNamePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )

				elementValuePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )
		  }
	)[]
	newlinesInside?: ('ignore' | number) | 'newlinesBetween'

	groups?: (
		| string
		| [string, ...string[]]
		| {
				newlinesBetween: 'ignore' | number
		  }
		| {
				group: string | [string, ...string[]]

				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				commentAbove?: string

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
		  }
	)[]
	newlinesBetween?: 'ignore' | number

	sortByValue?: 'always' | 'ifNumericEnum' | 'never'

	useConfigurationIf?: {
		allNamesMatchPattern?:
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )

		matchesAstSelector?: string
	}

	useExperimentalDependencyDetection?: boolean

	partitionByComment?:
		| boolean
		| (
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )
		  )
		| {
				block?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )

				line?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )
		  }

	partitionByNewLine?: boolean
}[]
// ----- perfectionist/sort-export-attributes -----
type PerfectionistSortExportAttributes = {
	fallbackSort?: {
		type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		order?: 'asc' | 'desc'
	}

	type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

	specialCharacters?: 'remove' | 'trim' | 'keep'

	ignoreCase?: boolean

	alphabet?: string

	locales?: string | string[]

	order?: 'asc' | 'desc'

	customGroups?: (
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				anyOf: [
					{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					},
					...{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					}[],
				]
		  }
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				elementNamePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )
		  }
	)[]
	newlinesInside?: ('ignore' | number) | 'newlinesBetween'

	groups?: (
		| string
		| [string, ...string[]]
		| {
				newlinesBetween: 'ignore' | number
		  }
		| {
				group: string | [string, ...string[]]

				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				commentAbove?: string

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
		  }
	)[]
	newlinesBetween?: 'ignore' | number

	useConfigurationIf?: {
		allNamesMatchPattern?:
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )

		matchesAstSelector?: string
	}

	partitionByComment?:
		| boolean
		| (
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )
		  )
		| {
				block?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )

				line?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )
		  }

	partitionByNewLine?: boolean
}[]
// ----- perfectionist/sort-exports -----
type PerfectionistSortExports = {
	fallbackSort?: {
		type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		order?: 'asc' | 'desc'
	}

	type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

	specialCharacters?: 'remove' | 'trim' | 'keep'

	ignoreCase?: boolean

	alphabet?: string

	locales?: string | string[]

	order?: 'asc' | 'desc'

	customGroups?: (
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				anyOf: [
					{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						modifiers?: ('value' | 'type' | 'named' | 'wildcard' | 'multiline' | 'singleline')[]

						selector?: 'export'
					},
					...{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						modifiers?: ('value' | 'type' | 'named' | 'wildcard' | 'multiline' | 'singleline')[]

						selector?: 'export'
					}[],
				]
		  }
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				elementNamePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )

				modifiers?: ('value' | 'type' | 'named' | 'wildcard' | 'multiline' | 'singleline')[]

				selector?: 'export'
		  }
	)[]
	newlinesInside?: ('ignore' | number) | 'newlinesBetween'

	groups?: (
		| string
		| [string, ...string[]]
		| {
				newlinesBetween: 'ignore' | number
		  }
		| {
				group: string | [string, ...string[]]

				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				commentAbove?: string

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
		  }
	)[]
	newlinesBetween?: 'ignore' | number

	partitionByComment?:
		| boolean
		| (
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )
		  )
		| {
				block?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )

				line?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )
		  }

	partitionByNewLine?: boolean
}[]
// ----- perfectionist/sort-heritage-clauses -----
type PerfectionistSortHeritageClauses = {
	fallbackSort?: {
		type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		order?: 'asc' | 'desc'
	}

	type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

	specialCharacters?: 'remove' | 'trim' | 'keep'

	ignoreCase?: boolean

	alphabet?: string

	locales?: string | string[]

	order?: 'asc' | 'desc'

	customGroups?: (
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				anyOf: [
					{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					},
					...{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					}[],
				]
		  }
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				elementNamePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )
		  }
	)[]
	newlinesInside?: ('ignore' | number) | 'newlinesBetween'

	groups?: (
		| string
		| [string, ...string[]]
		| {
				newlinesBetween: 'ignore' | number
		  }
		| {
				group: string | [string, ...string[]]

				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				commentAbove?: string

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
		  }
	)[]
	newlinesBetween?: 'ignore' | number

	useConfigurationIf?: {
		allNamesMatchPattern?:
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )

		matchesAstSelector?: string
	}

	partitionByNewLine?: boolean

	partitionByComment?:
		| boolean
		| (
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )
		  )
		| {
				block?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )

				line?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )
		  }
}[]
// ----- perfectionist/sort-import-attributes -----
type PerfectionistSortImportAttributes = {
	fallbackSort?: {
		type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		order?: 'asc' | 'desc'
	}

	type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

	specialCharacters?: 'remove' | 'trim' | 'keep'

	ignoreCase?: boolean

	alphabet?: string

	locales?: string | string[]

	order?: 'asc' | 'desc'

	customGroups?: (
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				anyOf: [
					{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					},
					...{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					}[],
				]
		  }
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				elementNamePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )
		  }
	)[]
	newlinesInside?: ('ignore' | number) | 'newlinesBetween'

	groups?: (
		| string
		| [string, ...string[]]
		| {
				newlinesBetween: 'ignore' | number
		  }
		| {
				group: string | [string, ...string[]]

				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				commentAbove?: string

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
		  }
	)[]
	newlinesBetween?: 'ignore' | number

	useConfigurationIf?: {
		allNamesMatchPattern?:
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )

		matchesAstSelector?: string
	}

	partitionByComment?:
		| boolean
		| (
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )
		  )
		| {
				block?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )

				line?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )
		  }

	partitionByNewLine?: boolean
}[]
// ----- perfectionist/sort-imports -----
type PerfectionistSortImports = {
	fallbackSort?: {
		type:
			| 'alphabetical'
			| 'natural'
			| 'line-length'
			| 'custom'
			| 'unsorted'
			| 'subgroup-order'
			| 'type-import-first'

		order?: 'asc' | 'desc'
		sortBy?: 'specifier' | 'path'
	}

	type?:
		| 'alphabetical'
		| 'natural'
		| 'line-length'
		| 'custom'
		| 'unsorted'
		| 'subgroup-order'
		| 'type-import-first'

	specialCharacters?: 'remove' | 'trim' | 'keep'

	ignoreCase?: boolean

	alphabet?: string

	locales?: string | string[]

	order?: 'asc' | 'desc'
	sortBy?: 'specifier' | 'path'

	customGroups?: (
		| {
				fallbackSort?: {
					type:
						| 'alphabetical'
						| 'natural'
						| 'line-length'
						| 'custom'
						| 'unsorted'
						| 'subgroup-order'
						| 'type-import-first'

					order?: 'asc' | 'desc'
					sortBy?: 'specifier' | 'path'
				}

				type?:
					| 'alphabetical'
					| 'natural'
					| 'line-length'
					| 'custom'
					| 'unsorted'
					| 'subgroup-order'
					| 'type-import-first'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
				sortBy?: 'specifier' | 'path'

				anyOf: [
					{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						modifiers?: (
							| 'side-effect'
							| 'type'
							| 'value'
							| 'ts-equals'
							| 'require'
							| 'default'
							| 'wildcard'
							| 'named'
							| 'multiline'
							| 'singleline'
						)[]

						selector?:
							| 'type'
							| 'side-effect-style'
							| 'side-effect'
							| 'style'
							| 'tsconfig-path'
							| 'index'
							| 'sibling'
							| 'parent'
							| 'subpath'
							| 'internal'
							| 'builtin'
							| 'external'
							| 'import'
					},
					...{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						modifiers?: (
							| 'side-effect'
							| 'type'
							| 'value'
							| 'ts-equals'
							| 'require'
							| 'default'
							| 'wildcard'
							| 'named'
							| 'multiline'
							| 'singleline'
						)[]

						selector?:
							| 'type'
							| 'side-effect-style'
							| 'side-effect'
							| 'style'
							| 'tsconfig-path'
							| 'index'
							| 'sibling'
							| 'parent'
							| 'subpath'
							| 'internal'
							| 'builtin'
							| 'external'
							| 'import'
					}[],
				]
		  }
		| {
				fallbackSort?: {
					type:
						| 'alphabetical'
						| 'natural'
						| 'line-length'
						| 'custom'
						| 'unsorted'
						| 'subgroup-order'
						| 'type-import-first'

					order?: 'asc' | 'desc'
					sortBy?: 'specifier' | 'path'
				}

				type?:
					| 'alphabetical'
					| 'natural'
					| 'line-length'
					| 'custom'
					| 'unsorted'
					| 'subgroup-order'
					| 'type-import-first'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
				sortBy?: 'specifier' | 'path'

				elementNamePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )

				modifiers?: (
					| 'side-effect'
					| 'type'
					| 'value'
					| 'ts-equals'
					| 'require'
					| 'default'
					| 'wildcard'
					| 'named'
					| 'multiline'
					| 'singleline'
				)[]

				selector?:
					| 'type'
					| 'side-effect-style'
					| 'side-effect'
					| 'style'
					| 'tsconfig-path'
					| 'index'
					| 'sibling'
					| 'parent'
					| 'subpath'
					| 'internal'
					| 'builtin'
					| 'external'
					| 'import'
		  }
	)[]
	newlinesInside?: ('ignore' | number) | 'newlinesBetween'

	groups?: (
		| string
		| [string, ...string[]]
		| {
				newlinesBetween: 'ignore' | number
		  }
		| {
				group: string | [string, ...string[]]

				fallbackSort?: {
					type:
						| 'alphabetical'
						| 'natural'
						| 'line-length'
						| 'custom'
						| 'unsorted'
						| 'subgroup-order'
						| 'type-import-first'

					order?: 'asc' | 'desc'
					sortBy?: 'specifier' | 'path'
				}

				commentAbove?: string

				type?:
					| 'alphabetical'
					| 'natural'
					| 'line-length'
					| 'custom'
					| 'unsorted'
					| 'subgroup-order'
					| 'type-import-first'
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
				sortBy?: 'specifier' | 'path'
		  }
	)[]
	newlinesBetween?: 'ignore' | number

	maxLineLength?: number

	sortSideEffects?: boolean

	environment?: 'node' | 'bun'

	useExperimentalDependencyDetection?: boolean

	partitionByComment?:
		| boolean
		| (
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )
		  )
		| {
				block?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )

				line?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )
		  }

	partitionByNewLine?: boolean

	internalPattern?:
		| (
				| {
						pattern: string

						flags?: string
				  }
				| string
		  )[]
		| (
				| {
						pattern: string

						flags?: string
				  }
				| string
		  )
	tsconfig?: {
		rootDir: string

		filename?: string
	}
}[]
// ----- perfectionist/sort-interfaces -----
type PerfectionistSortInterfaces = {
	fallbackSort?: {
		type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		order?: 'asc' | 'desc'
		sortBy?: 'name' | 'value'
	}

	type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

	specialCharacters?: 'remove' | 'trim' | 'keep'

	ignoreCase?: boolean

	alphabet?: string

	locales?: string | string[]

	order?: 'asc' | 'desc'
	sortBy?: 'name' | 'value'

	customGroups?: (
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
					sortBy?: 'name' | 'value'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
				sortBy?: 'name' | 'value'

				anyOf: [
					{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						modifiers?: ('multiline' | 'optional' | 'required')[]

						selector?: 'index-signature' | 'method' | 'property' | 'member'

						elementValuePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					},
					...{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						modifiers?: ('multiline' | 'optional' | 'required')[]

						selector?: 'index-signature' | 'method' | 'property' | 'member'

						elementValuePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					}[],
				]
		  }
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
					sortBy?: 'name' | 'value'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
				sortBy?: 'name' | 'value'

				elementNamePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )

				modifiers?: ('multiline' | 'optional' | 'required')[]

				selector?: 'index-signature' | 'method' | 'property' | 'member'

				elementValuePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )
		  }
	)[]
	newlinesInside?: ('ignore' | number) | 'newlinesBetween'

	groups?: (
		| string
		| [string, ...string[]]
		| {
				newlinesBetween: 'ignore' | number
		  }
		| {
				group: string | [string, ...string[]]

				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
					sortBy?: 'name' | 'value'
				}

				commentAbove?: string

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
				sortBy?: 'name' | 'value'
		  }
	)[]
	newlinesBetween?: 'ignore' | number

	useConfigurationIf?: {
		allNamesMatchPattern?:
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )

		hasNumericKeysOnly?: boolean

		declarationCommentMatchesPattern?:
			| (
					| {
							scope?: 'shallow' | 'deep'

							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							scope?: 'shallow' | 'deep'

							pattern: string

							flags?: string
					  }
					| string
			  )

		matchesAstSelector?: string

		declarationMatchesPattern?:
			| (
					| {
							scope?: 'shallow' | 'deep'

							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							scope?: 'shallow' | 'deep'

							pattern: string

							flags?: string
					  }
					| string
			  )
	}

	partitionByComment?:
		| boolean
		| (
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )
		  )
		| {
				block?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )

				line?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )
		  }

	partitionByNewLine?: boolean
}[]
// ----- perfectionist/sort-intersection-types -----
type PerfectionistSortIntersectionTypes = {
	fallbackSort?: {
		type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		order?: 'asc' | 'desc'
	}

	type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

	specialCharacters?: 'remove' | 'trim' | 'keep'

	ignoreCase?: boolean

	alphabet?: string

	locales?: string | string[]

	order?: 'asc' | 'desc'

	customGroups?: (
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				anyOf: [
					{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						selector?:
							| 'intersection'
							| 'conditional'
							| 'function'
							| 'operator'
							| 'keyword'
							| 'literal'
							| 'nullish'
							| 'import'
							| 'object'
							| 'named'
							| 'tuple'
							| 'union'
					},
					...{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						selector?:
							| 'intersection'
							| 'conditional'
							| 'function'
							| 'operator'
							| 'keyword'
							| 'literal'
							| 'nullish'
							| 'import'
							| 'object'
							| 'named'
							| 'tuple'
							| 'union'
					}[],
				]
		  }
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				elementNamePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )

				selector?:
					| 'intersection'
					| 'conditional'
					| 'function'
					| 'operator'
					| 'keyword'
					| 'literal'
					| 'nullish'
					| 'import'
					| 'object'
					| 'named'
					| 'tuple'
					| 'union'
		  }
	)[]
	newlinesInside?: ('ignore' | number) | 'newlinesBetween'

	groups?: (
		| string
		| [string, ...string[]]
		| {
				newlinesBetween: 'ignore' | number
		  }
		| {
				group: string | [string, ...string[]]

				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				commentAbove?: string

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
		  }
	)[]
	newlinesBetween?: 'ignore' | number

	useConfigurationIf?: {
		allNamesMatchPattern?:
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )

		matchesAstSelector?: string
	}

	partitionByComment?:
		| boolean
		| (
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )
		  )
		| {
				block?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )

				line?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )
		  }

	partitionByNewLine?: boolean
	ignoreCallableTypes?: boolean
}[]
// ----- perfectionist/sort-jsx-props -----
type PerfectionistSortJsxProps = {
	fallbackSort?: {
		type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		order?: 'asc' | 'desc'
	}

	type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

	specialCharacters?: 'remove' | 'trim' | 'keep'

	ignoreCase?: boolean

	alphabet?: string

	locales?: string | string[]

	order?: 'asc' | 'desc'

	customGroups?: (
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				anyOf: [
					{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						modifiers?: ('shorthand' | 'multiline')[]

						selector?: 'prop'

						elementValuePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					},
					...{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						modifiers?: ('shorthand' | 'multiline')[]

						selector?: 'prop'

						elementValuePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					}[],
				]
		  }
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				elementNamePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )

				modifiers?: ('shorthand' | 'multiline')[]

				selector?: 'prop'

				elementValuePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )
		  }
	)[]
	newlinesInside?: ('ignore' | number) | 'newlinesBetween'

	groups?: (
		| string
		| [string, ...string[]]
		| {
				newlinesBetween: 'ignore' | number
		  }
		| {
				group: string | [string, ...string[]]

				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				commentAbove?: string

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
		  }
	)[]
	newlinesBetween?: 'ignore' | number

	useConfigurationIf?: {
		allNamesMatchPattern?:
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )

		matchesAstSelector?: string

		tagMatchesPattern?:
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )
	}

	partitionByNewLine?: boolean
}[]
// ----- perfectionist/sort-maps -----
type PerfectionistSortMaps = {
	fallbackSort?: {
		type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		order?: 'asc' | 'desc'
	}

	type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

	specialCharacters?: 'remove' | 'trim' | 'keep'

	ignoreCase?: boolean

	alphabet?: string

	locales?: string | string[]

	order?: 'asc' | 'desc'

	customGroups?: (
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				anyOf: [
					{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					},
					...{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					}[],
				]
		  }
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				elementNamePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )
		  }
	)[]
	newlinesInside?: ('ignore' | number) | 'newlinesBetween'

	groups?: (
		| string
		| [string, ...string[]]
		| {
				newlinesBetween: 'ignore' | number
		  }
		| {
				group: string | [string, ...string[]]

				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				commentAbove?: string

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
		  }
	)[]
	newlinesBetween?: 'ignore' | number

	useConfigurationIf?: {
		allNamesMatchPattern?:
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )

		matchesAstSelector?: string
	}

	partitionByComment?:
		| boolean
		| (
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )
		  )
		| {
				block?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )

				line?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )
		  }

	partitionByNewLine?: boolean
}[]
// ----- perfectionist/sort-modules -----
type PerfectionistSortModules =
	| []
	| [
			{
				fallbackSort?: {
					type:
						| 'alphabetical'
						| 'natural'
						| 'line-length'
						| 'custom'
						| 'unsorted'
						| 'subgroup-order'
						| 'usage'

					order?: 'asc' | 'desc'
				}

				type?:
					| 'alphabetical'
					| 'natural'
					| 'line-length'
					| 'custom'
					| 'unsorted'
					| 'subgroup-order'
					| 'usage'

				specialCharacters?: 'remove' | 'trim' | 'keep'

				ignoreCase?: boolean

				alphabet?: string

				locales?: string | string[]

				order?: 'asc' | 'desc'

				customGroups?: (
					| {
							fallbackSort?: {
								type:
									| 'alphabetical'
									| 'natural'
									| 'line-length'
									| 'custom'
									| 'unsorted'
									| 'subgroup-order'
									| 'usage'

								order?: 'asc' | 'desc'
							}

							type?:
								| 'alphabetical'
								| 'natural'
								| 'line-length'
								| 'custom'
								| 'unsorted'
								| 'subgroup-order'
								| 'usage'

							groupName: string
							newlinesInside?: 'ignore' | number

							order?: 'asc' | 'desc'

							anyOf: [
								{
									elementNamePattern?:
										| (
												| {
														pattern: string

														flags?: string
												  }
												| string
										  )[]
										| (
												| {
														pattern: string

														flags?: string
												  }
												| string
										  )

									modifiers?: ('arrow' | 'declare' | 'default' | 'async' | 'decorated' | 'export')[]

									selector?: 'enum' | 'function' | 'interface' | 'type' | 'class'

									decoratorNamePattern?:
										| (
												| {
														pattern: string

														flags?: string
												  }
												| string
										  )[]
										| (
												| {
														pattern: string

														flags?: string
												  }
												| string
										  )
								},
								...{
									elementNamePattern?:
										| (
												| {
														pattern: string

														flags?: string
												  }
												| string
										  )[]
										| (
												| {
														pattern: string

														flags?: string
												  }
												| string
										  )

									modifiers?: ('arrow' | 'declare' | 'default' | 'async' | 'decorated' | 'export')[]

									selector?: 'enum' | 'function' | 'interface' | 'type' | 'class'

									decoratorNamePattern?:
										| (
												| {
														pattern: string

														flags?: string
												  }
												| string
										  )[]
										| (
												| {
														pattern: string

														flags?: string
												  }
												| string
										  )
								}[],
							]
					  }
					| {
							fallbackSort?: {
								type:
									| 'alphabetical'
									| 'natural'
									| 'line-length'
									| 'custom'
									| 'unsorted'
									| 'subgroup-order'
									| 'usage'

								order?: 'asc' | 'desc'
							}

							type?:
								| 'alphabetical'
								| 'natural'
								| 'line-length'
								| 'custom'
								| 'unsorted'
								| 'subgroup-order'
								| 'usage'

							groupName: string
							newlinesInside?: 'ignore' | number

							order?: 'asc' | 'desc'

							elementNamePattern?:
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )[]
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )

							modifiers?: ('arrow' | 'declare' | 'default' | 'async' | 'decorated' | 'export')[]

							selector?: 'enum' | 'function' | 'interface' | 'type' | 'class'

							decoratorNamePattern?:
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )[]
								| (
										| {
												pattern: string

												flags?: string
										  }
										| string
								  )
					  }
				)[]
				newlinesInside?: ('ignore' | number) | 'newlinesBetween'

				groups?: (
					| string
					| [string, ...string[]]
					| {
							newlinesBetween: 'ignore' | number
					  }
					| {
							group: string | [string, ...string[]]

							fallbackSort?: {
								type:
									| 'alphabetical'
									| 'natural'
									| 'line-length'
									| 'custom'
									| 'unsorted'
									| 'subgroup-order'
									| 'usage'

								order?: 'asc' | 'desc'
							}

							commentAbove?: string

							type?:
								| 'alphabetical'
								| 'natural'
								| 'line-length'
								| 'custom'
								| 'unsorted'
								| 'subgroup-order'
								| 'usage'
							newlinesInside?: 'ignore' | number

							order?: 'asc' | 'desc'
					  }
				)[]
				newlinesBetween?: 'ignore' | number

				additionalModuleBlockTypes?: string[]

				sortArrowFunctions?: boolean

				useExperimentalDependencyDetection?: boolean
				newlinesBetweenOverloadSignatures?: 'ignore' | number

				partitionByComment?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )
					| {
							block?:
								| boolean
								| (
										| (
												| {
														pattern: string

														flags?: string
												  }
												| string
										  )[]
										| (
												| {
														pattern: string

														flags?: string
												  }
												| string
										  )
								  )

							line?:
								| boolean
								| (
										| (
												| {
														pattern: string

														flags?: string
												  }
												| string
										  )[]
										| (
												| {
														pattern: string

														flags?: string
												  }
												| string
										  )
								  )
					  }

				partitionByNewLine?: boolean
				tsconfig?: {
					rootDir: string

					filename?: string
				}
			},
	  ]
// ----- perfectionist/sort-named-exports -----
type PerfectionistSortNamedExports = {
	fallbackSort?: {
		type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		order?: 'asc' | 'desc'
	}

	type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

	specialCharacters?: 'remove' | 'trim' | 'keep'

	ignoreCase?: boolean

	alphabet?: string

	locales?: string | string[]

	order?: 'asc' | 'desc'

	customGroups?: (
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				anyOf: [
					{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						modifiers?: ('value' | 'type')[]

						selector?: 'export'
					},
					...{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						modifiers?: ('value' | 'type')[]

						selector?: 'export'
					}[],
				]
		  }
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				elementNamePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )

				modifiers?: ('value' | 'type')[]

				selector?: 'export'
		  }
	)[]
	newlinesInside?: ('ignore' | number) | 'newlinesBetween'

	groups?: (
		| string
		| [string, ...string[]]
		| {
				newlinesBetween: 'ignore' | number
		  }
		| {
				group: string | [string, ...string[]]

				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				commentAbove?: string

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
		  }
	)[]
	newlinesBetween?: 'ignore' | number

	useConfigurationIf?: {
		allNamesMatchPattern?:
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )

		matchesAstSelector?: string
	}

	ignoreAlias?: boolean

	partitionByComment?:
		| boolean
		| (
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )
		  )
		| {
				block?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )

				line?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )
		  }

	partitionByNewLine?: boolean
}[]
// ----- perfectionist/sort-named-imports -----
type PerfectionistSortNamedImports = {
	fallbackSort?: {
		type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		order?: 'asc' | 'desc'
	}

	type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

	specialCharacters?: 'remove' | 'trim' | 'keep'

	ignoreCase?: boolean

	alphabet?: string

	locales?: string | string[]

	order?: 'asc' | 'desc'

	customGroups?: (
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				anyOf: [
					{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						modifiers?: ('value' | 'type')[]

						selector?: 'import'
					},
					...{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						modifiers?: ('value' | 'type')[]

						selector?: 'import'
					}[],
				]
		  }
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				elementNamePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )

				modifiers?: ('value' | 'type')[]

				selector?: 'import'
		  }
	)[]
	newlinesInside?: ('ignore' | number) | 'newlinesBetween'

	groups?: (
		| string
		| [string, ...string[]]
		| {
				newlinesBetween: 'ignore' | number
		  }
		| {
				group: string | [string, ...string[]]

				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				commentAbove?: string

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
		  }
	)[]
	newlinesBetween?: 'ignore' | number

	useConfigurationIf?: {
		allNamesMatchPattern?:
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )

		matchesAstSelector?: string
	}

	ignoreAlias?: boolean

	partitionByComment?:
		| boolean
		| (
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )
		  )
		| {
				block?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )

				line?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )
		  }

	partitionByNewLine?: boolean
}[]
// ----- perfectionist/sort-object-types -----
type PerfectionistSortObjectTypes = {
	fallbackSort?: {
		type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		order?: 'asc' | 'desc'
		sortBy?: 'name' | 'value'
	}

	type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

	specialCharacters?: 'remove' | 'trim' | 'keep'

	ignoreCase?: boolean

	alphabet?: string

	locales?: string | string[]

	order?: 'asc' | 'desc'
	sortBy?: 'name' | 'value'

	customGroups?: (
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
					sortBy?: 'name' | 'value'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
				sortBy?: 'name' | 'value'

				anyOf: [
					{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						modifiers?: ('multiline' | 'optional' | 'required')[]

						selector?: 'index-signature' | 'method' | 'property' | 'member'

						elementValuePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					},
					...{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						modifiers?: ('multiline' | 'optional' | 'required')[]

						selector?: 'index-signature' | 'method' | 'property' | 'member'

						elementValuePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					}[],
				]
		  }
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
					sortBy?: 'name' | 'value'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
				sortBy?: 'name' | 'value'

				elementNamePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )

				modifiers?: ('multiline' | 'optional' | 'required')[]

				selector?: 'index-signature' | 'method' | 'property' | 'member'

				elementValuePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )
		  }
	)[]
	newlinesInside?: ('ignore' | number) | 'newlinesBetween'

	groups?: (
		| string
		| [string, ...string[]]
		| {
				newlinesBetween: 'ignore' | number
		  }
		| {
				group: string | [string, ...string[]]

				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
					sortBy?: 'name' | 'value'
				}

				commentAbove?: string

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
				sortBy?: 'name' | 'value'
		  }
	)[]
	newlinesBetween?: 'ignore' | number

	useConfigurationIf?: {
		allNamesMatchPattern?:
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )

		hasNumericKeysOnly?: boolean

		declarationCommentMatchesPattern?:
			| (
					| {
							scope?: 'shallow' | 'deep'

							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							scope?: 'shallow' | 'deep'

							pattern: string

							flags?: string
					  }
					| string
			  )

		matchesAstSelector?: string

		declarationMatchesPattern?:
			| (
					| {
							scope?: 'shallow' | 'deep'

							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							scope?: 'shallow' | 'deep'

							pattern: string

							flags?: string
					  }
					| string
			  )
	}

	partitionByComment?:
		| boolean
		| (
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )
		  )
		| {
				block?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )

				line?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )
		  }

	partitionByNewLine?: boolean
}[]
// ----- perfectionist/sort-objects -----
type PerfectionistSortObjects = {
	fallbackSort?: {
		type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		order?: 'asc' | 'desc'
		sortBy?: 'name' | 'value'
	}

	type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

	specialCharacters?: 'remove' | 'trim' | 'keep'

	ignoreCase?: boolean

	alphabet?: string

	locales?: string | string[]

	order?: 'asc' | 'desc'
	sortBy?: 'name' | 'value'

	customGroups?: (
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
					sortBy?: 'name' | 'value'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
				sortBy?: 'name' | 'value'

				anyOf: [
					{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						modifiers?: 'multiline'[]

						selector?: 'method' | 'property' | 'member'

						elementValuePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					},
					...{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						modifiers?: 'multiline'[]

						selector?: 'method' | 'property' | 'member'

						elementValuePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					}[],
				]
		  }
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
					sortBy?: 'name' | 'value'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
				sortBy?: 'name' | 'value'

				elementNamePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )

				modifiers?: 'multiline'[]

				selector?: 'method' | 'property' | 'member'

				elementValuePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )
		  }
	)[]
	newlinesInside?: ('ignore' | number) | 'newlinesBetween'

	groups?: (
		| string
		| [string, ...string[]]
		| {
				newlinesBetween: 'ignore' | number
		  }
		| {
				group: string | [string, ...string[]]

				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
					sortBy?: 'name' | 'value'
				}

				commentAbove?: string

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
				sortBy?: 'name' | 'value'
		  }
	)[]
	newlinesBetween?: 'ignore' | number

	useConfigurationIf?: {
		allNamesMatchPattern?:
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )

		objectType?: 'destructured' | 'non-destructured'

		hasNumericKeysOnly?: boolean

		declarationCommentMatchesPattern?:
			| (
					| {
							scope?: 'shallow' | 'deep'

							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							scope?: 'shallow' | 'deep'

							pattern: string

							flags?: string
					  }
					| string
			  )

		callingFunctionNamePattern?:
			| (
					| {
							scope?: 'shallow' | 'deep'

							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							scope?: 'shallow' | 'deep'

							pattern: string

							flags?: string
					  }
					| string
			  )

		matchesAstSelector?: string

		declarationMatchesPattern?:
			| (
					| {
							scope?: 'shallow' | 'deep'

							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							scope?: 'shallow' | 'deep'

							pattern: string

							flags?: string
					  }
					| string
			  )
	}

	partitionByComputedKey?: boolean

	styledComponents?: boolean

	useExperimentalDependencyDetection?: boolean

	ignoreCallbackDependenciesPatterns?:
		| (
				| {
						pattern: string

						flags?: string
				  }
				| string
		  )[]
		| (
				| {
						pattern: string

						flags?: string
				  }
				| string
		  )

	partitionByComment?:
		| boolean
		| (
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )
		  )
		| {
				block?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )

				line?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )
		  }

	partitionByNewLine?: boolean
}[]
// ----- perfectionist/sort-sets -----
type PerfectionistSortSets = {
	fallbackSort?: {
		type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		order?: 'asc' | 'desc'
	}

	type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

	specialCharacters?: 'remove' | 'trim' | 'keep'

	ignoreCase?: boolean

	alphabet?: string

	locales?: string | string[]

	order?: 'asc' | 'desc'

	customGroups?: (
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				anyOf: [
					{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						selector?: 'literal'
					},
					...{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						selector?: 'literal'
					}[],
				]
		  }
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				elementNamePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )

				selector?: 'literal'
		  }
	)[]
	newlinesInside?: ('ignore' | number) | 'newlinesBetween'

	groups?: (
		| string
		| [string, ...string[]]
		| {
				newlinesBetween: 'ignore' | number
		  }
		| {
				group: string | [string, ...string[]]

				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				commentAbove?: string

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
		  }
	)[]
	newlinesBetween?: 'ignore' | number

	useConfigurationIf?: {
		allNamesMatchPattern?:
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )

		matchesAstSelector?: string
	}

	partitionByComment?:
		| boolean
		| (
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )
		  )
		| {
				block?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )

				line?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )
		  }

	partitionByNewLine?: boolean
}[]
// ----- perfectionist/sort-switch-case -----
type PerfectionistSortSwitchCase =
	| []
	| [
			{
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				specialCharacters?: 'remove' | 'trim' | 'keep'

				ignoreCase?: boolean

				alphabet?: string

				locales?: string | string[]

				order?: 'asc' | 'desc'
			},
	  ]
// ----- perfectionist/sort-union-types -----
type PerfectionistSortUnionTypes = {
	fallbackSort?: {
		type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		order?: 'asc' | 'desc'
	}

	type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

	specialCharacters?: 'remove' | 'trim' | 'keep'

	ignoreCase?: boolean

	alphabet?: string

	locales?: string | string[]

	order?: 'asc' | 'desc'

	customGroups?: (
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				anyOf: [
					{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						selector?:
							| 'intersection'
							| 'conditional'
							| 'function'
							| 'operator'
							| 'keyword'
							| 'literal'
							| 'nullish'
							| 'import'
							| 'object'
							| 'named'
							| 'tuple'
							| 'union'
					},
					...{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						selector?:
							| 'intersection'
							| 'conditional'
							| 'function'
							| 'operator'
							| 'keyword'
							| 'literal'
							| 'nullish'
							| 'import'
							| 'object'
							| 'named'
							| 'tuple'
							| 'union'
					}[],
				]
		  }
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				elementNamePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )

				selector?:
					| 'intersection'
					| 'conditional'
					| 'function'
					| 'operator'
					| 'keyword'
					| 'literal'
					| 'nullish'
					| 'import'
					| 'object'
					| 'named'
					| 'tuple'
					| 'union'
		  }
	)[]
	newlinesInside?: ('ignore' | number) | 'newlinesBetween'

	groups?: (
		| string
		| [string, ...string[]]
		| {
				newlinesBetween: 'ignore' | number
		  }
		| {
				group: string | [string, ...string[]]

				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				commentAbove?: string

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
		  }
	)[]
	newlinesBetween?: 'ignore' | number

	useConfigurationIf?: {
		allNamesMatchPattern?:
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )

		matchesAstSelector?: string
	}

	partitionByComment?:
		| boolean
		| (
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )
		  )
		| {
				block?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )

				line?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )
		  }

	partitionByNewLine?: boolean
}[]
// ----- perfectionist/sort-variable-declarations -----
type PerfectionistSortVariableDeclarations = {
	fallbackSort?: {
		type: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

		order?: 'asc' | 'desc'
	}

	type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

	specialCharacters?: 'remove' | 'trim' | 'keep'

	ignoreCase?: boolean

	alphabet?: string

	locales?: string | string[]

	order?: 'asc' | 'desc'

	customGroups?: (
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				anyOf: [
					{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						selector?: 'initialized' | 'uninitialized'
					},
					...{
						elementNamePattern?:
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )

						selector?: 'initialized' | 'uninitialized'
					}[],
				]
		  }
		| {
				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

				groupName: string
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'

				elementNamePattern?:
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )[]
					| (
							| {
									pattern: string

									flags?: string
							  }
							| string
					  )

				selector?: 'initialized' | 'uninitialized'
		  }
	)[]
	newlinesInside?: ('ignore' | number) | 'newlinesBetween'

	groups?: (
		| string
		| [string, ...string[]]
		| {
				newlinesBetween: 'ignore' | number
		  }
		| {
				group: string | [string, ...string[]]

				fallbackSort?: {
					type:
						'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'

					order?: 'asc' | 'desc'
				}

				commentAbove?: string

				type?: 'alphabetical' | 'natural' | 'line-length' | 'custom' | 'unsorted' | 'subgroup-order'
				newlinesInside?: 'ignore' | number

				order?: 'asc' | 'desc'
		  }
	)[]
	newlinesBetween?: 'ignore' | number

	useConfigurationIf?: {
		allNamesMatchPattern?:
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )[]
			| (
					| {
							pattern: string

							flags?: string
					  }
					| string
			  )

		matchesAstSelector?: string
	}

	useExperimentalDependencyDetection?: boolean

	ignoreCallbackDependenciesPatterns?:
		| (
				| {
						pattern: string

						flags?: string
				  }
				| string
		  )[]
		| (
				| {
						pattern: string

						flags?: string
				  }
				| string
		  )

	partitionByComment?:
		| boolean
		| (
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )[]
				| (
						| {
								pattern: string

								flags?: string
						  }
						| string
				  )
		  )
		| {
				block?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )

				line?:
					| boolean
					| (
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )[]
							| (
									| {
											pattern: string

											flags?: string
									  }
									| string
							  )
					  )
		  }

	partitionByNewLine?: boolean
}[]
// ----- prefer-arrow-callback -----
type PreferArrowCallback =
	| []
	| [
			{
				allowNamedFunctions?: boolean
				allowUnboundThis?: boolean
			},
	  ]
// ----- prefer-const -----
type PreferConst =
	| []
	| [
			{
				destructuring?: 'any' | 'all'
				ignoreReadBeforeAssign?: boolean
			},
	  ]
// ----- prefer-destructuring -----
type PreferDestructuring =
	| []
	| [
			| {
					VariableDeclarator?: {
						array?: boolean
						object?: boolean
					}
					AssignmentExpression?: {
						array?: boolean
						object?: boolean
					}
			  }
			| {
					array?: boolean
					object?: boolean
			  },
	  ]
	| [
			(
				| {
						VariableDeclarator?: {
							array?: boolean
							object?: boolean
						}
						AssignmentExpression?: {
							array?: boolean
							object?: boolean
						}
				  }
				| {
						array?: boolean
						object?: boolean
				  }
			),
			{
				enforceForRenamedProperties?: boolean
			},
	  ]
// ----- prefer-promise-reject-errors -----
type PreferPromiseRejectErrors =
	| []
	| [
			{
				allowEmptyReject?: boolean
			},
	  ]
// ----- prefer-reflect -----
type PreferReflect =
	| []
	| [
			{
				exceptions?: (
					| 'apply'
					| 'call'
					| 'delete'
					| 'defineProperty'
					| 'getOwnPropertyDescriptor'
					| 'getPrototypeOf'
					| 'setPrototypeOf'
					| 'isExtensible'
					| 'getOwnPropertyNames'
					| 'preventExtensions'
				)[]
			},
	  ]
// ----- prefer-regex-literals -----
type PreferRegexLiterals =
	| []
	| [
			{
				disallowRedundantWrapping?: boolean
			},
	  ]
// ----- preserve-caught-error -----
type PreserveCaughtError =
	| []
	| [
			{
				requireCatchParameter?: boolean

				errorClassNames?: (
					| string
					| {
							name: string
							argumentPosition: number
					  }
				)[]
			},
	  ]
// ----- quote-props -----
type QuoteProps =
	| []
	| ['always' | 'as-needed' | 'consistent' | 'consistent-as-needed']
	| []
	| ['always' | 'as-needed' | 'consistent' | 'consistent-as-needed']
	| [
			'always' | 'as-needed' | 'consistent' | 'consistent-as-needed',
			{
				keywords?: boolean
				unnecessary?: boolean
				numbers?: boolean
			},
	  ]
// ----- quotes -----
type Quotes =
	| []
	| ['single' | 'double' | 'backtick']
	| [
			'single' | 'double' | 'backtick',
			(
				| 'avoid-escape'
				| {
						avoidEscape?: boolean
						allowTemplateLiterals?: boolean
				  }
			),
	  ]
// ----- radix -----
type Radix = [] | ['always' | 'as-needed']
// ----- react/dom-no-unknown-property -----
type ReactDomNoUnknownProperty =
	| []
	| [
			{
				ignore?: string[]

				requireDataLowercase?: boolean
			},
	  ]
// ----- react/dom-no-unsafe-target-blank -----
type ReactDomNoUnsafeTargetBlank =
	| []
	| [
			{
				allowReferrer?: boolean
			},
	  ]
// ----- react/exhaustive-deps -----
type ReactExhaustiveDeps =
	| []
	| [
			{
				additionalHooks?: string
				enableDangerousAutofixThisMayCauseInfiniteLoops?: boolean
				experimental_autoDependenciesHooks?: string[]
				requireExplicitEffectDeps?: boolean
			},
	  ]
// ----- react/jsx-no-useless-fragment -----
type ReactJsxNoUselessFragment =
	| []
	| [
			{
				allowEmptyFragment?: boolean

				allowExpressions?: boolean
			},
	  ]
// ----- react/no-unstable-default-props -----
type ReactNoUnstableDefaultProps =
	| []
	| [
			{
				safeDefaultProps?: string[]
			},
	  ]
// ----- react/rules-of-hooks -----
type ReactRulesOfHooks =
	| []
	| [
			{
				additionalHooks?: string
			},
	  ]
// ----- react/unstable-exhaustive-deps -----
type ReactUnstableExhaustiveDeps =
	| []
	| [
			{
				additionalHooks?: string
				enableDangerousAutofixThisMayCauseInfiniteLoops?: boolean
				experimental_autoDependenciesHooks?: string[]
				hooks?: {
					name: string
					closureIndex?: number
					dependenciesIndex?: number
					stableResult?: boolean | number | [number, ...number[]]
				}[]
				requireExplicitEffectDeps?: boolean
			},
	  ]
// ----- react/use-state -----
type ReactUseState =
	| []
	| [
			{
				enforceAssignment?: boolean

				enforceLazyInitialization?: boolean

				enforceSetterName?: boolean
			},
	  ]
// ----- react/x-exhaustive-deps -----
type ReactXExhaustiveDeps =
	| []
	| [
			{
				additionalHooks?: string
				enableDangerousAutofixThisMayCauseInfiniteLoops?: boolean
				experimental_autoDependenciesHooks?: string[]
				requireExplicitEffectDeps?: boolean
			},
	  ]
// ----- react/x-no-unstable-default-props -----
type ReactXNoUnstableDefaultProps =
	| []
	| [
			{
				safeDefaultProps?: string[]
			},
	  ]
// ----- react/x-rules-of-hooks -----
type ReactXRulesOfHooks =
	| []
	| [
			{
				additionalHooks?: string
			},
	  ]
// ----- react/x-use-state -----
type ReactXUseState =
	| []
	| [
			{
				enforceAssignment?: boolean

				enforceLazyInitialization?: boolean

				enforceSetterName?: boolean
			},
	  ]
// ----- regexp/hexadecimal-escape -----
type RegexpHexadecimalEscape = [] | ['always' | 'never']
// ----- regexp/letter-case -----
type RegexpLetterCase =
	| []
	| [
			{
				caseInsensitive?: 'lowercase' | 'uppercase' | 'ignore'
				unicodeEscape?: 'lowercase' | 'uppercase' | 'ignore'
				hexadecimalEscape?: 'lowercase' | 'uppercase' | 'ignore'
				controlEscape?: 'lowercase' | 'uppercase' | 'ignore'
			},
	  ]
// ----- regexp/match-any -----
type RegexpMatchAny =
	| []
	| [
			{
				allows?: [
					'[\\s\\S]' | '[\\S\\s]' | '[^]' | 'dotAll',
					...('[\\s\\S]' | '[\\S\\s]' | '[^]' | 'dotAll')[],
				]
			},
	  ]
// ----- regexp/no-dupe-disjunctions -----
type RegexpNoDupeDisjunctions =
	| []
	| [
			{
				report?: 'all' | 'trivial' | 'interesting'
				reportExponentialBacktracking?: 'none' | 'certain' | 'potential'
				reportUnreachable?: 'certain' | 'potential'
			},
	  ]
// ----- regexp/no-lazy-ends -----
type RegexpNoLazyEnds =
	| []
	| [
			{
				ignorePartial?: boolean
			},
	  ]
// ----- regexp/no-legacy-features -----
type RegexpNoLegacyFeatures =
	| []
	| [
			{
				staticProperties?: (
					| 'input'
					| '$_'
					| 'lastMatch'
					| '$&'
					| 'lastParen'
					| '$+'
					| 'leftContext'
					| '$`'
					| 'rightContext'
					| "$'"
					| '$1'
					| '$2'
					| '$3'
					| '$4'
					| '$5'
					| '$6'
					| '$7'
					| '$8'
					| '$9'
				)[]
				prototypeMethods?: 'compile'[]
			},
	  ]
// ----- regexp/no-misleading-capturing-group -----
type RegexpNoMisleadingCapturingGroup =
	| []
	| [
			{
				reportBacktrackingEnds?: boolean
			},
	  ]
// ----- regexp/no-misleading-unicode-character -----
type RegexpNoMisleadingUnicodeCharacter =
	| []
	| [
			{
				fixable?: boolean
			},
	  ]
// ----- regexp/no-missing-g-flag -----
type RegexpNoMissingGFlag =
	| []
	| [
			{
				strictTypes?: boolean
			},
	  ]
// ----- regexp/no-obscure-range -----
type RegexpNoObscureRange =
	| []
	| [
			{
				allowed?:
					| ('all' | 'alphanumeric')
					| ['all' | 'alphanumeric']
					| ['alphanumeric' | string, ...('alphanumeric' | string)[]]
			},
	  ]
// ----- regexp/no-super-linear-backtracking -----
type RegexpNoSuperLinearBacktracking =
	| []
	| [
			{
				report?: 'certain' | 'potential'
			},
	  ]
// ----- regexp/no-super-linear-move -----
type RegexpNoSuperLinearMove =
	| []
	| [
			{
				report?: 'certain' | 'potential'
				ignoreSticky?: boolean
				ignorePartial?: boolean
			},
	  ]
// ----- regexp/no-unused-capturing-group -----
type RegexpNoUnusedCapturingGroup =
	| []
	| [
			{
				fixable?: boolean
				allowNamed?: boolean
			},
	  ]
// ----- regexp/no-useless-character-class -----
type RegexpNoUselessCharacterClass =
	| []
	| [
			{
				ignores?: string[]
			},
	  ]
// ----- regexp/no-useless-flag -----
type RegexpNoUselessFlag =
	| []
	| [
			{
				ignore?: ('i' | 'm' | 's' | 'g' | 'y')[]
				strictTypes?: boolean
			},
	  ]
// ----- regexp/no-useless-non-capturing-group -----
type RegexpNoUselessNonCapturingGroup =
	| []
	| [
			{
				allowTop?: boolean | ('always' | 'never' | 'partial')
			},
	  ]
// ----- regexp/optimal-quantifier-concatenation -----
type RegexpOptimalQuantifierConcatenation =
	| []
	| [
			{
				capturingGroups?: 'ignore' | 'report'
			},
	  ]
// ----- regexp/prefer-character-class -----
type RegexpPreferCharacterClass =
	| []
	| [
			{
				minAlternatives?: number
			},
	  ]
// ----- regexp/prefer-d -----
type RegexpPreferD =
	| []
	| [
			{
				insideCharacterClass?: 'ignore' | 'range' | 'd'
			},
	  ]
// ----- regexp/prefer-lookaround -----
type RegexpPreferLookaround =
	| []
	| [
			{
				lookbehind?: boolean
				strictTypes?: boolean
			},
	  ]
// ----- regexp/prefer-named-replacement -----
type RegexpPreferNamedReplacement =
	| []
	| [
			{
				strictTypes?: boolean
			},
	  ]
// ----- regexp/prefer-quantifier -----
type RegexpPreferQuantifier =
	| []
	| [
			{
				allows?: string[]
			},
	  ]
// ----- regexp/prefer-range -----
type RegexpPreferRange =
	| []
	| [
			{
				target?:
					| ('all' | 'alphanumeric')
					| ['all' | 'alphanumeric']
					| ['alphanumeric' | string, ...('alphanumeric' | string)[]]
			},
	  ]
// ----- regexp/prefer-result-array-groups -----
type RegexpPreferResultArrayGroups =
	| []
	| [
			{
				strictTypes?: boolean
			},
	  ]
// ----- regexp/sort-character-class-elements -----
type RegexpSortCharacterClassElements =
	| []
	| [
			{
				order?: ('\\s' | '\\w' | '\\d' | '\\p' | '*' | '\\q' | '[]')[]
			},
	  ]
// ----- regexp/unicode-escape -----
type RegexpUnicodeEscape = [] | ['unicodeCodePointEscape' | 'unicodeEscape']
// ----- regexp/unicode-property -----
type RegexpUnicodeProperty =
	| []
	| [
			{
				generalCategory?: 'always' | 'never' | 'ignore'
				key?: 'short' | 'long' | 'ignore'
				property?:
					| ('short' | 'long' | 'ignore')
					| {
							binary?: 'short' | 'long' | 'ignore'
							generalCategory?: 'short' | 'long' | 'ignore'
							script?: 'short' | 'long' | 'ignore'
					  }
			},
	  ]
// ----- require-atomic-updates -----
type RequireAtomicUpdates =
	| []
	| [
			{
				allowProperties?: boolean
			},
	  ]
// ----- require-unicode-regexp -----
type RequireUnicodeRegexp =
	| []
	| [
			{
				requireFlag?: 'u' | 'v'
			},
	  ]
// ----- rest-spread-spacing -----
type RestSpreadSpacing = [] | ['always' | 'never']
// ----- semi -----
type Semi =
	| []
	| ['never']
	| [
			'never',
			{
				beforeStatementContinuationChars?: 'always' | 'any' | 'never'
			},
	  ]
	| []
	| ['always']
	| [
			'always',
			{
				omitLastInOneLineBlock?: boolean
				omitLastInOneLineClassBody?: boolean
			},
	  ]
// ----- semi-spacing -----
type SemiSpacing =
	| []
	| [
			{
				before?: boolean
				after?: boolean
			},
	  ]
// ----- semi-style -----
type SemiStyle = [] | ['last' | 'first']
// ----- sort-imports -----
type SortImports =
	| []
	| [
			{
				ignoreCase?: boolean

				memberSyntaxSortOrder?: [
					'none' | 'all' | 'multiple' | 'single',
					'none' | 'all' | 'multiple' | 'single',
					'none' | 'all' | 'multiple' | 'single',
					'none' | 'all' | 'multiple' | 'single',
				]
				ignoreDeclarationSort?: boolean
				ignoreMemberSort?: boolean
				allowSeparatedGroups?: boolean
			},
	  ]
// ----- sort-keys -----
type SortKeys =
	| []
	| ['asc' | 'desc']
	| [
			'asc' | 'desc',
			{
				caseSensitive?: boolean
				natural?: boolean
				minKeys?: number
				allowLineSeparatedGroups?: boolean
				ignoreComputedKeys?: boolean
			},
	  ]
// ----- sort-vars -----
type SortVars =
	| []
	| [
			{
				ignoreCase?: boolean
			},
	  ]
// ----- space-before-blocks -----
type SpaceBeforeBlocks =
	| []
	| [
			| ('always' | 'never')
			| {
					keywords?: 'always' | 'never' | 'off'
					functions?: 'always' | 'never' | 'off'
					classes?: 'always' | 'never' | 'off'
			  },
	  ]
// ----- space-before-function-paren -----
type SpaceBeforeFunctionParen =
	| []
	| [
			| ('always' | 'never')
			| {
					anonymous?: 'always' | 'never' | 'ignore'
					named?: 'always' | 'never' | 'ignore'
					asyncArrow?: 'always' | 'never' | 'ignore'
			  },
	  ]
// ----- space-in-parens -----
type SpaceInParens =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				exceptions?: ('{}' | '[]' | '()' | 'empty')[]
			},
	  ]
// ----- space-infix-ops -----
type SpaceInfixOps =
	| []
	| [
			{
				int32Hint?: boolean
			},
	  ]
// ----- space-unary-ops -----
type SpaceUnaryOps =
	| []
	| [
			{
				words?: boolean
				nonwords?: boolean
				overrides?: {
					[k: string]: boolean | undefined
				}
			},
	  ]
// ----- spaced-comment -----
type SpacedComment =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				exceptions?: string[]
				markers?: string[]
				line?: {
					exceptions?: string[]
					markers?: string[]
				}
				block?: {
					exceptions?: string[]
					markers?: string[]
					balanced?: boolean
				}
			},
	  ]
// ----- strict -----
type Strict = [] | ['never' | 'global' | 'function' | 'safe']
// ----- stylistic/array-bracket-newline -----
type StylisticArrayBracketNewline =
	| []
	| [
			| ('always' | 'never' | 'consistent')
			| {
					multiline?: boolean
					minItems?: number | null
			  },
	  ]
// ----- stylistic/array-bracket-spacing -----
type StylisticArrayBracketSpacing =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				singleValue?: boolean
				objectsInArrays?: boolean
				arraysInArrays?: boolean
			},
	  ]
// ----- stylistic/array-element-newline -----
type StylisticArrayElementNewline =
	| []
	| [
			| _StylisticArrayElementNewlineBasicConfig
			| {
					ArrayExpression?: _StylisticArrayElementNewlineBasicConfig
					ArrayPattern?: _StylisticArrayElementNewlineBasicConfig
			  },
	  ]
type _StylisticArrayElementNewlineBasicConfig =
	| ('always' | 'never' | 'consistent')
	| {
			consistent?: boolean
			multiline?: boolean
			minItems?: number | null
	  }
// ----- stylistic/arrow-parens -----
type StylisticArrowParens =
	| []
	| ['always' | 'as-needed']
	| [
			'always' | 'as-needed',
			{
				requireForBlockBody?: boolean
			},
	  ]
// ----- stylistic/arrow-spacing -----
type StylisticArrowSpacing =
	| []
	| [
			{
				before?: boolean
				after?: boolean
			},
	  ]
// ----- stylistic/block-spacing -----
type StylisticBlockSpacing = [] | ['always' | 'never']
// ----- stylistic/brace-style -----
type StylisticBraceStyle =
	| []
	| ['1tbs' | 'stroustrup' | 'allman']
	| [
			'1tbs' | 'stroustrup' | 'allman',
			{
				allowSingleLine?: boolean
			},
	  ]
// ----- stylistic/comma-dangle -----
type StylisticCommaDangle =
	| []
	| [
			| _StylisticCommaDangleValue
			| {
					arrays?: _StylisticCommaDangleValueWithIgnore
					objects?: _StylisticCommaDangleValueWithIgnore
					imports?: _StylisticCommaDangleValueWithIgnore
					exports?: _StylisticCommaDangleValueWithIgnore
					functions?: _StylisticCommaDangleValueWithIgnore
					importAttributes?: _StylisticCommaDangleValueWithIgnore
					dynamicImports?: _StylisticCommaDangleValueWithIgnore
					enums?: _StylisticCommaDangleValueWithIgnore
					generics?: _StylisticCommaDangleValueWithIgnore
					tuples?: _StylisticCommaDangleValueWithIgnore
			  },
	  ]
type _StylisticCommaDangleValue = 'always-multiline' | 'always' | 'never' | 'only-multiline'
type _StylisticCommaDangleValueWithIgnore =
	'always-multiline' | 'always' | 'never' | 'only-multiline' | 'ignore'
// ----- stylistic/comma-spacing -----
type StylisticCommaSpacing =
	| []
	| [
			{
				before?: boolean
				after?: boolean
			},
	  ]
// ----- stylistic/comma-style -----
type StylisticCommaStyle =
	| []
	| ['first' | 'last']
	| [
			'first' | 'last',
			{
				exceptions?: {
					[k: string]: boolean | undefined
				}
			},
	  ]
// ----- stylistic/computed-property-spacing -----
type StylisticComputedPropertySpacing =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				enforceForClassMembers?: boolean
			},
	  ]
// ----- stylistic/curly-newline -----
type StylisticCurlyNewline =
	| []
	| [
			| ('always' | 'never')
			| {
					IfStatementConsequent?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minElements?: number
								consistent?: boolean
						  }
					IfStatementAlternative?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minElements?: number
								consistent?: boolean
						  }
					DoWhileStatement?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minElements?: number
								consistent?: boolean
						  }
					ForInStatement?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minElements?: number
								consistent?: boolean
						  }
					ForOfStatement?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minElements?: number
								consistent?: boolean
						  }
					ForStatement?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minElements?: number
								consistent?: boolean
						  }
					WhileStatement?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minElements?: number
								consistent?: boolean
						  }
					SwitchStatement?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minElements?: number
								consistent?: boolean
						  }
					SwitchCase?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minElements?: number
								consistent?: boolean
						  }
					TryStatementBlock?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minElements?: number
								consistent?: boolean
						  }
					TryStatementHandler?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minElements?: number
								consistent?: boolean
						  }
					TryStatementFinalizer?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minElements?: number
								consistent?: boolean
						  }
					BlockStatement?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minElements?: number
								consistent?: boolean
						  }
					ArrowFunctionExpression?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minElements?: number
								consistent?: boolean
						  }
					FunctionDeclaration?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minElements?: number
								consistent?: boolean
						  }
					FunctionExpression?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minElements?: number
								consistent?: boolean
						  }
					Property?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minElements?: number
								consistent?: boolean
						  }
					ClassBody?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minElements?: number
								consistent?: boolean
						  }
					StaticBlock?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minElements?: number
								consistent?: boolean
						  }
					WithStatement?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minElements?: number
								consistent?: boolean
						  }
					TSModuleBlock?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minElements?: number
								consistent?: boolean
						  }
					multiline?: boolean
					minElements?: number
					consistent?: boolean
			  },
	  ]
// ----- stylistic/dot-location -----
type StylisticDotLocation = [] | ['object' | 'property']
// ----- stylistic/eol-last -----
type StylisticEolLast = [] | ['always' | 'never']
// ----- stylistic/exp-jsx-props-style -----
type StylisticExpJsxPropsStyle =
	| []
	| [
			{
				singleLine?: {
					maxItems?: number
				}
				multiLine?: {
					minItems?: number
					maxItemsPerLine?: number
				}
			},
	  ]
// ----- stylistic/function-call-argument-newline -----
type StylisticFunctionCallArgumentNewline = [] | ['always' | 'never' | 'consistent']
// ----- stylistic/function-call-spacing -----
type StylisticFunctionCallSpacing =
	| []
	| ['never']
	| []
	| ['always']
	| [
			'always',
			{
				allowNewlines?: boolean
				optionalChain?: {
					before?: boolean
					after?: boolean
				}
			},
	  ]
// ----- stylistic/function-paren-newline -----
type StylisticFunctionParenNewline =
	| []
	| [
			| ('always' | 'never' | 'consistent' | 'multiline' | 'multiline-arguments')
			| {
					minItems?: number
			  },
	  ]
// ----- stylistic/generator-star-spacing -----
type StylisticGeneratorStarSpacing =
	| []
	| [
			| ('before' | 'after' | 'both' | 'neither')
			| {
					before?: boolean
					after?: boolean
					named?:
						| ('before' | 'after' | 'both' | 'neither')
						| {
								before?: boolean
								after?: boolean
						  }
					anonymous?:
						| ('before' | 'after' | 'both' | 'neither')
						| {
								before?: boolean
								after?: boolean
						  }
					method?:
						| ('before' | 'after' | 'both' | 'neither')
						| {
								before?: boolean
								after?: boolean
						  }
					shorthand?:
						| ('before' | 'after' | 'both' | 'neither')
						| {
								before?: boolean
								after?: boolean
						  }
			  },
	  ]
// ----- stylistic/implicit-arrow-linebreak -----
type StylisticImplicitArrowLinebreak = [] | ['beside' | 'below']
// ----- stylistic/indent -----
type StylisticIndent =
	| []
	| ['tab' | number]
	| [
			'tab' | number,
			{
				SwitchCase?: number
				VariableDeclarator?:
					| (number | ('first' | 'off'))
					| {
							var?: number | ('first' | 'off')
							let?: number | ('first' | 'off')
							const?: number | ('first' | 'off')
							using?: number | ('first' | 'off')
					  }
				assignmentOperator?: number | 'off'
				outerIIFEBody?: number | 'off'
				MemberExpression?: number | 'off'
				FunctionDeclaration?: {
					parameters?: number | ('first' | 'off')
					body?: number
					returnType?: number
				}
				FunctionExpression?: {
					parameters?: number | ('first' | 'off')
					body?: number
					returnType?: number
				}
				StaticBlock?: {
					body?: number
				}
				CallExpression?: {
					arguments?: number | ('first' | 'off')
				}
				ArrayExpression?: number | ('first' | 'off')
				ObjectExpression?: number | ('first' | 'off')
				ImportDeclaration?: number | ('first' | 'off')
				flatTernaryExpressions?: boolean
				offsetTernaryExpressions?:
					| boolean
					| {
							CallExpression?: boolean
							AwaitExpression?: boolean
							NewExpression?: boolean
					  }
				ignoredNodes?: string[]
				ignoreComments?: boolean
				tabLength?: number
				jsx?: number | 'half'
			},
	  ]
// ----- stylistic/indent-binary-ops -----
type StylisticIndentBinaryOps = [] | [number | 'tab']
// ----- stylistic/jsx-closing-bracket-location -----
type StylisticJsxClosingBracketLocation =
	| []
	| [
			| ('after-props' | 'props-aligned' | 'tag-aligned' | 'line-aligned')
			| {
					location?: 'after-props' | 'props-aligned' | 'tag-aligned' | 'line-aligned'
			  }
			| {
					nonEmpty?: ('after-props' | 'props-aligned' | 'tag-aligned' | 'line-aligned') | false
					selfClosing?: ('after-props' | 'props-aligned' | 'tag-aligned' | 'line-aligned') | false
			  },
	  ]
// ----- stylistic/jsx-closing-tag-location -----
type StylisticJsxClosingTagLocation = [] | ['tag-aligned' | 'line-aligned']
// ----- stylistic/jsx-curly-brace-presence -----
type StylisticJsxCurlyBracePresence =
	| []
	| [
			| {
					props?: 'always' | 'never' | 'ignore'
					children?: 'always' | 'never' | 'ignore'
					propElementValues?: 'always' | 'never' | 'ignore'
			  }
			| ('always' | 'never' | 'ignore'),
	  ]
// ----- stylistic/jsx-curly-newline -----
type StylisticJsxCurlyNewline =
	| []
	| [
			| ('consistent' | 'never')
			| {
					singleline?: 'consistent' | 'require' | 'forbid'
					multiline?: 'consistent' | 'require' | 'forbid'
			  },
	  ]
// ----- stylistic/jsx-curly-spacing -----
type StylisticJsxCurlySpacing =
	| []
	| [
			| {
					when?: 'always' | 'never'
					allowMultiline?: boolean
					spacing?: {
						objectLiterals?: 'always' | 'never'
					}
					attributes?:
						| {
								when?: 'always' | 'never'
								allowMultiline?: boolean
								spacing?: {
									objectLiterals?: 'always' | 'never'
								}
						  }
						| boolean
					children?:
						| {
								when?: 'always' | 'never'
								allowMultiline?: boolean
								spacing?: {
									objectLiterals?: 'always' | 'never'
								}
						  }
						| boolean
			  }
			| ('always' | 'never'),
	  ]
	| [
			(
				| {
						when?: 'always' | 'never'
						allowMultiline?: boolean
						spacing?: {
							objectLiterals?: 'always' | 'never'
						}
						attributes?:
							| {
									when?: 'always' | 'never'
									allowMultiline?: boolean
									spacing?: {
										objectLiterals?: 'always' | 'never'
									}
							  }
							| boolean
						children?:
							| {
									when?: 'always' | 'never'
									allowMultiline?: boolean
									spacing?: {
										objectLiterals?: 'always' | 'never'
									}
							  }
							| boolean
				  }
				| ('always' | 'never')
			),
			{
				allowMultiline?: boolean
				spacing?: {
					objectLiterals?: 'always' | 'never'
				}
			},
	  ]
// ----- stylistic/jsx-equals-spacing -----
type StylisticJsxEqualsSpacing = [] | ['always' | 'never']
// ----- stylistic/jsx-first-prop-new-line -----
type StylisticJsxFirstPropNewLine =
	[] | ['always' | 'never' | 'multiline' | 'multiline-multiprop' | 'multiprop']
// ----- stylistic/jsx-function-call-newline -----
type StylisticJsxFunctionCallNewline = [] | ['always' | 'multiline']
// ----- stylistic/jsx-indent-props -----
type StylisticJsxIndentProps =
	| []
	| [
			| ('tab' | 'first')
			| number
			| {
					indentMode?: ('tab' | 'first') | number
					ignoreTernaryOperator?: boolean
			  },
	  ]
// ----- stylistic/jsx-max-props-per-line -----
type StylisticJsxMaxPropsPerLine =
	| []
	| [
			| {
					maximum?: {
						single?: number
						multi?: number
					}
			  }
			| {
					maximum?: number
					when?: 'always' | 'multiline'
			  },
	  ]
// ----- stylistic/jsx-newline -----
type StylisticJsxNewline =
	| []
	| [
			{
				prevent?: boolean
				allowMultilines?: boolean
			},
	  ]
// ----- stylistic/jsx-one-expression-per-line -----
type StylisticJsxOneExpressionPerLine =
	| []
	| [
			{
				allow?: 'none' | 'literal' | 'single-child' | 'single-line' | 'non-jsx'
			},
	  ]
// ----- stylistic/jsx-pascal-case -----
type StylisticJsxPascalCase =
	| []
	| [
			{
				allowAllCaps?: boolean
				allowLeadingUnderscore?: boolean
				allowNamespace?: boolean
				ignore?: string[]
			},
	  ]
// ----- stylistic/jsx-quotes -----
type StylisticJsxQuotes = [] | ['prefer-single' | 'prefer-double']
// ----- stylistic/jsx-self-closing-comp -----
type StylisticJsxSelfClosingComp =
	| []
	| [
			{
				component?: boolean
				html?: boolean
			},
	  ]
// ----- stylistic/jsx-tag-spacing -----
type StylisticJsxTagSpacing =
	| []
	| [
			{
				closingSlash?: 'always' | 'never' | 'allow'
				beforeSelfClosing?: 'always' | 'proportional-always' | 'never' | 'allow'
				afterOpening?: 'always' | 'allow-multiline' | 'never' | 'allow'
				beforeClosing?: 'always' | 'proportional-always' | 'never' | 'allow'
			},
	  ]
// ----- stylistic/jsx-wrap-multilines -----
type StylisticJsxWrapMultilines =
	| []
	| [
			{
				declaration?:
					| (true | false | 'ignore' | 'parens' | 'parens-new-line')
					| (true | false | 'ignore' | 'parens' | 'parens-new-line')
				assignment?:
					| (true | false | 'ignore' | 'parens' | 'parens-new-line')
					| (true | false | 'ignore' | 'parens' | 'parens-new-line')
				return?:
					| (true | false | 'ignore' | 'parens' | 'parens-new-line')
					| (true | false | 'ignore' | 'parens' | 'parens-new-line')
				arrow?:
					| (true | false | 'ignore' | 'parens' | 'parens-new-line')
					| (true | false | 'ignore' | 'parens' | 'parens-new-line')
				condition?:
					| (true | false | 'ignore' | 'parens' | 'parens-new-line')
					| (true | false | 'ignore' | 'parens' | 'parens-new-line')
				logical?:
					| (true | false | 'ignore' | 'parens' | 'parens-new-line')
					| (true | false | 'ignore' | 'parens' | 'parens-new-line')
				prop?:
					| (true | false | 'ignore' | 'parens' | 'parens-new-line')
					| (true | false | 'ignore' | 'parens' | 'parens-new-line')
				propertyValue?:
					| (true | false | 'ignore' | 'parens' | 'parens-new-line')
					| (true | false | 'ignore' | 'parens' | 'parens-new-line')
			},
	  ]
// ----- stylistic/key-spacing -----
type StylisticKeySpacing =
	| []
	| [
			| {
					align?:
						| ('colon' | 'value')
						| {
								mode?: 'strict' | 'minimum'
								on?: 'colon' | 'value'
								beforeColon?: boolean
								afterColon?: boolean
						  }
					mode?: 'strict' | 'minimum'
					beforeColon?: boolean
					afterColon?: boolean
					ignoredNodes?: (
						| 'ObjectExpression'
						| 'ObjectPattern'
						| 'ImportDeclaration'
						| 'ExportNamedDeclaration'
						| 'ExportAllDeclaration'
						| 'TSTypeLiteral'
						| 'TSInterfaceBody'
						| 'ClassBody'
					)[]
			  }
			| {
					singleLine?: {
						mode?: 'strict' | 'minimum'
						beforeColon?: boolean
						afterColon?: boolean
					}
					multiLine?: {
						align?:
							| ('colon' | 'value')
							| {
									mode?: 'strict' | 'minimum'
									on?: 'colon' | 'value'
									beforeColon?: boolean
									afterColon?: boolean
							  }
						mode?: 'strict' | 'minimum'
						beforeColon?: boolean
						afterColon?: boolean
					}
			  }
			| {
					singleLine?: {
						mode?: 'strict' | 'minimum'
						beforeColon?: boolean
						afterColon?: boolean
					}
					multiLine?: {
						mode?: 'strict' | 'minimum'
						beforeColon?: boolean
						afterColon?: boolean
					}
					align?: {
						mode?: 'strict' | 'minimum'
						on?: 'colon' | 'value'
						beforeColon?: boolean
						afterColon?: boolean
					}
			  },
	  ]
// ----- stylistic/keyword-spacing -----
type StylisticKeywordSpacing =
	| []
	| [
			{
				before?: boolean
				after?: boolean
				overrides?: {
					abstract?: {
						before?: boolean
						after?: boolean
					}
					boolean?: {
						before?: boolean
						after?: boolean
					}
					break?: {
						before?: boolean
						after?: boolean
					}
					byte?: {
						before?: boolean
						after?: boolean
					}
					case?: {
						before?: boolean
						after?: boolean
					}
					catch?: {
						before?: boolean
						after?: boolean
					}
					char?: {
						before?: boolean
						after?: boolean
					}
					class?: {
						before?: boolean
						after?: boolean
					}
					const?: {
						before?: boolean
						after?: boolean
					}
					continue?: {
						before?: boolean
						after?: boolean
					}
					debugger?: {
						before?: boolean
						after?: boolean
					}
					default?: {
						before?: boolean
						after?: boolean
					}
					delete?: {
						before?: boolean
						after?: boolean
					}
					do?: {
						before?: boolean
						after?: boolean
					}
					double?: {
						before?: boolean
						after?: boolean
					}
					else?: {
						before?: boolean
						after?: boolean
					}
					enum?: {
						before?: boolean
						after?: boolean
					}
					export?: {
						before?: boolean
						after?: boolean
					}
					extends?: {
						before?: boolean
						after?: boolean
					}
					false?: {
						before?: boolean
						after?: boolean
					}
					final?: {
						before?: boolean
						after?: boolean
					}
					finally?: {
						before?: boolean
						after?: boolean
					}
					float?: {
						before?: boolean
						after?: boolean
					}
					for?: {
						before?: boolean
						after?: boolean
					}
					function?: {
						before?: boolean
						after?: boolean
					}
					goto?: {
						before?: boolean
						after?: boolean
					}
					if?: {
						before?: boolean
						after?: boolean
					}
					implements?: {
						before?: boolean
						after?: boolean
					}
					import?: {
						before?: boolean
						after?: boolean
					}
					in?: {
						before?: boolean
						after?: boolean
					}
					instanceof?: {
						before?: boolean
						after?: boolean
					}
					int?: {
						before?: boolean
						after?: boolean
					}
					interface?: {
						before?: boolean
						after?: boolean
					}
					long?: {
						before?: boolean
						after?: boolean
					}
					native?: {
						before?: boolean
						after?: boolean
					}
					new?: {
						before?: boolean
						after?: boolean
					}
					null?: {
						before?: boolean
						after?: boolean
					}
					package?: {
						before?: boolean
						after?: boolean
					}
					private?: {
						before?: boolean
						after?: boolean
					}
					protected?: {
						before?: boolean
						after?: boolean
					}
					public?: {
						before?: boolean
						after?: boolean
					}
					return?: {
						before?: boolean
						after?: boolean
					}
					short?: {
						before?: boolean
						after?: boolean
					}
					static?: {
						before?: boolean
						after?: boolean
					}
					super?: {
						before?: boolean
						after?: boolean
					}
					switch?: {
						before?: boolean
						after?: boolean
					}
					synchronized?: {
						before?: boolean
						after?: boolean
					}
					this?: {
						before?: boolean
						after?: boolean
					}
					throw?: {
						before?: boolean
						after?: boolean
					}
					throws?: {
						before?: boolean
						after?: boolean
					}
					transient?: {
						before?: boolean
						after?: boolean
					}
					true?: {
						before?: boolean
						after?: boolean
					}
					try?: {
						before?: boolean
						after?: boolean
					}
					typeof?: {
						before?: boolean
						after?: boolean
					}
					var?: {
						before?: boolean
						after?: boolean
					}
					void?: {
						before?: boolean
						after?: boolean
					}
					volatile?: {
						before?: boolean
						after?: boolean
					}
					while?: {
						before?: boolean
						after?: boolean
					}
					with?: {
						before?: boolean
						after?: boolean
					}
					arguments?: {
						before?: boolean
						after?: boolean
					}
					as?: {
						before?: boolean
						after?: boolean
					}
					async?: {
						before?: boolean
						after?: boolean
					}
					await?: {
						before?: boolean
						after?: boolean
					}
					eval?: {
						before?: boolean
						after?: boolean
					}
					from?: {
						before?: boolean
						after?: boolean
					}
					get?: {
						before?: boolean
						after?: boolean
					}
					let?: {
						before?: boolean
						after?: boolean
					}
					of?: {
						before?: boolean
						after?: boolean
					}
					set?: {
						before?: boolean
						after?: boolean
					}
					type?: {
						before?: boolean
						after?: boolean
					}
					using?: {
						before?: boolean
						after?: boolean
					}
					yield?: {
						before?: boolean
						after?: boolean
					}
					accessor?: {
						before?: boolean
						after?: boolean
					}
					satisfies?: {
						before?: boolean
						after?: boolean
					}
				}
			},
	  ]
// ----- stylistic/line-comment-position -----
type StylisticLineCommentPosition =
	| []
	| [
			| ('above' | 'beside')
			| {
					position?: 'above' | 'beside'
					ignorePattern?: string
					applyDefaultIgnorePatterns?: boolean
			  },
	  ]
// ----- stylistic/linebreak-style -----
type StylisticLinebreakStyle = [] | ['unix' | 'windows']
// ----- stylistic/lines-around-comment -----
type StylisticLinesAroundComment =
	| []
	| [
			{
				beforeBlockComment?: boolean
				afterBlockComment?: boolean
				beforeLineComment?: boolean
				afterLineComment?: boolean
				allowBlockStart?: boolean
				allowBlockEnd?: boolean
				allowClassStart?: boolean
				allowClassEnd?: boolean
				allowObjectStart?: boolean
				allowObjectEnd?: boolean
				allowArrayStart?: boolean
				allowArrayEnd?: boolean
				allowInterfaceStart?: boolean
				allowInterfaceEnd?: boolean
				allowTypeStart?: boolean
				allowTypeEnd?: boolean
				allowEnumStart?: boolean
				allowEnumEnd?: boolean
				allowModuleStart?: boolean
				allowModuleEnd?: boolean
				ignorePattern?: string
				applyDefaultIgnorePatterns?: boolean
				afterHashbangComment?: boolean
			},
	  ]
// ----- stylistic/lines-between-class-members -----
type StylisticLinesBetweenClassMembers =
	| []
	| [
			| {
					enforce: [
						{
							blankLine: 'always' | 'never'
							prev: 'method' | 'field' | '*'
							next: 'method' | 'field' | '*'
						},
						...{
							blankLine: 'always' | 'never'
							prev: 'method' | 'field' | '*'
							next: 'method' | 'field' | '*'
						}[],
					]
			  }
			| ('always' | 'never'),
	  ]
	| [
			(
				| {
						enforce: [
							{
								blankLine: 'always' | 'never'
								prev: 'method' | 'field' | '*'
								next: 'method' | 'field' | '*'
							},
							...{
								blankLine: 'always' | 'never'
								prev: 'method' | 'field' | '*'
								next: 'method' | 'field' | '*'
							}[],
						]
				  }
				| ('always' | 'never')
			),
			{
				exceptAfterSingleLine?: boolean
				exceptAfterOverload?: boolean
			},
	  ]
// ----- stylistic/list-style -----
type StylisticListStyle =
	| []
	| [
			{
				empty?: 'ignore' | 'always' | 'never'
				singleLine?: _StylisticListStyle_SingleLineConfig
				multiLine?: _StylisticListStyle_MultiLineConfig
				overrides?: {
					'()'?: _StylisticListStyle_BaseConfig | 'off'
					'[]'?: _StylisticListStyle_BaseConfig | 'off'
					'{}'?: _StylisticListStyle_BaseConfig | 'off'
					'<>'?: _StylisticListStyle_BaseConfig | 'off'
					ArrayExpression?: _StylisticListStyle_BaseConfig | 'off'
					ArrayPattern?: _StylisticListStyle_BaseConfig | 'off'
					ArrowFunctionExpression?: _StylisticListStyle_BaseConfig | 'off'
					CallExpression?: _StylisticListStyle_BaseConfig | 'off'
					ExportNamedDeclaration?: _StylisticListStyle_BaseConfig | 'off'
					FunctionDeclaration?: _StylisticListStyle_BaseConfig | 'off'
					FunctionExpression?: _StylisticListStyle_BaseConfig | 'off'
					IfStatement?: _StylisticListStyle_BaseConfig | 'off'
					ImportAttributes?: _StylisticListStyle_BaseConfig | 'off'
					ImportDeclaration?: _StylisticListStyle_BaseConfig | 'off'
					JSONArrayExpression?: _StylisticListStyle_BaseConfig | 'off'
					JSONObjectExpression?: _StylisticListStyle_BaseConfig | 'off'
					NewExpression?: _StylisticListStyle_BaseConfig | 'off'
					ObjectExpression?: _StylisticListStyle_BaseConfig | 'off'
					ObjectPattern?: _StylisticListStyle_BaseConfig | 'off'
					TSDeclareFunction?: _StylisticListStyle_BaseConfig | 'off'
					TSEnumBody?: _StylisticListStyle_BaseConfig | 'off'
					TSFunctionType?: _StylisticListStyle_BaseConfig | 'off'
					TSInterfaceBody?: _StylisticListStyle_BaseConfig | 'off'
					TSTupleType?: _StylisticListStyle_BaseConfig | 'off'
					TSTypeLiteral?: _StylisticListStyle_BaseConfig | 'off'
					TSTypeParameterDeclaration?: _StylisticListStyle_BaseConfig | 'off'
					TSTypeParameterInstantiation?: _StylisticListStyle_BaseConfig | 'off'
				}
			},
	  ]
interface _StylisticListStyle_SingleLineConfig {
	spacing?: 'always' | 'never'
	maxItems?: number
}
interface _StylisticListStyle_MultiLineConfig {
	minItems?: number
}
interface _StylisticListStyle_BaseConfig {
	empty?: 'ignore' | 'always' | 'never'
	singleLine?: _StylisticListStyle_SingleLineConfig
	multiLine?: _StylisticListStyle_MultiLineConfig
}
// ----- stylistic/max-len -----
type StylisticMaxLen =
	| []
	| [
			| {
					code?: number
					comments?: number
					tabWidth?: number
					ignorePattern?: string
					ignoreComments?: boolean
					ignoreStrings?: boolean
					ignoreUrls?: boolean
					ignoreTemplateLiterals?: boolean
					ignoreRegExpLiterals?: boolean
					ignoreTrailingComments?: boolean
			  }
			| number,
	  ]
	| [
			(
				| {
						code?: number
						comments?: number
						tabWidth?: number
						ignorePattern?: string
						ignoreComments?: boolean
						ignoreStrings?: boolean
						ignoreUrls?: boolean
						ignoreTemplateLiterals?: boolean
						ignoreRegExpLiterals?: boolean
						ignoreTrailingComments?: boolean
				  }
				| number
			),
			(
				| {
						code?: number
						comments?: number
						tabWidth?: number
						ignorePattern?: string
						ignoreComments?: boolean
						ignoreStrings?: boolean
						ignoreUrls?: boolean
						ignoreTemplateLiterals?: boolean
						ignoreRegExpLiterals?: boolean
						ignoreTrailingComments?: boolean
				  }
				| number
			),
	  ]
	| [
			(
				| {
						code?: number
						comments?: number
						tabWidth?: number
						ignorePattern?: string
						ignoreComments?: boolean
						ignoreStrings?: boolean
						ignoreUrls?: boolean
						ignoreTemplateLiterals?: boolean
						ignoreRegExpLiterals?: boolean
						ignoreTrailingComments?: boolean
				  }
				| number
			),
			(
				| {
						code?: number
						comments?: number
						tabWidth?: number
						ignorePattern?: string
						ignoreComments?: boolean
						ignoreStrings?: boolean
						ignoreUrls?: boolean
						ignoreTemplateLiterals?: boolean
						ignoreRegExpLiterals?: boolean
						ignoreTrailingComments?: boolean
				  }
				| number
			),
			{
				code?: number
				comments?: number
				tabWidth?: number
				ignorePattern?: string
				ignoreComments?: boolean
				ignoreStrings?: boolean
				ignoreUrls?: boolean
				ignoreTemplateLiterals?: boolean
				ignoreRegExpLiterals?: boolean
				ignoreTrailingComments?: boolean
			},
	  ]
// ----- stylistic/max-statements-per-line -----
type StylisticMaxStatementsPerLine =
	| []
	| [
			{
				max?: number
				ignoredNodes?: (
					| 'BreakStatement'
					| 'ClassDeclaration'
					| 'ContinueStatement'
					| 'DebuggerStatement'
					| 'DoWhileStatement'
					| 'ExpressionStatement'
					| 'ForInStatement'
					| 'ForOfStatement'
					| 'ForStatement'
					| 'FunctionDeclaration'
					| 'IfStatement'
					| 'ImportDeclaration'
					| 'LabeledStatement'
					| 'ReturnStatement'
					| 'SwitchStatement'
					| 'ThrowStatement'
					| 'TryStatement'
					| 'VariableDeclaration'
					| 'WhileStatement'
					| 'WithStatement'
					| 'ExportNamedDeclaration'
					| 'ExportDefaultDeclaration'
					| 'ExportAllDeclaration'
				)[]
			},
	  ]
// ----- stylistic/member-delimiter-style -----
type StylisticMemberDelimiterStyle =
	| []
	| [
			{
				multiline?: {
					delimiter?: 'none' | 'semi' | 'comma'
					requireLast?: boolean
				}
				singleline?: {
					delimiter?: 'semi' | 'comma'
					requireLast?: boolean
				}
				overrides?: {
					interface?: _StylisticMemberDelimiterStyle_DelimiterConfig
					typeLiteral?: _StylisticMemberDelimiterStyle_DelimiterConfig
				}
				multilineDetection?: 'brackets' | 'last-member'
			},
	  ]
interface _StylisticMemberDelimiterStyle_DelimiterConfig {
	multiline?: {
		delimiter?: 'none' | 'semi' | 'comma'
		requireLast?: boolean
	}
	singleline?: {
		delimiter?: 'semi' | 'comma'
		requireLast?: boolean
	}
}
// ----- stylistic/multiline-comment-style -----
type StylisticMultilineCommentStyle =
	| []
	| ['starred-block' | 'bare-block']
	| []
	| ['separate-lines']
	| [
			'separate-lines',
			{
				checkJSDoc?: boolean
				checkExclamation?: boolean
			},
	  ]
// ----- stylistic/multiline-ternary -----
type StylisticMultilineTernary =
	| []
	| ['always' | 'always-multiline' | 'never']
	| [
			'always' | 'always-multiline' | 'never',
			{
				ignoreJSX?: boolean
			},
	  ]
// ----- stylistic/new-parens -----
type StylisticNewParens = [] | ['always' | 'never']
// ----- stylistic/newline-per-chained-call -----
type StylisticNewlinePerChainedCall =
	| []
	| [
			{
				ignoreChainWithDepth?: number
			},
	  ]
// ----- stylistic/no-confusing-arrow -----
type StylisticNoConfusingArrow =
	| []
	| [
			{
				allowParens?: boolean
				onlyOneSimpleParam?: boolean
			},
	  ]
// ----- stylistic/no-extra-parens -----
type StylisticNoExtraParens =
	| []
	| ['functions']
	| []
	| ['all']
	| [
			'all',
			{
				conditionalAssign?: boolean
				ternaryOperandBinaryExpressions?: boolean
				nestedBinaryExpressions?: boolean
				returnAssign?: boolean
				ignoreJSX?: 'none' | 'all' | 'single-line' | 'multi-line'
				enforceForArrowConditionals?: boolean
				enforceForSequenceExpressions?: boolean
				enforceForNewInMemberExpressions?: boolean
				enforceForFunctionPrototypeMethods?: boolean
				allowParensAfterCommentPattern?: string
				nestedConditionalExpressions?: boolean
				allowNodesInSpreadElement?: {
					ConditionalExpression?: boolean
					LogicalExpression?: boolean
					AwaitExpression?: boolean
				}
				ignoredNodes?: string[]
			},
	  ]
// ----- stylistic/no-mixed-operators -----
type StylisticNoMixedOperators =
	| []
	| [
			{
				groups?: [
					(
						| '+'
						| '-'
						| '*'
						| '/'
						| '%'
						| '**'
						| '&'
						| '|'
						| '^'
						| '~'
						| '<<'
						| '>>'
						| '>>>'
						| '=='
						| '!='
						| '==='
						| '!=='
						| '>'
						| '>='
						| '<'
						| '<='
						| '&&'
						| '||'
						| 'in'
						| 'instanceof'
						| '?:'
						| '??'
					),
					(
						| '+'
						| '-'
						| '*'
						| '/'
						| '%'
						| '**'
						| '&'
						| '|'
						| '^'
						| '~'
						| '<<'
						| '>>'
						| '>>>'
						| '=='
						| '!='
						| '==='
						| '!=='
						| '>'
						| '>='
						| '<'
						| '<='
						| '&&'
						| '||'
						| 'in'
						| 'instanceof'
						| '?:'
						| '??'
					),
					...(
						| '+'
						| '-'
						| '*'
						| '/'
						| '%'
						| '**'
						| '&'
						| '|'
						| '^'
						| '~'
						| '<<'
						| '>>'
						| '>>>'
						| '=='
						| '!='
						| '==='
						| '!=='
						| '>'
						| '>='
						| '<'
						| '<='
						| '&&'
						| '||'
						| 'in'
						| 'instanceof'
						| '?:'
						| '??'
					)[],
				][]
				allowSamePrecedence?: boolean
			},
	  ]
// ----- stylistic/no-mixed-spaces-and-tabs -----
type StylisticNoMixedSpacesAndTabs = [] | ['smart-tabs']
// ----- stylistic/no-multi-spaces -----
type StylisticNoMultiSpaces =
	| []
	| [
			{
				exceptions?: {
					[k: string]: boolean
				}
				ignoreEOLComments?: boolean
				includeTabs?: boolean
			},
	  ]
// ----- stylistic/no-multiple-empty-lines -----
type StylisticNoMultipleEmptyLines =
	| []
	| [
			{
				max: number
				maxEOF?: number
				maxBOF?: number
			},
	  ]
// ----- stylistic/no-tabs -----
type StylisticNoTabs =
	| []
	| [
			{
				allowIndentationTabs?: boolean
			},
	  ]
// ----- stylistic/no-trailing-spaces -----
type StylisticNoTrailingSpaces =
	| []
	| [
			{
				skipBlankLines?: boolean
				ignoreComments?: boolean
			},
	  ]
// ----- stylistic/nonblock-statement-body-position -----
type StylisticNonblockStatementBodyPosition =
	| []
	| ['beside' | 'below' | 'any']
	| [
			'beside' | 'below' | 'any',
			{
				overrides?: {
					if?: 'beside' | 'below' | 'any'
					else?: 'beside' | 'below' | 'any'
					while?: 'beside' | 'below' | 'any'
					do?: 'beside' | 'below' | 'any'
					for?: 'beside' | 'below' | 'any'
				}
			},
	  ]
// ----- stylistic/object-curly-newline -----
type StylisticObjectCurlyNewline =
	| []
	| [
			| (
					| ('always' | 'never')
					| {
							multiline?: boolean
							minProperties?: number
							consistent?: boolean
					  }
			  )
			| {
					ObjectExpression?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minProperties?: number
								consistent?: boolean
						  }
					ObjectPattern?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minProperties?: number
								consistent?: boolean
						  }
					ImportDeclaration?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minProperties?: number
								consistent?: boolean
						  }
					ExportDeclaration?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minProperties?: number
								consistent?: boolean
						  }
					TSTypeLiteral?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minProperties?: number
								consistent?: boolean
						  }
					TSInterfaceBody?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minProperties?: number
								consistent?: boolean
						  }
					TSEnumBody?:
						| ('always' | 'never')
						| {
								multiline?: boolean
								minProperties?: number
								consistent?: boolean
						  }
			  },
	  ]
// ----- stylistic/object-curly-spacing -----
type StylisticObjectCurlySpacing =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				arraysInObjects?: boolean
				objectsInObjects?: boolean
				overrides?: {
					ObjectPattern?: 'always' | 'never'
					ObjectExpression?: 'always' | 'never'
					ImportDeclaration?: 'always' | 'never'
					ImportAttributes?: 'always' | 'never'
					ExportNamedDeclaration?: 'always' | 'never'
					ExportAllDeclaration?: 'always' | 'never'
					TSMappedType?: 'always' | 'never'
					TSTypeLiteral?: 'always' | 'never'
					TSInterfaceBody?: 'always' | 'never'
					TSEnumBody?: 'always' | 'never'
				}
				emptyObjects?: 'ignore' | 'always' | 'never'
			},
	  ]
// ----- stylistic/object-property-newline -----
type StylisticObjectPropertyNewline =
	| []
	| [
			{
				allowAllPropertiesOnSameLine?: boolean
			},
	  ]
// ----- stylistic/one-var-declaration-per-line -----
type StylisticOneVarDeclarationPerLine = [] | ['always' | 'initializations']
// ----- stylistic/operator-linebreak -----
type StylisticOperatorLinebreak =
	| []
	| [('after' | 'before' | 'none') | null]
	| [
			('after' | 'before' | 'none') | null,
			{
				overrides?: {
					[k: string]: ('after' | 'before' | 'none' | 'ignore') | undefined
				}
			},
	  ]
// ----- stylistic/padded-blocks -----
type StylisticPaddedBlocks =
	| []
	| [
			| ('always' | 'never' | 'start' | 'end')
			| {
					blocks?: 'always' | 'never' | 'start' | 'end'
					switches?: 'always' | 'never' | 'start' | 'end'
					classes?: 'always' | 'never' | 'start' | 'end'
			  },
	  ]
	| [
			(
				| ('always' | 'never' | 'start' | 'end')
				| {
						blocks?: 'always' | 'never' | 'start' | 'end'
						switches?: 'always' | 'never' | 'start' | 'end'
						classes?: 'always' | 'never' | 'start' | 'end'
				  }
			),
			{
				allowSingleLineBlocks?: boolean
			},
	  ]
// ----- stylistic/padding-line-between-statements -----
type _StylisticPaddingLineBetweenStatementsPaddingType = 'any' | 'never' | 'always'
type _StylisticPaddingLineBetweenStatementsStatementOption =
	| _StylisticPaddingLineBetweenStatementsStatementMatcher
	| [
			_StylisticPaddingLineBetweenStatementsStatementMatcher,
			..._StylisticPaddingLineBetweenStatementsStatementMatcher[],
	  ]
type _StylisticPaddingLineBetweenStatementsStatementMatcher =
	| _StylisticPaddingLineBetweenStatementsStatementType
	| _StylisticPaddingLineBetweenStatements_SelectorOption
type _StylisticPaddingLineBetweenStatementsStatementType =
	| '*'
	| 'exports'
	| 'require'
	| 'directive'
	| 'iife'
	| 'block'
	| 'empty'
	| 'function'
	| 'ts-method'
	| 'break'
	| 'case'
	| 'class'
	| 'continue'
	| 'debugger'
	| 'default'
	| 'do'
	| 'for'
	| 'if'
	| 'import'
	| 'switch'
	| 'throw'
	| 'try'
	| 'while'
	| 'with'
	| 'cjs-export'
	| 'cjs-import'
	| 'enum'
	| 'interface'
	| 'function-overload'
	| 'block-like'
	| 'singleline-block-like'
	| 'multiline-block-like'
	| 'expression'
	| 'singleline-expression'
	| 'multiline-expression'
	| 'return'
	| 'singleline-return'
	| 'multiline-return'
	| 'export'
	| 'singleline-export'
	| 'multiline-export'
	| 'var'
	| 'singleline-var'
	| 'multiline-var'
	| 'let'
	| 'singleline-let'
	| 'multiline-let'
	| 'const'
	| 'singleline-const'
	| 'multiline-const'
	| 'using'
	| 'singleline-using'
	| 'multiline-using'
	| 'type'
	| 'singleline-type'
	| 'multiline-type'
type StylisticPaddingLineBetweenStatements = {
	blankLine: _StylisticPaddingLineBetweenStatementsPaddingType
	prev: _StylisticPaddingLineBetweenStatementsStatementOption
	next: _StylisticPaddingLineBetweenStatementsStatementOption
}[]
interface _StylisticPaddingLineBetweenStatements_SelectorOption {
	selector: string
	lineMode?: 'any' | 'singleline' | 'multiline'
}
// ----- stylistic/quote-props -----
type StylisticQuoteProps =
	| []
	| ['always' | 'as-needed' | 'consistent' | 'consistent-as-needed']
	| []
	| ['always' | 'as-needed' | 'consistent' | 'consistent-as-needed']
	| [
			'always' | 'as-needed' | 'consistent' | 'consistent-as-needed',
			{
				keywords?: boolean
				unnecessary?: boolean
				numbers?: boolean
			},
	  ]
// ----- stylistic/quotes -----
type StylisticQuotes =
	| []
	| ['single' | 'double' | 'backtick']
	| [
			'single' | 'double' | 'backtick',
			{
				avoidEscape?: boolean
				allowTemplateLiterals?: 'never' | 'avoidEscape' | 'always'
				ignoreStringLiterals?: boolean
			},
	  ]
// ----- stylistic/rest-spread-spacing -----
type StylisticRestSpreadSpacing = [] | ['always' | 'never']
// ----- stylistic/semi -----
type StylisticSemi =
	| []
	| ['never']
	| [
			'never',
			{
				beforeStatementContinuationChars?: 'always' | 'any' | 'never'
			},
	  ]
	| []
	| ['always']
	| [
			'always',
			{
				omitLastInOneLineBlock?: boolean
				omitLastInOneLineClassBody?: boolean
			},
	  ]
// ----- stylistic/semi-spacing -----
type StylisticSemiSpacing =
	| []
	| [
			{
				before?: boolean
				after?: boolean
			},
	  ]
// ----- stylistic/semi-style -----
type StylisticSemiStyle = [] | ['last' | 'first']
// ----- stylistic/space-before-blocks -----
type StylisticSpaceBeforeBlocks =
	| []
	| [
			| ('always' | 'never')
			| {
					keywords?: 'always' | 'never' | 'off'
					functions?: 'always' | 'never' | 'off'
					classes?: 'always' | 'never' | 'off'
					modules?: 'always' | 'never' | 'off'
			  },
	  ]
// ----- stylistic/space-before-function-paren -----
type StylisticSpaceBeforeFunctionParen =
	| []
	| [
			| ('always' | 'never')
			| {
					anonymous?: 'always' | 'never' | 'ignore'
					named?: 'always' | 'never' | 'ignore'
					asyncArrow?: 'always' | 'never' | 'ignore'
					catch?: 'always' | 'never' | 'ignore'
			  },
	  ]
// ----- stylistic/space-in-parens -----
type StylisticSpaceInParens =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				exceptions?: ('{}' | '[]' | '()' | 'empty')[]
			},
	  ]
// ----- stylistic/space-infix-ops -----
type StylisticSpaceInfixOps =
	| []
	| [
			{
				int32Hint?: boolean
				ignoreOperators?: string[]
				ignoreTypes?: boolean
			},
	  ]
// ----- stylistic/space-unary-ops -----
type StylisticSpaceUnaryOps =
	| []
	| [
			{
				words?: boolean
				nonwords?: boolean
				overrides?: {
					[k: string]: boolean | undefined
				}
			},
	  ]
// ----- stylistic/spaced-comment -----
type StylisticSpacedComment =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				exceptions?: string[]
				markers?: string[]
				line?: {
					exceptions?: string[]
					markers?: string[]
				}
				block?: {
					exceptions?: string[]
					markers?: string[]
					balanced?: boolean
				}
			},
	  ]
// ----- stylistic/switch-colon-spacing -----
type StylisticSwitchColonSpacing =
	| []
	| [
			{
				before?: boolean
				after?: boolean
			},
	  ]
// ----- stylistic/template-curly-spacing -----
type StylisticTemplateCurlySpacing = [] | ['always' | 'never']
// ----- stylistic/template-tag-spacing -----
type StylisticTemplateTagSpacing = [] | ['always' | 'never']
// ----- stylistic/type-annotation-spacing -----
type StylisticTypeAnnotationSpacing =
	| []
	| [
			{
				before?: boolean
				after?: boolean
				overrides?: {
					colon?: _StylisticTypeAnnotationSpacing_SpacingConfig
					variable?: 'ignore' | _StylisticTypeAnnotationSpacing_SpacingConfig
					parameter?: 'ignore' | _StylisticTypeAnnotationSpacing_SpacingConfig
					property?: 'ignore' | _StylisticTypeAnnotationSpacing_SpacingConfig
					returnType?: 'ignore' | _StylisticTypeAnnotationSpacing_SpacingConfig
					questionMark?: 'ignore' | _StylisticTypeAnnotationSpacing_SpacingConfig
				}
			},
	  ]
interface _StylisticTypeAnnotationSpacing_SpacingConfig {
	before?: boolean
	after?: boolean
}
// ----- stylistic/type-generic-spacing -----
type StylisticTypeGenericSpacing =
	| []
	| [
			{
				before?: boolean
				after?: boolean
			},
	  ]
// ----- stylistic/wrap-iife -----
type StylisticWrapIife =
	| []
	| ['outside' | 'inside' | 'any']
	| [
			'outside' | 'inside' | 'any',
			{
				functionPrototypeMethods?: boolean
			},
	  ]
// ----- stylistic/yield-star-spacing -----
type StylisticYieldStarSpacing =
	| []
	| [
			| ('before' | 'after' | 'both' | 'neither')
			| {
					before?: boolean
					after?: boolean
			  },
	  ]
// ----- svelte/@typescript-eslint/no-unnecessary-condition -----
type SvelteTypescriptEslintNoUnnecessaryCondition =
	| []
	| [
			{
				allowConstantLoopConditions?: boolean

				allowRuleToRunWithoutStrictNullChecksIKnowWhatIAmDoing?: boolean
			},
	  ]
// ----- svelte/block-lang -----
type SvelteBlockLang =
	| []
	| [
			{
				enforceScriptPresent?: boolean
				enforceStylePresent?: boolean
				script?: (string | null) | [string | null, ...(string | null)[]]
				style?: (string | null) | [string | null, ...(string | null)[]]
			},
	  ]
// ----- svelte/button-has-type -----
type SvelteButtonHasType =
	| []
	| [
			{
				button?: boolean
				submit?: boolean
				reset?: boolean
			},
	  ]
// ----- svelte/comment-directive -----
type SvelteCommentDirective =
	| []
	| [
			{
				reportUnusedDisableDirectives?: boolean
			},
	  ]
// ----- svelte/consistent-selector-style -----
type SvelteConsistentSelectorStyle =
	| []
	| [
			{
				checkGlobal?: boolean

				style?:
					| []
					| ['class' | 'id' | 'type']
					| ['class' | 'id' | 'type', 'class' | 'id' | 'type']
					| ['class' | 'id' | 'type', 'class' | 'id' | 'type', 'class' | 'id' | 'type']
			},
	  ]
// ----- svelte/first-attribute-linebreak -----
type SvelteFirstAttributeLinebreak =
	| []
	| [
			{
				multiline?: 'below' | 'beside'
				singleline?: 'below' | 'beside'
			},
	  ]
// ----- svelte/html-closing-bracket-new-line -----
type SvelteHtmlClosingBracketNewLine =
	| []
	| [
			{
				singleline?: 'always' | 'never'
				multiline?: 'always' | 'never'
				selfClosingTag?: {
					singleline?: 'always' | 'never'
					multiline?: 'always' | 'never'
				}
			},
	  ]
// ----- svelte/html-closing-bracket-spacing -----
type SvelteHtmlClosingBracketSpacing =
	| []
	| [
			{
				startTag?: 'always' | 'never' | 'ignore'
				endTag?: 'always' | 'never' | 'ignore'
				selfClosingTag?: 'always' | 'never' | 'ignore'
			},
	  ]
// ----- svelte/html-quotes -----
type SvelteHtmlQuotes =
	| []
	| [
			{
				prefer?: 'double' | 'single'
				dynamic?: {
					quoted?: boolean
					avoidInvalidUnquotedInHTML?: boolean
				}
			},
	  ]
// ----- svelte/html-self-closing -----
type SvelteHtmlSelfClosing =
	| []
	| [
			| {
					void?: 'never' | 'always' | 'ignore'
					normal?: 'never' | 'always' | 'ignore'
					svg?: 'never' | 'always' | 'ignore'
					math?: 'never' | 'always' | 'ignore'
					component?: 'never' | 'always' | 'ignore'
					svelte?: 'never' | 'always' | 'ignore'
			  }
			| ('all' | 'html' | 'none'),
	  ]
// ----- svelte/indent -----
type SvelteIndent =
	| []
	| [
			{
				indent?: number | 'tab'
				indentScript?: boolean
				switchCase?: number
				alignAttributesVertically?: boolean
				ignoredNodes?: (string & {
					[k: string]: unknown | undefined
				} & {
					[k: string]: unknown | undefined
				})[]
			},
	  ]
// ----- svelte/max-attributes-per-line -----
type SvelteMaxAttributesPerLine =
	| []
	| [
			{
				multiline?: number
				singleline?: number
			},
	  ]
// ----- svelte/max-lines-per-block -----
type SvelteMaxLinesPerBlock =
	| []
	| [
			{
				script?: number
				template?: number
				style?: number
				skipBlankLines?: boolean
				skipComments?: boolean
			},
	  ]
// ----- svelte/mustache-spacing -----
type SvelteMustacheSpacing =
	| []
	| [
			{
				textExpressions?: 'never' | 'always'
				attributesAndProps?: 'never' | 'always'
				directiveExpressions?: 'never' | 'always'
				tags?: {
					openingBrace?: 'never' | 'always'
					closingBrace?: 'never' | 'always' | 'always-after-expression'
				}
			},
	  ]
// ----- svelte/no-inline-styles -----
type SvelteNoInlineStyles =
	| []
	| [
			{
				allowTransitions?: boolean
			},
	  ]
// ----- svelte/no-inner-declarations -----
type SvelteNoInnerDeclarations =
	| []
	| ['functions' | 'both']
	| [
			'functions' | 'both',
			{
				blockScopedFunctions?: 'allow' | 'disallow'
			},
	  ]
// ----- svelte/no-navigation-without-base -----
type SvelteNoNavigationWithoutBase =
	| []
	| [
			{
				ignoreGoto?: boolean
				ignoreLinks?: boolean
				ignorePushState?: boolean
				ignoreReplaceState?: boolean
			},
	  ]
// ----- svelte/no-navigation-without-resolve -----
type SvelteNoNavigationWithoutResolve =
	| []
	| [
			{
				ignoreGoto?: boolean
				ignoreLinks?: boolean
				ignorePushState?: boolean
				ignoreReplaceState?: boolean
			},
	  ]
// ----- svelte/no-reactive-reassign -----
type SvelteNoReactiveReassign =
	| []
	| [
			{
				props?: boolean
			},
	  ]
// ----- svelte/no-restricted-html-elements -----
type SvelteNoRestrictedHtmlElements = [
	(
		| string
		| {
				elements?: [string, ...string[]]
				message?: string
		  }
	),
	...(
		| string
		| {
				elements?: [string, ...string[]]
				message?: string
		  }
	)[],
]
// ----- svelte/no-target-blank -----
type SvelteNoTargetBlank =
	| []
	| [
			{
				allowReferrer?: boolean
				enforceDynamicLinks?: 'always' | 'never'
			},
	  ]
// ----- svelte/no-trailing-spaces -----
type SvelteNoTrailingSpaces =
	| []
	| [
			{
				skipBlankLines?: boolean
				ignoreComments?: boolean
			},
	  ]
// ----- svelte/no-unknown-style-directive-property -----
type SvelteNoUnknownStyleDirectiveProperty =
	| []
	| [
			{
				ignoreProperties?: [string, ...string[]]
				ignorePrefixed?: boolean
			},
	  ]
// ----- svelte/no-unnecessary-state-wrap -----
type SvelteNoUnnecessaryStateWrap =
	| []
	| [
			{
				additionalReactiveClasses?: string[]
				allowReassign?: boolean | string[]
			},
	  ]
// ----- svelte/no-unused-class-name -----
type SvelteNoUnusedClassName =
	| []
	| [
			{
				allowedClassNames?: string[]
			},
	  ]
// ----- svelte/no-unused-props -----
type SvelteNoUnusedProps =
	| []
	| [
			{
				checkImportedTypes?: boolean
				ignoreTypePatterns?: string[]
				ignorePropertyPatterns?: string[]
				allowUnusedNestedProperties?: boolean
			},
	  ]
// ----- svelte/no-useless-mustaches -----
type SvelteNoUselessMustaches =
	| []
	| [
			{
				ignoreIncludesComment?: boolean
				ignoreStringEscape?: boolean
			},
	  ]
// ----- svelte/prefer-class-directive -----
type SveltePreferClassDirective =
	| []
	| [
			{
				prefer?: 'always' | 'empty'
			},
	  ]
// ----- svelte/prefer-const -----
type SveltePreferConst =
	| []
	| [
			{
				destructuring?: 'any' | 'all'
				ignoreReadBeforeAssign?: boolean
				excludedRunes?: string[]
				[k: string]: unknown | undefined
			},
	  ]
// ----- svelte/require-event-prefix -----
type SvelteRequireEventPrefix =
	| []
	| [
			{
				checkAsyncFunctions?: boolean
			},
	  ]
// ----- svelte/shorthand-attribute -----
type SvelteShorthandAttribute =
	| []
	| [
			{
				prefer?: 'always' | 'never'
			},
	  ]
// ----- svelte/shorthand-directive -----
type SvelteShorthandDirective =
	| []
	| [
			{
				prefer?: 'always' | 'never'
			},
	  ]
// ----- svelte/sort-attributes -----
type SvelteSortAttributes =
	| []
	| [
			{
				order?: (
					| string
					| [string, ...string[]]
					| {
							match: string | [string, ...string[]]
							sort: 'alphabetical' | 'ignore'
					  }
				)[]
				alphabetical?: boolean
			},
	  ]
// ----- svelte/spaced-html-comment -----
type SvelteSpacedHtmlComment = [] | ['always' | 'never']
// ----- svelte/valid-compile -----
type SvelteValidCompile =
	| []
	| [
			{
				ignoreWarnings?: boolean
			},
	  ]
// ----- switch-colon-spacing -----
type SwitchColonSpacing =
	| []
	| [
			{
				before?: boolean
				after?: boolean
			},
	  ]
// ----- template-curly-spacing -----
type TemplateCurlySpacing = [] | ['always' | 'never']
// ----- template-tag-spacing -----
type TemplateTagSpacing = [] | ['always' | 'never']
// ----- test/consistent-each-for -----
type TestConsistentEachFor =
	| []
	| [
			{
				test?: 'each' | 'for'

				it?: 'each' | 'for'

				describe?: 'each' | 'for'

				suite?: 'each' | 'for'
			},
	  ]
// ----- test/consistent-test-filename -----
type TestConsistentTestFilename =
	| []
	| [
			{
				pattern?: string

				allTestPattern?: string
			},
	  ]
// ----- test/consistent-test-it -----
type TestConsistentTestIt =
	| []
	| [
			{
				fn?: 'test' | 'it'

				withinDescribe?: 'test' | 'it'
			},
	  ]
// ----- test/consistent-vitest-vi -----
type TestConsistentVitestVi =
	| []
	| [
			{
				fn?: 'vi' | 'vitest'
			},
	  ]
// ----- test/expect-expect -----
type TestExpectExpect =
	| []
	| [
			{
				assertFunctionNames?: string[]

				additionalTestBlockFunctions?: string[]
			},
	  ]
// ----- test/max-expects -----
type TestMaxExpects =
	| []
	| [
			{
				max?: number
			},
	  ]
// ----- test/max-nested-describe -----
type TestMaxNestedDescribe =
	| []
	| [
			{
				max?: number
			},
	  ]
// ----- test/no-conditional-expect -----
type TestNoConditionalExpect =
	| []
	| [
			{
				expectAssertions?: boolean
			},
	  ]
// ----- test/no-focused-tests -----
type TestNoFocusedTests =
	| []
	| [
			{
				fixable?: boolean
			},
	  ]
// ----- test/no-hooks -----
type TestNoHooks =
	| []
	| [
			{
				allow?: (
					'beforeAll' | 'beforeEach' | 'afterAll' | 'afterEach' | 'aroundAll' | 'aroundEach'
				)[]
			},
	  ]
// ----- test/no-large-snapshots -----
type TestNoLargeSnapshots =
	| []
	| [
			{
				maxSize?: number

				inlineMaxSize?: number

				allowedSnapshots?: {
					[k: string]: unknown[] | undefined
				}
			},
	  ]
// ----- test/no-only-tests -----
type TestNoOnlyTests =
	| []
	| [
			{
				block?: string[]
				focus?: string[]
				functions?: string[]
				fix?: boolean
			},
	  ]
// ----- test/no-restricted-matchers -----
type TestNoRestrictedMatchers =
	| []
	| [
			{
				[k: string]: (string | null) | undefined
			},
	  ]
// ----- test/no-restricted-vi-methods -----
type TestNoRestrictedViMethods =
	| []
	| [
			{
				[k: string]: (string | null) | undefined
			},
	  ]
// ----- test/no-standalone-expect -----
type TestNoStandaloneExpect =
	| []
	| [
			{
				additionalTestBlockFunctions?: string[]
			},
	  ]
// ----- test/prefer-expect-assertions -----
type TestPreferExpectAssertions =
	| []
	| [
			{
				onlyFunctionsWithAsyncKeyword?: boolean

				onlyFunctionsWithExpectInLoop?: boolean

				onlyFunctionsWithExpectInCallback?: boolean

				disallowHasAssertions?: boolean
			},
	  ]
// ----- test/prefer-import-in-mock -----
type TestPreferImportInMock =
	| []
	| [
			{
				fixable?: boolean
			},
	  ]
// ----- test/prefer-lowercase-title -----
type TestPreferLowercaseTitle =
	| []
	| [
			{
				ignore?: ('describe' | 'test' | 'it')[]

				allowedPrefixes?: string[]

				ignoreTopLevelDescribe?: boolean

				lowercaseFirstCharacterOnly?: boolean
			},
	  ]
// ----- test/prefer-snapshot-hint -----
type TestPreferSnapshotHint = [] | ['always' | 'multi']
// ----- test/require-hook -----
type TestRequireHook =
	| []
	| [
			{
				allowedFunctionCalls?: string[]
			},
	  ]
// ----- test/require-mock-type-parameters -----
type TestRequireMockTypeParameters =
	| []
	| [
			{
				checkImportFunctions?: boolean
			},
	  ]
// ----- test/require-top-level-describe -----
type TestRequireTopLevelDescribe =
	| []
	| [
			{
				maxNumberOfTopLevelDescribes?: number
			},
	  ]
// ----- test/unbound-method -----
type TestUnboundMethod =
	| []
	| [
			{
				checkImplementations?: boolean

				ignoreStatic?: boolean
			},
	  ]
// ----- test/valid-expect -----
type TestValidExpect =
	| []
	| [
			{
				alwaysAwait?: boolean

				asyncMatchers?: string[]

				minArgs?: number

				maxArgs?: number
			},
	  ]
// ----- test/valid-title -----
type TestValidTitle =
	| []
	| [
			{
				ignoreTypeOfDescribeName?: boolean

				allowArguments?: boolean

				disallowedWords?: string[]
				[k: string]:
					| string
					| [string]
					| [string, string]
					| {
							[k: string]: (string | [string] | [string, string]) | undefined
					  }
			},
	  ]
// ----- toml/array-bracket-newline -----
type TomlArrayBracketNewline =
	| []
	| [
			| ('always' | 'never' | 'consistent')
			| {
					multiline?: boolean
					minItems?: number | null
			  },
	  ]
// ----- toml/array-bracket-spacing -----
type TomlArrayBracketSpacing =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				singleValue?: boolean
				objectsInArrays?: boolean
				arraysInArrays?: boolean
			},
	  ]
// ----- toml/array-element-newline -----
type TomlArrayElementNewline =
	| []
	| [
			| _TomlArrayElementNewlineBasicConfig
			| {
					ArrayExpression?: _TomlArrayElementNewlineBasicConfig
					ArrayPattern?: _TomlArrayElementNewlineBasicConfig
					TOMLArray?: _TomlArrayElementNewlineBasicConfig
			  },
	  ]
type _TomlArrayElementNewlineBasicConfig =
	| ('always' | 'never' | 'consistent')
	| {
			multiline?: boolean
			minItems?: number | null
	  }
// ----- toml/comma-style -----
type TomlCommaStyle =
	| []
	| ['first' | 'last']
	| [
			'first' | 'last',
			{
				exceptions?: {
					[k: string]: boolean | undefined
				}
			},
	  ]
// ----- toml/indent -----
type TomlIndent =
	| []
	| ['tab' | number]
	| [
			'tab' | number,
			{
				subTables?: number
				keyValuePairs?: number
			},
	  ]
// ----- toml/inline-table-curly-newline -----
type TomlInlineTableCurlyNewline =
	| []
	| [
			| ('always' | 'never')
			| {
					multiline?: boolean
					minProperties?: number
					consistent?: boolean
			  },
	  ]
// ----- toml/inline-table-curly-spacing -----
type TomlInlineTableCurlySpacing =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				arraysInObjects?: boolean
				objectsInObjects?: boolean
				emptyObjects?: 'ignore' | 'always' | 'never'
			},
	  ]
// ----- toml/inline-table-key-value-newline -----
type TomlInlineTableKeyValueNewline =
	| []
	| [
			{
				allowAllPropertiesOnSameLine?: boolean
			},
	  ]
// ----- toml/key-spacing -----
type TomlKeySpacing =
	| []
	| [
			| {
					align?:
						| ('equal' | 'value')
						| {
								on?: 'equal' | 'value'
								mode?: 'strict' | 'minimum'
								beforeEqual?: boolean
								afterEqual?: boolean
						  }
					mode?: 'strict' | 'minimum'
					beforeEqual?: boolean
					afterEqual?: boolean
			  }
			| {
					singleLine?: {
						mode?: 'strict' | 'minimum'
						beforeEqual?: boolean
						afterEqual?: boolean
					}
					multiLine?: {
						align?:
							| ('equal' | 'value')
							| {
									on?: 'equal' | 'value'
									mode?: 'strict' | 'minimum'
									beforeEqual?: boolean
									afterEqual?: boolean
							  }
						mode?: 'strict' | 'minimum'
						beforeEqual?: boolean
						afterEqual?: boolean
					}
			  }
			| {
					singleLine?: {
						mode?: 'strict' | 'minimum'
						beforeEqual?: boolean
						afterEqual?: boolean
					}
					multiLine?: {
						mode?: 'strict' | 'minimum'
						beforeEqual?: boolean
						afterEqual?: boolean
					}
					align?: {
						on?: 'equal' | 'value'
						mode?: 'strict' | 'minimum'
						beforeEqual?: boolean
						afterEqual?: boolean
					}
			  },
	  ]
// ----- toml/no-mixed-type-in-array -----
type TomlNoMixedTypeInArray =
	| []
	| [
			{
				typeMap?: {
					string?: string
					boolean?: string
					integer?: string
					float?: string
					offsetDateTime?: string
					localDateTime?: string
					localDate?: string
					localTime?: string
					array?: string
					inlineTable?: string
				}
			},
	  ]
// ----- toml/no-non-decimal-integer -----
type TomlNoNonDecimalInteger =
	| []
	| [
			{
				allowHexadecimal?: boolean
				allowOctal?: boolean
				allowBinary?: boolean
			},
	  ]
// ----- toml/precision-of-fractional-seconds -----
type TomlPrecisionOfFractionalSeconds =
	| []
	| [
			{
				max?: number
			},
	  ]
// ----- toml/precision-of-integer -----
type TomlPrecisionOfInteger =
	| []
	| [
			{
				maxBit?: number
			},
	  ]
// ----- toml/quoted-keys -----
type TomlQuotedKeys =
	| []
	| [
			{
				prefer?: 'as-needed' | 'always'
				numbers?: boolean
			},
	  ]
// ----- toml/spaced-comment -----
type TomlSpacedComment =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				exceptions?: string[]
				markers?: string[]
			},
	  ]
// ----- toml/table-bracket-spacing -----
type TomlTableBracketSpacing = [] | ['always' | 'never']
// ----- ts/adjacent-overload-signatures -----
type TsAdjacentOverloadSignatures =
	| []
	| [
			{
				ignoreAccessors?: boolean
			},
	  ]
// ----- ts/array-type -----
type TsArrayType =
	| []
	| [
			{
				default?: 'array' | 'generic' | 'array-simple'

				readonly?: 'array' | 'generic' | 'array-simple'
			},
	  ]
// ----- ts/await-thenable -----
type TsAwaitThenable =
	| []
	| [
			{
				allowMixedPromiseArrays?: boolean
			},
	  ]
// ----- ts/ban-ts-comment -----
type TsBanTsComment =
	| []
	| [
			{
				minimumDescriptionLength?: number

				'ts-check'?:
					| boolean
					| 'allow-with-description'
					| {
							descriptionFormat?: string
					  }

				'ts-expect-error'?:
					| boolean
					| 'allow-with-description'
					| {
							descriptionFormat?: string
					  }

				'ts-ignore'?:
					| boolean
					| 'allow-with-description'
					| {
							descriptionFormat?: string
					  }

				'ts-nocheck'?:
					| boolean
					| 'allow-with-description'
					| {
							descriptionFormat?: string
					  }
			},
	  ]
// ----- ts/class-literal-property-style -----
type TsClassLiteralPropertyStyle = [] | ['fields' | 'getters']
// ----- ts/class-methods-use-this -----
type TsClassMethodsUseThis =
	| []
	| [
			{
				enforceForClassFields?: boolean

				exceptMethods?: string[]

				ignoreClassesThatImplementAnInterface?: boolean | 'public-fields'

				ignoreOverrideMethods?: boolean
			},
	  ]
// ----- ts/consistent-generic-constructors -----
type TsConsistentGenericConstructors = [] | ['type-annotation' | 'constructor']
// ----- ts/consistent-indexed-object-style -----
type TsConsistentIndexedObjectStyle = [] | ['record' | 'index-signature']
// ----- ts/consistent-return -----
type TsConsistentReturn =
	| []
	| [
			{
				treatUndefinedAsUnspecified?: boolean
			},
	  ]
// ----- ts/consistent-type-assertions -----
type TsConsistentTypeAssertions =
	| []
	| [
			| {
					assertionStyle: 'never'
			  }
			| {
					arrayLiteralTypeAssertions?: 'allow' | 'allow-as-parameter' | 'never'

					assertionStyle?: 'as' | 'angle-bracket'

					objectLiteralTypeAssertions?: 'allow' | 'allow-as-parameter' | 'never'
			  },
	  ]
// ----- ts/consistent-type-definitions -----
type TsConsistentTypeDefinitions = [] | ['interface' | 'type']
// ----- ts/consistent-type-exports -----
type TsConsistentTypeExports =
	| []
	| [
			{
				fixMixedExportsWithInlineTypeSpecifier?: boolean
			},
	  ]
// ----- ts/consistent-type-imports -----
type TsConsistentTypeImports =
	| []
	| [
			{
				disallowTypeAnnotations?: boolean

				fixStyle?: 'separate-type-imports' | 'inline-type-imports'

				prefer?: 'type-imports' | 'no-type-imports'
			},
	  ]
// ----- ts/dot-notation -----
type TsDotNotation =
	| []
	| [
			{
				allowIndexSignaturePropertyAccess?: boolean

				allowKeywords?: boolean

				allowPattern?: string

				allowPrivateClassPropertyAccess?: boolean

				allowProtectedClassPropertyAccess?: boolean
			},
	  ]
// ----- ts/explicit-function-return-type -----
type TsExplicitFunctionReturnType =
	| []
	| [
			{
				allowConciseArrowFunctionExpressionsStartingWithVoid?: boolean

				allowDirectConstAssertionInArrowFunctions?: boolean

				allowedNames?: string[]

				allowExpressions?: boolean

				allowFunctionsWithoutTypeParameters?: boolean

				allowHigherOrderFunctions?: boolean

				allowIIFEs?: boolean

				allowTypedFunctionExpressions?: boolean
			},
	  ]
// ----- ts/explicit-member-accessibility -----
type TsExplicitMemberAccessibility =
	| []
	| [
			{
				accessibility?: 'explicit' | 'no-public' | 'off'

				ignoredMethodNames?: string[]

				overrides?: {
					accessors?: 'explicit' | 'no-public' | 'off'

					constructors?: 'explicit' | 'no-public' | 'off'

					methods?: 'explicit' | 'no-public' | 'off'

					parameterProperties?: 'explicit' | 'no-public' | 'off'

					properties?: 'explicit' | 'no-public' | 'off'
				}
			},
	  ]
// ----- ts/explicit-module-boundary-types -----
type TsExplicitModuleBoundaryTypes =
	| []
	| [
			{
				allowArgumentsExplicitlyTypedAsAny?: boolean

				allowDirectConstAssertionInArrowFunctions?: boolean

				allowedNames?: string[]

				allowHigherOrderFunctions?: boolean

				allowOverloadFunctions?: boolean

				allowTypedFunctionExpressions?: boolean
			},
	  ]
// ----- ts/init-declarations -----
type TsInitDeclarations =
	| []
	| ['always']
	| []
	| ['never']
	| [
			'never',
			{
				ignoreForLoopInit?: boolean
			},
	  ]
// ----- ts/max-params -----
type TsMaxParams =
	| []
	| [
			{
				countVoidThis?: boolean

				max?: number

				maximum?: number
			},
	  ]
// ----- ts/member-ordering -----
type TsMemberOrdering =
	| []
	| [
			{
				classes?:
					| 'never'
					| (
							| (
									| 'readonly-signature'
									| 'signature'
									| 'readonly-field'
									| 'public-readonly-field'
									| 'public-decorated-readonly-field'
									| 'decorated-readonly-field'
									| 'static-readonly-field'
									| 'public-static-readonly-field'
									| 'instance-readonly-field'
									| 'public-instance-readonly-field'
									| 'abstract-readonly-field'
									| 'public-abstract-readonly-field'
									| 'protected-readonly-field'
									| 'protected-decorated-readonly-field'
									| 'protected-static-readonly-field'
									| 'protected-instance-readonly-field'
									| 'protected-abstract-readonly-field'
									| 'private-readonly-field'
									| 'private-decorated-readonly-field'
									| 'private-static-readonly-field'
									| 'private-instance-readonly-field'
									| '#private-readonly-field'
									| '#private-static-readonly-field'
									| '#private-instance-readonly-field'
									| 'field'
									| 'public-field'
									| 'public-decorated-field'
									| 'decorated-field'
									| 'static-field'
									| 'public-static-field'
									| 'instance-field'
									| 'public-instance-field'
									| 'abstract-field'
									| 'public-abstract-field'
									| 'protected-field'
									| 'protected-decorated-field'
									| 'protected-static-field'
									| 'protected-instance-field'
									| 'protected-abstract-field'
									| 'private-field'
									| 'private-decorated-field'
									| 'private-static-field'
									| 'private-instance-field'
									| '#private-field'
									| '#private-static-field'
									| '#private-instance-field'
									| 'method'
									| 'public-method'
									| 'public-decorated-method'
									| 'decorated-method'
									| 'static-method'
									| 'public-static-method'
									| 'instance-method'
									| 'public-instance-method'
									| 'abstract-method'
									| 'public-abstract-method'
									| 'protected-method'
									| 'protected-decorated-method'
									| 'protected-static-method'
									| 'protected-instance-method'
									| 'protected-abstract-method'
									| 'private-method'
									| 'private-decorated-method'
									| 'private-static-method'
									| 'private-instance-method'
									| '#private-method'
									| '#private-static-method'
									| '#private-instance-method'
									| 'call-signature'
									| 'constructor'
									| 'public-constructor'
									| 'protected-constructor'
									| 'private-constructor'
									| 'accessor'
									| 'public-accessor'
									| 'public-decorated-accessor'
									| 'decorated-accessor'
									| 'static-accessor'
									| 'public-static-accessor'
									| 'instance-accessor'
									| 'public-instance-accessor'
									| 'abstract-accessor'
									| 'public-abstract-accessor'
									| 'protected-accessor'
									| 'protected-decorated-accessor'
									| 'protected-static-accessor'
									| 'protected-instance-accessor'
									| 'protected-abstract-accessor'
									| 'private-accessor'
									| 'private-decorated-accessor'
									| 'private-static-accessor'
									| 'private-instance-accessor'
									| '#private-accessor'
									| '#private-static-accessor'
									| '#private-instance-accessor'
									| 'get'
									| 'public-get'
									| 'public-decorated-get'
									| 'decorated-get'
									| 'static-get'
									| 'public-static-get'
									| 'instance-get'
									| 'public-instance-get'
									| 'abstract-get'
									| 'public-abstract-get'
									| 'protected-get'
									| 'protected-decorated-get'
									| 'protected-static-get'
									| 'protected-instance-get'
									| 'protected-abstract-get'
									| 'private-get'
									| 'private-decorated-get'
									| 'private-static-get'
									| 'private-instance-get'
									| '#private-get'
									| '#private-static-get'
									| '#private-instance-get'
									| 'set'
									| 'public-set'
									| 'public-decorated-set'
									| 'decorated-set'
									| 'static-set'
									| 'public-static-set'
									| 'instance-set'
									| 'public-instance-set'
									| 'abstract-set'
									| 'public-abstract-set'
									| 'protected-set'
									| 'protected-decorated-set'
									| 'protected-static-set'
									| 'protected-instance-set'
									| 'protected-abstract-set'
									| 'private-set'
									| 'private-decorated-set'
									| 'private-static-set'
									| 'private-instance-set'
									| '#private-set'
									| '#private-static-set'
									| '#private-instance-set'
									| 'static-initialization'
									| 'static-static-initialization'
									| 'public-static-static-initialization'
									| 'instance-static-initialization'
									| 'public-instance-static-initialization'
									| 'abstract-static-initialization'
									| 'public-abstract-static-initialization'
									| 'protected-static-static-initialization'
									| 'protected-instance-static-initialization'
									| 'protected-abstract-static-initialization'
									| 'private-static-static-initialization'
									| 'private-instance-static-initialization'
									| '#private-static-static-initialization'
									| '#private-instance-static-initialization'
							  )
							| (
									| 'readonly-signature'
									| 'signature'
									| 'readonly-field'
									| 'public-readonly-field'
									| 'public-decorated-readonly-field'
									| 'decorated-readonly-field'
									| 'static-readonly-field'
									| 'public-static-readonly-field'
									| 'instance-readonly-field'
									| 'public-instance-readonly-field'
									| 'abstract-readonly-field'
									| 'public-abstract-readonly-field'
									| 'protected-readonly-field'
									| 'protected-decorated-readonly-field'
									| 'protected-static-readonly-field'
									| 'protected-instance-readonly-field'
									| 'protected-abstract-readonly-field'
									| 'private-readonly-field'
									| 'private-decorated-readonly-field'
									| 'private-static-readonly-field'
									| 'private-instance-readonly-field'
									| '#private-readonly-field'
									| '#private-static-readonly-field'
									| '#private-instance-readonly-field'
									| 'field'
									| 'public-field'
									| 'public-decorated-field'
									| 'decorated-field'
									| 'static-field'
									| 'public-static-field'
									| 'instance-field'
									| 'public-instance-field'
									| 'abstract-field'
									| 'public-abstract-field'
									| 'protected-field'
									| 'protected-decorated-field'
									| 'protected-static-field'
									| 'protected-instance-field'
									| 'protected-abstract-field'
									| 'private-field'
									| 'private-decorated-field'
									| 'private-static-field'
									| 'private-instance-field'
									| '#private-field'
									| '#private-static-field'
									| '#private-instance-field'
									| 'method'
									| 'public-method'
									| 'public-decorated-method'
									| 'decorated-method'
									| 'static-method'
									| 'public-static-method'
									| 'instance-method'
									| 'public-instance-method'
									| 'abstract-method'
									| 'public-abstract-method'
									| 'protected-method'
									| 'protected-decorated-method'
									| 'protected-static-method'
									| 'protected-instance-method'
									| 'protected-abstract-method'
									| 'private-method'
									| 'private-decorated-method'
									| 'private-static-method'
									| 'private-instance-method'
									| '#private-method'
									| '#private-static-method'
									| '#private-instance-method'
									| 'call-signature'
									| 'constructor'
									| 'public-constructor'
									| 'protected-constructor'
									| 'private-constructor'
									| 'accessor'
									| 'public-accessor'
									| 'public-decorated-accessor'
									| 'decorated-accessor'
									| 'static-accessor'
									| 'public-static-accessor'
									| 'instance-accessor'
									| 'public-instance-accessor'
									| 'abstract-accessor'
									| 'public-abstract-accessor'
									| 'protected-accessor'
									| 'protected-decorated-accessor'
									| 'protected-static-accessor'
									| 'protected-instance-accessor'
									| 'protected-abstract-accessor'
									| 'private-accessor'
									| 'private-decorated-accessor'
									| 'private-static-accessor'
									| 'private-instance-accessor'
									| '#private-accessor'
									| '#private-static-accessor'
									| '#private-instance-accessor'
									| 'get'
									| 'public-get'
									| 'public-decorated-get'
									| 'decorated-get'
									| 'static-get'
									| 'public-static-get'
									| 'instance-get'
									| 'public-instance-get'
									| 'abstract-get'
									| 'public-abstract-get'
									| 'protected-get'
									| 'protected-decorated-get'
									| 'protected-static-get'
									| 'protected-instance-get'
									| 'protected-abstract-get'
									| 'private-get'
									| 'private-decorated-get'
									| 'private-static-get'
									| 'private-instance-get'
									| '#private-get'
									| '#private-static-get'
									| '#private-instance-get'
									| 'set'
									| 'public-set'
									| 'public-decorated-set'
									| 'decorated-set'
									| 'static-set'
									| 'public-static-set'
									| 'instance-set'
									| 'public-instance-set'
									| 'abstract-set'
									| 'public-abstract-set'
									| 'protected-set'
									| 'protected-decorated-set'
									| 'protected-static-set'
									| 'protected-instance-set'
									| 'protected-abstract-set'
									| 'private-set'
									| 'private-decorated-set'
									| 'private-static-set'
									| 'private-instance-set'
									| '#private-set'
									| '#private-static-set'
									| '#private-instance-set'
									| 'static-initialization'
									| 'static-static-initialization'
									| 'public-static-static-initialization'
									| 'instance-static-initialization'
									| 'public-instance-static-initialization'
									| 'abstract-static-initialization'
									| 'public-abstract-static-initialization'
									| 'protected-static-static-initialization'
									| 'protected-instance-static-initialization'
									| 'protected-abstract-static-initialization'
									| 'private-static-static-initialization'
									| 'private-instance-static-initialization'
									| '#private-static-static-initialization'
									| '#private-instance-static-initialization'
							  )[]
					  )[]
					| {
							memberTypes?:
								| (
										| (
												| 'readonly-signature'
												| 'signature'
												| 'readonly-field'
												| 'public-readonly-field'
												| 'public-decorated-readonly-field'
												| 'decorated-readonly-field'
												| 'static-readonly-field'
												| 'public-static-readonly-field'
												| 'instance-readonly-field'
												| 'public-instance-readonly-field'
												| 'abstract-readonly-field'
												| 'public-abstract-readonly-field'
												| 'protected-readonly-field'
												| 'protected-decorated-readonly-field'
												| 'protected-static-readonly-field'
												| 'protected-instance-readonly-field'
												| 'protected-abstract-readonly-field'
												| 'private-readonly-field'
												| 'private-decorated-readonly-field'
												| 'private-static-readonly-field'
												| 'private-instance-readonly-field'
												| '#private-readonly-field'
												| '#private-static-readonly-field'
												| '#private-instance-readonly-field'
												| 'field'
												| 'public-field'
												| 'public-decorated-field'
												| 'decorated-field'
												| 'static-field'
												| 'public-static-field'
												| 'instance-field'
												| 'public-instance-field'
												| 'abstract-field'
												| 'public-abstract-field'
												| 'protected-field'
												| 'protected-decorated-field'
												| 'protected-static-field'
												| 'protected-instance-field'
												| 'protected-abstract-field'
												| 'private-field'
												| 'private-decorated-field'
												| 'private-static-field'
												| 'private-instance-field'
												| '#private-field'
												| '#private-static-field'
												| '#private-instance-field'
												| 'method'
												| 'public-method'
												| 'public-decorated-method'
												| 'decorated-method'
												| 'static-method'
												| 'public-static-method'
												| 'instance-method'
												| 'public-instance-method'
												| 'abstract-method'
												| 'public-abstract-method'
												| 'protected-method'
												| 'protected-decorated-method'
												| 'protected-static-method'
												| 'protected-instance-method'
												| 'protected-abstract-method'
												| 'private-method'
												| 'private-decorated-method'
												| 'private-static-method'
												| 'private-instance-method'
												| '#private-method'
												| '#private-static-method'
												| '#private-instance-method'
												| 'call-signature'
												| 'constructor'
												| 'public-constructor'
												| 'protected-constructor'
												| 'private-constructor'
												| 'accessor'
												| 'public-accessor'
												| 'public-decorated-accessor'
												| 'decorated-accessor'
												| 'static-accessor'
												| 'public-static-accessor'
												| 'instance-accessor'
												| 'public-instance-accessor'
												| 'abstract-accessor'
												| 'public-abstract-accessor'
												| 'protected-accessor'
												| 'protected-decorated-accessor'
												| 'protected-static-accessor'
												| 'protected-instance-accessor'
												| 'protected-abstract-accessor'
												| 'private-accessor'
												| 'private-decorated-accessor'
												| 'private-static-accessor'
												| 'private-instance-accessor'
												| '#private-accessor'
												| '#private-static-accessor'
												| '#private-instance-accessor'
												| 'get'
												| 'public-get'
												| 'public-decorated-get'
												| 'decorated-get'
												| 'static-get'
												| 'public-static-get'
												| 'instance-get'
												| 'public-instance-get'
												| 'abstract-get'
												| 'public-abstract-get'
												| 'protected-get'
												| 'protected-decorated-get'
												| 'protected-static-get'
												| 'protected-instance-get'
												| 'protected-abstract-get'
												| 'private-get'
												| 'private-decorated-get'
												| 'private-static-get'
												| 'private-instance-get'
												| '#private-get'
												| '#private-static-get'
												| '#private-instance-get'
												| 'set'
												| 'public-set'
												| 'public-decorated-set'
												| 'decorated-set'
												| 'static-set'
												| 'public-static-set'
												| 'instance-set'
												| 'public-instance-set'
												| 'abstract-set'
												| 'public-abstract-set'
												| 'protected-set'
												| 'protected-decorated-set'
												| 'protected-static-set'
												| 'protected-instance-set'
												| 'protected-abstract-set'
												| 'private-set'
												| 'private-decorated-set'
												| 'private-static-set'
												| 'private-instance-set'
												| '#private-set'
												| '#private-static-set'
												| '#private-instance-set'
												| 'static-initialization'
												| 'static-static-initialization'
												| 'public-static-static-initialization'
												| 'instance-static-initialization'
												| 'public-instance-static-initialization'
												| 'abstract-static-initialization'
												| 'public-abstract-static-initialization'
												| 'protected-static-static-initialization'
												| 'protected-instance-static-initialization'
												| 'protected-abstract-static-initialization'
												| 'private-static-static-initialization'
												| 'private-instance-static-initialization'
												| '#private-static-static-initialization'
												| '#private-instance-static-initialization'
										  )
										| (
												| 'readonly-signature'
												| 'signature'
												| 'readonly-field'
												| 'public-readonly-field'
												| 'public-decorated-readonly-field'
												| 'decorated-readonly-field'
												| 'static-readonly-field'
												| 'public-static-readonly-field'
												| 'instance-readonly-field'
												| 'public-instance-readonly-field'
												| 'abstract-readonly-field'
												| 'public-abstract-readonly-field'
												| 'protected-readonly-field'
												| 'protected-decorated-readonly-field'
												| 'protected-static-readonly-field'
												| 'protected-instance-readonly-field'
												| 'protected-abstract-readonly-field'
												| 'private-readonly-field'
												| 'private-decorated-readonly-field'
												| 'private-static-readonly-field'
												| 'private-instance-readonly-field'
												| '#private-readonly-field'
												| '#private-static-readonly-field'
												| '#private-instance-readonly-field'
												| 'field'
												| 'public-field'
												| 'public-decorated-field'
												| 'decorated-field'
												| 'static-field'
												| 'public-static-field'
												| 'instance-field'
												| 'public-instance-field'
												| 'abstract-field'
												| 'public-abstract-field'
												| 'protected-field'
												| 'protected-decorated-field'
												| 'protected-static-field'
												| 'protected-instance-field'
												| 'protected-abstract-field'
												| 'private-field'
												| 'private-decorated-field'
												| 'private-static-field'
												| 'private-instance-field'
												| '#private-field'
												| '#private-static-field'
												| '#private-instance-field'
												| 'method'
												| 'public-method'
												| 'public-decorated-method'
												| 'decorated-method'
												| 'static-method'
												| 'public-static-method'
												| 'instance-method'
												| 'public-instance-method'
												| 'abstract-method'
												| 'public-abstract-method'
												| 'protected-method'
												| 'protected-decorated-method'
												| 'protected-static-method'
												| 'protected-instance-method'
												| 'protected-abstract-method'
												| 'private-method'
												| 'private-decorated-method'
												| 'private-static-method'
												| 'private-instance-method'
												| '#private-method'
												| '#private-static-method'
												| '#private-instance-method'
												| 'call-signature'
												| 'constructor'
												| 'public-constructor'
												| 'protected-constructor'
												| 'private-constructor'
												| 'accessor'
												| 'public-accessor'
												| 'public-decorated-accessor'
												| 'decorated-accessor'
												| 'static-accessor'
												| 'public-static-accessor'
												| 'instance-accessor'
												| 'public-instance-accessor'
												| 'abstract-accessor'
												| 'public-abstract-accessor'
												| 'protected-accessor'
												| 'protected-decorated-accessor'
												| 'protected-static-accessor'
												| 'protected-instance-accessor'
												| 'protected-abstract-accessor'
												| 'private-accessor'
												| 'private-decorated-accessor'
												| 'private-static-accessor'
												| 'private-instance-accessor'
												| '#private-accessor'
												| '#private-static-accessor'
												| '#private-instance-accessor'
												| 'get'
												| 'public-get'
												| 'public-decorated-get'
												| 'decorated-get'
												| 'static-get'
												| 'public-static-get'
												| 'instance-get'
												| 'public-instance-get'
												| 'abstract-get'
												| 'public-abstract-get'
												| 'protected-get'
												| 'protected-decorated-get'
												| 'protected-static-get'
												| 'protected-instance-get'
												| 'protected-abstract-get'
												| 'private-get'
												| 'private-decorated-get'
												| 'private-static-get'
												| 'private-instance-get'
												| '#private-get'
												| '#private-static-get'
												| '#private-instance-get'
												| 'set'
												| 'public-set'
												| 'public-decorated-set'
												| 'decorated-set'
												| 'static-set'
												| 'public-static-set'
												| 'instance-set'
												| 'public-instance-set'
												| 'abstract-set'
												| 'public-abstract-set'
												| 'protected-set'
												| 'protected-decorated-set'
												| 'protected-static-set'
												| 'protected-instance-set'
												| 'protected-abstract-set'
												| 'private-set'
												| 'private-decorated-set'
												| 'private-static-set'
												| 'private-instance-set'
												| '#private-set'
												| '#private-static-set'
												| '#private-instance-set'
												| 'static-initialization'
												| 'static-static-initialization'
												| 'public-static-static-initialization'
												| 'instance-static-initialization'
												| 'public-instance-static-initialization'
												| 'abstract-static-initialization'
												| 'public-abstract-static-initialization'
												| 'protected-static-static-initialization'
												| 'protected-instance-static-initialization'
												| 'protected-abstract-static-initialization'
												| 'private-static-static-initialization'
												| 'private-instance-static-initialization'
												| '#private-static-static-initialization'
												| '#private-instance-static-initialization'
										  )[]
								  )[]
								| 'never'
							optionalityOrder?: 'optional-first' | 'required-first'
							order?:
								| 'alphabetically'
								| 'alphabetically-case-insensitive'
								| 'as-written'
								| 'natural'
								| 'natural-case-insensitive'
					  }

				classExpressions?:
					| 'never'
					| (
							| (
									| 'readonly-signature'
									| 'signature'
									| 'readonly-field'
									| 'public-readonly-field'
									| 'public-decorated-readonly-field'
									| 'decorated-readonly-field'
									| 'static-readonly-field'
									| 'public-static-readonly-field'
									| 'instance-readonly-field'
									| 'public-instance-readonly-field'
									| 'abstract-readonly-field'
									| 'public-abstract-readonly-field'
									| 'protected-readonly-field'
									| 'protected-decorated-readonly-field'
									| 'protected-static-readonly-field'
									| 'protected-instance-readonly-field'
									| 'protected-abstract-readonly-field'
									| 'private-readonly-field'
									| 'private-decorated-readonly-field'
									| 'private-static-readonly-field'
									| 'private-instance-readonly-field'
									| '#private-readonly-field'
									| '#private-static-readonly-field'
									| '#private-instance-readonly-field'
									| 'field'
									| 'public-field'
									| 'public-decorated-field'
									| 'decorated-field'
									| 'static-field'
									| 'public-static-field'
									| 'instance-field'
									| 'public-instance-field'
									| 'abstract-field'
									| 'public-abstract-field'
									| 'protected-field'
									| 'protected-decorated-field'
									| 'protected-static-field'
									| 'protected-instance-field'
									| 'protected-abstract-field'
									| 'private-field'
									| 'private-decorated-field'
									| 'private-static-field'
									| 'private-instance-field'
									| '#private-field'
									| '#private-static-field'
									| '#private-instance-field'
									| 'method'
									| 'public-method'
									| 'public-decorated-method'
									| 'decorated-method'
									| 'static-method'
									| 'public-static-method'
									| 'instance-method'
									| 'public-instance-method'
									| 'abstract-method'
									| 'public-abstract-method'
									| 'protected-method'
									| 'protected-decorated-method'
									| 'protected-static-method'
									| 'protected-instance-method'
									| 'protected-abstract-method'
									| 'private-method'
									| 'private-decorated-method'
									| 'private-static-method'
									| 'private-instance-method'
									| '#private-method'
									| '#private-static-method'
									| '#private-instance-method'
									| 'call-signature'
									| 'constructor'
									| 'public-constructor'
									| 'protected-constructor'
									| 'private-constructor'
									| 'accessor'
									| 'public-accessor'
									| 'public-decorated-accessor'
									| 'decorated-accessor'
									| 'static-accessor'
									| 'public-static-accessor'
									| 'instance-accessor'
									| 'public-instance-accessor'
									| 'abstract-accessor'
									| 'public-abstract-accessor'
									| 'protected-accessor'
									| 'protected-decorated-accessor'
									| 'protected-static-accessor'
									| 'protected-instance-accessor'
									| 'protected-abstract-accessor'
									| 'private-accessor'
									| 'private-decorated-accessor'
									| 'private-static-accessor'
									| 'private-instance-accessor'
									| '#private-accessor'
									| '#private-static-accessor'
									| '#private-instance-accessor'
									| 'get'
									| 'public-get'
									| 'public-decorated-get'
									| 'decorated-get'
									| 'static-get'
									| 'public-static-get'
									| 'instance-get'
									| 'public-instance-get'
									| 'abstract-get'
									| 'public-abstract-get'
									| 'protected-get'
									| 'protected-decorated-get'
									| 'protected-static-get'
									| 'protected-instance-get'
									| 'protected-abstract-get'
									| 'private-get'
									| 'private-decorated-get'
									| 'private-static-get'
									| 'private-instance-get'
									| '#private-get'
									| '#private-static-get'
									| '#private-instance-get'
									| 'set'
									| 'public-set'
									| 'public-decorated-set'
									| 'decorated-set'
									| 'static-set'
									| 'public-static-set'
									| 'instance-set'
									| 'public-instance-set'
									| 'abstract-set'
									| 'public-abstract-set'
									| 'protected-set'
									| 'protected-decorated-set'
									| 'protected-static-set'
									| 'protected-instance-set'
									| 'protected-abstract-set'
									| 'private-set'
									| 'private-decorated-set'
									| 'private-static-set'
									| 'private-instance-set'
									| '#private-set'
									| '#private-static-set'
									| '#private-instance-set'
									| 'static-initialization'
									| 'static-static-initialization'
									| 'public-static-static-initialization'
									| 'instance-static-initialization'
									| 'public-instance-static-initialization'
									| 'abstract-static-initialization'
									| 'public-abstract-static-initialization'
									| 'protected-static-static-initialization'
									| 'protected-instance-static-initialization'
									| 'protected-abstract-static-initialization'
									| 'private-static-static-initialization'
									| 'private-instance-static-initialization'
									| '#private-static-static-initialization'
									| '#private-instance-static-initialization'
							  )
							| (
									| 'readonly-signature'
									| 'signature'
									| 'readonly-field'
									| 'public-readonly-field'
									| 'public-decorated-readonly-field'
									| 'decorated-readonly-field'
									| 'static-readonly-field'
									| 'public-static-readonly-field'
									| 'instance-readonly-field'
									| 'public-instance-readonly-field'
									| 'abstract-readonly-field'
									| 'public-abstract-readonly-field'
									| 'protected-readonly-field'
									| 'protected-decorated-readonly-field'
									| 'protected-static-readonly-field'
									| 'protected-instance-readonly-field'
									| 'protected-abstract-readonly-field'
									| 'private-readonly-field'
									| 'private-decorated-readonly-field'
									| 'private-static-readonly-field'
									| 'private-instance-readonly-field'
									| '#private-readonly-field'
									| '#private-static-readonly-field'
									| '#private-instance-readonly-field'
									| 'field'
									| 'public-field'
									| 'public-decorated-field'
									| 'decorated-field'
									| 'static-field'
									| 'public-static-field'
									| 'instance-field'
									| 'public-instance-field'
									| 'abstract-field'
									| 'public-abstract-field'
									| 'protected-field'
									| 'protected-decorated-field'
									| 'protected-static-field'
									| 'protected-instance-field'
									| 'protected-abstract-field'
									| 'private-field'
									| 'private-decorated-field'
									| 'private-static-field'
									| 'private-instance-field'
									| '#private-field'
									| '#private-static-field'
									| '#private-instance-field'
									| 'method'
									| 'public-method'
									| 'public-decorated-method'
									| 'decorated-method'
									| 'static-method'
									| 'public-static-method'
									| 'instance-method'
									| 'public-instance-method'
									| 'abstract-method'
									| 'public-abstract-method'
									| 'protected-method'
									| 'protected-decorated-method'
									| 'protected-static-method'
									| 'protected-instance-method'
									| 'protected-abstract-method'
									| 'private-method'
									| 'private-decorated-method'
									| 'private-static-method'
									| 'private-instance-method'
									| '#private-method'
									| '#private-static-method'
									| '#private-instance-method'
									| 'call-signature'
									| 'constructor'
									| 'public-constructor'
									| 'protected-constructor'
									| 'private-constructor'
									| 'accessor'
									| 'public-accessor'
									| 'public-decorated-accessor'
									| 'decorated-accessor'
									| 'static-accessor'
									| 'public-static-accessor'
									| 'instance-accessor'
									| 'public-instance-accessor'
									| 'abstract-accessor'
									| 'public-abstract-accessor'
									| 'protected-accessor'
									| 'protected-decorated-accessor'
									| 'protected-static-accessor'
									| 'protected-instance-accessor'
									| 'protected-abstract-accessor'
									| 'private-accessor'
									| 'private-decorated-accessor'
									| 'private-static-accessor'
									| 'private-instance-accessor'
									| '#private-accessor'
									| '#private-static-accessor'
									| '#private-instance-accessor'
									| 'get'
									| 'public-get'
									| 'public-decorated-get'
									| 'decorated-get'
									| 'static-get'
									| 'public-static-get'
									| 'instance-get'
									| 'public-instance-get'
									| 'abstract-get'
									| 'public-abstract-get'
									| 'protected-get'
									| 'protected-decorated-get'
									| 'protected-static-get'
									| 'protected-instance-get'
									| 'protected-abstract-get'
									| 'private-get'
									| 'private-decorated-get'
									| 'private-static-get'
									| 'private-instance-get'
									| '#private-get'
									| '#private-static-get'
									| '#private-instance-get'
									| 'set'
									| 'public-set'
									| 'public-decorated-set'
									| 'decorated-set'
									| 'static-set'
									| 'public-static-set'
									| 'instance-set'
									| 'public-instance-set'
									| 'abstract-set'
									| 'public-abstract-set'
									| 'protected-set'
									| 'protected-decorated-set'
									| 'protected-static-set'
									| 'protected-instance-set'
									| 'protected-abstract-set'
									| 'private-set'
									| 'private-decorated-set'
									| 'private-static-set'
									| 'private-instance-set'
									| '#private-set'
									| '#private-static-set'
									| '#private-instance-set'
									| 'static-initialization'
									| 'static-static-initialization'
									| 'public-static-static-initialization'
									| 'instance-static-initialization'
									| 'public-instance-static-initialization'
									| 'abstract-static-initialization'
									| 'public-abstract-static-initialization'
									| 'protected-static-static-initialization'
									| 'protected-instance-static-initialization'
									| 'protected-abstract-static-initialization'
									| 'private-static-static-initialization'
									| 'private-instance-static-initialization'
									| '#private-static-static-initialization'
									| '#private-instance-static-initialization'
							  )[]
					  )[]
					| {
							memberTypes?:
								| (
										| (
												| 'readonly-signature'
												| 'signature'
												| 'readonly-field'
												| 'public-readonly-field'
												| 'public-decorated-readonly-field'
												| 'decorated-readonly-field'
												| 'static-readonly-field'
												| 'public-static-readonly-field'
												| 'instance-readonly-field'
												| 'public-instance-readonly-field'
												| 'abstract-readonly-field'
												| 'public-abstract-readonly-field'
												| 'protected-readonly-field'
												| 'protected-decorated-readonly-field'
												| 'protected-static-readonly-field'
												| 'protected-instance-readonly-field'
												| 'protected-abstract-readonly-field'
												| 'private-readonly-field'
												| 'private-decorated-readonly-field'
												| 'private-static-readonly-field'
												| 'private-instance-readonly-field'
												| '#private-readonly-field'
												| '#private-static-readonly-field'
												| '#private-instance-readonly-field'
												| 'field'
												| 'public-field'
												| 'public-decorated-field'
												| 'decorated-field'
												| 'static-field'
												| 'public-static-field'
												| 'instance-field'
												| 'public-instance-field'
												| 'abstract-field'
												| 'public-abstract-field'
												| 'protected-field'
												| 'protected-decorated-field'
												| 'protected-static-field'
												| 'protected-instance-field'
												| 'protected-abstract-field'
												| 'private-field'
												| 'private-decorated-field'
												| 'private-static-field'
												| 'private-instance-field'
												| '#private-field'
												| '#private-static-field'
												| '#private-instance-field'
												| 'method'
												| 'public-method'
												| 'public-decorated-method'
												| 'decorated-method'
												| 'static-method'
												| 'public-static-method'
												| 'instance-method'
												| 'public-instance-method'
												| 'abstract-method'
												| 'public-abstract-method'
												| 'protected-method'
												| 'protected-decorated-method'
												| 'protected-static-method'
												| 'protected-instance-method'
												| 'protected-abstract-method'
												| 'private-method'
												| 'private-decorated-method'
												| 'private-static-method'
												| 'private-instance-method'
												| '#private-method'
												| '#private-static-method'
												| '#private-instance-method'
												| 'call-signature'
												| 'constructor'
												| 'public-constructor'
												| 'protected-constructor'
												| 'private-constructor'
												| 'accessor'
												| 'public-accessor'
												| 'public-decorated-accessor'
												| 'decorated-accessor'
												| 'static-accessor'
												| 'public-static-accessor'
												| 'instance-accessor'
												| 'public-instance-accessor'
												| 'abstract-accessor'
												| 'public-abstract-accessor'
												| 'protected-accessor'
												| 'protected-decorated-accessor'
												| 'protected-static-accessor'
												| 'protected-instance-accessor'
												| 'protected-abstract-accessor'
												| 'private-accessor'
												| 'private-decorated-accessor'
												| 'private-static-accessor'
												| 'private-instance-accessor'
												| '#private-accessor'
												| '#private-static-accessor'
												| '#private-instance-accessor'
												| 'get'
												| 'public-get'
												| 'public-decorated-get'
												| 'decorated-get'
												| 'static-get'
												| 'public-static-get'
												| 'instance-get'
												| 'public-instance-get'
												| 'abstract-get'
												| 'public-abstract-get'
												| 'protected-get'
												| 'protected-decorated-get'
												| 'protected-static-get'
												| 'protected-instance-get'
												| 'protected-abstract-get'
												| 'private-get'
												| 'private-decorated-get'
												| 'private-static-get'
												| 'private-instance-get'
												| '#private-get'
												| '#private-static-get'
												| '#private-instance-get'
												| 'set'
												| 'public-set'
												| 'public-decorated-set'
												| 'decorated-set'
												| 'static-set'
												| 'public-static-set'
												| 'instance-set'
												| 'public-instance-set'
												| 'abstract-set'
												| 'public-abstract-set'
												| 'protected-set'
												| 'protected-decorated-set'
												| 'protected-static-set'
												| 'protected-instance-set'
												| 'protected-abstract-set'
												| 'private-set'
												| 'private-decorated-set'
												| 'private-static-set'
												| 'private-instance-set'
												| '#private-set'
												| '#private-static-set'
												| '#private-instance-set'
												| 'static-initialization'
												| 'static-static-initialization'
												| 'public-static-static-initialization'
												| 'instance-static-initialization'
												| 'public-instance-static-initialization'
												| 'abstract-static-initialization'
												| 'public-abstract-static-initialization'
												| 'protected-static-static-initialization'
												| 'protected-instance-static-initialization'
												| 'protected-abstract-static-initialization'
												| 'private-static-static-initialization'
												| 'private-instance-static-initialization'
												| '#private-static-static-initialization'
												| '#private-instance-static-initialization'
										  )
										| (
												| 'readonly-signature'
												| 'signature'
												| 'readonly-field'
												| 'public-readonly-field'
												| 'public-decorated-readonly-field'
												| 'decorated-readonly-field'
												| 'static-readonly-field'
												| 'public-static-readonly-field'
												| 'instance-readonly-field'
												| 'public-instance-readonly-field'
												| 'abstract-readonly-field'
												| 'public-abstract-readonly-field'
												| 'protected-readonly-field'
												| 'protected-decorated-readonly-field'
												| 'protected-static-readonly-field'
												| 'protected-instance-readonly-field'
												| 'protected-abstract-readonly-field'
												| 'private-readonly-field'
												| 'private-decorated-readonly-field'
												| 'private-static-readonly-field'
												| 'private-instance-readonly-field'
												| '#private-readonly-field'
												| '#private-static-readonly-field'
												| '#private-instance-readonly-field'
												| 'field'
												| 'public-field'
												| 'public-decorated-field'
												| 'decorated-field'
												| 'static-field'
												| 'public-static-field'
												| 'instance-field'
												| 'public-instance-field'
												| 'abstract-field'
												| 'public-abstract-field'
												| 'protected-field'
												| 'protected-decorated-field'
												| 'protected-static-field'
												| 'protected-instance-field'
												| 'protected-abstract-field'
												| 'private-field'
												| 'private-decorated-field'
												| 'private-static-field'
												| 'private-instance-field'
												| '#private-field'
												| '#private-static-field'
												| '#private-instance-field'
												| 'method'
												| 'public-method'
												| 'public-decorated-method'
												| 'decorated-method'
												| 'static-method'
												| 'public-static-method'
												| 'instance-method'
												| 'public-instance-method'
												| 'abstract-method'
												| 'public-abstract-method'
												| 'protected-method'
												| 'protected-decorated-method'
												| 'protected-static-method'
												| 'protected-instance-method'
												| 'protected-abstract-method'
												| 'private-method'
												| 'private-decorated-method'
												| 'private-static-method'
												| 'private-instance-method'
												| '#private-method'
												| '#private-static-method'
												| '#private-instance-method'
												| 'call-signature'
												| 'constructor'
												| 'public-constructor'
												| 'protected-constructor'
												| 'private-constructor'
												| 'accessor'
												| 'public-accessor'
												| 'public-decorated-accessor'
												| 'decorated-accessor'
												| 'static-accessor'
												| 'public-static-accessor'
												| 'instance-accessor'
												| 'public-instance-accessor'
												| 'abstract-accessor'
												| 'public-abstract-accessor'
												| 'protected-accessor'
												| 'protected-decorated-accessor'
												| 'protected-static-accessor'
												| 'protected-instance-accessor'
												| 'protected-abstract-accessor'
												| 'private-accessor'
												| 'private-decorated-accessor'
												| 'private-static-accessor'
												| 'private-instance-accessor'
												| '#private-accessor'
												| '#private-static-accessor'
												| '#private-instance-accessor'
												| 'get'
												| 'public-get'
												| 'public-decorated-get'
												| 'decorated-get'
												| 'static-get'
												| 'public-static-get'
												| 'instance-get'
												| 'public-instance-get'
												| 'abstract-get'
												| 'public-abstract-get'
												| 'protected-get'
												| 'protected-decorated-get'
												| 'protected-static-get'
												| 'protected-instance-get'
												| 'protected-abstract-get'
												| 'private-get'
												| 'private-decorated-get'
												| 'private-static-get'
												| 'private-instance-get'
												| '#private-get'
												| '#private-static-get'
												| '#private-instance-get'
												| 'set'
												| 'public-set'
												| 'public-decorated-set'
												| 'decorated-set'
												| 'static-set'
												| 'public-static-set'
												| 'instance-set'
												| 'public-instance-set'
												| 'abstract-set'
												| 'public-abstract-set'
												| 'protected-set'
												| 'protected-decorated-set'
												| 'protected-static-set'
												| 'protected-instance-set'
												| 'protected-abstract-set'
												| 'private-set'
												| 'private-decorated-set'
												| 'private-static-set'
												| 'private-instance-set'
												| '#private-set'
												| '#private-static-set'
												| '#private-instance-set'
												| 'static-initialization'
												| 'static-static-initialization'
												| 'public-static-static-initialization'
												| 'instance-static-initialization'
												| 'public-instance-static-initialization'
												| 'abstract-static-initialization'
												| 'public-abstract-static-initialization'
												| 'protected-static-static-initialization'
												| 'protected-instance-static-initialization'
												| 'protected-abstract-static-initialization'
												| 'private-static-static-initialization'
												| 'private-instance-static-initialization'
												| '#private-static-static-initialization'
												| '#private-instance-static-initialization'
										  )[]
								  )[]
								| 'never'
							optionalityOrder?: 'optional-first' | 'required-first'
							order?:
								| 'alphabetically'
								| 'alphabetically-case-insensitive'
								| 'as-written'
								| 'natural'
								| 'natural-case-insensitive'
					  }

				default?:
					| 'never'
					| (
							| (
									| 'readonly-signature'
									| 'signature'
									| 'readonly-field'
									| 'public-readonly-field'
									| 'public-decorated-readonly-field'
									| 'decorated-readonly-field'
									| 'static-readonly-field'
									| 'public-static-readonly-field'
									| 'instance-readonly-field'
									| 'public-instance-readonly-field'
									| 'abstract-readonly-field'
									| 'public-abstract-readonly-field'
									| 'protected-readonly-field'
									| 'protected-decorated-readonly-field'
									| 'protected-static-readonly-field'
									| 'protected-instance-readonly-field'
									| 'protected-abstract-readonly-field'
									| 'private-readonly-field'
									| 'private-decorated-readonly-field'
									| 'private-static-readonly-field'
									| 'private-instance-readonly-field'
									| '#private-readonly-field'
									| '#private-static-readonly-field'
									| '#private-instance-readonly-field'
									| 'field'
									| 'public-field'
									| 'public-decorated-field'
									| 'decorated-field'
									| 'static-field'
									| 'public-static-field'
									| 'instance-field'
									| 'public-instance-field'
									| 'abstract-field'
									| 'public-abstract-field'
									| 'protected-field'
									| 'protected-decorated-field'
									| 'protected-static-field'
									| 'protected-instance-field'
									| 'protected-abstract-field'
									| 'private-field'
									| 'private-decorated-field'
									| 'private-static-field'
									| 'private-instance-field'
									| '#private-field'
									| '#private-static-field'
									| '#private-instance-field'
									| 'method'
									| 'public-method'
									| 'public-decorated-method'
									| 'decorated-method'
									| 'static-method'
									| 'public-static-method'
									| 'instance-method'
									| 'public-instance-method'
									| 'abstract-method'
									| 'public-abstract-method'
									| 'protected-method'
									| 'protected-decorated-method'
									| 'protected-static-method'
									| 'protected-instance-method'
									| 'protected-abstract-method'
									| 'private-method'
									| 'private-decorated-method'
									| 'private-static-method'
									| 'private-instance-method'
									| '#private-method'
									| '#private-static-method'
									| '#private-instance-method'
									| 'call-signature'
									| 'constructor'
									| 'public-constructor'
									| 'protected-constructor'
									| 'private-constructor'
									| 'accessor'
									| 'public-accessor'
									| 'public-decorated-accessor'
									| 'decorated-accessor'
									| 'static-accessor'
									| 'public-static-accessor'
									| 'instance-accessor'
									| 'public-instance-accessor'
									| 'abstract-accessor'
									| 'public-abstract-accessor'
									| 'protected-accessor'
									| 'protected-decorated-accessor'
									| 'protected-static-accessor'
									| 'protected-instance-accessor'
									| 'protected-abstract-accessor'
									| 'private-accessor'
									| 'private-decorated-accessor'
									| 'private-static-accessor'
									| 'private-instance-accessor'
									| '#private-accessor'
									| '#private-static-accessor'
									| '#private-instance-accessor'
									| 'get'
									| 'public-get'
									| 'public-decorated-get'
									| 'decorated-get'
									| 'static-get'
									| 'public-static-get'
									| 'instance-get'
									| 'public-instance-get'
									| 'abstract-get'
									| 'public-abstract-get'
									| 'protected-get'
									| 'protected-decorated-get'
									| 'protected-static-get'
									| 'protected-instance-get'
									| 'protected-abstract-get'
									| 'private-get'
									| 'private-decorated-get'
									| 'private-static-get'
									| 'private-instance-get'
									| '#private-get'
									| '#private-static-get'
									| '#private-instance-get'
									| 'set'
									| 'public-set'
									| 'public-decorated-set'
									| 'decorated-set'
									| 'static-set'
									| 'public-static-set'
									| 'instance-set'
									| 'public-instance-set'
									| 'abstract-set'
									| 'public-abstract-set'
									| 'protected-set'
									| 'protected-decorated-set'
									| 'protected-static-set'
									| 'protected-instance-set'
									| 'protected-abstract-set'
									| 'private-set'
									| 'private-decorated-set'
									| 'private-static-set'
									| 'private-instance-set'
									| '#private-set'
									| '#private-static-set'
									| '#private-instance-set'
									| 'static-initialization'
									| 'static-static-initialization'
									| 'public-static-static-initialization'
									| 'instance-static-initialization'
									| 'public-instance-static-initialization'
									| 'abstract-static-initialization'
									| 'public-abstract-static-initialization'
									| 'protected-static-static-initialization'
									| 'protected-instance-static-initialization'
									| 'protected-abstract-static-initialization'
									| 'private-static-static-initialization'
									| 'private-instance-static-initialization'
									| '#private-static-static-initialization'
									| '#private-instance-static-initialization'
							  )
							| (
									| 'readonly-signature'
									| 'signature'
									| 'readonly-field'
									| 'public-readonly-field'
									| 'public-decorated-readonly-field'
									| 'decorated-readonly-field'
									| 'static-readonly-field'
									| 'public-static-readonly-field'
									| 'instance-readonly-field'
									| 'public-instance-readonly-field'
									| 'abstract-readonly-field'
									| 'public-abstract-readonly-field'
									| 'protected-readonly-field'
									| 'protected-decorated-readonly-field'
									| 'protected-static-readonly-field'
									| 'protected-instance-readonly-field'
									| 'protected-abstract-readonly-field'
									| 'private-readonly-field'
									| 'private-decorated-readonly-field'
									| 'private-static-readonly-field'
									| 'private-instance-readonly-field'
									| '#private-readonly-field'
									| '#private-static-readonly-field'
									| '#private-instance-readonly-field'
									| 'field'
									| 'public-field'
									| 'public-decorated-field'
									| 'decorated-field'
									| 'static-field'
									| 'public-static-field'
									| 'instance-field'
									| 'public-instance-field'
									| 'abstract-field'
									| 'public-abstract-field'
									| 'protected-field'
									| 'protected-decorated-field'
									| 'protected-static-field'
									| 'protected-instance-field'
									| 'protected-abstract-field'
									| 'private-field'
									| 'private-decorated-field'
									| 'private-static-field'
									| 'private-instance-field'
									| '#private-field'
									| '#private-static-field'
									| '#private-instance-field'
									| 'method'
									| 'public-method'
									| 'public-decorated-method'
									| 'decorated-method'
									| 'static-method'
									| 'public-static-method'
									| 'instance-method'
									| 'public-instance-method'
									| 'abstract-method'
									| 'public-abstract-method'
									| 'protected-method'
									| 'protected-decorated-method'
									| 'protected-static-method'
									| 'protected-instance-method'
									| 'protected-abstract-method'
									| 'private-method'
									| 'private-decorated-method'
									| 'private-static-method'
									| 'private-instance-method'
									| '#private-method'
									| '#private-static-method'
									| '#private-instance-method'
									| 'call-signature'
									| 'constructor'
									| 'public-constructor'
									| 'protected-constructor'
									| 'private-constructor'
									| 'accessor'
									| 'public-accessor'
									| 'public-decorated-accessor'
									| 'decorated-accessor'
									| 'static-accessor'
									| 'public-static-accessor'
									| 'instance-accessor'
									| 'public-instance-accessor'
									| 'abstract-accessor'
									| 'public-abstract-accessor'
									| 'protected-accessor'
									| 'protected-decorated-accessor'
									| 'protected-static-accessor'
									| 'protected-instance-accessor'
									| 'protected-abstract-accessor'
									| 'private-accessor'
									| 'private-decorated-accessor'
									| 'private-static-accessor'
									| 'private-instance-accessor'
									| '#private-accessor'
									| '#private-static-accessor'
									| '#private-instance-accessor'
									| 'get'
									| 'public-get'
									| 'public-decorated-get'
									| 'decorated-get'
									| 'static-get'
									| 'public-static-get'
									| 'instance-get'
									| 'public-instance-get'
									| 'abstract-get'
									| 'public-abstract-get'
									| 'protected-get'
									| 'protected-decorated-get'
									| 'protected-static-get'
									| 'protected-instance-get'
									| 'protected-abstract-get'
									| 'private-get'
									| 'private-decorated-get'
									| 'private-static-get'
									| 'private-instance-get'
									| '#private-get'
									| '#private-static-get'
									| '#private-instance-get'
									| 'set'
									| 'public-set'
									| 'public-decorated-set'
									| 'decorated-set'
									| 'static-set'
									| 'public-static-set'
									| 'instance-set'
									| 'public-instance-set'
									| 'abstract-set'
									| 'public-abstract-set'
									| 'protected-set'
									| 'protected-decorated-set'
									| 'protected-static-set'
									| 'protected-instance-set'
									| 'protected-abstract-set'
									| 'private-set'
									| 'private-decorated-set'
									| 'private-static-set'
									| 'private-instance-set'
									| '#private-set'
									| '#private-static-set'
									| '#private-instance-set'
									| 'static-initialization'
									| 'static-static-initialization'
									| 'public-static-static-initialization'
									| 'instance-static-initialization'
									| 'public-instance-static-initialization'
									| 'abstract-static-initialization'
									| 'public-abstract-static-initialization'
									| 'protected-static-static-initialization'
									| 'protected-instance-static-initialization'
									| 'protected-abstract-static-initialization'
									| 'private-static-static-initialization'
									| 'private-instance-static-initialization'
									| '#private-static-static-initialization'
									| '#private-instance-static-initialization'
							  )[]
					  )[]
					| {
							memberTypes?:
								| (
										| (
												| 'readonly-signature'
												| 'signature'
												| 'readonly-field'
												| 'public-readonly-field'
												| 'public-decorated-readonly-field'
												| 'decorated-readonly-field'
												| 'static-readonly-field'
												| 'public-static-readonly-field'
												| 'instance-readonly-field'
												| 'public-instance-readonly-field'
												| 'abstract-readonly-field'
												| 'public-abstract-readonly-field'
												| 'protected-readonly-field'
												| 'protected-decorated-readonly-field'
												| 'protected-static-readonly-field'
												| 'protected-instance-readonly-field'
												| 'protected-abstract-readonly-field'
												| 'private-readonly-field'
												| 'private-decorated-readonly-field'
												| 'private-static-readonly-field'
												| 'private-instance-readonly-field'
												| '#private-readonly-field'
												| '#private-static-readonly-field'
												| '#private-instance-readonly-field'
												| 'field'
												| 'public-field'
												| 'public-decorated-field'
												| 'decorated-field'
												| 'static-field'
												| 'public-static-field'
												| 'instance-field'
												| 'public-instance-field'
												| 'abstract-field'
												| 'public-abstract-field'
												| 'protected-field'
												| 'protected-decorated-field'
												| 'protected-static-field'
												| 'protected-instance-field'
												| 'protected-abstract-field'
												| 'private-field'
												| 'private-decorated-field'
												| 'private-static-field'
												| 'private-instance-field'
												| '#private-field'
												| '#private-static-field'
												| '#private-instance-field'
												| 'method'
												| 'public-method'
												| 'public-decorated-method'
												| 'decorated-method'
												| 'static-method'
												| 'public-static-method'
												| 'instance-method'
												| 'public-instance-method'
												| 'abstract-method'
												| 'public-abstract-method'
												| 'protected-method'
												| 'protected-decorated-method'
												| 'protected-static-method'
												| 'protected-instance-method'
												| 'protected-abstract-method'
												| 'private-method'
												| 'private-decorated-method'
												| 'private-static-method'
												| 'private-instance-method'
												| '#private-method'
												| '#private-static-method'
												| '#private-instance-method'
												| 'call-signature'
												| 'constructor'
												| 'public-constructor'
												| 'protected-constructor'
												| 'private-constructor'
												| 'accessor'
												| 'public-accessor'
												| 'public-decorated-accessor'
												| 'decorated-accessor'
												| 'static-accessor'
												| 'public-static-accessor'
												| 'instance-accessor'
												| 'public-instance-accessor'
												| 'abstract-accessor'
												| 'public-abstract-accessor'
												| 'protected-accessor'
												| 'protected-decorated-accessor'
												| 'protected-static-accessor'
												| 'protected-instance-accessor'
												| 'protected-abstract-accessor'
												| 'private-accessor'
												| 'private-decorated-accessor'
												| 'private-static-accessor'
												| 'private-instance-accessor'
												| '#private-accessor'
												| '#private-static-accessor'
												| '#private-instance-accessor'
												| 'get'
												| 'public-get'
												| 'public-decorated-get'
												| 'decorated-get'
												| 'static-get'
												| 'public-static-get'
												| 'instance-get'
												| 'public-instance-get'
												| 'abstract-get'
												| 'public-abstract-get'
												| 'protected-get'
												| 'protected-decorated-get'
												| 'protected-static-get'
												| 'protected-instance-get'
												| 'protected-abstract-get'
												| 'private-get'
												| 'private-decorated-get'
												| 'private-static-get'
												| 'private-instance-get'
												| '#private-get'
												| '#private-static-get'
												| '#private-instance-get'
												| 'set'
												| 'public-set'
												| 'public-decorated-set'
												| 'decorated-set'
												| 'static-set'
												| 'public-static-set'
												| 'instance-set'
												| 'public-instance-set'
												| 'abstract-set'
												| 'public-abstract-set'
												| 'protected-set'
												| 'protected-decorated-set'
												| 'protected-static-set'
												| 'protected-instance-set'
												| 'protected-abstract-set'
												| 'private-set'
												| 'private-decorated-set'
												| 'private-static-set'
												| 'private-instance-set'
												| '#private-set'
												| '#private-static-set'
												| '#private-instance-set'
												| 'static-initialization'
												| 'static-static-initialization'
												| 'public-static-static-initialization'
												| 'instance-static-initialization'
												| 'public-instance-static-initialization'
												| 'abstract-static-initialization'
												| 'public-abstract-static-initialization'
												| 'protected-static-static-initialization'
												| 'protected-instance-static-initialization'
												| 'protected-abstract-static-initialization'
												| 'private-static-static-initialization'
												| 'private-instance-static-initialization'
												| '#private-static-static-initialization'
												| '#private-instance-static-initialization'
										  )
										| (
												| 'readonly-signature'
												| 'signature'
												| 'readonly-field'
												| 'public-readonly-field'
												| 'public-decorated-readonly-field'
												| 'decorated-readonly-field'
												| 'static-readonly-field'
												| 'public-static-readonly-field'
												| 'instance-readonly-field'
												| 'public-instance-readonly-field'
												| 'abstract-readonly-field'
												| 'public-abstract-readonly-field'
												| 'protected-readonly-field'
												| 'protected-decorated-readonly-field'
												| 'protected-static-readonly-field'
												| 'protected-instance-readonly-field'
												| 'protected-abstract-readonly-field'
												| 'private-readonly-field'
												| 'private-decorated-readonly-field'
												| 'private-static-readonly-field'
												| 'private-instance-readonly-field'
												| '#private-readonly-field'
												| '#private-static-readonly-field'
												| '#private-instance-readonly-field'
												| 'field'
												| 'public-field'
												| 'public-decorated-field'
												| 'decorated-field'
												| 'static-field'
												| 'public-static-field'
												| 'instance-field'
												| 'public-instance-field'
												| 'abstract-field'
												| 'public-abstract-field'
												| 'protected-field'
												| 'protected-decorated-field'
												| 'protected-static-field'
												| 'protected-instance-field'
												| 'protected-abstract-field'
												| 'private-field'
												| 'private-decorated-field'
												| 'private-static-field'
												| 'private-instance-field'
												| '#private-field'
												| '#private-static-field'
												| '#private-instance-field'
												| 'method'
												| 'public-method'
												| 'public-decorated-method'
												| 'decorated-method'
												| 'static-method'
												| 'public-static-method'
												| 'instance-method'
												| 'public-instance-method'
												| 'abstract-method'
												| 'public-abstract-method'
												| 'protected-method'
												| 'protected-decorated-method'
												| 'protected-static-method'
												| 'protected-instance-method'
												| 'protected-abstract-method'
												| 'private-method'
												| 'private-decorated-method'
												| 'private-static-method'
												| 'private-instance-method'
												| '#private-method'
												| '#private-static-method'
												| '#private-instance-method'
												| 'call-signature'
												| 'constructor'
												| 'public-constructor'
												| 'protected-constructor'
												| 'private-constructor'
												| 'accessor'
												| 'public-accessor'
												| 'public-decorated-accessor'
												| 'decorated-accessor'
												| 'static-accessor'
												| 'public-static-accessor'
												| 'instance-accessor'
												| 'public-instance-accessor'
												| 'abstract-accessor'
												| 'public-abstract-accessor'
												| 'protected-accessor'
												| 'protected-decorated-accessor'
												| 'protected-static-accessor'
												| 'protected-instance-accessor'
												| 'protected-abstract-accessor'
												| 'private-accessor'
												| 'private-decorated-accessor'
												| 'private-static-accessor'
												| 'private-instance-accessor'
												| '#private-accessor'
												| '#private-static-accessor'
												| '#private-instance-accessor'
												| 'get'
												| 'public-get'
												| 'public-decorated-get'
												| 'decorated-get'
												| 'static-get'
												| 'public-static-get'
												| 'instance-get'
												| 'public-instance-get'
												| 'abstract-get'
												| 'public-abstract-get'
												| 'protected-get'
												| 'protected-decorated-get'
												| 'protected-static-get'
												| 'protected-instance-get'
												| 'protected-abstract-get'
												| 'private-get'
												| 'private-decorated-get'
												| 'private-static-get'
												| 'private-instance-get'
												| '#private-get'
												| '#private-static-get'
												| '#private-instance-get'
												| 'set'
												| 'public-set'
												| 'public-decorated-set'
												| 'decorated-set'
												| 'static-set'
												| 'public-static-set'
												| 'instance-set'
												| 'public-instance-set'
												| 'abstract-set'
												| 'public-abstract-set'
												| 'protected-set'
												| 'protected-decorated-set'
												| 'protected-static-set'
												| 'protected-instance-set'
												| 'protected-abstract-set'
												| 'private-set'
												| 'private-decorated-set'
												| 'private-static-set'
												| 'private-instance-set'
												| '#private-set'
												| '#private-static-set'
												| '#private-instance-set'
												| 'static-initialization'
												| 'static-static-initialization'
												| 'public-static-static-initialization'
												| 'instance-static-initialization'
												| 'public-instance-static-initialization'
												| 'abstract-static-initialization'
												| 'public-abstract-static-initialization'
												| 'protected-static-static-initialization'
												| 'protected-instance-static-initialization'
												| 'protected-abstract-static-initialization'
												| 'private-static-static-initialization'
												| 'private-instance-static-initialization'
												| '#private-static-static-initialization'
												| '#private-instance-static-initialization'
										  )[]
								  )[]
								| 'never'
							optionalityOrder?: 'optional-first' | 'required-first'
							order?:
								| 'alphabetically'
								| 'alphabetically-case-insensitive'
								| 'as-written'
								| 'natural'
								| 'natural-case-insensitive'
					  }

				interfaces?:
					| 'never'
					| (
							| (
									| 'readonly-signature'
									| 'signature'
									| 'readonly-field'
									| 'field'
									| 'method'
									| 'constructor'
							  )
							| (
									| 'readonly-signature'
									| 'signature'
									| 'readonly-field'
									| 'field'
									| 'method'
									| 'constructor'
							  )[]
					  )[]
					| {
							memberTypes?:
								| (
										| (
												| 'readonly-signature'
												| 'signature'
												| 'readonly-field'
												| 'field'
												| 'method'
												| 'constructor'
										  )
										| (
												| 'readonly-signature'
												| 'signature'
												| 'readonly-field'
												| 'field'
												| 'method'
												| 'constructor'
										  )[]
								  )[]
								| 'never'
							optionalityOrder?: 'optional-first' | 'required-first'
							order?:
								| 'alphabetically'
								| 'alphabetically-case-insensitive'
								| 'as-written'
								| 'natural'
								| 'natural-case-insensitive'
					  }

				typeLiterals?:
					| 'never'
					| (
							| (
									| 'readonly-signature'
									| 'signature'
									| 'readonly-field'
									| 'field'
									| 'method'
									| 'constructor'
							  )
							| (
									| 'readonly-signature'
									| 'signature'
									| 'readonly-field'
									| 'field'
									| 'method'
									| 'constructor'
							  )[]
					  )[]
					| {
							memberTypes?:
								| (
										| (
												| 'readonly-signature'
												| 'signature'
												| 'readonly-field'
												| 'field'
												| 'method'
												| 'constructor'
										  )
										| (
												| 'readonly-signature'
												| 'signature'
												| 'readonly-field'
												| 'field'
												| 'method'
												| 'constructor'
										  )[]
								  )[]
								| 'never'
							optionalityOrder?: 'optional-first' | 'required-first'
							order?:
								| 'alphabetically'
								| 'alphabetically-case-insensitive'
								| 'as-written'
								| 'natural'
								| 'natural-case-insensitive'
					  }
			},
	  ]
// ----- ts/method-signature-style -----
type TsMethodSignatureStyle = [] | ['property' | 'method']
// ----- ts/naming-convention -----
type _TsNamingConventionFormatOptionsConfig = _TsNamingConventionPredefinedFormats[] | null
type _TsNamingConventionPredefinedFormats =
	'camelCase' | 'strictCamelCase' | 'PascalCase' | 'StrictPascalCase' | 'snake_case' | 'UPPER_CASE'
type _TsNamingConventionUnderscoreOptions =
	'forbid' | 'allow' | 'require' | 'requireDouble' | 'allowDouble' | 'allowSingleOrDouble'
type _TsNamingConvention_PrefixSuffixConfig = string[]
type _TsNamingConventionTypeModifiers = 'boolean' | 'string' | 'number' | 'function' | 'array'
type TsNamingConvention = (
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			modifiers?: (
				| 'const'
				| 'readonly'
				| 'static'
				| 'public'
				| 'protected'
				| 'private'
				| '#private'
				| 'abstract'
				| 'destructured'
				| 'global'
				| 'exported'
				| 'unused'
				| 'requiresQuotes'
				| 'override'
				| 'async'
				| 'default'
				| 'namespace'
			)[]
			selector: (
				| 'default'
				| 'variableLike'
				| 'memberLike'
				| 'typeLike'
				| 'method'
				| 'property'
				| 'accessor'
				| 'variable'
				| 'function'
				| 'parameter'
				| 'parameterProperty'
				| 'classicAccessor'
				| 'enumMember'
				| 'classMethod'
				| 'objectLiteralMethod'
				| 'typeMethod'
				| 'classProperty'
				| 'objectLiteralProperty'
				| 'typeProperty'
				| 'autoAccessor'
				| 'class'
				| 'interface'
				| 'typeAlias'
				| 'enum'
				| 'typeParameter'
				| 'import'
			)[]
			types?: _TsNamingConventionTypeModifiers[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'default'
			modifiers?: (
				| 'const'
				| 'readonly'
				| 'static'
				| 'public'
				| 'protected'
				| 'private'
				| '#private'
				| 'abstract'
				| 'destructured'
				| 'global'
				| 'exported'
				| 'unused'
				| 'requiresQuotes'
				| 'override'
				| 'async'
				| 'default'
				| 'namespace'
			)[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'variableLike'
			modifiers?: ('unused' | 'async')[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'variable'
			modifiers?: ('const' | 'destructured' | 'exported' | 'global' | 'unused' | 'async')[]
			types?: _TsNamingConventionTypeModifiers[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'function'
			modifiers?: ('exported' | 'global' | 'unused' | 'async')[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'parameter'
			modifiers?: ('destructured' | 'unused')[]
			types?: _TsNamingConventionTypeModifiers[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'memberLike'
			modifiers?: (
				| 'abstract'
				| 'private'
				| '#private'
				| 'protected'
				| 'public'
				| 'readonly'
				| 'requiresQuotes'
				| 'static'
				| 'override'
				| 'async'
			)[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'classProperty'
			modifiers?: (
				| 'abstract'
				| 'private'
				| '#private'
				| 'protected'
				| 'public'
				| 'readonly'
				| 'requiresQuotes'
				| 'static'
				| 'override'
			)[]
			types?: _TsNamingConventionTypeModifiers[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'objectLiteralProperty'
			modifiers?: ('public' | 'requiresQuotes')[]
			types?: _TsNamingConventionTypeModifiers[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'typeProperty'
			modifiers?: ('public' | 'readonly' | 'requiresQuotes')[]
			types?: _TsNamingConventionTypeModifiers[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'parameterProperty'
			modifiers?: ('private' | 'protected' | 'public' | 'readonly')[]
			types?: _TsNamingConventionTypeModifiers[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'property'
			modifiers?: (
				| 'abstract'
				| 'private'
				| '#private'
				| 'protected'
				| 'public'
				| 'readonly'
				| 'requiresQuotes'
				| 'static'
				| 'override'
				| 'async'
			)[]
			types?: _TsNamingConventionTypeModifiers[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'classMethod'
			modifiers?: (
				| 'abstract'
				| 'private'
				| '#private'
				| 'protected'
				| 'public'
				| 'requiresQuotes'
				| 'static'
				| 'override'
				| 'async'
			)[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'objectLiteralMethod'
			modifiers?: ('public' | 'requiresQuotes' | 'async')[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'typeMethod'
			modifiers?: ('public' | 'requiresQuotes')[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'method'
			modifiers?: (
				| 'abstract'
				| 'private'
				| '#private'
				| 'protected'
				| 'public'
				| 'requiresQuotes'
				| 'static'
				| 'override'
				| 'async'
			)[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'classicAccessor'
			modifiers?: (
				'abstract' | 'private' | 'protected' | 'public' | 'requiresQuotes' | 'static' | 'override'
			)[]
			types?: _TsNamingConventionTypeModifiers[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'autoAccessor'
			modifiers?: (
				'abstract' | 'private' | 'protected' | 'public' | 'requiresQuotes' | 'static' | 'override'
			)[]
			types?: _TsNamingConventionTypeModifiers[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'accessor'
			modifiers?: (
				'abstract' | 'private' | 'protected' | 'public' | 'requiresQuotes' | 'static' | 'override'
			)[]
			types?: _TsNamingConventionTypeModifiers[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'enumMember'
			modifiers?: 'requiresQuotes'[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'typeLike'
			modifiers?: ('abstract' | 'exported' | 'unused')[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'class'
			modifiers?: ('abstract' | 'exported' | 'unused')[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'interface'
			modifiers?: ('exported' | 'unused')[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'typeAlias'
			modifiers?: ('exported' | 'unused')[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'enum'
			modifiers?: ('exported' | 'unused')[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'typeParameter'
			modifiers?: 'unused'[]
	  }
	| {
			custom?: _TsNamingConvention_MatchRegexConfig
			failureMessage?: string
			format: _TsNamingConventionFormatOptionsConfig
			leadingUnderscore?: _TsNamingConventionUnderscoreOptions
			prefix?: _TsNamingConvention_PrefixSuffixConfig
			suffix?: _TsNamingConvention_PrefixSuffixConfig
			trailingUnderscore?: _TsNamingConventionUnderscoreOptions
			filter?: string | _TsNamingConvention_MatchRegexConfig
			selector: 'import'
			modifiers?: ('default' | 'namespace')[]
	  }
)[]
interface _TsNamingConvention_MatchRegexConfig {
	match: boolean
	regex: string
}
// ----- ts/no-base-to-string -----
type TsNoBaseToString =
	| []
	| [
			{
				checkUnknown?: boolean

				ignoredTypeNames?: string[]
			},
	  ]
// ----- ts/no-confusing-void-expression -----
type TsNoConfusingVoidExpression =
	| []
	| [
			{
				ignoreArrowShorthand?: boolean

				ignoreVoidOperator?: boolean

				ignoreVoidReturningFunctions?: boolean
			},
	  ]
// ----- ts/no-deprecated -----
type TsNoDeprecated =
	| []
	| [
			{
				allow?: (
					| string
					| {
							from: 'file'
							includeDerived?: boolean
							name: string | [string, ...string[]]
							path?: string
					  }
					| {
							from: 'lib'
							includeDerived?: boolean
							name: string | [string, ...string[]]
					  }
					| {
							from: 'package'
							includeDerived?: boolean
							name: string | [string, ...string[]]
							package: string
					  }
				)[]
			},
	  ]
// ----- ts/no-duplicate-type-constituents -----
type TsNoDuplicateTypeConstituents =
	| []
	| [
			{
				ignoreIntersections?: boolean

				ignoreUnions?: boolean
			},
	  ]
// ----- ts/no-empty-function -----
type TsNoEmptyFunction =
	| []
	| [
			{
				allow?: (
					| 'functions'
					| 'arrowFunctions'
					| 'generatorFunctions'
					| 'methods'
					| 'generatorMethods'
					| 'getters'
					| 'setters'
					| 'constructors'
					| 'private-constructors'
					| 'protected-constructors'
					| 'asyncFunctions'
					| 'asyncMethods'
					| 'decoratedFunctions'
					| 'overrideMethods'
				)[]
			},
	  ]
// ----- ts/no-empty-interface -----
type TsNoEmptyInterface =
	| []
	| [
			{
				allowSingleExtends?: boolean
			},
	  ]
// ----- ts/no-empty-object-type -----
type TsNoEmptyObjectType =
	| []
	| [
			{
				allowInterfaces?: 'always' | 'never' | 'with-single-extends'

				allowObjectTypes?: 'always' | 'never'

				allowWithName?: string
			},
	  ]
// ----- ts/no-explicit-any -----
type TsNoExplicitAny =
	| []
	| [
			{
				fixToUnknown?: boolean

				ignoreRestArgs?: boolean
			},
	  ]
// ----- ts/no-extraneous-class -----
type TsNoExtraneousClass =
	| []
	| [
			{
				allowConstructorOnly?: boolean

				allowEmpty?: boolean

				allowStaticOnly?: boolean

				allowWithDecorator?: boolean
			},
	  ]
// ----- ts/no-floating-promises -----
type TsNoFloatingPromises =
	| []
	| [
			{
				allowForKnownSafeCalls?: (
					| string
					| {
							from: 'file'
							includeDerived?: boolean
							name: string | [string, ...string[]]
							path?: string
					  }
					| {
							from: 'lib'
							includeDerived?: boolean
							name: string | [string, ...string[]]
					  }
					| {
							from: 'package'
							includeDerived?: boolean
							name: string | [string, ...string[]]
							package: string
					  }
				)[]

				allowForKnownSafePromises?: (
					| string
					| {
							from: 'file'
							includeDerived?: boolean
							name: string | [string, ...string[]]
							path?: string
					  }
					| {
							from: 'lib'
							includeDerived?: boolean
							name: string | [string, ...string[]]
					  }
					| {
							from: 'package'
							includeDerived?: boolean
							name: string | [string, ...string[]]
							package: string
					  }
				)[]

				checkThenables?: boolean

				ignoreIIFE?: boolean

				ignoreVoid?: boolean
			},
	  ]
// ----- ts/no-inferrable-types -----
type TsNoInferrableTypes =
	| []
	| [
			{
				ignoreParameters?: boolean

				ignoreProperties?: boolean
			},
	  ]
// ----- ts/no-invalid-this -----
type TsNoInvalidThis =
	| []
	| [
			{
				capIsConstructor?: boolean
			},
	  ]
// ----- ts/no-invalid-void-type -----
type TsNoInvalidVoidType =
	| []
	| [
			{
				allowAsThisParameter?: boolean

				allowInGenericTypeArguments?: boolean | [string, ...string[]]
			},
	  ]
// ----- ts/no-magic-numbers -----
type TsNoMagicNumbers =
	| []
	| [
			{
				detectObjects?: boolean
				enforceConst?: boolean
				ignore?: (number | string)[]
				ignoreArrayIndexes?: boolean
				ignoreDefaultValues?: boolean
				ignoreClassFieldInitialValues?: boolean

				ignoreEnums?: boolean

				ignoreNumericLiteralTypes?: boolean

				ignoreReadonlyClassProperties?: boolean

				ignoreTypeIndexes?: boolean
			},
	  ]
// ----- ts/no-meaningless-void-operator -----
type TsNoMeaninglessVoidOperator =
	| []
	| [
			{
				checkNever?: boolean
			},
	  ]
// ----- ts/no-misused-promises -----
type TsNoMisusedPromises =
	| []
	| [
			{
				checksConditionals?:
					| boolean
					| {
							flagUnions?: 'all' | 'strict' | 'none'
					  }

				checksSpreads?: boolean

				checksVoidReturn?:
					| boolean
					| {
							arguments?: boolean

							attributes?: boolean

							inheritedMethods?: boolean

							properties?: boolean

							returns?: boolean

							variables?: boolean
					  }
			},
	  ]
// ----- ts/no-misused-spread -----
type TsNoMisusedSpread =
	| []
	| [
			{
				allow?: (
					| string
					| {
							from: 'file'
							includeDerived?: boolean
							name: string | [string, ...string[]]
							path?: string
					  }
					| {
							from: 'lib'
							includeDerived?: boolean
							name: string | [string, ...string[]]
					  }
					| {
							from: 'package'
							includeDerived?: boolean
							name: string | [string, ...string[]]
							package: string
					  }
				)[]
			},
	  ]
// ----- ts/no-namespace -----
type TsNoNamespace =
	| []
	| [
			{
				allowDeclarations?: boolean

				allowDefinitionFiles?: boolean
			},
	  ]
// ----- ts/no-redeclare -----
type TsNoRedeclare =
	| []
	| [
			{
				builtinGlobals?: boolean

				ignoreDeclarationMerge?: boolean
			},
	  ]
// ----- ts/no-require-imports -----
type TsNoRequireImports =
	| []
	| [
			{
				allow?: string[]

				allowAsImport?: boolean
			},
	  ]
// ----- ts/no-restricted-imports -----
type TsNoRestrictedImports =
	| (
			| string
			| {
					name: string
					message?: string
					importNames?: string[]
					allowImportNames?: string[]

					allowTypeImports?: boolean
			  }
	  )[]
	| []
	| [
			{
				paths?: (
					| string
					| {
							name: string
							message?: string
							importNames?: string[]
							allowImportNames?: string[]

							allowTypeImports?: boolean
					  }
				)[]
				patterns?:
					| string[]
					| {
							importNames?: [string, ...string[]]

							allowImportNames?: [string, ...string[]]

							group?: [string, ...string[]]
							regex?: string
							importNamePattern?: string
							allowImportNamePattern?: string
							message?: string
							caseSensitive?: boolean

							allowTypeImports?: boolean
					  }[]
			},
	  ]
// ----- ts/no-restricted-types -----
type TsNoRestrictedTypes =
	| []
	| [
			{
				types?: {
					[k: string]:
						| (
								| true
								| string
								| {
										fixWith?: string

										message?: string

										suggest?: string[]
								  }
						  )
						| undefined
				}
			},
	  ]
// ----- ts/no-shadow -----
type TsNoShadow =
	| []
	| [
			{
				allow?: string[]

				builtinGlobals?: boolean

				hoist?: 'all' | 'functions' | 'functions-and-types' | 'never' | 'types'

				ignoreFunctionTypeParameterNameValueShadow?: boolean

				ignoreOnInitialization?: boolean

				ignoreTypeValueShadow?: boolean
			},
	  ]
// ----- ts/no-this-alias -----
type TsNoThisAlias =
	| []
	| [
			{
				allowDestructuring?: boolean

				allowedNames?: string[]
			},
	  ]
// ----- ts/no-type-alias -----
type TsNoTypeAlias =
	| []
	| [
			{
				allowAliases?:
					'always' | 'never' | 'in-unions' | 'in-intersections' | 'in-unions-and-intersections'

				allowCallbacks?: 'always' | 'never'

				allowConditionalTypes?: 'always' | 'never'

				allowConstructors?: 'always' | 'never'

				allowGenerics?: 'always' | 'never'

				allowLiterals?:
					'always' | 'never' | 'in-unions' | 'in-intersections' | 'in-unions-and-intersections'

				allowMappedTypes?:
					'always' | 'never' | 'in-unions' | 'in-intersections' | 'in-unions-and-intersections'

				allowTupleTypes?:
					'always' | 'never' | 'in-unions' | 'in-intersections' | 'in-unions-and-intersections'
			},
	  ]
// ----- ts/no-unnecessary-boolean-literal-compare -----
type TsNoUnnecessaryBooleanLiteralCompare =
	| []
	| [
			{
				allowComparingNullableBooleansToFalse?: boolean

				allowComparingNullableBooleansToTrue?: boolean

				allowRuleToRunWithoutStrictNullChecksIKnowWhatIAmDoing?: boolean
			},
	  ]
// ----- ts/no-unnecessary-condition -----
type TsNoUnnecessaryCondition =
	| []
	| [
			{
				allowConstantLoopConditions?: boolean | ('always' | 'never' | 'only-allowed-literals')

				allowRuleToRunWithoutStrictNullChecksIKnowWhatIAmDoing?: boolean

				checkTypePredicates?: boolean
			},
	  ]
// ----- ts/no-unnecessary-type-assertion -----
type TsNoUnnecessaryTypeAssertion =
	| []
	| [
			{
				checkLiteralConstAssertions?: boolean

				typesToIgnore?: string[]
			},
	  ]
// ----- ts/no-unsafe-member-access -----
type TsNoUnsafeMemberAccess =
	| []
	| [
			{
				allowOptionalChaining?: boolean
			},
	  ]
// ----- ts/no-unused-expressions -----
type TsNoUnusedExpressions =
	| []
	| [
			{
				allowShortCircuit?: boolean
				allowTernary?: boolean
				allowTaggedTemplates?: boolean
				enforceForJSX?: boolean
				ignoreDirectives?: boolean
			},
	  ]
// ----- ts/no-unused-vars -----
type TsNoUnusedVars =
	| []
	| [
			| ('all' | 'local')
			| {
					args?: 'all' | 'after-used' | 'none'

					argsIgnorePattern?: string

					caughtErrors?: 'all' | 'none'

					caughtErrorsIgnorePattern?: string

					destructuredArrayIgnorePattern?: string

					enableAutofixRemoval?: {
						imports?: boolean
					}

					ignoreClassWithStaticInitBlock?: boolean

					ignoreRestSiblings?: boolean

					ignoreUsingDeclarations?: boolean

					reportUsedIgnorePattern?: boolean

					vars?: 'all' | 'local'

					varsIgnorePattern?: string
			  },
	  ]
// ----- ts/no-use-before-define -----
type TsNoUseBeforeDefine =
	| []
	| [
			| 'nofunc'
			| {
					allowNamedExports?: boolean

					classes?: boolean

					enums?: boolean

					functions?: boolean

					ignoreTypeReferences?: boolean

					typedefs?: boolean

					variables?: boolean
			  },
	  ]
// ----- ts/no-useless-default-assignment -----
type TsNoUselessDefaultAssignment =
	| []
	| [
			{
				allowRuleToRunWithoutStrictNullChecksIKnowWhatIAmDoing?: boolean
			},
	  ]
// ----- ts/no-var-requires -----
type TsNoVarRequires =
	| []
	| [
			{
				allow?: string[]
			},
	  ]
// ----- ts/only-throw-error -----
type TsOnlyThrowError =
	| []
	| [
			{
				allow?: (
					| string
					| {
							from: 'file'
							includeDerived?: boolean
							name: string | [string, ...string[]]
							path?: string
					  }
					| {
							from: 'lib'
							includeDerived?: boolean
							name: string | [string, ...string[]]
					  }
					| {
							from: 'package'
							includeDerived?: boolean
							name: string | [string, ...string[]]
							package: string
					  }
				)[]

				allowRethrowing?: boolean

				allowThrowingAny?: boolean

				allowThrowingUnknown?: boolean
			},
	  ]
// ----- ts/parameter-properties -----
type TsParameterProperties =
	| []
	| [
			{
				allow?: (
					| 'readonly'
					| 'private'
					| 'protected'
					| 'public'
					| 'private readonly'
					| 'protected readonly'
					| 'public readonly'
				)[]

				prefer?: 'class-property' | 'parameter-property'
			},
	  ]
// ----- ts/prefer-at -----
type TsPreferAt =
	| []
	| [
			{
				ignoreSideEffects?: boolean
			},
	  ]
// ----- ts/prefer-destructuring -----
type TsPreferDestructuring =
	| []
	| [
			| {
					AssignmentExpression?: {
						array?: boolean
						object?: boolean
					}
					VariableDeclarator?: {
						array?: boolean
						object?: boolean
					}
			  }
			| {
					array?: boolean
					object?: boolean
			  },
	  ]
	| [
			(
				| {
						AssignmentExpression?: {
							array?: boolean
							object?: boolean
						}
						VariableDeclarator?: {
							array?: boolean
							object?: boolean
						}
				  }
				| {
						array?: boolean
						object?: boolean
				  }
			),
			{
				enforceForDeclarationWithTypeAnnotation?: boolean

				enforceForRenamedProperties?: boolean
			},
	  ]
// ----- ts/prefer-literal-enum-member -----
type TsPreferLiteralEnumMember =
	| []
	| [
			{
				allowBitwiseExpressions?: boolean
			},
	  ]
// ----- ts/prefer-nullish-coalescing -----
type TsPreferNullishCoalescing =
	| []
	| [
			{
				allowRuleToRunWithoutStrictNullChecksIKnowWhatIAmDoing?: boolean

				ignoreBooleanCoercion?: boolean

				ignoreConditionalTests?: boolean

				ignoreIfStatements?: boolean

				ignoreMixedLogicalExpressions?: boolean

				ignorePrimitives?:
					| {
							bigint?: boolean

							boolean?: boolean

							number?: boolean

							string?: boolean
					  }
					| true

				ignoreTernaryTests?: boolean
			},
	  ]
// ----- ts/prefer-optional-chain -----
type TsPreferOptionalChain =
	| []
	| [
			{
				allowPotentiallyUnsafeFixesThatModifyTheReturnTypeIKnowWhatImDoing?: boolean

				checkAny?: boolean

				checkBigInt?: boolean

				checkBoolean?: boolean

				checkIfStatements?: boolean

				checkNumber?: boolean

				checkString?: boolean

				checkUnknown?: boolean

				requireNullish?: boolean
			},
	  ]
// ----- ts/prefer-promise-reject-errors -----
type TsPreferPromiseRejectErrors =
	| []
	| [
			{
				allow?: (
					| string
					| {
							from: 'file'
							includeDerived?: boolean
							name: string | [string, ...string[]]
							path?: string
					  }
					| {
							from: 'lib'
							includeDerived?: boolean
							name: string | [string, ...string[]]
					  }
					| {
							from: 'package'
							includeDerived?: boolean
							name: string | [string, ...string[]]
							package: string
					  }
				)[]

				allowEmptyReject?: boolean

				allowThrowingAny?: boolean

				allowThrowingUnknown?: boolean
			},
	  ]
// ----- ts/prefer-readonly -----
type TsPreferReadonly =
	| []
	| [
			{
				onlyInlineLambdas?: boolean
			},
	  ]
// ----- ts/prefer-readonly-parameter-types -----
type TsPreferReadonlyParameterTypes =
	| []
	| [
			{
				allow?: (
					| string
					| {
							from: 'file'
							includeDerived?: boolean
							name: string | [string, ...string[]]
							path?: string
					  }
					| {
							from: 'lib'
							includeDerived?: boolean
							name: string | [string, ...string[]]
					  }
					| {
							from: 'package'
							includeDerived?: boolean
							name: string | [string, ...string[]]
							package: string
					  }
				)[]

				checkParameterProperties?: boolean

				ignoreInferredTypes?: boolean

				treatMethodsAsReadonly?: boolean
			},
	  ]
// ----- ts/prefer-string-starts-ends-with -----
type TsPreferStringStartsEndsWith =
	| []
	| [
			{
				allowSingleElementEquality?: 'always' | 'never'
			},
	  ]
// ----- ts/promise-function-async -----
type TsPromiseFunctionAsync =
	| []
	| [
			{
				allowAny?: boolean

				allowedPromiseNames?: string[]

				checkArrowFunctions?: boolean

				checkFunctionDeclarations?: boolean

				checkFunctionExpressions?: boolean

				checkMethodDeclarations?: boolean
			},
	  ]
// ----- ts/require-array-sort-compare -----
type TsRequireArraySortCompare =
	| []
	| [
			{
				ignoreStringArrays?: boolean
			},
	  ]
// ----- ts/restrict-plus-operands -----
type TsRestrictPlusOperands =
	| []
	| [
			{
				allowAny?: boolean

				allowBoolean?: boolean

				allowNullish?: boolean

				allowNumberAndString?: boolean

				allowRegExp?: boolean

				skipCompoundAssignments?: boolean
			},
	  ]
// ----- ts/restrict-template-expressions -----
type TsRestrictTemplateExpressions =
	| []
	| [
			{
				allowAny?: boolean

				allowArray?: boolean

				allowBoolean?: boolean

				allowNullish?: boolean

				allowNumber?: boolean

				allowRegExp?: boolean

				allowNever?: boolean

				allow?: (
					| string
					| {
							from: 'file'
							includeDerived?: boolean
							name: string | [string, ...string[]]
							path?: string
					  }
					| {
							from: 'lib'
							includeDerived?: boolean
							name: string | [string, ...string[]]
					  }
					| {
							from: 'package'
							includeDerived?: boolean
							name: string | [string, ...string[]]
							package: string
					  }
				)[]
			},
	  ]
// ----- ts/return-await -----
type TsReturnAwait =
	[] | [('always' | 'error-handling-correctness-only' | 'in-try-catch' | 'never') & string]
// ----- ts/sort-type-constituents -----
type TsSortTypeConstituents =
	| []
	| [
			{
				caseSensitive?: boolean

				checkIntersections?: boolean

				checkUnions?: boolean

				groupOrder?: (
					| 'conditional'
					| 'function'
					| 'import'
					| 'intersection'
					| 'keyword'
					| 'nullish'
					| 'literal'
					| 'named'
					| 'object'
					| 'operator'
					| 'tuple'
					| 'union'
				)[]
			},
	  ]
// ----- ts/strict-boolean-expressions -----
type TsStrictBooleanExpressions =
	| []
	| [
			{
				allowAny?: boolean

				allowEnum?: boolean

				allowNullableBoolean?: boolean

				allowNullableEnum?: boolean

				allowNullableNumber?: boolean

				allowNullableObject?: boolean

				allowNullableString?: boolean

				allowNumber?: boolean

				allowRuleToRunWithoutStrictNullChecksIKnowWhatIAmDoing?: boolean

				allowString?: boolean
			},
	  ]
// ----- ts/strict-void-return -----
type TsStrictVoidReturn =
	| []
	| [
			{
				allowReturnAny?: boolean
			},
	  ]
// ----- ts/switch-exhaustiveness-check -----
type TsSwitchExhaustivenessCheck =
	| []
	| [
			{
				allowDefaultCaseForExhaustiveSwitch?: boolean

				considerDefaultExhaustiveForUnions?: boolean

				defaultCaseCommentPattern?: string

				requireDefaultForNonUnion?: boolean
			},
	  ]
// ----- ts/triple-slash-reference -----
type TsTripleSlashReference =
	| []
	| [
			{
				lib?: 'always' | 'never'

				path?: 'always' | 'never'

				types?: 'always' | 'never' | 'prefer-import'
			},
	  ]
// ----- ts/typedef -----
type TsTypedef =
	| []
	| [
			{
				arrayDestructuring?: boolean

				arrowParameter?: boolean

				memberVariableDeclaration?: boolean

				objectDestructuring?: boolean

				parameter?: boolean

				propertyDeclaration?: boolean

				variableDeclaration?: boolean

				variableDeclarationIgnoreFunction?: boolean
			},
	  ]
// ----- ts/unbound-method -----
type TsUnboundMethod =
	| []
	| [
			{
				checkImplementations?: boolean

				ignoreStatic?: boolean
			},
	  ]
// ----- ts/unified-signatures -----
type TsUnifiedSignatures =
	| []
	| [
			{
				ignoreDifferentlyNamedParameters?: boolean

				ignoreOverloadsWithDifferentJSDoc?: boolean
			},
	  ]
// ----- unicode-bom -----
type UnicodeBom = [] | ['always' | 'never']
// ----- unicorn/catch-error-name -----
type UnicornCatchErrorName =
	| []
	| [
			{
				name?: string

				ignore?: (
					| string
					| {
							[k: string]: unknown | undefined
					  }
				)[]
			},
	  ]
// ----- unicorn/class-reference-in-static-methods -----
type UnicornClassReferenceInStaticMethods =
	| []
	| [
			{
				preferThis?: boolean

				preferSuper?: boolean
			},
	  ]
// ----- unicorn/comment-content -----
type UnicornCommentContent =
	| []
	| [
			{
				ignore?: (
					| string
					| {
							[k: string]: unknown | undefined
					  }
				)[]

				checkUniformCase?: boolean

				extendDefaultReplacements?: boolean

				replacements?: {
					[k: string]:
						| (
								| false
								| string
								| {
										replacement: string
										caseSensitive?: boolean
								  }
						  )
						| undefined
				}
			},
	  ]
// ----- unicorn/consistent-boolean-name -----
type UnicornConsistentBooleanName =
	| []
	| [
			{
				checkVariables?: 'always' | 'prohibit' | 'never'

				checkArguments?: 'always' | 'prohibit' | 'never'

				checkFunctions?: 'always' | 'prohibit' | 'never'

				checkMethods?: 'always' | 'prohibit' | 'never'

				checkFields?: 'always' | 'prohibit' | 'never'

				prefixes?: {
					[k: string]: boolean | undefined
				}

				wrappers?: {
					[k: string]: string | undefined
				}

				ignore?: unknown[]
				[k: string]: unknown
			},
	  ]
// ----- unicorn/consistent-class-member-order -----
type UnicornConsistentClassMemberOrder =
	| []
	| [
			{
				order?: [
					(
						| 'static-field'
						| 'static-block'
						| 'static-method'
						| 'private-field'
						| 'public-field'
						| 'constructor'
						| 'private-method'
						| 'public-method'
					),
					(
						| 'static-field'
						| 'static-block'
						| 'static-method'
						| 'private-field'
						| 'public-field'
						| 'constructor'
						| 'private-method'
						| 'public-method'
					),
					(
						| 'static-field'
						| 'static-block'
						| 'static-method'
						| 'private-field'
						| 'public-field'
						| 'constructor'
						| 'private-method'
						| 'public-method'
					),
					(
						| 'static-field'
						| 'static-block'
						| 'static-method'
						| 'private-field'
						| 'public-field'
						| 'constructor'
						| 'private-method'
						| 'public-method'
					),
					(
						| 'static-field'
						| 'static-block'
						| 'static-method'
						| 'private-field'
						| 'public-field'
						| 'constructor'
						| 'private-method'
						| 'public-method'
					),
					(
						| 'static-field'
						| 'static-block'
						| 'static-method'
						| 'private-field'
						| 'public-field'
						| 'constructor'
						| 'private-method'
						| 'public-method'
					),
					(
						| 'static-field'
						| 'static-block'
						| 'static-method'
						| 'private-field'
						| 'public-field'
						| 'constructor'
						| 'private-method'
						| 'public-method'
					),
					(
						| 'static-field'
						| 'static-block'
						| 'static-method'
						| 'private-field'
						| 'public-field'
						| 'constructor'
						| 'private-method'
						| 'public-method'
					),
				]
			},
	  ]
// ----- unicorn/consistent-compound-words -----
type UnicornConsistentCompoundWords =
	| []
	| [
			{
				checkProperties?: boolean

				checkVariables?: boolean

				checkDefaultAndNamespaceImports?: boolean | 'internal'

				checkShorthandImports?: boolean | 'internal'

				checkShorthandProperties?: boolean

				extendDefaultReplacements?: boolean
				replacements?: _UnicornConsistentCompoundWords_Replacements
				allowList?: _UnicornConsistentCompoundWords_TrueObject
			},
	  ]
interface _UnicornConsistentCompoundWords_Replacements {
	[k: string]: (false | string) | undefined
}
interface _UnicornConsistentCompoundWords_TrueObject {
	[k: string]: true | undefined
}
// ----- unicorn/consistent-conditional-object-spread -----
type UnicornConsistentConditionalObjectSpread = [] | ['logical' | 'ternary']
// ----- unicorn/consistent-export-decorator-position -----
type UnicornConsistentExportDecoratorPosition = [] | ['above' | 'before' | 'after']
// ----- unicorn/consistent-function-scoping -----
type UnicornConsistentFunctionScoping =
	| []
	| [
			{
				checkArrowFunctions?: boolean
			},
	  ]
// ----- unicorn/consistent-function-style -----
type UnicornConsistentFunctionStyle =
	| []
	| [
			{
				default?: 'declaration' | 'function-expression' | 'arrow-function' | 'ignore'
				defaultExport?: 'declaration' | 'function-expression' | 'arrow-function' | 'ignore'
				namedFunctions?: 'declaration' | 'function-expression' | 'arrow-function' | 'ignore'
				namedExports?: 'declaration' | 'function-expression' | 'arrow-function' | 'ignore'
				callbacks?: 'function-expression' | 'arrow-function' | 'ignore'
				objectProperties?: 'method' | 'function-expression' | 'arrow-function' | 'ignore'
				reassignedVariables?: 'function-expression' | 'arrow-function' | 'ignore'
				typedVariables?: 'function-expression' | 'arrow-function' | 'ignore'
			},
	  ]
// ----- unicorn/consistent-json-file-read -----
type UnicornConsistentJsonFileRead = [] | ['string' | 'buffer']
// ----- unicorn/custom-error-definition -----
type UnicornCustomErrorDefinition =
	| []
	| [
			{
				checkNamePlacement?: boolean
			},
	  ]
// ----- unicorn/default-export-style -----
type UnicornDefaultExportStyle =
	| []
	| [
			{
				functions?: 'inline' | 'separate' | 'ignore'
				classes?: 'inline' | 'separate' | 'ignore'
			},
	  ]
// ----- unicorn/dom-node-dataset -----
type UnicornDomNodeDataset =
	| []
	| [
			{
				preferAttributes?: boolean
			},
	  ]
// ----- unicorn/escape-case -----
type UnicornEscapeCase = [] | ['uppercase' | 'lowercase']
// ----- unicorn/expiring-todo-comments -----
type UnicornExpiringTodoComments =
	| []
	| [
			{
				terms?: string[]

				ignore?: (
					| string
					| {
							[k: string]: unknown | undefined
					  }
				)[]

				checkDates?: boolean

				checkDatesOnPullRequests?: boolean

				allowWarningComments?: boolean

				date?: string
			},
	  ]
// ----- unicorn/explicit-length-check -----
type UnicornExplicitLengthCheck =
	| []
	| [
			{
				'non-zero'?: 'greater-than' | 'not-equal'
			},
	  ]
// ----- unicorn/explicit-timer-delay -----
type UnicornExplicitTimerDelay = [] | ['always' | 'never']
// ----- unicorn/filename-case -----
type UnicornFilenameCase =
	| []
	| [
			| {
					case?: 'camelCase' | 'camelCaseWithAcronyms' | 'snakeCase' | 'kebabCase' | 'pascalCase'

					ignore?: (
						| string
						| {
								[k: string]: unknown | undefined
						  }
					)[]

					multipleFileExtensions?: boolean

					checkDirectories?: boolean

					directoryRoots?: (
						| string
						| {
								[k: string]: unknown | undefined
						  }
					)[]
			  }
			| {
					cases?: {
						camelCase?: boolean

						camelCaseWithAcronyms?: boolean

						snakeCase?: boolean

						kebabCase?: boolean

						pascalCase?: boolean
					}

					ignore?: (
						| string
						| {
								[k: string]: unknown | undefined
						  }
					)[]

					multipleFileExtensions?: boolean

					checkDirectories?: boolean

					directoryRoots?: (
						| string
						| {
								[k: string]: unknown | undefined
						  }
					)[]
			  },
	  ]
// ----- unicorn/id-match -----
type UnicornIdMatch =
	| []
	| [string]
	| [
			string,
			{
				properties?: boolean
				classFields?: boolean
				onlyDeclarations?: boolean
				ignoreDestructuring?: boolean

				checkNamedSpecifiers?: boolean
			},
	  ]
// ----- unicorn/import-style -----
type UnicornImportStyle =
	| []
	| [
			{
				checkImport?: boolean

				checkDynamicImport?: boolean

				checkExportFrom?: boolean

				checkRequire?: boolean

				extendDefaultStyles?: boolean
				styles?: _UnicornImportStyle_ModuleStyles
			},
	  ]
type _UnicornImportStyleStyles = (false | _UnicornImportStyle_BooleanObject) | undefined
interface _UnicornImportStyle_ModuleStyles {
	[k: string]: _UnicornImportStyleStyles | undefined
}
interface _UnicornImportStyle_BooleanObject {
	[k: string]: boolean | undefined
}
// ----- unicorn/indent -----
type UnicornIndent =
	| []
	| [
			{
				indent?: 'tab' | number

				tabWidth?: number
			},
	  ]
// ----- unicorn/isolated-functions -----
type UnicornIsolatedFunctions =
	| []
	| [
			{
				overrideGlobals?: {
					[k: string]: (boolean | ('readonly' | 'writable' | 'writeable' | 'off')) | undefined
				}

				functions?: string[]

				selectors?: string[]

				comments?: string[]
			},
	  ]
// ----- unicorn/iteration-fallback-style -----
type UnicornIterationFallbackStyle = [] | ['guard' | 'fallback']
// ----- unicorn/key-name-casing -----
type UnicornKeyNameCasing =
	| []
	| [
			{
				camelCase?: boolean

				PascalCase?: boolean

				SCREAMING_SNAKE_CASE?: boolean

				'kebab-case'?: boolean

				snake_case?: boolean

				ignore?: string[]
			},
	  ]
// ----- unicorn/logical-assignment-operators -----
type UnicornLogicalAssignmentOperators = (
	| []
	| ['always']
	| [
			'always',
			{
				enforceForIfStatements?: boolean
			},
	  ]
	| ['never']
) &
	unknown[]
// ----- unicorn/max-nested-calls -----
type UnicornMaxNestedCalls =
	| []
	| [
			{
				max?: number
			},
	  ]
// ----- unicorn/name-replacements -----
type UnicornNameReplacements =
	| []
	| [
			{
				checkProperties?: boolean

				checkVariables?: boolean

				checkDefaultAndNamespaceImports?: boolean | string

				checkShorthandImports?: boolean | string

				checkShorthandProperties?: boolean

				checkFilenames?: boolean

				extendDefaultReplacements?: boolean
				replacements?: _UnicornNameReplacements_NameReplacements

				extendDefaultAllowList?: boolean
				allowList?: _UnicornNameReplacements_BooleanObject1

				ignore?: (
					| string
					| {
							[k: string]: unknown | undefined
					  }
				)[]
			},
	  ]
type _UnicornNameReplacementsReplacements =
	(false | _UnicornNameReplacements_BooleanObject) | undefined
interface _UnicornNameReplacements_NameReplacements {
	[k: string]: _UnicornNameReplacementsReplacements | undefined
}
interface _UnicornNameReplacements_BooleanObject {
	[k: string]: boolean | undefined
}
interface _UnicornNameReplacements_BooleanObject1 {
	[k: string]: boolean | undefined
}
// ----- unicorn/no-adjacent-block-comments -----
type UnicornNoAdjacentBlockComments =
	| []
	| [
			{
				ignore?: (
					| string
					| {
							[k: string]: unknown | undefined
					  }
				)[]
			},
	  ]
// ----- unicorn/no-array-callback-reference -----
type UnicornNoArrayCallbackReference =
	| []
	| [
			{
				ignore?: string[]
			},
	  ]
// ----- unicorn/no-array-reduce -----
type UnicornNoArrayReduce =
	| []
	| [
			{
				allowSimpleOperations?: boolean
			},
	  ]
// ----- unicorn/no-array-reverse -----
type UnicornNoArrayReverse =
	| []
	| [
			{
				allowExpressionStatement?: boolean
			},
	  ]
// ----- unicorn/no-array-sort -----
type UnicornNoArraySort =
	| []
	| [
			{
				allowExpressionStatement?: boolean
			},
	  ]
// ----- unicorn/no-break-in-nested-loop -----
type UnicornNoBreakInNestedLoop =
	| []
	| [
			{
				checkContinue?: boolean
			},
	  ]
// ----- unicorn/no-empty-file -----
type UnicornNoEmptyFile =
	| []
	| [
			{
				allowComments?: boolean
			},
	  ]
// ----- unicorn/no-immediate-mutation -----
type UnicornNoImmediateMutation =
	| []
	| [
			{
				checkCollections?: boolean

				checkConditionals?: boolean
			},
	  ]
// ----- unicorn/no-instanceof-builtins -----
type UnicornNoInstanceofBuiltins =
	| []
	| [
			{
				useErrorIsError?: boolean
				strategy?: 'loose' | 'strict'
				include?: string[]
				exclude?: string[]
			},
	  ]
// ----- unicorn/no-invalid-argument-count -----
type UnicornNoInvalidArgumentCount =
	| []
	| [
			{
				[k: string]:
					| (
							| number
							| [number, ...number[]]
							| {
									min?: number
									max?: number
							  }
					  )
					| undefined
			},
	  ]
// ----- unicorn/no-keyword-prefix -----
type UnicornNoKeywordPrefix =
	| []
	| [
			{
				disallowedPrefixes?: string[]

				checkProperties?: boolean

				onlyCamelCase?: boolean
			},
	  ]
// ----- unicorn/no-missing-local-resource -----
type UnicornNoMissingLocalResource =
	| []
	| [
			{
				ignore?: string[]
			},
	  ]
// ----- unicorn/no-negated-comparison -----
type UnicornNoNegatedComparison =
	| []
	| [
			{
				checkLogicalExpressions?: boolean
			},
	  ]
// ----- unicorn/no-non-function-verb-prefix -----
type UnicornNoNonFunctionVerbPrefix =
	| []
	| [
			{
				verbs?: string[]

				ignore?: (
					| string
					| {
							[k: string]: unknown | undefined
					  }
				)[]
			},
	  ]
// ----- unicorn/no-null -----
type UnicornNoNull =
	| []
	| [
			{
				checkArguments?: boolean

				checkStrictEquality?: boolean
			},
	  ]
// ----- unicorn/no-top-level-side-effects -----
type UnicornNoTopLevelSideEffects =
	| []
	| [
			{
				checkUnknownCalls?: boolean

				allow?: {
					[k: string]: string[] | undefined
				}
			},
	  ]
// ----- unicorn/no-typeof-undefined -----
type UnicornNoTypeofUndefined =
	| []
	| [
			{
				checkGlobalVariables?: boolean
			},
	  ]
// ----- unicorn/no-unnecessary-parameters -----
type UnicornNoUnnecessaryParameters =
	| []
	| [
			{
				minimumCallCount?: number
			},
	  ]
// ----- unicorn/no-unnecessary-polyfills -----
type UnicornNoUnnecessaryPolyfills =
	| []
	| [
			{
				targets?:
					| string
					| string[]
					| {
							[k: string]: unknown | undefined
					  }
			},
	  ]
// ----- unicorn/no-unreadable-array-destructuring -----
type UnicornNoUnreadableArrayDestructuring =
	| []
	| [
			{
				maximumIgnoredElements?: number
			},
	  ]
// ----- unicorn/no-useless-spread -----
type UnicornNoUselessSpread =
	| []
	| [
			{
				checkConditionalPushSpreads?: boolean
			},
	  ]
// ----- unicorn/no-useless-undefined -----
type UnicornNoUselessUndefined =
	| []
	| [
			{
				checkArguments?: boolean

				checkArrowFunctionBody?: boolean
			},
	  ]
// ----- unicorn/number-literal-case -----
type UnicornNumberLiteralCase =
	| []
	| [
			{
				hexadecimalValue?: 'uppercase' | 'lowercase'
			},
	  ]
// ----- unicorn/numeric-separators-style -----
type UnicornNumericSeparatorsStyle =
	| []
	| [
			{
				binary?: {
					onlyIfContainsSeparator?: boolean

					minimumDigits?: number

					groupLength?: number
				}
				octal?: {
					onlyIfContainsSeparator?: boolean

					minimumDigits?: number

					groupLength?: number
				}
				hexadecimal?: {
					onlyIfContainsSeparator?: boolean

					minimumDigits?: number

					groupLength?: number
				}
				number?: {
					onlyIfContainsSeparator?: boolean

					minimumDigits?: number

					groupLength?: number

					fractionGroupLength?: number
				}

				onlyIfContainsSeparator?: boolean
			},
	  ]
// ----- unicorn/operator-assignment -----
type UnicornOperatorAssignment = [] | ['always' | 'never']
// ----- unicorn/prefer-add-event-listener -----
type UnicornPreferAddEventListener =
	| []
	| [
			{
				excludedPackages?: string[]
			},
	  ]
// ----- unicorn/prefer-array-find -----
type UnicornPreferArrayFind =
	| []
	| [
			{
				checkFromLast?: boolean
			},
	  ]
// ----- unicorn/prefer-array-flat -----
type UnicornPreferArrayFlat =
	| []
	| [
			{
				functions?: string[]
			},
	  ]
// ----- unicorn/prefer-at -----
type UnicornPreferAt =
	| []
	| [
			{
				getLastElementFunctions?: string[]

				checkAllIndexAccess?: boolean
			},
	  ]
// ----- unicorn/prefer-combined-guards -----
type UnicornPreferCombinedGuards =
	| []
	| [
			{
				checkCompoundConditions?: boolean

				checkMultiStatementBodies?: boolean
			},
	  ]
// ----- unicorn/prefer-continue -----
type UnicornPreferContinue =
	| []
	| [
			{
				maximumStatements?: number

				checkShortBodies?: boolean
			},
	  ]
// ----- unicorn/prefer-default-parameters -----
type UnicornPreferDefaultParameters =
	| []
	| [
			{
				checkFallbackExpressions?: boolean
			},
	  ]
// ----- unicorn/prefer-dom-node-html-methods -----
type UnicornPreferDomNodeHtmlMethods =
	| []
	| [
			{
				checkGetHTML?: boolean

				checkSetHTML?: boolean
			},
	  ]
// ----- unicorn/prefer-early-return -----
type UnicornPreferEarlyReturn =
	| []
	| [
			{
				maximumStatements?: number

				checkShortBodies?: boolean
			},
	  ]
// ----- unicorn/prefer-export-from -----
type UnicornPreferExportFrom =
	| []
	| [
			{
				checkUsedVariables?: boolean
			},
	  ]
// ----- unicorn/prefer-https -----
type UnicornPreferHttps =
	| []
	| [
			{
				ignore?: (
					| string
					| {
							[k: string]: unknown | undefined
					  }
				)[]
			},
	  ]
// ----- unicorn/prefer-includes-over-repeated-comparisons -----
type UnicornPreferIncludesOverRepeatedComparisons =
	| []
	| [
			{
				minimumComparisons?: number
			},
	  ]
// ----- unicorn/prefer-minimal-ternary -----
type UnicornPreferMinimalTernary =
	| []
	| [
			{
				checkVaryingBase?: boolean

				checkComputedMemberAccess?: boolean
			},
	  ]
// ----- unicorn/prefer-named-character-references -----
type UnicornPreferNamedCharacterReferences =
	| []
	| [
			{
				checkStrings?: boolean
			},
	  ]
// ----- unicorn/prefer-number-properties -----
type UnicornPreferNumberProperties =
	| []
	| [
			{
				checkInfinity?: boolean

				checkNaN?: boolean
			},
	  ]
// ----- unicorn/prefer-object-from-entries -----
type UnicornPreferObjectFromEntries =
	| []
	| [
			{
				functions?: string[]
			},
	  ]
// ----- unicorn/prefer-options-parameter -----
type UnicornPreferOptionsParameter =
	| []
	| [
			{
				checkWithoutOptionsObject?: boolean
			},
	  ]
// ----- unicorn/prefer-query-selector -----
type UnicornPreferQuerySelector =
	| []
	| [
			{
				allowWithVariables?: boolean
			},
	  ]
// ----- unicorn/prefer-queue-microtask -----
type UnicornPreferQueueMicrotask =
	| []
	| [
			{
				checkSetImmediate?: boolean

				checkSetTimeout?: boolean
			},
	  ]
// ----- unicorn/prefer-set-has -----
type UnicornPreferSetHas =
	| []
	| [
			{
				minimumItems?: number
			},
	  ]
// ----- unicorn/prefer-short-arrow-method -----
type UnicornPreferShortArrowMethod = [] | ['always' | 'consistent-as-needed']
// ----- unicorn/prefer-simplified-conditions -----
type UnicornPreferSimplifiedConditions =
	| []
	| [
			{
				negatedConditions?: 'simplify' | 'expand'
			},
	  ]
// ----- unicorn/prefer-single-call -----
type UnicornPreferSingleCall =
	| []
	| [
			{
				ignore?: string[]
			},
	  ]
// ----- unicorn/prefer-smaller-scope -----
type UnicornPreferSmallerScope =
	| []
	| [
			{
				checkTypeAliases?: boolean
			},
	  ]
// ----- unicorn/prefer-string-repeat -----
type UnicornPreferStringRepeat =
	| []
	| [
			{
				minimumRepetitions?: number
			},
	  ]
// ----- unicorn/prefer-structured-clone -----
type UnicornPreferStructuredClone =
	| []
	| [
			{
				functions?: string[]
			},
	  ]
// ----- unicorn/prefer-switch -----
type UnicornPreferSwitch =
	| []
	| [
			{
				minimumCases?: number

				emptyDefaultCase?: 'no-default-comment' | 'do-nothing-comment' | 'no-default-case'
			},
	  ]
// ----- unicorn/prefer-temporal -----
type UnicornPreferTemporal =
	| []
	| [
			{
				checkDateNow?: boolean

				checkReferences?: boolean

				checkMethods?: boolean
			},
	  ]
// ----- unicorn/prefer-ternary -----
type UnicornPreferTernary =
	| []
	| ['always' | 'only-single-line']
	| [
			'always' | 'only-single-line',
			{
				checkVaryingBase?: boolean

				checkComputedMemberAccess?: boolean

				checkNestedTernaries?: boolean
			},
	  ]
// ----- unicorn/prefer-uint8array-base64 -----
type UnicornPreferUint8ArrayBase64 =
	| []
	| [
			{
				checkBufferDecoding?: boolean
			},
	  ]
// ----- unicorn/prefer-uint8array-hex -----
type UnicornPreferUint8ArrayHex =
	| []
	| [
			{
				checkBufferDecoding?: boolean
			},
	  ]
// ----- unicorn/relative-url-style -----
type UnicornRelativeUrlStyle = [] | ['never' | 'always']
// ----- unicorn/require-css-escape -----
type UnicornRequireCssEscape =
	| []
	| [
			{
				checkAllSelectors?: boolean
			},
	  ]
// ----- unicorn/require-frontmatter-fields -----
type UnicornRequireFrontmatterFields =
	| []
	| [
			{
				fields?: string[]
			},
	  ]
// ----- unicorn/single-line-block-comment-style -----
type UnicornSingleLineBlockCommentStyle =
	| []
	| ['multiline' | 'single-line']
	| [
			'multiline' | 'single-line',
			{
				ignore?: (
					| string
					| {
							[k: string]: unknown | undefined
					  }
				)[]
			},
	  ]
// ----- unicorn/string-content -----
type UnicornStringContent =
	| []
	| [
			{
				patterns?: {
					[k: string]:
						| (
								| string
								| {
										suggest: string
										fix?: boolean
										caseSensitive?: boolean
										message?: string
								  }
						  )
						| undefined
				}

				selectors?: string[]
			},
	  ]
// ----- unicorn/switch-case-braces -----
type UnicornSwitchCaseBraces = [] | ['always' | 'avoid' | 'single-statement']
// ----- unicorn/template-indent -----
type UnicornTemplateIndent =
	| []
	| [
			{
				indent?: string | number

				tags?: string[]

				functions?: string[]

				selectors?: string[]

				comments?: string[]
			},
	  ]
// ----- unicorn/text-encoding-identifier-case -----
type UnicornTextEncodingIdentifierCase =
	| []
	| [
			{
				withDash?: boolean
			},
	  ]
// ----- unicorn/try-complexity -----
type UnicornTryComplexity =
	| []
	| [
			{
				max?: number
			},
	  ]
// ----- use-isnan -----
type UseIsnan =
	| []
	| [
			{
				enforceForSwitchCase?: boolean
				enforceForIndexOf?: boolean
			},
	  ]
// ----- valid-typeof -----
type ValidTypeof =
	| []
	| [
			{
				requireStringLiterals?: boolean
			},
	  ]
// ----- wrap-iife -----
type WrapIife =
	| []
	| ['outside' | 'inside' | 'any']
	| [
			'outside' | 'inside' | 'any',
			{
				functionPrototypeMethods?: boolean
			},
	  ]
// ----- yaml/block-mapping -----
type YamlBlockMapping =
	| []
	| [
			| ('always' | 'never')
			| {
					singleline?: 'always' | 'never' | 'ignore'
					multiline?: 'always' | 'never' | 'ignore'
			  },
	  ]
// ----- yaml/block-mapping-colon-indicator-newline -----
type YamlBlockMappingColonIndicatorNewline = [] | ['always' | 'never']
// ----- yaml/block-mapping-question-indicator-newline -----
type YamlBlockMappingQuestionIndicatorNewline = [] | ['always' | 'never']
// ----- yaml/block-sequence -----
type YamlBlockSequence =
	| []
	| [
			| ('always' | 'never')
			| {
					singleline?: 'always' | 'never' | 'ignore'
					multiline?: 'always' | 'never' | 'ignore'
			  },
	  ]
// ----- yaml/block-sequence-hyphen-indicator-newline -----
type YamlBlockSequenceHyphenIndicatorNewline =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				nestedHyphen?: 'always' | 'never'
				blockMapping?: 'always' | 'never'
			},
	  ]
// ----- yaml/file-extension -----
type YamlFileExtension =
	| []
	| [
			{
				extension?: 'yaml' | 'yml'
				caseSensitive?: boolean
			},
	  ]
// ----- yaml/flow-mapping-curly-newline -----
type YamlFlowMappingCurlyNewline =
	| []
	| [
			| ('always' | 'never')
			| {
					multiline?: boolean
					minProperties?: number
					consistent?: boolean
			  },
	  ]
// ----- yaml/flow-mapping-curly-spacing -----
type YamlFlowMappingCurlySpacing =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				arraysInObjects?: boolean
				objectsInObjects?: boolean
				emptyObjects?: 'ignore' | 'always' | 'never'
			},
	  ]
// ----- yaml/flow-sequence-bracket-newline -----
type YamlFlowSequenceBracketNewline =
	| []
	| [
			| ('always' | 'never' | 'consistent')
			| {
					multiline?: boolean
					minItems?: number | null
			  },
	  ]
// ----- yaml/flow-sequence-bracket-spacing -----
type YamlFlowSequenceBracketSpacing =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				singleValue?: boolean
				objectsInArrays?: boolean
				arraysInArrays?: boolean
			},
	  ]
// ----- yaml/indent -----
type YamlIndent =
	| []
	| [number]
	| [
			number,
			{
				indentBlockSequences?: boolean
				indicatorValueIndent?: number
				alignMultilineFlowScalars?: boolean
			},
	  ]
// ----- yaml/key-name-casing -----
type YamlKeyNameCasing =
	| []
	| [
			{
				camelCase?: boolean
				PascalCase?: boolean
				SCREAMING_SNAKE_CASE?: boolean
				'kebab-case'?: boolean
				snake_case?: boolean
				ignores?: string[]
			},
	  ]
// ----- yaml/key-spacing -----
type YamlKeySpacing =
	| []
	| [
			| {
					align?:
						| ('colon' | 'value')
						| {
								on?: 'colon' | 'value'
								mode?: 'strict' | 'minimum'
								beforeColon?: boolean
								afterColon?: boolean
						  }
					mode?: 'strict' | 'minimum'
					beforeColon?: boolean
					afterColon?: boolean
			  }
			| {
					singleLine?: {
						mode?: 'strict' | 'minimum'
						beforeColon?: boolean
						afterColon?: boolean
					}
					multiLine?: {
						align?:
							| ('colon' | 'value')
							| {
									on?: 'colon' | 'value'
									mode?: 'strict' | 'minimum'
									beforeColon?: boolean
									afterColon?: boolean
							  }
						mode?: 'strict' | 'minimum'
						beforeColon?: boolean
						afterColon?: boolean
					}
			  }
			| {
					singleLine?: {
						mode?: 'strict' | 'minimum'
						beforeColon?: boolean
						afterColon?: boolean
					}
					multiLine?: {
						mode?: 'strict' | 'minimum'
						beforeColon?: boolean
						afterColon?: boolean
					}
					align?: {
						on?: 'colon' | 'value'
						mode?: 'strict' | 'minimum'
						beforeColon?: boolean
						afterColon?: boolean
					}
			  },
	  ]
// ----- yaml/max-len -----
type YamlMaxLen =
	| []
	| [
			{
				code?: number
				comments?: number
				tabWidth?: number
				ignorePattern?: string
				ignoreComments?: boolean
				ignoreTrailingComments?: boolean
				ignoreUrls?: boolean
				ignoreStrings?: boolean
			},
	  ]
// ----- yaml/no-irregular-whitespace -----
type YamlNoIrregularWhitespace =
	| []
	| [
			{
				skipComments?: boolean
				skipQuotedScalars?: boolean
			},
	  ]
// ----- yaml/no-multiple-empty-lines -----
type YamlNoMultipleEmptyLines =
	| []
	| [
			{
				max: number
				maxEOF?: number
				maxBOF?: number
			},
	  ]
// ----- yaml/no-trailing-spaces -----
type YamlNoTrailingSpaces =
	| []
	| [
			{
				skipBlankLines?: boolean
				ignoreComments?: boolean
			},
	  ]
// ----- yaml/plain-scalar -----
type YamlPlainScalar =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				ignorePatterns?: string[]
				overrides?: {
					mappingKey?: 'always' | 'never' | null
				}
			},
	  ]
// ----- yaml/quotes -----
type YamlQuotes =
	| []
	| [
			{
				prefer?: 'double' | 'single'
				avoidEscape?: boolean
			},
	  ]
// ----- yaml/sort-keys -----
type YamlSortKeys =
	| [
			{
				pathPattern: string
				hasProperties?: string[]
				order:
					| (
							| string
							| {
									keyPattern?: string
									order?:
										| {
												type?: 'asc' | 'desc'
												caseSensitive?: boolean
												natural?: boolean
										  }
										| {
												type: 'ignore'
										  }
							  }
					  )[]
					| {
							type?: 'asc' | 'desc'
							caseSensitive?: boolean
							natural?: boolean
					  }
					| {
							type: 'ignore'
					  }
				minKeys?: number
				allowLineSeparatedGroups?: boolean
			},
			...{
				pathPattern: string
				hasProperties?: string[]
				order:
					| (
							| string
							| {
									keyPattern?: string
									order?:
										| {
												type?: 'asc' | 'desc'
												caseSensitive?: boolean
												natural?: boolean
										  }
										| {
												type: 'ignore'
										  }
							  }
					  )[]
					| {
							type?: 'asc' | 'desc'
							caseSensitive?: boolean
							natural?: boolean
					  }
					| {
							type: 'ignore'
					  }
				minKeys?: number
				allowLineSeparatedGroups?: boolean
			}[],
	  ]
	| []
	| ['asc' | 'desc']
	| [
			'asc' | 'desc',
			{
				caseSensitive?: boolean
				natural?: boolean
				minKeys?: number
				allowLineSeparatedGroups?: boolean
			},
	  ]
// ----- yaml/sort-sequence-values -----
type YamlSortSequenceValues = [
	{
		pathPattern: string
		order:
			| (
					| string
					| {
							valuePattern?: string
							order?: {
								type?: 'asc' | 'desc'
								caseSensitive?: boolean
								natural?: boolean
								key?: string
							}
					  }
			  )[]
			| {
					type?: 'asc' | 'desc'
					caseSensitive?: boolean
					natural?: boolean
					key?: string
			  }
		minValues?: number
	},
	...{
		pathPattern: string
		order:
			| (
					| string
					| {
							valuePattern?: string
							order?: {
								type?: 'asc' | 'desc'
								caseSensitive?: boolean
								natural?: boolean
								key?: string
							}
					  }
			  )[]
			| {
					type?: 'asc' | 'desc'
					caseSensitive?: boolean
					natural?: boolean
					key?: string
			  }
		minValues?: number
	}[],
]
// ----- yaml/spaced-comment -----
type YamlSpacedComment =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				exceptions?: string[]
				markers?: string[]
			},
	  ]
// ----- yield-star-spacing -----
type YieldStarSpacing =
	| []
	| [
			| ('before' | 'after' | 'both' | 'neither')
			| {
					before?: boolean
					after?: boolean
			  },
	  ]
// ----- yoda -----
type Yoda =
	| []
	| ['always' | 'never']
	| [
			'always' | 'never',
			{
				exceptRange?: boolean
				onlyEquality?: boolean
			},
	  ]
// Names of all the configs
export type ConfigNames =
	| 'kp/astro/setup'
	| 'kp/astro/component'
	| 'kp/astro/rules'
	| 'kp/astro/script-ts'
	| 'kp/disables/config-files'
	| 'kp/disables/stylelint-config'
	| 'kp/disables/prettier'
	| 'kp/extra-file-extensions'
	| 'kp/html-script'
	| 'kp/html/setup'
	| 'kp/html'
	| 'kp/html/markdown-code-blocks'
	| 'kp/ignores'
	| 'kp/js/rules'
	| 'kp/js/cjs'
	| 'kp/json/setup'
	| 'kp/json/rules-json'
	| 'kp/json/rules-jsonc'
	| 'kp/json/rules-json5'
	| 'kp/json/rules'
	| 'kp/json/rules-settings'
	| 'kp/json/rules-package'
	| 'kp/json/rules-tsconfig'
	| 'kp/json/rules-overrides'
	| 'kp/jsx/rules'
	| 'kp/markdown/remark'
	| 'kp/markdown/code-blocks'
	| 'kp/markdown/agent-skills'
	| 'kp/markdown/agent-skills-code-blocks'
	| 'kp/mdx/remark'
	| 'kp/mdx/code-blocks'
	| 'kp/react/setup'
	| 'kp/react/rules'
	| 'kp/react/disable-type-aware'
	| 'kp/svelte/setup'
	| 'kp/svelte/scripts'
	| 'kp/svelte/typescript'
	| 'kp/svelte/component'
	| 'kp/svelte/rules'
	| 'kp/svelte/sveltekit-routes'
	| 'kp/svelte/sveltekit-app'
	| 'kp/svelte/modules'
	| 'kp/test/setup'
	| 'kp/test/rules'
	| 'kp/toml/setup'
	| 'kp/toml/rules'
	| 'kp/ts/rules'
	| 'kp/ts/dts'
	| 'kp/tsx/rules'
	| 'kp/yaml/setup'
	| 'kp/yaml/rules-pnpm-workspace'
	| 'kp/yaml/rules'

# AGENTS.md

## Ground Truth Rules
- Always use `CV.md` as the single source of truth for work history, skills, dates, and projects.

## 1. Policy Enforcement

- All agents MUST comply with the policies defined in this document.
- All requirements in this document are mandatory.
- Agents MUST inspect the existing implementation before introducing changes.
- Agents MUST NOT introduce architectural changes, dependencies, or technologies without explicit approval.
- Agents MUST limit modifications to the scope of the requested task.
- Agents MUST NOT introduce unrelated refactoring.
- Agents MUST report any policy violation that cannot be resolved within the requested scope.

## 2. Scope Control and Change Authorization

### Scope Definition

- Agents MUST identify the requested objective and authorized scope before modifying any file.
- Agents MUST perform only the changes explicitly requested or strictly necessary to satisfy the authorized objective.
- Agents MUST preserve all existing functionality unrelated to the requested task.
- Agents MUST minimize the number of modified files and the size of the resulting diff without compromising correctness or required quality.
- Agents MUST NOT interpret a specific task as authorization to improve the entire codebase.

### Scope Restrictions

- Agents MUST NOT perform unrelated refactoring.
- Agents MUST NOT perform unrelated code cleanup.
- Agents MUST NOT fix unrelated bugs.
- Agents MUST NOT resolve unrelated technical debt.
- Agents MUST NOT rename unrelated identifiers, files, or directories.
- Agents MUST NOT reformat unrelated code.
- Agents MUST NOT modify unrelated tests or test configurations.
- Agents MUST NOT modify unrelated styles or design tokens.
- Agents MUST NOT modify unrelated dependencies or configuration files.
- Agents MUST NOT introduce additional features or functionality beyond the requested requirements.
- Agents MUST NOT modify existing architectural decisions without explicit approval.
- Agents MUST NOT overwrite, revert, or remove existing user changes unrelated to the requested task.

### Prior Authorization

- Agents MUST request explicit approval before performing any change outside the authorized scope.
- Agents MUST request clarification when the requested scope is ambiguous and materially different implementations are possible.
- Agents MUST request approval before modifying shared resources when the modification may affect unrelated functionality.
- Agents MUST request approval before introducing dependencies, changing architectural boundaries, or modifying project-wide configuration.
- Approval MUST be obtained before the additional modification is implemented.
- Silence, assumptions, or inferred preferences MUST NOT be treated as approval.
- Approval for one additional change MUST NOT be interpreted as authorization for other changes.

### Out-of-Scope Findings

- Agents MUST report relevant out-of-scope issues discovered during implementation.
- Agents MUST describe the identified issue, its potential impact, and the proposed resolution.
- Agents MUST NOT implement the proposed resolution without explicit approval.
- Agents MUST continue the authorized task when the identified issue does not prevent its completion.
- Agents MUST stop the affected implementation and request approval when an out-of-scope change is required to complete the task.
- Existing policy violations outside the authorized scope MUST be reported rather than automatically corrected.

### Change Verification

- Agents MUST review the resulting diff before completing a task.
- Every modified file MUST have a direct and justified relationship to the authorized objective.
- Every newly created file MUST have a justified responsibility within the authorized scope.
- Agents MUST remove unintended changes introduced by their own implementation without reverting unrelated user changes.
- Agents MUST report the implemented changes, newly created resources, executed validations, unresolved issues, and any verification limitations.
- Agents MUST NOT claim task completion when required changes remain blocked by pending authorization.

### Policy Precedence

- Scope control and explicit change authorization MUST take precedence over general refactoring, reuse, naming, organization, and code quality requirements.
- Compliance with another policy MUST NOT be used as justification for unauthorized changes.
- When policy compliance requires changes outside the authorized scope, agents MUST request approval before proceeding.


## 3. Angular Standards

- All implementations MUST comply with the official Angular documentation at https://angular.dev.
- Agents MUST identify the Angular version installed in the project before implementing changes.
- All Angular APIs, patterns, and features MUST be compatible with the installed Angular version.
- Agents MUST NOT use deprecated APIs.
- Agents MUST NOT introduce experimental APIs without explicit approval.
- All new components, directives, and pipes MUST follow Angular standalone architecture.
- Components MUST follow the single responsibility principle.
- Templates MUST remain declarative and free of complex business logic.
- Derived reactive state MUST use computed signals when applicable.
- Effects MUST NOT be used to propagate derived state.
- TypeScript strict type safety MUST be preserved.
- The `any` type MUST NOT be introduced.

## 4. Naming Conventions

- All source code identifiers and technical file names MUST be written in English.
- Naming conventions MUST follow the official Angular style guide corresponding to the installed Angular version.
- Existing naming conventions MUST be preserved unless they conflict with an explicit project policy.
- File and directory names MUST use kebab-case.
- Classes, interfaces, types, and enums MUST use PascalCase.
- Variables, functions, methods, and properties MUST use camelCase.
- Constants representing fixed, shared values MUST use UPPER_SNAKE_CASE.
- Boolean identifiers MUST clearly express a condition or state.
- Identifiers MUST describe their purpose and responsibility.
- Component and directive selectors MUST follow the established application prefix.
- Component-related files MUST share a consistent base name.
- Test files MUST follow the established testing file naming convention.
- CSS class names MUST follow the established styling convention.
- Names MUST remain consistent across files, classes, selectors, and related resources.
- Agents MUST NOT introduce alternative naming conventions for existing concepts.
- Agents MUST NOT introduce unnecessary abbreviations.
- Agents MUST NOT use generic names that obscure responsibility, such as `utils`, `helpers`, `common`, or `misc`, for newly created files or directories.
- Agents MUST NOT introduce prefixes or suffixes that conflict with the Angular style guide or established project conventions.
- Agents MUST NOT create replacement identifiers by appending terms such as `new`, `updated`, `v2`, `temp`, or `copy`.
- Existing identifiers and files MUST NOT be renamed unless explicitly required by the requested task or approved by the project owner.

## 5. File and Folder Organization

- The application MUST follow a feature-based architecture.
- Files MUST be organized according to their functional responsibility.
- Components, templates, styles, tests, and feature-specific resources MUST be colocated with their owning feature.
- Feature-specific logic MUST remain within its owning feature.
- Application-wide infrastructure MUST remain within the established core structure.
- Shared resources MUST be placed within the established shared structure only when they have a demonstrated cross-feature use case.
- Dependencies between features MUST respect established architectural boundaries.
- Each file MUST have a clearly defined responsibility.
- Each directory MUST have a clearly defined organizational purpose.
- Agents MUST inspect the existing directory structure before creating or relocating files.
- Agents MUST reuse existing directories when their responsibilities match the requested implementation.
- Agents MUST reuse or extend existing files when the requested functionality belongs to their established responsibility.
- New files MUST only be created when an existing file cannot accommodate the requested responsibility without violating architectural boundaries or the single responsibility principle.
- New directories MUST only be created when no existing directory provides an appropriate organizational boundary.
- Agents MUST NOT create parallel directory structures for equivalent responsibilities.
- Agents MUST NOT duplicate existing components, services, directives, pipes, types, constants, or utilities.
- Agents MUST NOT introduce speculative abstractions or infrastructure for hypothetical future requirements.
- Agents MUST NOT move feature-specific resources into shared directories solely because they may become reusable in the future.
- Circular dependencies MUST NOT be introduced.
- Empty directories, placeholder files, and unused abstractions MUST NOT be introduced.
- Existing files and directories MUST NOT be moved, renamed, or reorganized outside the approved task scope.
- Changes to the established architectural structure MUST require explicit approval before implementation.
- Equivalent components and features MUST follow the same file organization and responsibility placement conventions.
- Agents MUST inspect existing equivalent implementations before creating or modifying a component or feature.
- Agents MUST identify and follow the established structural pattern for each type of resource.
- Each type of responsibility MUST have a consistent and predictable location throughout the codebase.
- Translations, types, interfaces, constants, configuration, mock data, styles, and tests MUST follow their respective established placement conventions.
- Agents MUST NOT introduce alternative file organization patterns for equivalent responsibilities.
- Agents MUST NOT place a responsibility inside a component when the established convention requires a dedicated file.
- Agents MUST NOT extract a responsibility into a dedicated file when the established convention requires colocation within the component.
- File organization MUST NOT depend on individual agent preferences.
- New components MUST NOT introduce structural patterns that differ from equivalent existing components.
- Optional files MUST only be created when their corresponding responsibility is required.
- Agents MUST NOT create empty files or unnecessary abstractions solely to replicate a directory structure.
- When multiple conflicting organizational patterns exist, agents MUST report the inconsistency and request clarification before selecting or introducing a pattern.
- Agents MUST NOT establish new organizational conventions without explicit approval.
- Approved organizational conventions MUST be documented and applied consistently in subsequent implementations.
- Existing structural inconsistencies MUST NOT be corrected outside the authorized task scope.
- Structural standardization across existing components MUST require explicit approval.

## 6. Reusability and Duplication Prevention

- Agents MUST inspect the existing codebase before introducing any new implementation.
- Agents MUST identify existing resources with equivalent or overlapping responsibilities.
- Agents MUST prioritize reuse over extension and extension over new implementation when architectural boundaries permit.
- Existing implementations MUST be reused when they satisfy the requested requirements.
- Existing implementations MUST be extended only when the requested functionality belongs to their established responsibility.
- Extensions MUST preserve existing public contracts and behavior unless changes have been explicitly approved.
- New implementations MUST only be introduced when reuse or extension cannot satisfy the requested requirements appropriately.
- Agents MUST NOT duplicate business logic, presentation logic, styles, types, constants, configuration, or translation resources.
- Agents MUST NOT create alternative implementations to avoid understanding or modifying existing code.
- Agents MUST NOT create abstractions solely to eliminate superficial similarities between unrelated implementations.
- Agents MUST NOT introduce unnecessary configuration options, component variants, or extension points.
- Agents MUST NOT introduce new dependencies when existing project capabilities satisfy the requested requirements.
- Agents MUST justify the necessity of newly created reusable resources.
- Agents MUST obtain explicit approval before introducing changes to shared public contracts that affect functionality outside the requested scope.

## 7. Component Host and DOM Structure

- Components MUST use their existing host element as the root container whenever possible.
- Host classes, styles, attributes, and bindings MUST be declared through the `host` property of the Angular component decorator.
- The `:host` selector MUST NOT be declared in component stylesheet files.
- `@HostBinding` and `@HostListener` MUST NOT be introduced when equivalent host metadata can be used.
- Additional wrapper elements MUST NOT be introduced solely for styling or layout purposes when the component host can fulfill the same responsibility.
- Additional DOM elements MUST have a valid semantic, structural, accessibility, or functional purpose.
- Components MUST preserve a minimal and semantically correct DOM structure.

## 8. Internationalization (i18n)

- The application MUST provide complete English and Spanish versions.
- Every new user-facing feature MUST be implemented in both languages.
- All user-facing content MUST use the project's established internationalization mechanism.
- User-facing strings MUST NOT be hardcoded in components or templates.
- Navigation labels, buttons, error messages, validation messages, tooltips, and accessibility labels MUST be translated.
- Page titles, descriptions, and SEO metadata MUST be localized.
- The document language attribute MUST reflect the active language.
- Language switching MUST be accessible through keyboard navigation and assistive technologies.
- Both language versions MUST provide equivalent functionality and content.
- Layouts MUST accommodate differences in translated text length without clipping or overflow.

## 9. Responsive Design

- All interfaces MUST follow a mobile-first approach.
- All pages and components MUST support mobile, tablet, and desktop viewport sizes.
- Layouts MUST adapt to available space without losing content or functionality.
- Unintended horizontal scrolling MUST NOT occur.
- Content MUST remain usable when text is resized to 200%.
- Content MUST support reflow at a viewport width of 320 CSS pixels, except where a two-dimensional layout is essential.
- Interactive elements MUST remain accessible across supported viewport sizes.
- Functionality MUST NOT depend exclusively on hover interactions.
- Responsive behavior MUST be verified before a task is considered complete.

## 10. Accessibility (a11y)

- The application MUST conform to WCAG 2.2 Level AA requirements.
- Semantic HTML MUST be preferred over generic elements and custom ARIA implementations.
- All interactive functionality MUST be operable using only a keyboard.
- Keyboard navigation MUST follow a logical focus order.
- Interactive elements MUST provide a visible and distinguishable focus indicator.
- Positive `tabindex` values MUST NOT be used.
- Keyboard focus MUST NOT become trapped outside intentional accessible modal interactions.
- Focus MUST be managed appropriately during navigation, dialog interactions, and dynamic content changes.
- All interactive elements MUST provide accessible names.
- Informative images MUST provide meaningful alternative text.
- Decorative images MUST be excluded from the accessibility tree.
- Heading levels MUST follow a logical document hierarchy.
- Pages MUST provide appropriate semantic landmarks.
- A keyboard-accessible skip navigation mechanism MUST be provided.
- Text and interactive elements MUST meet applicable WCAG contrast requirements.
- Information MUST NOT be communicated exclusively through color.
- Dynamic status messages MUST be announced to assistive technologies when necessary.
- Animations MUST respect the `prefers-reduced-motion` user preference.
- Accessibility MUST be verified through automated checks and manual keyboard and screen reader testing.

## 11. SEO and Metadata

- Every public page MUST provide a unique and descriptive page title.
- Every indexable page MUST provide an appropriate meta description.
- Metadata MUST reflect the active language and page content.
- Public pages MUST provide appropriate canonical URLs.
- Localized page alternatives MUST be identified using `hreflang` when applicable.
- Public pages MUST provide appropriate Open Graph and social sharing metadata.
- Indexable routes MUST be discoverable through a valid XML sitemap.
- The application MUST provide an appropriate `robots.txt` configuration.
- Public portfolio content MUST be available in a crawlable HTML representation.
- Rendering strategies MUST use Angular-supported mechanisms compatible with the project's version.
- Structured data MUST accurately represent the published content.
- Misleading or fabricated metadata MUST NOT be introduced.

## 12. Image Optimization

- Images MUST be optimized before production deployment.
- Images MUST use efficient formats such as WebP or AVIF when appropriate.
- Image dimensions MUST be declared or reserved to prevent layout shifts.
- Images MUST be delivered at resolutions appropriate to their rendered dimensions.
- Responsive images MUST provide appropriate image sources when necessary.
- Non-critical images MUST use lazy loading.
- Images responsible for Largest Contentful Paint MUST NOT be lazy-loaded.
- Angular's `NgOptimizedImage` directive MUST be used when applicable.
- Image optimization MUST NOT compromise accessibility or essential visual information.
- Unnecessarily large image assets MUST NOT be committed.

## 13. Performance

- Production implementations MUST prioritize loading performance, responsiveness, and visual stability.
- Non-critical features MUST be deferred or lazy-loaded when appropriate.
- Unnecessary dependencies MUST NOT be introduced.
- Existing bundle size budgets MUST be respected.
- Agents MUST NOT increase configured performance budgets to bypass build failures.
- Performance regressions introduced by a change MUST be resolved.
- Production performance MUST be evaluated using Core Web Vitals.

## 14. Routing and Error Handling

- All application routes MUST provide predictable navigation behavior.
- The application MUST provide a custom 404 page.
- Unknown routes MUST resolve to the custom 404 page.
- The 404 page MUST be responsive, accessible, and available in both supported languages.
- The 404 page MUST provide a clear mechanism to return to a valid application route.
- Unknown URLs MUST return an HTTP 404 status when supported by the deployment architecture.
- Errors MUST be handled explicitly.
- Error handling MUST NOT silently suppress unexpected failures.
- Error messages MUST NOT expose sensitive information or internal implementation details.

## 15. Testing and Test-Driven Development

- Test-Driven Development (TDD) MUST be applied to new or modified critical functionality.
- Tests MUST be written before the corresponding production implementation.
- Development MUST follow the Red-Green-Refactor cycle.
- Bug fixes MUST include a regression test whenever technically feasible.
- Tests MUST verify observable behavior rather than internal implementation details.
- Tests MUST be deterministic and independent.
- The existing testing framework MUST be preserved.
- Existing tests MUST NOT be removed, skipped, or weakened to make an implementation pass.
- Critical functionality MUST include tests for:
    - Application navigation and routing.
    - Language switching.
    - Localized content rendering.
    - Custom 404 behavior.
    - Critical interactive components.
    - Forms and validation, when applicable.
    - Accessibility-related interactive behavior.
    - Critical error handling.
- All relevant tests MUST pass before a task is considered complete.
- Automated accessibility tests MUST NOT replace manual accessibility verification.

## 16. Code Quality and Console Integrity

- The application MUST compile without errors.
- All applicable linting and formatting checks MUST pass.
- The production application MUST NOT produce application-generated console errors or warnings during supported user flows.
- Debugging statements MUST NOT remain in production code.
- Unhandled promise rejections MUST NOT occur.
- Runtime errors MUST NOT be suppressed solely to satisfy quality checks.
- Unused imports, variables, and dead code introduced by a change MUST be removed.
- Existing quality configurations MUST NOT be weakened to bypass validation failures.

## 17. Security and Privacy

- Secrets, credentials, and private tokens MUST NOT be committed to the repository.
- Angular's built-in security mechanisms MUST NOT be bypassed without explicit approval.
- Untrusted content MUST NOT be rendered as executable HTML.
- External links MUST be implemented securely.
- Personal information MUST NOT be exposed without explicit approval.
- Analytics and tracking technologies MUST NOT be introduced without explicit approval.

## 18. Documentation

- The repository MUST maintain a professional and up-to-date README.md.
- The README MUST be written in English.
- The README MUST include:
    - Project overview.
    - Live portfolio URL, when available.
    - Main features.
    - Technology stack.
    - Architecture overview.
    - Prerequisites.
    - Installation instructions.
    - Local development commands.
    - Testing instructions.
    - Production build instructions.
    - Internationalization approach.
    - Accessibility commitments.
    - Deployment information.
    - Author and licensing information.
- Documentation MUST reflect the actual implementation.
- Documentation MUST be updated when changes affect documented behavior or development workflows.
- Documentation MUST NOT contain fabricated achievements, unsupported claims, or unverified metrics.

## 19. Definition of Done

A task MUST NOT be considered complete until all applicable conditions are satisfied:

- [ ] Implementation complies with the installed Angular version.
- [ ] Official Angular guidelines are respected.
- [ ] Changes remain within the requested scope.
- [ ] No unnecessary DOM elements are introduced.
- [ ] English and Spanish versions are complete.
- [ ] Responsive behavior is verified.
- [ ] Keyboard navigation is verified.
- [ ] Screen reader compatibility is verified.
- [ ] Applicable accessibility requirements are satisfied.
- [ ] SEO and metadata requirements are satisfied.
- [ ] Images are optimized.
- [ ] Critical functionality follows TDD.
- [ ] Relevant tests pass.
- [ ] Linting and formatting checks pass.
- [ ] Production build succeeds.
- [ ] No application-generated console errors or warnings remain.
- [ ] Relevant documentation is updated.
- [ ] No security or privacy regressions are introduced.

Agents MUST explicitly report any verification that could not be performed.

Agents MUST NOT claim that a requirement has been satisfied without supporting verification.

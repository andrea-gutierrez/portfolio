# 1. Policy Enforcement and Scope Control
- All agents MUST comply with every policy in this document. Scope control and explicit change authorization MUST take precedence over refactoring, reuse, naming, organization, code quality, and other policies; policy compliance MUST NOT justify unauthorized changes.
- Agents MUST use CV.md as the single source of truth for work history, skills, dates, and projects.
- Before modifying files, agents MUST inspect the existing implementation and identify the requested objective and authorized scope.
- Agents MUST make only explicitly requested or strictly necessary changes, preserve unrelated functionality and user changes, and minimize modified files and diff size without compromising correctness or required quality.
- Agents MUST NOT treat a specific task as authorization to improve the entire codebase, introduce additional functionality, or perform unrelated refactoring, cleanup, bug fixes, technical debt resolution, renaming, reformatting, or changes to tests, test configurations, styles, design tokens, dependencies, or configuration files.
- Agents MUST NOT overwrite, revert, or remove unrelated user changes.
- Agents MUST obtain explicit approval before implementing out-of-scope changes, including those required for policy compliance, architectural changes or boundary changes, new dependencies or technologies, project-wide configuration changes, and changes to shared resources or public contracts that may affect unrelated functionality.
- Agents MUST request clarification when ambiguous scope permits materially different implementations. Silence, assumptions, inferred preferences, or approval for another change MUST NOT constitute approval.
- Agents MUST report relevant out-of-scope findings and policy violations that cannot be resolved within scope, describing the issue, potential impact, and proposed resolution without implementing it before approval. Agents MUST continue authorized work when possible; if an out-of-scope change is required, they MUST stop the affected implementation and request approval.
- Before completion, agents MUST review the diff, justify each modified file and newly created resource against the authorized objective, and remove their own unintended changes without reverting unrelated user changes.
# 2. Angular Standards
- Agents MUST identify the installed Angular version before implementation and follow the corresponding official documentation and style guide at https://angular.dev, using only compatible APIs, patterns, and features.
- Agents MUST NOT use deprecated APIs or introduce experimental APIs without explicit approval.
- New components, directives, and pipes MUST use standalone architecture.
- Components MUST follow the single responsibility principle, and templates MUST remain declarative and free of complex business logic.
- Derived reactive state MUST use computed signals when applicable; effects MUST NOT propagate derived state.
- TypeScript strict type safety MUST be preserved, and any MUST NOT be introduced.
# 3. Naming Conventions
- Source code identifiers and technical file names MUST be in English and follow established conventions unless they conflict with explicit project policy.
- Files and directories MUST use kebab-case; classes, interfaces, types, and enums MUST use PascalCase; variables, functions, methods, and properties MUST use camelCase; constants representing fixed, shared values MUST use UPPER_SNAKE_CASE.
- Identifiers MUST describe their purpose and responsibility; boolean identifiers MUST clearly express a condition or state.
- Component and directive selectors MUST use the established application prefix; component-related files MUST share a consistent base name; test files and CSS classes MUST follow their established naming conventions.
- Names MUST remain consistent across related files, classes, selectors, and resources. Agents MUST NOT introduce alternative conventions for existing concepts, unnecessary abbreviations, or prefixes and suffixes conflicting with Angular or project conventions.
- Newly created files and directories MUST NOT use generic names that obscure responsibility, such as utils, helpers, common, or misc. Replacement identifiers MUST NOT use terms such as new, updated, v2, temp, or copy.
- Existing identifiers, files, and directories MUST NOT be renamed unless explicitly required by the task or approved by the project owner.
# 4. File and Folder Organization
- The application MUST follow feature-based architecture, organizing files by functional responsibility, with a clearly defined responsibility for each file and purpose for each directory.
- Components, templates, styles, tests, feature-specific resources, and logic MUST remain colocated within their owning feature. Application-wide infrastructure MUST remain in the established core structure; shared resources MUST use the established shared structure only for demonstrated cross-feature use cases, not hypothetical reuse.
- Dependencies between features MUST respect established architectural boundaries; circular dependencies MUST NOT be introduced.
- Before creating, relocating, or modifying resources, agents MUST inspect the existing directory structure and equivalent implementations, identify established patterns, and reuse appropriate directories and files.
- Equivalent components and features MUST follow consistent, predictable file organization and responsibility placement, including translations, types, interfaces, constants, configuration, mock data, styles, and tests. Responsibilities MUST remain inside components or in dedicated files according to the established convention, not agent preference.
- New files MUST be created only when required responsibilities cannot be accommodated in existing files without violating architectural boundaries or single responsibility. New directories MUST be created only when no existing directory provides an appropriate boundary.
- Agents MUST NOT create parallel structures, alternative organizational patterns, empty directories, placeholder or empty files, unused abstractions, or unnecessary abstractions solely to replicate a structure. Optional files MUST be created only when their responsibility is required.
- When organizational patterns conflict, agents MUST report the inconsistency and request clarification before selecting or introducing a pattern. New conventions MUST receive explicit approval, be documented, and be applied consistently thereafter.
- Existing files and directories MUST NOT be moved or reorganized outside authorized scope. Structural inconsistencies MUST NOT be corrected outside scope, and structural standardization across existing components MUST receive explicit approval.
# 5. Reusability and Duplication Prevention
- Agents MUST inspect existing resources for equivalent or overlapping responsibilities before introducing implementations, prioritizing reuse over extension and extension over new implementation when architectural boundaries permit.
- Existing implementations MUST be reused when sufficient and extended only when the requested functionality belongs to their established responsibility. Extensions MUST preserve public contracts and behavior unless changes are explicitly approved.
- New implementations MUST be introduced only when reuse or extension cannot appropriately satisfy requirements. Agents MUST justify newly created reusable resources.
- Agents MUST NOT duplicate components, services, directives, pipes, utilities, business or presentation logic, styles, types, constants, configuration, or translation resources, or create alternatives to avoid understanding or modifying existing code.
- Agents MUST NOT introduce speculative abstractions or infrastructure, abstractions based solely on superficial similarities between unrelated implementations, unnecessary configuration options, component variants, extension points, or dependencies when existing capabilities suffice.
# 6. Component Host and DOM Structure
- Components MUST use their existing host element as the root container whenever possible and declare host classes, styles, attributes, and bindings through the Angular component decorator's host property.
- Component stylesheets MUST NOT declare :host; @HostBinding and @HostListener MUST NOT be introduced when equivalent host metadata is available.
- Components MUST maintain a minimal, semantically correct DOM. Additional elements MUST have a valid semantic, structural, accessibility, or functional purpose; wrappers solely for styling or layout MUST NOT be added when the host can fulfill that responsibility.
# 7. Internationalization (i18n)
- The application and every new user-facing feature MUST provide complete English and Spanish versions with equivalent functionality and content.
- All user-facing content MUST use the established internationalization mechanism without hardcoded strings in components or templates, including navigation labels, buttons, errors, validation messages, tooltips, accessibility labels, page titles, descriptions, and SEO metadata.
- The document language attribute MUST reflect the active language, and language switching MUST be accessible through keyboard navigation and assistive technologies.
- Layouts MUST accommodate translated text lengths without clipping or overflow.
# 8. Responsive Design
- All interfaces MUST be mobile-first and support mobile, tablet, and desktop viewports, adapting without losing content or functionality or introducing unintended horizontal scrolling.
- Content MUST remain usable at 200% text resizing and support reflow at 320 CSS pixels, except where a two-dimensional layout is essential.
- Interactive elements MUST remain accessible across supported viewports; functionality MUST NOT depend exclusively on hover.
- Responsive behavior MUST be verified before completion.
# 9. Accessibility (a11y)
- The application MUST conform to WCAG 2.2 Level AA and prefer semantic HTML over generic elements and custom ARIA implementations.
- All interactive functionality MUST be keyboard-operable, with logical focus order, visible and distinguishable focus indicators, and accessible names. Positive tabindex values MUST NOT be used.
- Focus MUST be managed appropriately during navigation, dialogs, and dynamic content changes and MUST NOT become trapped outside intentional accessible modal interactions.
- Informative images MUST provide meaningful alternative text; decorative images MUST be excluded from the accessibility tree.
- Pages MUST provide logical heading hierarchy, appropriate semantic landmarks, and keyboard-accessible skip navigation.
- Text and interactive elements MUST meet applicable WCAG contrast requirements; information MUST NOT rely exclusively on color.
- Dynamic status messages MUST be announced to assistive technologies when necessary, and animations MUST respect prefers-reduced-motion.
- Accessibility MUST be verified through automated checks and manual keyboard and screen reader testing; automated tests MUST NOT replace manual verification.
# 10. SEO and Metadata
- Every public page MUST provide a unique, descriptive title, appropriate canonical URL, and Open Graph and social sharing metadata; every indexable page MUST provide an appropriate meta description.
- Metadata MUST reflect the active language and page content; localized alternatives MUST use hreflang when applicable.
- Indexable routes MUST be discoverable through a valid XML sitemap, and the application MUST provide an appropriate robots.txt configuration.
- Public portfolio content MUST be available as crawlable HTML using Angular-supported rendering mechanisms compatible with the installed version.
- Structured data MUST accurately represent published content; misleading or fabricated metadata MUST NOT be introduced.
# 11. Image Optimization
- Images MUST be optimized before production deployment, using efficient formats such as WebP or AVIF when appropriate, resolutions matching rendered dimensions, and responsive sources when necessary.
- Image dimensions MUST be declared or reserved to prevent layout shifts; NgOptimizedImage MUST be used when applicable.
- Non-critical images MUST use lazy loading; Largest Contentful Paint images MUST NOT be lazy-loaded.
- Optimization MUST NOT compromise accessibility or essential visual information; unnecessarily large assets MUST NOT be committed.
# 12. Performance
- Production implementations MUST prioritize loading performance, responsiveness, and visual stability; non-critical features MUST be deferred or lazy-loaded when appropriate.
- Existing bundle size budgets MUST be respected and MUST NOT be increased to bypass build failures.
- Performance regressions introduced by changes MUST be resolved, and production performance MUST be evaluated using Core Web Vitals.
# 13. Routing and Error Handling
- All routes MUST provide predictable navigation. Unknown routes MUST resolve to a custom, responsive, accessible, bilingual 404 page with a clear mechanism to return to a valid route.
- Unknown URLs MUST return HTTP 404 when supported by the deployment architecture.
- Errors MUST be handled explicitly without silently suppressing unexpected failures or exposing sensitive information or internal implementation details in error messages.
# 14. Testing and Test-Driven Development
- TDD MUST be applied to new or modified critical functionality, writing tests before production implementation and following Red-Green-Refactor.
- Bug fixes MUST include regression tests whenever technically feasible. Tests MUST be deterministic, independent, and verify observable behavior rather than implementation details.
- The existing testing framework MUST be preserved; existing tests MUST NOT be removed, skipped, or weakened to make an implementation pass.
- Critical functionality MUST include tests for application navigation and routing, language switching, localized content rendering, custom 404 behavior, critical interactive components, forms and validation when applicable, accessibility-related interactive behavior, and critical error handling.
- All relevant tests MUST pass before completion.
# 15. Code Quality and Console Integrity
- The application MUST compile without errors, the production build MUST succeed, and all applicable linting and formatting checks MUST pass.
- Production code MUST NOT contain debugging statements or produce application-generated console errors or warnings during supported user flows; unhandled promise rejections MUST NOT occur.
- Runtime errors MUST NOT be suppressed solely to satisfy quality checks, and existing quality configurations MUST NOT be weakened to bypass validation failures.
- Unused imports, variables, and dead code introduced by changes MUST be removed.
# 16. Security and Privacy
- Secrets, credentials, and private tokens MUST NOT be committed; untrusted content MUST NOT be rendered as executable HTML, and external links MUST be implemented securely.
- Agents MUST NOT bypass Angular's built-in security mechanisms, expose personal information, or introduce analytics or tracking technologies without explicit approval.
- Changes MUST NOT introduce security or privacy regressions.
# 17. Documentation
- The repository MUST maintain a professional, up-to-date README.md in English, including the project overview, live portfolio URL when available, main features, technology stack, architecture overview, prerequisites, installation instructions, local development commands, testing instructions, production build instructions, internationalization approach, accessibility commitments, deployment information, author and licensing information.
- Documentation MUST reflect the actual implementation and be updated when changes affect documented behavior or development workflows. It MUST NOT contain fabricated achievements, unsupported claims, or unverified metrics.
# 18. Definition of Done
- A task MUST NOT be considered complete until all applicable policies and verification requirements in this document are satisfied, including scope and diff review, and no required changes remain blocked by pending authorization.
- Agents MUST report implemented changes, newly created resources, executed validations, unresolved issues, and verification limitations, explicitly identifying any verification that could not be performed.
- Agents MUST NOT claim that a requirement has been satisfied without supporting verification.

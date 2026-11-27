Perform a structural consistency audit of the existing Angular codebase.

This is an audit-only task. Do not modify, create, delete, rename, or relocate any files.

Inspect all components and features and identify inconsistencies in:

- File and folder organization.
- Naming conventions.
- Translation placement.
- Types and interfaces placement.
- Constants placement.
- Static data placement.
- Configuration placement.
- Styles organization.
- Test organization.
- Shared and feature-specific responsibilities.
- Duplicated implementations.

Compare equivalent components and identify responsibilities that are organized differently.

For each inconsistency, report:

- Affected files and components.
- Existing organizational patterns.
- Description of the inconsistency.
- Recommended canonical pattern.
- Technical justification.
- Proposed files to modify.
- Potential impact and migration risks.

Propose a single, consistent organizational convention for each responsibility.

Group the proposed corrections into small, independent implementation phases.

Do not introduce new architectural patterns unless explicitly justified.

Do not implement any corrections until the proposed conventions and implementation scope have been explicitly approved.

Wait for approval before proceeding with each implementation phase.

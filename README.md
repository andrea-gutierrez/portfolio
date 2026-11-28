# Portfolio

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Internationalization

Each feature keeps its English and Spanish copy in a colocated `<feature>.translations.ts` file. Localized page metadata belongs in the translation file of the feature that owns the page.

The full portfolio is available at `/` in English and `/es` in Spanish. The section URLs `/hero`, `/professional-highlights`, `/featured-projects`, `/professional-experience`, and `/technical-expertise` open the same page and scroll to the selected section. Add the `/es` prefix for Spanish. The language selector keeps the current section URL.

The navbar lives in `src/app/core/navbar`. It links to each section and underlines the current one. At widths of `40rem` or less, its menu button reveals the section links. Escape closes the menu and returns focus to the button. Activating a section link closes the menu and moves focus to the section heading. As you scroll, the address and current link update without adding browser history entries or moving keyboard focus. Scrolling back to the hero returns to `/` or `/es`.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

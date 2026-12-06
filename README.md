# Maribel Gutierrez — Frontend Developer Portfolio

[Visit the live portfolio](https://maribel-gutierrez.dev)

I’m a Senior Frontend Developer based in Medellín, Colombia. This portfolio introduces my professional background, selected projects, and technical expertise. My experience includes building enterprise web applications, reusable frontend components, and reactive interfaces, with a focus on Angular and TypeScript and additional experience with React, APIs, and software integrated with hardware.

## About the portfolio

The site presents my profile, selected projects, experience, and technical expertise. The homepage links directly to my Svelte forms case study. It is available in English and Spanish. Visitors can open the full portfolio or navigate directly to a section:

| Section | English | Spanish |
| --- | --- | --- |
| Home | `/` | `/es` |
| Projects | `/featured-projects` | `/es/featured-projects` |
| Experience | `/professional-experience` | `/es/professional-experience` |
| Technical skills | `/technical-expertise` | `/es/technical-expertise` |
| Education | `/education` | `/es/education` |
| Professional recommendations | `/professional-recommendations` | `/es/professional-recommendations` |
| Contact | `/contact` | `/es/contact` |

The former Highlights URLs redirect to Projects in the corresponding language. The language selector preserves the selected section. The navigation bar stays visible as visitors scroll. On smaller screens, the menu opens over the page without shifting its content. Escape closes the menu and returns focus to the menu button.

### Project case studies

Project cards appear between the hero and professional experience. Each card opens a case study at `/project/:id` in English or `/es/project/:id` in Spanish. The current IDs are `svelte-forms`, `eira`, and `smart-glass`.

To add a project, add an entry to [the project catalog](src/app/featured-projects/featured-projects.translations.ts) with a unique URL-friendly ID, organization, and English and Spanish content. The card grid and detail template read the same entry. Add both cover sizes under `public/featured-projects/` and list both localized URLs in `public/sitemap.xml`.

## Engineering overview

- **Framework:** Angular 22.3 with standalone components and TypeScript.
- **Structure:** Feature-based organization, with page sections and their templates, styles, and translations kept together.
- **Localization:** English and Spanish content is maintained in feature-level translation files. The document language follows the active locale.
- **Navigation:** Angular Router maps the language and section from the URL. As visitors scroll, the URL and active navigation item follow the current section without adding browser history entries or moving keyboard focus.
- **Testing:** Angular's unit-test builder with Vitest.
- **Responsive and accessible interaction:** The navigation adapts to smaller screens and supports keyboard use, including Escape and focus return.

### CSS naming

Component styles use BEM. In the navigation, `navbar` is the block,
`navbar__navigation` is an element, and `navbar__navigation--expanded` is a
modifier applied alongside the element class while the mobile menu is open.

Keep component rules in their own stylesheets. Use `.section-heading` from
`src/styles.css` alongside each section's BEM heading class for shared
typography. The component stylesheet controls its own heading spacing and color.

## Technology stack

- Angular 22.3
- TypeScript 6
- RxJS 7
- HTML and CSS
- Vitest 5

## Run locally

### Prerequisites

- Node.js, with a version compatible with the installed Angular CLI
- npm 12.2.3

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm start
```

Open `http://localhost:4200/` in your browser. The development server reloads when source files change.

### Run unit tests

```bash
npm test
```

### Build for production

```bash
npm run build
```

The production build is generated in `dist/`.

## Accessibility and responsive design

The interface includes a skip-to-content link, semantic page sections, keyboard-operable navigation, visible focus styles, and focus handling when the mobile menu closes or a section is selected. The layout and navigation adapt to smaller screens.

## About me

I have worked on enterprise dashboards, Angular applications, and modular frontends using RxJS and NgRx. My background also includes developing a React platform, integrating REST APIs and a content management system, and contributing to projects that connect software with monitoring devices and other hardware.

See [CV.md](CV.md) for my experience, skills, and education.

## Author

Maribel Gutierrez — [LinkedIn](https://www.linkedin.com/in/maribel-gutierrez/)

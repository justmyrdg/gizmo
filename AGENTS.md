# Repository Guidelines

## Project Structure

Gizmo Twist is an Ionic 7 and Angular 16 speedcubing app. In `src/app/`, the numbered page folders correspond to the navigation tabs in order: `tab1` (Timer), `tab2` (Tutorial), `tab3` (Records), `tab4` (Statistics), and `tab5` (Settings). Edit tab navigation in `tabs/` and shared solve data and statistics in `services/data.service.ts`.

Keep page logic, templates, SCSS, and specs together in the page folder. Tutorial diagrams live in `src/assets/oll/` and `src/assets/pll/`. Use `src/theme/variables.scss` for Ionic theme variables and `src/global.scss` for app-wide styles.

## Development Commands

Run these commands from the repository root.

- `npm ci` installs dependencies from the lockfile.
- `npm start` serves the development build with live reload.
- `npm run build` writes the production build to `www/`.
- `npm run lint` checks TypeScript and Angular templates with ESLint.

## Coding Style and Naming

Follow `.editorconfig`: use two spaces for indentation, single quotes in TypeScript, and a final newline. Match existing names such as `login.page.ts` and `login.page.html`. Use PascalCase class names ending in `Page` or `Component`. Use kebab-case element selectors such as `app-login` and camelCase attribute selectors such as `appHighlight`.

## Testing

Run `npm test` to watch Jasmine specs in Chrome through Karma. Place each `*.spec.ts` beside its implementation. For example, cover changes to solve averages or DNF counts in `src/app/services/data.service.spec.ts`.

Run `npm test -- --configuration=ci --browsers=ChromeHeadless --code-coverage` for a single headless run with coverage. Open `coverage/app/index.html` to inspect results. The Karma configuration sets no minimum coverage percentage.

## Commits and Pull Requests

Git history uses short, plain-language subjects such as `Update README.md`. Name the affected feature and change, for example `Fix DNF count in statistics`. In a pull request, describe the behavior change and how you tested it. Link a related issue when available and include a screenshot for visible changes to a tab.

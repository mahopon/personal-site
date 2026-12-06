# Repository Guidelines

## Project Structure

This is a React and TypeScript portfolio built with Vite. `index.html` loads `src/main.tsx`, and `src/App.tsx` assembles the page. Edit individual sections such as experience, projects, and education in `src/components/`. Shared styles live in `src/styles.css`, and imported images live in `src/assets/`. The blog component discovers generated TSX posts under `src/blogposts/`. Treat `dist/` as generated build output.

## Development Commands

Run these commands from the portfolio directory.

- `pnpm install` installs dependencies using `pnpm-lock.yaml`.
- `pnpm dev` starts the Vite development server with hot reload.
- `pnpm lint` runs ESLint.
- `pnpm build` type-checks with `tsc -b` and builds the production site into `dist/`.
- `pnpm preview` serves the production build locally after `pnpm build`.

## Coding Style and Naming

Use tabs for code indentation and tabs as field delimiters when editing delimited text. Add React components as `.tsx` files with PascalCase filenames that match the component name, such as `ResumeHeader.tsx`. Follow the surrounding TypeScript style and reuse existing section styles where appropriate. ESLint checks TypeScript, React Hooks, and React Refresh conventions via `eslint.config.js`.

## Testing

When you add, remove, or reorder components in `src/App.tsx`, check that each downward `ScrollCue` points to the next section. Update its `href` and label as needed.

The portfolio package has no automated test runner or coverage target. Run `pnpm lint` and `pnpm build` before submitting changes. For UI changes, check the affected section and navigation at narrow and wide viewport sizes. For blog changes, check the post list, direct post links, and the empty state when generated posts are absent.

## Commits and Pull Requests

Recent commits use short, imperative subjects with prefixes such as `ci:` and `chore:`. In pull requests, describe the affected sections and what you verified. Link the issue when one exists and include screenshots for visible changes.

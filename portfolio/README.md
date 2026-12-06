# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

## Adding projects

Create `src/projects/<slug>/project.json`. The folder name becomes the URL
segment in `/projects/<slug>`. Upload screenshots to R2 and add their public
HTTPS URLs to the JSON.

```json
{
	"title": "Project title",
	"summary": "A short introduction for the project list and homepage.",
	"tech": ["TypeScript", "Docker"],
	"featured": true,
	"writeUp": [
		"Explain the problem you were solving.",
		"Describe what you built and the outcome."
	],
	"previewScreenshot": { "src": "https://images.example.com/preview.webp", "alt": "Deployment dashboard overview" },
	"screenshots": [
		{ "src": "https://images.example.com/dashboard.webp", "alt": "Dashboard showing recent deployments" }
	]
}
```

Each write-up entry is a plain-text paragraph. `tech`, `featured`,
`previewScreenshot`, and `screenshots` are optional. The preview appears on
the project card and, for the featured project, on the homepage. The project
detail page gallery opens on the preview. Select a thumbnail below the image
to view another screenshot. If the preview is omitted or `null`, the first
detail screenshot serves as the preview when available.
Both preview and detail screenshots accept an optional `caption` for the
short text below the image. The caption defaults to the image’s `alt` text.
Set `featured: true` on the project to highlight and remove the flag from the
previous one. If several projects are marked featured, the first by title
appears on the homepage.

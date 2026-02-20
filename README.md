# Dr Backlink

Link building and SEO services website built with React + Vite.

## Logo from Figma

To use the logo from your [Doctor Backlink Figma design](https://www.figma.com/design/d4YEZXsysuIee0LQL2xS8n/Doctor-Backlink):

1. Open the Figma file and select the logo frame
2. In the right panel, scroll to **Export**
3. Choose **SVG** (recommended) or **PNG 2x**
4. Click **Export** and save the file
5. Replace `public/logo.svg` with your exported file (or use `logo.png` and update `Header.jsx` to reference `/logo.png`)

The header will automatically display the logo at 36px height.

---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

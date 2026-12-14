# MILANDRO

A React JavaScript project for learning to build an e-commerce frontend manually.

## Run locally

```sh
npm run dev
```

The page is intentionally blank. App, all four components, and all eleven pages
contain empty functional component skeletons. No pages or components are integrated,
and no routing or application logic is configured.

## Project setup

- Existing folders and component files are preserved.
- All installed dependencies and npm scripts are preserved.
- `src/main.jsx` mounts App using React StrictMode and imports the global stylesheet.
- `src/index.css` imports Tailwind CSS without custom colours or styles.
- `vite.config.js` retains the React and official Tailwind CSS v4 Vite plugins.
- `db.json` contains empty `products`, `users`, and `orders` arrays.
- `src/redux/` and `src/data/` remain available for future work.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the project into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Check JavaScript and JSX |
| `npm run server` | Start the optional local JSON Server on port 3001 |

No UI, business logic, Redux state, API calls, or authentication is implemented.


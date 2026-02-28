# Lafin → Laravel migration

This **`lafin`** branch is for building a structurally new system. The legacy PHP site stays in `lafin/`; the new Laravel app lives in **`lafin-laravel/`**.

## Layout

- **`lafin/`** — Current site (vanilla PHP, `info.json`, includes, writing-game). Unchanged except when we copy or port from it.
- **`lafin-laravel/`** — New Laravel app. Migration target: routes, Blade, then content and writing-game.

## Orderly migration

1. Prep (this branch): branch `lafin`, folder `lafin-laravel` with a fresh Laravel install.
2. Next: port one page (e.g. home) and shared layout into Laravel; keep content in JSON or copy into Laravel.
3. Then: remaining pages, timeline AJAX, assets, infos → Blade; finally writing-game and optional DB for archives.

## Running the two systems

- **Legacy:** point your server (e.g. MAMP) at `lafin/` (or the repo root with `lafin/` as document root) as today.
- **Laravel:** from repo root, `cd lafin-laravel && php artisan serve --host=127.0.0.1:8001` (use a different port if 8000 is in use; or set `SERVER_PORT=8001` in `.env`; or point a vhost at `lafin-laravel/public`).

## Frontend: Vite, pure CSS

- **Vite** is a build tool that bundles your CSS and JS, serves them with fast HMR in development, and outputs optimized assets for production. Laravel uses it so Blade can reference `resources/css/app.css` and `resources/js/app.js` via `@vite([...])`. You don’t have to use a framework: it works with plain CSS and vanilla JS.
- **Tailwind** has been removed. Styling is done in **pure CSS** in `resources/css/app.css` (and any other CSS you add). Run `npm run dev` when changing assets, or `npm run build` before deploy.

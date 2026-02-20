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
- **Laravel:** from repo root, `cd lafin-laravel && php artisan serve` (or point a vhost at `lafin-laravel/public`).

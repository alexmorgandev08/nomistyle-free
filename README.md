# Nomi Style

Style core WordPress blocks across your whole site, per post or per block. No CSS needed.

Gutenberg handles your content. Nomi Style handles how it looks. Set a style once and every matching block
follows it, including posts you already published. Nomi Style never changes your saved post content.

- WordPress.org: [wordpress.org/plugins/nomistyle](https://wordpress.org/plugins/nomistyle/)
- Requires WordPress 6.6+ and PHP 8.2+

## Features

| Area | What you get |
| --- | --- |
| Blocks | Table, Heading (H2–H4), List (nested and boxed), Quote, Details / Accordion, Button, Image |
| Levels | Global → Post → Block. A later level wins. |
| Presets | 63 presets, 9 for each block. Apply one, then adjust it. |
| Preview | The Global Styles page shows sample blocks in your active theme. |
| Responsive | Tablet and mobile heading sizes, and stacked table rows on small screens. Uses the breakpoints of your theme and WordPress, or your own. |
| Readability | Warns about low color contrast. Click Fix to correct it. |
| Scope | Choose the post types to style, and exclude single posts. |
| Force Style | Gives Nomi Style priority when your theme's CSS wins. |
| Block editor | Post and block style panels, copy / paste / reset, style source, role control, theme.json colors in the color pickers. |
| Tools | Overrides: list the posts with their own styles, open them, or remove the overrides. A revision is saved first. |
| CSS output | A cached CSS file or inline CSS, CSS only for the blocks on the page, and a content area selector. |

Nomi Style does not collect data and does not connect to external services.

## How it works

```
schema/blocks.json              single source of truth: controls, CSS targets, presets
        │
        ├── backend/app/Styles/        PHP: sanitize values, generate CSS, settings, post meta, scope
        │     └── Frontend/StyleRenderer.php   adds classes when a block renders, prints the CSS
        └── frontend/src/shared/       TypeScript: the same CSS generator and the shared controls
              ├── admin/                Nomi Style admin page (Global Styles, Tools, Settings)
              └── editor/               block panel, post panel, live CSS in the editor canvas
```

- **Storage**: global settings in the `GUTEN_STYLE_config` option. Post styles in the `_guten_style` post
  meta (JSON). The per-post opt-out in `_guten_style_disabled`. Block styles in the block's `gutenStyle`
  attribute. Saved post markup never changes.
- **Front end**: supported blocks in the content of an in-scope post get the `gs gs-{type}`, `gs-p-{postId}`
  and `gs-b-{hash}` classes. The CSS prints in the order global, post, block. Each level uses an equal or
  more specific selector, so a later level wins.
- **Schema selectors**: `&` is the block root (`&[open] > summary`). Any other selector is a descendant
  (`thead th`). Option CSS can use `{key|fallback}` placeholders that read other values. Controls with
  `quick` (a number) show first in the "Quick styles" tab, in that order. `mediaOnly` controls can only be
  set per screen size (for example the table's "stack rows" layout).
- **Parity**: the PHP and TypeScript generators must produce identical CSS. Both test suites check
  `tests/fixtures/css-cases.json`.

## Development

Requires PHP 8.2+, Composer, Node 20+, pnpm 9+ and WordPress 6.6+.

```bash
composer install
pnpm install
pnpm dev          # rebuild assets/ on change
pnpm build        # type-check, then build assets/admin.* and assets/editor.*
pnpm zip          # production zip → dist/nomistyle-<version>.zip
```

The plugin has two bundles. Both use the React that WordPress loads (18.3), because the block editor needs
a single React:

- **admin** (`frontend/src/admin`): antd 6, Tailwind 3, React Router and TanStack Query are bundled.
  `@wordpress/i18n`, `api-fetch` and `dom-ready` come from WordPress.
- **editor** (`frontend/src/editor`): bundles no React and no `@wordpress/*` package. It uses the copies in
  the block editor.

`pnpm zip` builds fresh assets. Then it copies the runtime files (`nomistyle.php`, `readme.txt`, `backend/`,
`schema/`, `assets/`, `languages/`) into `build/`. The readable source (`frontend/src`) is not in the zip: the
readme links to this repository. It runs `composer install --no-dev` there, so your working `vendor/` does not change. The zip
fails if a required file is missing or a dev file (`.env`, `node_modules/`, `tests/`, PHPUnit) is in it.
Use `pnpm zip --skip-build` to keep the current `assets/`. The version comes from the plugin header in
`nomistyle.php`.

### Checks

```bash
pnpm ts-check     # TypeScript
pnpm test         # Vitest: TypeScript generator, controls and admin components
composer test     # PHPUnit: sanitizer, CSS generator, settings
composer lint     # php-cs-fixer and phpcs
```

After a change to the generator or to `schema/blocks.json`, run
`php scripts/generate-css-fixtures.php`, review the diff, then run both test suites.

### REST API

Namespace `nomistyle/v1`. All routes need the `manage_options` capability.

| Route | Methods | Use |
| --- | --- | --- |
| `/config` | `GET`, `POST` | Read or save the global styles and settings |
| `/exclusions` | `GET`, `POST` | List excluded posts, or send `{ id, excluded }` to exclude or include one |
| `/css` | `GET`, `POST` | Read the cached CSS file status, or regenerate it |
| `/overrides` | `GET` | List the posts that have post or block styles (`page`, `perPage`) |
| `/overrides/{id}` | `DELETE` | Remove the overrides of one post (also needs `edit_post`) |
| `/reset` | `POST` | Reset the styles to the defaults |

## License

GPL-2.0-or-later. The Archivo typeface (`assets/fonts`) uses the SIL Open Font License 1.1.

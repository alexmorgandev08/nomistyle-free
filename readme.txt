=== Nomi Style – Block Styles for Tables, Headings, Lists and More ===
Contributors: alexmorgandev
Tags: block styles, gutenberg, table, typography, design
Requires at least: 6.6
Tested up to: 7.2
Requires PHP: 8.2
Stable tag: 1.0.1
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Style tables, headings, lists, quotes, accordions, buttons and images across your whole site, per post or per block. No CSS needed.

== Description ==

**Give every core block on your site one clean, consistent design, without writing CSS.**

👉 Want to try it first? Click **Live Preview** above. Nomi Style opens in your browser with sample content. No install needed.

Gutenberg handles your content. Nomi Style handles how it looks. Set a table style once, and every table on your site follows it, including the posts you already published.

= No new blocks. Your blocks, styled. =

Many block plugins add their own blocks. When you remove the plugin, those blocks break. Nomi Style works with the core blocks you already use. It never changes your saved posts. It adds its styles when a page is shown.

* Restyle thousands of existing tables, headings and lists in one step.
* Deactivate the plugin, and your blocks show your theme's default design again. Nothing breaks.
* Works with block themes, classic themes and hybrid themes.

= Style your content in 3 steps =

1. Go to Nomi Style → Global Styles and pick a block, for example Table.
2. Choose one of the 9 presets, or set your own colors, borders, spacing and fonts.
3. Click Save changes. Every table on your site now uses the new style.

= Supported blocks =

* **Table:** header, cells, borders, row stripes, hover color, and stacked rows on small screens.
* **Heading:** size, weight, color and spacing for H2, H3 and H4.
* **List:** markers, spacing, nested lists and boxed lists.
* **Quote:** boxes, borders, quote icon and citation.
* **Details / Accordion:** header, icon, open state and content.
* **Button:** colors, shape, text and hover style.
* **Image:** frames, corners, shadows and captions.

= Three levels of control =

1. **Global:** one style for every block of a type, in Nomi Style → Global Styles.
2. **Post:** a different style for one post. Select a block, open the Nomi Style panel and choose This post.
3. **Block:** a different style for one block. In the same panel, choose This block.

A later level always wins. So one post or one block can look different when it needs to.

= Features =

* **63 ready-made presets**, 9 for each block. Apply one, then adjust it.
* **Live preview** that shows sample blocks in your active theme.
* **Responsive:** tablet and mobile font sizes for headings, and a stacked table layout on small screens.
* **Breakpoints** from your theme and WordPress, or your own from Settings → Responsive.
* **Hover styles** for colors and shadows.
* **Readability check** that warns about low color contrast. Click Fix to correct the problem.
* **Scope:** choose the post types to style, and exclude single posts.
* **Force Style:** gives Nomi Style priority when your theme's CSS wins.
* **Light and dark** admin theme.

= Block editor =

* Use the ⋯ menu in the Nomi Style panel to copy, paste or reset a style, or to edit the global style.
* **Show style source:** see if a value comes from the global, post or block style.
* Turn post styles and block styles on or off, and choose the roles that can edit styles.
* Use the theme.json colors of your theme in the color pickers.

= Tools =

* **Overrides:** see every post that has its own post style or block styles. Open the post, or remove its overrides. Nomi Style saves a revision of the post first.

= Fast and light =

* Load the global styles from a cached CSS file or as inline CSS.
* Load CSS only for the blocks that the page uses.
* Limit the styles to the content area of your theme with a content area selector.
* No JavaScript on the front end. Your pages get CSS only.

= Privacy =

Nomi Style does not collect data, does not track you and does not connect to external services. Your settings stay in your WordPress database.

= Support and source code =

* Ask questions and report bugs in the [support forum](https://wordpress.org/support/plugin/nomistyle/).
* The full source code is public on [GitHub](https://github.com/alexmorgandev08/nomistyle-free).

== Installation ==

1. In your WordPress admin, go to Plugins → Add New Plugin and search for "Nomi Style".
2. Click Install Now, then Activate.
3. Go to Nomi Style → Settings and select the post types to style.
4. Go to Nomi Style → Global Styles, pick a block and choose a preset or set your own values.
5. Click Save changes.

To install manually, upload the `nomistyle` folder to `/wp-content/plugins/` and activate the plugin on the Plugins screen.

== Frequently Asked Questions ==

= Does Nomi Style change my existing posts? =

No. Your content stays exactly as written. Nomi Style only adds styles to the supported blocks, in the post types you choose.

= What happens if I deactivate the plugin? =

Your blocks show your theme's default design again. Your content does not change, because Nomi Style never edits it.

= Does it work with my theme? =

Nomi Style works with block themes, classic themes and hybrid themes. If your theme's CSS wins over a Nomi Style setting, turn on Force Style in Nomi Style → Settings.

= Does it add new blocks to the editor? =

No. Nomi Style styles the core blocks of WordPress. You keep using the Table, Heading, List, Quote, Details, Button and Image blocks.

= Can one post look different from the rest? =

Yes. Open the post in the editor and select a block. In the Nomi Style panel of the block sidebar, choose This post. To style only that block, choose This block.

= Can I turn Nomi Style off for one post? =

Yes. Turn off "Use Nomi Style on this post" in the post sidebar. Or add the post under Nomi Style → Settings → Where it applies.

= Does it work with the Classic Editor or page builders? =

Nomi Style styles blocks. Content from the Classic Editor or a page builder has no blocks, so it keeps the style of your theme.

= Does Nomi Style replace Global Styles in the Site Editor? =

No. It works next to them. Nomi Style adds styling options for content blocks, per post and per block styles, and support for classic and hybrid themes.

= Will it slow down my site? =

No. Nomi Style adds only CSS, and no JavaScript, to your pages. You can load CSS only for the blocks that a page uses, from a cached file.

= Where can I get help? =

Use the [support forum](https://wordpress.org/support/plugin/nomistyle/) on WordPress.org. Search the existing topics first, then create a new topic.

= Where is the source code? =

The JavaScript and CSS in the `assets` folder are built files. The readable source and the build tools are public on GitHub: [github.com/alexmorgandev08/nomistyle-free](https://github.com/alexmorgandev08/nomistyle-free). The `frontend/src` folder holds the source. Build it with `pnpm install` and `pnpm build`.

== Screenshots ==

1. Global Styles: pick a block and apply one of 9 presets. The live preview shows the result in your active theme.
2. Change colors, borders, spacing and fonts. The readability check warns about low color contrast.
3. Give one block its own style: choose This block in the Nomi Style panel and pick a preset.
4. Give one post its own style: choose This post, and every heading in the post follows it.
5. Settings: choose the post types to style, and exclude single posts.
6. Tools → Overrides: see every post with its own styles, open it, or remove its overrides.

== Changelog ==

= 1.0.1 =
* Fix: the Nomi Style page showed a message for developers while it loaded. It now shows an outline of the page.
* Fix: the Nomi Style page starts sooner. It no longer waits for the scripts of other plugins.
* New: a clear error when plugin files are missing.

= 1.0.0 =
* First release.
* Styles for the Table, Heading, List, Quote, Details / Accordion, Button and Image blocks.
* Global, post and block style levels.
* 63 presets, live preview, tablet and mobile heading sizes, hover styles and a readability check with Fix.
* Post type selection, post exclusions and Force Style.
* Overrides tool, editor ⋯ menu, CSS output options and custom breakpoints.

== Upgrade Notice ==

= 1.0.1 =
The Nomi Style page loads faster and shows an outline of the page while it loads.

= 1.0.0 =
First release.

== Credits ==

* The admin screens use the Archivo typeface by Omnibus-Type, licensed under the SIL Open Font License 1.1. The license is included in `assets/fonts/OFL.txt`.

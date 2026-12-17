<?php

namespace GutenStyle\Views;

if (!defined('ABSPATH')) {
    exit;
}

use GutenStyle\Config;
use GutenStyle\Styles\StyleSettings;

class Head
{
    public function addHeadScripts($currentScreen)
    {
        if (strpos($currentScreen, Config::SLUG) === false) {
            return;
        }

        $data = array_merge(
            Assets::sharedData(),
            Assets::adminSettingsData(),
            [
                'postTypes'  => StyleSettings::availablePostTypes(),
                'previewUrl' => PreviewPage::url(),
                'version'    => Config::VERSION,
            ]
        );

        Assets::enqueue('admin', 'gutenStyleAdmin', $data);
        self::enqueueShellStyles();
    }

    /**
     * The Codenomi page shell: the app fills the window next to the WordPress menu, and wp-admin's own
     * form, link and heading styles give way to the app's (Ant Design in a cascade layer).
     */
    private static function enqueueShellStyles()
    {
        $root   = '#' . Config::SLUG . '-root';
        $boot   = $root . '>.' . Config::SLUG . '-boot';
        $prefix = 'codenomi-' . Config::SLUG;
        $handle = Config::SLUG . '-shell';
        $notTrigger = ":not([class^=\"{$prefix}-tooltip-open\"],[class^=\"{$prefix}-popover-open\"],[class^=\"{$prefix}-dropdown-open\"])";

        $css = implode(
            '',
            [
                '#wpcontent{padding-left:0}#wpbody-content{padding-bottom:0}#wpfooter{display:none}#wpbody-content>.notice,#wpbody-content>.update-nag{display:none}',
                // Pinned to the window, so a long WordPress menu does not scroll the app with the page.
                "{$root}{position:fixed;top:32px;right:0;bottom:0;left:160px;z-index:1}.folded {$root}{left:36px}.rtl {$root}{left:0;right:160px}.rtl.folded {$root}{right:36px}",
                "@media (max-width:960px){.auto-fold {$root}{left:36px}.rtl.auto-fold {$root}{left:0;right:36px}}@media (max-width:782px){{$root},.rtl {$root}{top:46px;left:0;right:0}}",
                // The skeleton Body prints until the app starts: the Codenomi shell's sizes and colours (dark first).
                "{$boot}{--bg:#0B0F17;--panel:#141A24;--line:#1E2633;--bone:#1E2633;--shine:#283244;display:flex;height:100%;background:var(--bg);color:#94a3b8;font-size:14px}",
                "{$boot}.is-light{--bg:#F8FAFC;--panel:#FFFFFF;--line:#EEF2F6;--bone:#EEF2F6;--shine:#F7F9FB;color:#64748b}",
                "{$boot} i{display:block;border-radius:8px;background:linear-gradient(90deg,var(--bone) 25%,var(--shine) 50%,var(--bone) 75%) 0 0/400% 100%;animation:gs-boot 1.4s ease infinite}",
                '@keyframes gs-boot{from{background-position:100% 0}to{background-position:0 0}}',
                '@media (prefers-reduced-motion:reduce){' . $boot . ' i{animation:none}}',
                "{$boot} .gs-boot__side{flex:none;width:240px;padding:16px 12px;background:var(--panel);border-inline-end:1px solid var(--line)}",
                "{$boot}.is-collapsed .gs-boot__side{width:72px}",
                "{$boot} .gs-boot__side i{height:36px;margin-bottom:8px}{$boot} .gs-boot__side .gs-boot__logo{width:32px;height:32px;margin:0 8px 24px}",
                "{$boot} .gs-boot__main{flex:1;min-width:0;display:flex;flex-direction:column}",
                "{$boot} .gs-boot__head{flex:none;display:flex;align-items:center;gap:12px;height:64px;padding:0 24px;background:var(--panel);border-bottom:1px solid var(--line)}",
                "{$boot} .gs-boot__head i{width:32px;height:32px}{$boot} .gs-boot__head i:nth-child(2){width:200px;height:24px;margin-inline-end:auto}{$boot} .gs-boot__head i:nth-child(3){width:128px}",
                "{$boot} .gs-boot__body{flex:1;padding:24px;display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));grid-auto-rows:min-content;gap:16px}",
                "{$boot} .gs-boot__body i{height:160px;border-radius:12px}{$boot} .gs-boot__body i:first-child{grid-column:1/-1;width:40%;height:20px}",
                "{$boot} noscript{grid-column:1/-1}",
                "@media (max-width:767px){{$boot} .gs-boot__side{display:none}}",
                // Only Ant Design's own elements: their class list starts with the prefix. Ant Design also adds a state
                // class (e.g. -tooltip-open) at the end of a trigger it does not own; that element keeps its own styles.
                "html :is(input,textarea,select,a,button,h1,h2,h3,h4,h5,h6)[class^=\"{$prefix}-\"]{$notTrigger},",
                "html :is(input,textarea,select,a,button)[class^=\"{$prefix}-\"]{$notTrigger}:is(:hover,:focus,:focus-visible,:active,:visited,:disabled,:checked,:read-only){all:revert-layer}",
                "html .{$prefix}-drawer{top:32px}@media (max-width:782px){html .{$prefix}-drawer{top:46px}}",
            ]
        );

        wp_register_style($handle, false, [], Config::VERSION);
        wp_enqueue_style($handle);
        wp_add_inline_style($handle, $css);
    }
}

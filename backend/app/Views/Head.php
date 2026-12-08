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

<?php

namespace GutenStyle\Views;

if (!defined('ABSPATH')) {
    exit;
}

use GutenStyle\Config;

class Body
{
    /**
     * The admin page. Until the app starts, a skeleton of its shell (sidebar, header, content) holds its place,
     * so the page does not jump when the app draws. Head enqueues the app first: when its script file is
     * missing, the page shows an error in place of a skeleton that never ends.
     */
    public function render()
    {
        if (!wp_script_is(Config::SLUG . '-admin', 'enqueued')) {
            echo '<div class="wrap"><div class="notice notice-error"><p>'
                . esc_html__('Nomi Style cannot load because some plugin files are missing. Reinstall the plugin.', 'nomistyle')
                . '</p></div></div>';

            return;
        }

        $boot = Config::SLUG . '-boot';

        echo '<div id="' . esc_attr(Config::SLUG) . '-root">'
            . '<div class="' . esc_attr($boot) . '" role="status" aria-label="' . esc_attr__('Loading Nomi Style…', 'nomistyle') . '">'
            . '<div class="gs-boot__side"><i class="gs-boot__logo"></i><i></i><i></i><i></i><i></i></div>'
            . '<div class="gs-boot__main">'
            . '<div class="gs-boot__head"><i></i><i></i><i></i></div>'
            . '<div class="gs-boot__body"><i></i><i></i><i></i><i></i>'
            . '<noscript>' . esc_html__('Turn on JavaScript in your browser to use Nomi Style.', 'nomistyle') . '</noscript>'
            . '</div></div></div></div>';

        // Runs before the first paint, so the skeleton has the app's theme and sidebar width from the start.
        // The keys match shared/theme.ts (THEME_STORAGE_KEY) and the Codenomi shell; the Styles page (also the
        // default page) starts with the sidebar collapsed.
        wp_print_inline_script_tag(
            '(function(){var b=document.querySelector("#' . Config::SLUG . '-root>.' . $boot . '");if(!b)return;'
            . 'var t,c;try{t=localStorage.getItem("gutenstyle:theme");c=localStorage.getItem("codenomi-' . Config::SLUG . '-sider-collapsed")==="1"}catch(e){}'
            . 'if(t!=="dark"&&t!=="light")t=window.matchMedia&&matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";'
            . 'var h=location.hash;if(!h||h==="#/"||h.indexOf("#/styles")===0)c=true;'
            . 'if(t==="light")b.classList.add("is-light");if(c)b.classList.add("is-collapsed")})();'
        );
    }
}

<?php

namespace GutenStyle\src;

if (!defined('ABSPATH')) {
    exit;
}

use GutenStyle\Config;
use GutenStyle\Views\Body;

final class Menu
{
    public static function getSideBarMenu(Body $body)
    {
        return [
            'Home' => [
                'type'       => 'menu',
                'title'      => __('Nomi Style', 'nomistyle'),
                'name'       => __('Nomi Style', 'nomistyle'),
                'capability' => 'manage_options',
                'slug'       => Config::SLUG,
                'callback'   => [$body, 'render'],
                'icon'       => self::icon(),
                'position'   => '61',
            ],
            // The same items, in the same order, as the app's sidebar (frontend/src/admin/App.tsx).
            'GlobalStyles' => self::page(__('Global Styles', 'nomistyle'), '/styles'),
            'Tools'        => self::page(__('Tools', 'nomistyle'), '/tools'),
            'Settings'     => self::page(__('Settings', 'nomistyle'), '/settings'),
        ];
    }

    /**
     * The menu icon: the Nomi Style mark (blocks and a paint drop) in one color. WordPress colors it
     * like its own menu icons.
     *
     * @return string an SVG data URI
     */
    private static function icon()
    {
        $svg = implode(
            '',
            [
                '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">',
                '<rect x="2" y="2" width="7" height="7" rx="1.8" fill="black"/>',
                '<rect x="11" y="2" width="7" height="7" rx="1.8" fill="black"/>',
                '<rect x="2" y="11" width="7" height="7" rx="1.8" fill="black"/>',
                '<path d="M14.5 10.2s3.5 3.6 3.5 5.4a3.5 3.5 0 0 1-7 0c0-1.8 3.5-5.4 3.5-5.4z" fill="black"/>',
                '</svg>',
            ]
        );

        return 'data:image/svg+xml;base64,' . base64_encode($svg);
    }

    /**
     * A submenu item that opens a page of the app (hash route).
     *
     * @param string $name
     * @param string $route e.g. /styles
     *
     * @return array<string, string>
     */
    private static function page($name, $route)
    {
        return [
            'type'       => 'submenu',
            'name'       => $name,
            'capability' => 'manage_options',
            'parent'     => Config::SLUG,
            'slug'       => Config::SLUG . '#' . $route,
        ];
    }
}

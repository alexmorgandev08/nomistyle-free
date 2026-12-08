/**
 * The Nomi Style mark for the sidebar (32×32): a grid of blocks, one of them a paint drop, on the plugin's purple.
 * The same drawing as .wordpress-org/icon.svg (the WordPress.org plugin icon); the logo keeps its own colors.
 */
export default function NomiLogo() {
  return (
    <svg aria-hidden="true" height="32" viewBox="0 0 256 256" width="32">
      <defs>
        <linearGradient id="gs-logo-bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#5B21B6" />
        </linearGradient>
        <linearGradient id="gs-logo-drop" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#FFC94D" />
          <stop offset="1" stopColor="#FF8A1F" />
        </linearGradient>
      </defs>
      <rect fill="url(#gs-logo-bg)" height="256" rx="56" width="256" />
      <rect fill="#fff" height="70" rx="18" width="70" x="50" y="50" />
      <rect fill="#DDD6FE" height="70" rx="18" width="70" x="136" y="50" />
      <rect fill="#fff" fillOpacity=".3" height="70" rx="18" width="70" x="50" y="136" />
      <path d="M171 128c0 0 35 36 35 54a35 35 0 0 1-70 0c0-18 35-54 35-54z" fill="url(#gs-logo-drop)" />
    </svg>
  )
}

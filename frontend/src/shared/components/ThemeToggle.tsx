import { Moon, Sun } from 'lucide-react'
import { __ } from '@wordpress/i18n'

import { useUiTheme } from '../theme'
import { Icon } from '../../codenomi-ui/Icon'

/** Switches the Nomi Style screens between the light and dark look. */
export default function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useUiTheme()
  const next = theme === 'dark' ? 'light' : 'dark'
  const label = next === 'light' ? __('Use light theme', 'nomistyle') : __('Use dark theme', 'nomistyle')

  return (
    <button
      aria-label={label}
      className={`gs-theme-toggle${className ? ` ${className}` : ''}`}
      onClick={() => setTheme(next)}
      title={label}
      type="button"
    >
      <Icon icon={theme === 'dark' ? Sun : Moon} />
    </button>
  )
}

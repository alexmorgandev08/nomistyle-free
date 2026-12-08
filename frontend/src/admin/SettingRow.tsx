import { type ReactNode } from 'react'

interface SettingRowProps {
  /** Shown after the title, e.g. a PRO tag. */
  badge?: ReactNode
  /** The control: shown on the right, or under the text when `stacked`. */
  children: ReactNode
  /** Help text, shown under the title. */
  description?: string
  icon?: ReactNode
  /** Dim the title and help text, e.g. for a Pro feature shown in the free plugin. */
  muted?: boolean
  /** Put the control under the text, for wide content such as lists. */
  stacked?: boolean
  title: string
  /** Id of the title, so the control can point to it with aria-labelledby. */
  titleId?: string
}

/**
 * One setting in a settings card: icon, title and help text on the left, the control on the right.
 * The help text stays visible: users need it to choose, so it is not hidden in a tooltip.
 */
export default function SettingRow({
  badge,
  children,
  description,
  icon,
  muted = false,
  stacked = false,
  title,
  titleId
}: SettingRowProps) {
  return (
    <div className={`gs-setting-row${stacked ? ' is-stacked' : ''}${muted ? ' is-muted' : ''}`}>
      <div className="gs-setting-row__text">
        {icon && (
          <span aria-hidden className="gs-setting-row__icon">
            {icon}
          </span>
        )}
        <div className="gs-setting-row__body">
          <div className="gs-setting-row__head">
            <h3 className="gs-setting-row__title" id={titleId}>
              {title}
            </h3>
            {badge}
          </div>
          {description && (
<p className="gs-setting-row__description">{description}</p>
          )}
        </div>
      </div>
      <div className="gs-setting-row__control">{children}</div>
    </div>
  )
}

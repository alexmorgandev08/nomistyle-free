import { ChevronDown } from 'lucide-react'
import { useId, useState } from 'react'
import { type ReactNode } from 'react'
import { Icon } from '../../codenomi-ui/Icon'

interface CollapsibleSectionProps {
  children: ReactNode
  className?: string
  initialOpen?: boolean
  /** Short state shown next to the title, also while the section is closed. */
  status?: ReactNode
  title: string
}

/** A titled section that opens and closes, with an optional status next to the title. */
export default function CollapsibleSection({ children, className, initialOpen = true, status, title }: CollapsibleSectionProps) {
  const [open, setOpen] = useState(initialOpen)
  const bodyId = useId()

  return (
    <section className={`gs-collapsible${open ? ' is-open' : ''}${className ? ` ${className}` : ''}`}>
      <button aria-controls={bodyId} aria-expanded={open} className="gs-collapsible__head" onClick={() => setOpen(!open)} type="button">
        <span className="gs-collapsible__title">{title}</span>
        {status}
        <Icon className="gs-collapsible__chevron" icon={ChevronDown} />
      </button>
      <div className="gs-collapsible__body" hidden={!open} id={bodyId}>
        {children}
      </div>
    </section>
  )
}

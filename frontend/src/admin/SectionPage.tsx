import { Card, Tabs } from 'antd'
import { type ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router'

import { type TabItem } from '../shared/components/TabNav'

interface SectionPageProps<Section extends TabItem> {
  /** Route of the page; the open section is `#/<basePath>/<section id>`. */
  basePath: string
  /** The open section's content. */
  children: (section: Section) => ReactNode
  sections: Section[]
}

/**
 * A page with tabs at the top and the open section in a card below (Settings, Tools), as the Codenomi
 * design system's settings pattern asks. The shell's header shows the page title.
 * The route must have a `:section?` param. An unknown or missing section opens the first one.
 */
export default function SectionPage<Section extends TabItem>({ basePath, children, sections }: SectionPageProps<Section>) {
  const { section } = useParams()
  const navigate = useNavigate()
  const active = sections.find(item => item.id === section) ?? sections[0]

  return (
    <Tabs
      activeKey={active.id}
      destroyOnHidden
      items={sections.map(item => ({
        children: <Card title={item.label}>{children(item)}</Card>,
        key: item.id,
        // The icon sits in the label: a flex row centers it on the text (antd's own `icon` slot leaves it too high).
        label: (
          <span className="inline-flex items-center gap-2">
            {item.icon}
            {item.label}
            {item.badge}
          </span>
        )
      }))}
      onChange={id => navigate(`/${basePath}/${id}`)}
    />
  )
}

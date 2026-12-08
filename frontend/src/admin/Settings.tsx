import { __ } from '@wordpress/i18n'
import { type Config } from './data'
import BlockEditorSection from './settings/BlockEditorSection'
import ForceStyleSection from './settings/ForceStyleSection'
import AdvancedSection from './settings/AdvancedSection'
import { planSections } from './settings/planSections'
import SectionPage from './SectionPage'
import ResponsiveSection from './settings/ResponsiveSection'
import ThemeSection from './settings/ThemeSection'
import { type SettingsSection } from './settings/types'
import WhereItApplies from './settings/WhereItApplies'
import { AdvancedIcon, DevicesIcon, ForceIcon, LayersIcon, ScopeIcon, ThemeIcon } from './settingsIcons'

interface SettingsProps {
  config: Config
  onChange: (config: Config) => void
}

/** Sections in both plans. */
const CORE_SECTIONS: SettingsSection[] = [
  { icon: ScopeIcon, id: 'scope', label: __('Where it applies', 'nomistyle'), render: props => <WhereItApplies {...props} /> },
  { icon: ForceIcon, id: 'force', label: __('Force Style', 'nomistyle'), render: props => <ForceStyleSection {...props} /> },
  { icon: DevicesIcon, id: 'responsive', label: __('Responsive', 'nomistyle'), render: props => <ResponsiveSection {...props} /> },
  { icon: LayersIcon, id: 'editor', label: __('Block editor', 'nomistyle'), render: props => <BlockEditorSection {...props} /> },
  { icon: ThemeIcon, id: 'theme', label: __('Theme', 'nomistyle'), render: props => <ThemeSection {...props} /> }
]

const ADVANCED_SECTION: SettingsSection = {
  icon: AdvancedIcon,
  id: 'advanced',
  label: __('Advanced', 'nomistyle'),
  render: props => <AdvancedSection {...props} />
}

/** Order from the spec: core sections, the plan's feature sections, then Advanced. License has its own page (App.tsx). */
const SECTIONS = [...CORE_SECTIONS, ...planSections(), ADVANCED_SECTION]

/** Settings: tabs at the top, the open section below. The section is in the URL (#/settings/advanced). */
export default function Settings({ config, onChange }: SettingsProps) {
  return (
    <SectionPage basePath="settings" sections={SECTIONS}>
      {section => section.render({ config, onChange })}
    </SectionPage>
  )
}

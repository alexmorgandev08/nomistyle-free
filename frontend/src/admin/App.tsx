import { __ } from '@wordpress/i18n'
import { Alert, Button, Card, Typography } from 'antd'
import { Bot, KeyRound, Palette, Settings as SettingsIcon, SwatchBook, Wrench } from 'lucide-react'
import { type ReactNode, useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router'

import { CodenomiShell, Icon } from '../codenomi-ui'
import AiConnections from './aiConnections/AiConnections'
import { themeClass, useUiTheme } from '../shared/theme'
import { useConfigStore, useIsDirty } from './configStore'
import DesignSystem from './design/DesignSystem'
import GlobalStyles from './GlobalStyles'
import NomiLogo from './NomiLogo'
import { PageActionsProvider, usePageActionsSlot } from './PageActions'
import PlanBadge from './plan/PlanBadge'
import { useSaveConfig } from './queries'
import Settings from './Settings'
import { licenseSection } from './settings/planSections'
import Tools from './Tools'
import ProOnlyBadge from './upgrade/ProOnlyBadge'
import { SHOW_PRO_FEATURES } from './upgrade/showProFeatures'

interface Page {
  icon: ReactNode
  key: string
  label: ReactNode
  title: string
}

/** The main menu, in the order of the WordPress submenu (src/Menu.php). Keys are the routes. */
const PAGES: Page[] = [
  { icon: <Icon icon={Palette} />, key: '/styles', label: __('Global Styles', 'nomistyle'), title: __('Global Styles', 'nomistyle') },
  ...(SHOW_PRO_FEATURES
    ? [
        {
          icon: <Icon icon={SwatchBook} />,
          key: '/design',
          label: (
            <span className="inline-flex items-center gap-1.5">
              {__('Design System', 'nomistyle')}
              <ProOnlyBadge />
            </span>
          ),
          title: __('Design System', 'nomistyle')
        }
      ]
    : []),
  { icon: <Icon icon={Wrench} />, key: '/tools', label: __('Tools', 'nomistyle'), title: __('Tools', 'nomistyle') },
  ...(SHOW_PRO_FEATURES
    ? [
        {
          icon: <Icon icon={Bot} />,
          key: '/mcp-server',
          label: (
            <span className="inline-flex items-center gap-1.5">
              {__('MCP Server', 'nomistyle')}
              <ProOnlyBadge />
            </span>
          ),
          title: __('MCP Server', 'nomistyle')
        }
      ]
    : []),
  { icon: <Icon icon={SettingsIcon} />, key: '/settings', label: __('Settings', 'nomistyle'), title: __('Settings', 'nomistyle') }
]

const license = licenseSection()

const LICENSE_PAGE: Page | null = license
  ? { icon: <Icon icon={KeyRound} />, key: '/license', label: license.label, title: license.label }
  : null

/** Pages that change the saved settings with Save changes. The other pages save their own data. */
const DRAFT_PAGES = new Set(['/styles', '/settings'])

/** Pages that need the full width (block list, preview and inspector side by side): the sidebar starts collapsed. */
const WIDE_PAGES = new Set(['/styles'])

const menuItems = PAGES.flatMap(({ icon, key, label }) => [
  ...(key === '/settings' ? [{ type: 'divider' as const }] : []),
  { icon, key, label }
])

const bottomMenuItems = LICENSE_PAGE ? [{ icon: LICENSE_PAGE.icon, key: LICENSE_PAGE.key, label: LICENSE_PAGE.label }] : []

export default function App() {
  const [theme, setTheme] = useUiTheme()
  const location = useLocation()
  const navigate = useNavigate()
  const draft = useConfigStore(state => state.draft)
  const setDraft = useConfigStore(state => state.setDraft)
  const discard = useConfigStore(state => state.discard)
  const isDirty = useIsDirty()
  const save = useSaveConfig()
  const pageActions = usePageActionsSlot()

  useEffect(() => {
    if (!isDirty) return undefined
    const warn = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [isDirty])

  const activeKey = `/${location.pathname.split('/')[1] ?? ''}`
  const page = [...PAGES, ...(LICENSE_PAGE ? [LICENSE_PAGE] : [])].find(item => item.key === activeKey) ?? PAGES[0]

  // A page with its own actions (<PageActions>, e.g. Design System) shows them here instead of Save changes.
  // Pages that save their own data (Tools, License) show Save changes only while other changes wait.
  const showSave = !pageActions.own && (DRAFT_PAGES.has(page.key) || isDirty)
  const actions = (
    <>
      <PlanBadge />
      <span className="contents" ref={pageActions.ref} />
      {showSave && (
        <>
          {save.isSuccess && !isDirty && <Typography.Text type="secondary">{__('Saved', 'nomistyle')}</Typography.Text>}
          {isDirty && <Typography.Text type="warning">{__('Unsaved changes', 'nomistyle')}</Typography.Text>}
          {isDirty && <Button onClick={discard}>{__('Discard', 'nomistyle')}</Button>}
          <Button disabled={!isDirty} loading={save.isPending} onClick={() => save.mutate(draft)} type="primary">
            {__('Save changes', 'nomistyle')}
          </Button>
        </>
      )}
    </>
  )

  return (
    <div className={`gs-admin ${themeClass(theme)}`}>
      <CodenomiShell
        actions={actions}
        activeKey={page.key}
        autoCollapse={WIDE_PAGES.has(page.key)}
        bottomMenuItems={bottomMenuItems}
        logo={<NomiLogo />}
        menuItems={menuItems}
        onNavigate={navigate}
        onThemeModeChange={setTheme}
        pluginName="Nomi Style"
        pluginSlug="nomistyle"
        themeMode={theme}
        title={page.title}
      >
        {save.isError && (
          <Alert
            className="mb-4"
            closable={{ onClose: () => save.reset() }}
            showIcon
            title={__('Saving failed. Check your connection and try again.', 'nomistyle')}
            type="error"
          />
        )}

        <PageActionsProvider value={pageActions.value}>
          <Routes>
            <Route element={<GlobalStyles config={draft} onChange={setDraft} />} path="/styles/:type?" />
            {SHOW_PRO_FEATURES && <Route element={<DesignSystem />} path="/design" />}
            <Route element={<Tools />} path="/tools/:section?" />
            {SHOW_PRO_FEATURES && <Route element={<AiConnections />} path="/mcp-server" />}
            <Route element={<Settings config={draft} onChange={setDraft} />} path="/settings/:section?" />
            {license && <Route element={<Card>{license.render({ config: draft, onChange: setDraft })}</Card>} path="/license" />}
            {/* Old links to the License section of Settings. */}
            {license && <Route element={<Navigate replace to="/license" />} path="/settings/license" />}
            <Route element={<Navigate replace to="/styles" />} path="*" />
          </Routes>
        </PageActionsProvider>
      </CodenomiShell>
    </div>
  )
}

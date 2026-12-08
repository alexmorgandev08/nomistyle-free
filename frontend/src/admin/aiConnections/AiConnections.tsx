import { __ } from '@wordpress/i18n'
import { type ReactNode } from 'react'

import UpgradeCard from '../upgrade/UpgradeCard'

/** The MCP Server page in the free plugin: what Nomi Style Pro adds, and an upgrade link. Nomi Style Pro replaces this module. */
export default function AiConnections(): ReactNode {
  return (
    <div className="mx-auto max-w-2xl p-8">
      <UpgradeCard
        description={__('Connect AI apps to your styles. Claude, ChatGPT and other apps can read and change them for you.', 'nomistyle')}
        features={[
          __('Apps sign in safely with OAuth. You approve each app on this site.', 'nomistyle'),
          __('Choose read only, or read and change.', 'nomistyle'),
          __('Changes can wait for your approval in Style history.', 'nomistyle'),
          __('See the connected apps and disconnect them at any time.', 'nomistyle')
        ]}
        title={__('MCP Server', 'nomistyle')}
      />
    </div>
  )
}

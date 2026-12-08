import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { type ReactNode } from 'react'
import { HashRouter } from 'react-router'

import { CodenomiProvider } from '../codenomi-ui'
import { useUiTheme } from '../shared/theme'
import { NOMI_BRAND } from './brand'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { refetchOnWindowFocus: false, retry: 1 }
  }
})

/**
 * Server data (TanStack Query), hash routing (wp-admin owns the real URL) and the Codenomi theme.
 * The light/dark choice comes from the store the block-editor panel shares (shared/theme.ts).
 */
export default function Providers({ children }: { children: ReactNode }) {
  const [uiTheme] = useUiTheme()

  return (
    <QueryClientProvider client={queryClient}>
      <HashRouter>
        <CodenomiProvider brand={NOMI_BRAND} dark={uiTheme === 'dark'} pluginSlug="nomistyle">
          {children}
        </CodenomiProvider>
      </HashRouter>
    </QueryClientProvider>
  )
}

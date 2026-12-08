import { createContext, type ReactNode, useContext, useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'

interface Slot {
  element: HTMLElement | null
  setOwn: (own: boolean) => void
}

const PageActionsContext = createContext<Slot | null>(null)

export const PageActionsProvider = PageActionsContext.Provider

/**
 * The place in the shell header for a page's own actions (App.tsx). `own` is true while a page shows
 * <PageActions>, so the header can hide its default actions: one primary button per view.
 */
export function usePageActionsSlot() {
  const [element, setElement] = useState<HTMLElement | null>(null)
  const [own, setOwn] = useState(false)
  const value = useMemo<Slot>(() => ({ element, setOwn }), [element])

  return { own, ref: setElement, value }
}

/**
 * A page's own actions, shown at the right end of the shell header in place of Save changes (the
 * Codenomi design system puts the primary action there). Without the shell, e.g. in tests, they show in place.
 */
export default function PageActions({ children }: { children: ReactNode }) {
  const slot = useContext(PageActionsContext)

  useEffect(() => {
    if (!slot) return undefined
    slot.setOwn(true)
    return () => slot.setOwn(false)
  }, [slot])

  if (!slot) return children
  return slot.element ? createPortal(children, slot.element) : null
}

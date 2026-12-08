import { type CodenomiBrand } from '../codenomi-ui'

/**
 * Nomi Style's own primary color (the Codenomi design system allows one per plugin).
 * White text on `primary` has a contrast of 5.7:1. The --gs-* tokens in admin.css use the same values.
 */
export const NOMI_BRAND: CodenomiBrand = { darkAccent: '#A78BFA', primary: '#7C3AED' }

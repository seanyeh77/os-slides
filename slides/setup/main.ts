import { defineAppSetup } from '@slidev/types'
import { applyAccent, storedAccent } from '../utils/accent'
import { trackNavDir } from '../utils/nav-dir'

// The viewer's accent (custom-nav-controls.vue), or the default 青 #027874, and the navigation
// direction for the view transitions (<html data-nav-dir>, read by the ::view-transition-* rules).
export default defineAppSetup(({ router }) => {
  if (typeof window !== 'undefined') applyAccent(storedAccent(), true)
  trackNavDir(router)
})

import { defineAppSetup } from '@slidev/types'
import { applyAccent, storedAccent } from '../utils/accent'

export default defineAppSetup(() => {
  if (typeof window !== 'undefined') applyAccent(storedAccent(), true)
})

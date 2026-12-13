import { defineKatexSetup } from '@slidev/types'

// HTML output only, so formula size and baseline match in every browser (no hidden MathML copy).
export default defineKatexSetup(() => ({ output: 'html' }))

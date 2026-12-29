import type { Plugin } from 'vite'
import { defineConfig } from 'vite'
import { buildIndex } from './scripts/slide-index.mjs'

// virtual:slide-index: every slide of every deck (scripts/slide-index.mjs), for the search dialog.
// Built from the source files, so it is current in `slidev` dev mode and in every build.
const ID = 'virtual:slide-index'
function slideIndex(): Plugin {
  let root = ''
  return {
    name: 'slide-index',
    configResolved(c) { root = c.root },
    resolveId(id) { return id === ID ? `\0${ID}` : undefined },
    async load(id) {
      if (id !== `\0${ID}`) return
      const { entries, files } = await buildIndex(root)
      for (const f of files) this.addWatchFile(f)
      return `export default ${JSON.stringify(entries)}`
    },
    handleHotUpdate({ file, server }) {
      if (!file.endsWith('.md')) return
      const mod = server.moduleGraph.getModuleById(`\0${ID}`)
      if (mod) server.moduleGraph.invalidateModule(mod)
    },
  }
}

// SINGLE_FILE=<deck>, set by scripts/finish_deck.py: the whole deck in one HTML file that opens without a server.
export default defineConfig(async () => {
  if (!process.env.SINGLE_FILE) return { plugins: [slideIndex()] }
  const { viteSingleFile } = await import('vite-plugin-singlefile')
  return { plugins: [slideIndex(), viteSingleFile({ removeViteModuleLoader: true })], build: { assetsInlineLimit: 1e8 } }
})

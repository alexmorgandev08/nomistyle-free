// Builds the admin and editor bundles into assets/. Pass --watch to rebuild on change.
// GS_OUT_DIR and GS_OVERLAY_DIR (see vite.config.ts) let an add-on build the app with its own modules.
import { existsSync } from 'node:fs'
import { copyFile, mkdir, readdir, rename, rm } from 'node:fs/promises'
import path from 'node:path'
import { build } from 'vite'

const ROOT = path.resolve(import.meta.dirname, '..')
const watch = process.argv.includes('--watch')
const outDir = path.resolve(ROOT, process.env.GS_OUT_DIR ?? 'assets')

// A one-off build writes to a staging folder and swaps it in at the end. assets/ is never missing or half
// built, so the site keeps working during a build (without admin.js, WordPress shows "Loading Nomi Style…").
// Watch mode rebuilds in place.
const buildDir = watch ? outDir : `${outDir}.building`

process.env.GS_OUT_DIR = buildDir
await rm(buildDir, { force: true, recursive: true })

for (const entry of ['admin', 'editor']) {
  process.env.GS_ENTRY = entry
  await build({
    build: watch ? { minify: false, watch: {} } : {},
    configFile: path.join(ROOT, 'vite.config.ts'),
    root: ROOT,
    mode: watch ? 'development' : 'production'
  })
}

// Archivo ships as separate files so the CSS stays small and the font is cached once.
// Its SIL Open Font License must ship with it.
await mkdir(`${buildDir}/fonts`, { recursive: true })
for (const file of ['archivo-latin.woff2', 'archivo-latin-ext.woff2', 'OFL.txt']) {
  await copyFile(path.join(ROOT, 'frontend/src/shared/fonts', file), `${buildDir}/fonts/${file}`)
}

// The admin's Inter (codenomi-ui/fonts: InterVariable.woff2 and its license), when the files are there.
const codenomiFonts = path.join(ROOT, 'frontend/src/codenomi-ui/fonts')
for (const file of existsSync(codenomiFonts) ? await readdir(codenomiFonts) : []) {
  await copyFile(path.join(codenomiFonts, file), `${buildDir}/fonts/${file}`)
}

if (!watch) {
  const previous = `${outDir}.previous`
  await rm(previous, { force: true, recursive: true })
  if (existsSync(outDir)) await rename(outDir, previous)
  await rename(buildDir, outDir)
  await rm(previous, { force: true, recursive: true })
}

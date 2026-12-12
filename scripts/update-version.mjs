// Sets one version everywhere a plugin declares it, so a release never ships mismatched numbers.
//
//   node scripts/update-version.mjs -v 1.2.3 -p nomistyle            (run in the plugin folder)
//   node scripts/update-version.mjs -v 1.2.3 -p my-addon -d ../addon  (another plugin folder)
//
// Required: <slug>.php (plugin header "Version:") and backend/app/Config.php (const VERSION).
// Updated when present: readme.txt ("Stable tag:") and package.json ("version").
// Stops with an error if a required file or a version line is missing; nothing is written then.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { program } from 'commander'

program
  .name('update-version')
  .description('Set the plugin version in the plugin header, Config.php, readme.txt and package.json.')
  .requiredOption('-v, --version <version>', 'new version, e.g. 1.2.3')
  .requiredOption('-p, --slug <slug>', 'plugin slug: the main file is <slug>.php')
  .option('-d, --dir <dir>', 'plugin folder', '.')
  .parse()

const { version, slug, dir } = program.opts()

if (!/^\d+\.\d+(\.\d+)?$/.test(version)) {
  fail(`"${version}" is not a valid version. Use numbers like 1.2 or 1.2.3.`)
}

const root = path.resolve(dir)

// Each pattern keeps the text around the number (group 1 and 3), so alignment and quotes stay.
const targets = [
  { file: `${slug}.php`, pattern: /^(\s*\*\s*Version:\s*)([^\s]+)(\s*)$/m, required: true },
  { file: 'backend/app/Config.php', pattern: /(const VERSION\s*=\s*')([^']+)(')/, required: true },
  { file: 'readme.txt', pattern: /^(Stable tag:\s*)([^\s]+)(\s*)$/m, required: false },
  { file: 'package.json', pattern: /^(\s*"version":\s*")([^"]+)(")/m, required: false },
]

// Check everything first, so a missing line leaves all files unchanged.
const updates = []
for (const { file, pattern, required } of targets) {
  const filePath = path.join(root, file)
  if (!existsSync(filePath)) {
    if (required) fail(`${file} is missing in ${root}.`)
    continue
  }
  const text = readFileSync(filePath, 'utf8')
  const match = pattern.exec(text)
  if (!match) fail(`${file} has no version line to update.`)
  updates.push({ file, filePath, from: match[2], text: text.replace(pattern, (_, before, _old, after) => before + version + after) })
}

for (const { file, filePath, from, text } of updates) {
  writeFileSync(filePath, text, 'utf8')
  console.log(`✓ ${file}: ${from} → ${version}`)
}

function fail(message) {
  console.error(`✗ ${message}`)
  process.exit(1)
}

import { readFileSync, existsSync } from 'node:fs'

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
const failures = []
const app = read('../src/App.tsx')
const navigation = read('../src/data/navigation.ts')
const gitignore = read('../.gitignore')
const envExample = read('../.env.example')

const requiredRoutes = ['/', '/learning-path', '/courses', '/practice', '/scenario-lab', '/ai-tutor', '/videos', '/interviews', '/career', '/notes']
for (const route of requiredRoutes) {
  if (!app.includes(`path="${route}"`)) failures.push(`Missing application route: ${route}`)
}

// Cloudflare Workers uses the single-page-application asset fallback; a _redirects file would conflict with this deployment.\nfor (const path of ['../public/_headers']) {
  if (!existsSync(new URL(path, import.meta.url))) failures.push(`Missing deployment file: ${path}`)
}

if (!gitignore.includes('.env.*') || !gitignore.includes('!.env.example')) {
  failures.push('Git ignore must exclude .env.* files while allowing only .env.example')
}

if (/^(?:GEMINI_API_KEY|YOUTUBE_API_KEY|VITE_(?:GEMINI|YOUTUBE)_API_KEY)=/m.test(envExample)) {
  failures.push('A provider API key must never be listed as a frontend environment variable')
}

if (!existsSync(new URL('../src/storage.ts', import.meta.url))) {
  failures.push('Guarded browser storage helper is missing')
}

const planned = ['/planner', '/analytics', '/reference', '/settings']
const placeholders = planned.filter((route) => navigation.includes(`path: '${route}'`) && !app.includes(`path="${route}"`))
if (failures.length) {
  console.error('Release checks failed:')
  for (const failure of failures) console.error(`- ${failure}`)
  process.exit(1)
}

console.log('Static release checks passed.')
if (placeholders.length) console.warn(`Manual/product backlog: these navigation routes still use the planned-page fallback: ${placeholders.join(', ')}`)

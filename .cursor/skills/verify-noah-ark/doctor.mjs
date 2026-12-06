import { readFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const skillDir = path.dirname(fileURLToPath(import.meta.url))
const runFile = path.join(skillDir, 'run', 'run.json')

function alive(pid) {
  try {
    process.kill(pid, 0)
    return true
  } catch {
    return false
  }
}

if (!existsSync(runFile)) {
  console.error('no run.json. launch.mjs has not started an instance for this skill.')
  process.exit(1)
}

const run = JSON.parse(readFileSync(runFile, 'utf8'))
if (!alive(run.pid)) {
  console.error(`pid ${run.pid} is not running. the record at ${runFile} is stale.`)
  process.exit(1)
}

const response = await fetch(run.url)
const body = await response.text()
if (response.status !== 200 || !body.includes('id="root"') || !body.includes('現代挪亞方舟')) {
  console.error(`pid ${run.pid} is up but ${run.url} is not the Noah Ark shell (status ${response.status}).`)
  process.exit(1)
}

console.log(`doctor ok pid=${run.pid} url=${run.url} port=${run.port}`)

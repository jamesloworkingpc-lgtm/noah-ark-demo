import { execFileSync } from 'node:child_process'
import { readFileSync, existsSync, rmSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const skillDir = path.dirname(fileURLToPath(import.meta.url))
const runDir = path.join(skillDir, 'run')
const runFile = path.join(runDir, 'run.json')

if (!existsSync(runFile)) {
  console.log('no run.json. nothing to stop.')
  process.exit(0)
}

const run = JSON.parse(readFileSync(runFile, 'utf8'))
if (process.platform === 'win32') {
  try {
    execFileSync('taskkill', ['/PID', String(run.pid), '/T', '/F'], { stdio: 'ignore' })
  } catch {
    // already exited
  }
} else {
  try {
    process.kill(run.pid, 'SIGTERM')
  } catch {
    // already exited
  }
}

rmSync(runDir, { recursive: true, force: true })
console.log(`stopped pid=${run.pid}. artifacts under .cursor/skills/verify-noah-ark/artifacts were left in place.`)

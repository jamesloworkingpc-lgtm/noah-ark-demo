import { spawn } from 'node:child_process'
import { mkdirSync, openSync, writeFileSync, readFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const skillDir = path.dirname(fileURLToPath(import.meta.url))
const repo = path.resolve(skillDir, '../../..')
const runDir = path.join(skillDir, 'run')
const runFile = path.join(runDir, 'run.json')
const logFile = path.join(runDir, 'vite.log')
const port = Number(process.argv[2] || 5199)
const url = `http://127.0.0.1:${port}/`

function alive(pid) {
  try {
    process.kill(pid, 0)
    return true
  } catch {
    return false
  }
}

if (existsSync(runFile)) {
  const prior = JSON.parse(readFileSync(runFile, 'utf8'))
  if (alive(prior.pid)) {
    console.error(`verification instance already running pid=${prior.pid} url=${prior.url}`)
    console.error('drive that instance or run cleanup.mjs first. do not start a second one.')
    process.exit(2)
  }
}

mkdirSync(runDir, { recursive: true })
const logFd = openSync(logFile, 'w')
const viteBin = path.join(repo, 'node_modules/vite/bin/vite.js')
const child = spawn(process.execPath, [viteBin, '--host', '127.0.0.1', '--port', String(port), '--strictPort'], {
  cwd: repo,
  detached: true,
  windowsHide: true,
  stdio: ['ignore', logFd, logFd],
})
child.unref()

const record = { pid: child.pid, port, url, logFile, startedAt: new Date().toISOString() }
writeFileSync(runFile, JSON.stringify(record, null, 2))

const deadline = Date.now() + 20000
let ready = false
while (Date.now() < deadline) {
  if (!alive(child.pid)) break
  try {
    const response = await fetch(url)
    if (response.status === 200) {
      const body = await response.text()
      if (body.includes('id="root"') && body.includes('現代挪亞方舟')) {
        ready = true
        break
      }
    }
  } catch {
    // vite is still binding the port
  }
  await new Promise((resolve) => setTimeout(resolve, 250))
}

if (!ready) {
  console.error(`vite did not become usable at ${url}. see ${logFile}`)
  process.exit(1)
}

console.log(`ready pid=${child.pid} url=${url}`)

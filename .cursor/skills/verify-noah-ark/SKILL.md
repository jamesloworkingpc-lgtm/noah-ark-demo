---
name: verify-noah-ark
description: Drive the 現代挪亞方舟 Vite site in a browser the way a visitor does, on an isolated port, and capture proof of a public page. Use when a change touches routes, forms, the go bag, courses, language switching, or localStorage answers, and the change needs a user-visible check.
---

# Verify 現代挪亞方舟

The public surface is a React SPA. Visitors use a browser. There is no login and no backend. Forms and tool answers persist in `localStorage` on the page origin. English pages live under `/en`. This skill drives one isolated dev server with the Cursor IDE browser. Do not drive `http://localhost:5173` or any server this run did not start.

Run every command from the repo root. Scripts live in `.cursor/skills/verify-noah-ark/`.

## Launch

```
node .cursor/skills/verify-noah-ark/launch.mjs
```

That starts `node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5199 --strictPort` in this repo and waits until `http://127.0.0.1:5199/` returns the shell document (`id="root"` and `現代挪亞方舟`). Ready means that document is served, not merely that a process exists. The app needs no migration or seed data; an empty `localStorage` on this origin is the starting state.

The script writes `.cursor/skills/verify-noah-ark/run/run.json` with `pid`, `port`, and `url`. If that pid is already alive, the script exits 2 and does not start another server. Two drivers on one origin share `localStorage` and will corrupt each other's proof. A second port is a different origin; only use one, the one in `run.json`.

`npm install` is required once if `node_modules/vite/bin/vite.js` is missing. Node 20 or newer matches the README.

## Doctor

Run this before driving, and again whenever the page looks like the wrong app:

```
node .cursor/skills/verify-noah-ark/doctor.mjs
```

It checks that the recorded pid is alive and that the recorded URL still returns the Noah Ark shell. It does not click anything. A doctor failure means do not drive. Launch again only after cleanup.

## Drive

Use the Cursor IDE browser (`cursor-ide-browser`). Read each tool schema before calling it. Drive only the URL in `run.json`.

1. `browser_navigate` to the feature's path on that origin.
2. `browser_lock` with `action` `lock`.
3. `browser_snapshot` and use the snapshot's accessible names. Prefer role and name over coordinates.
4. `browser_fill` and `browser_click` for typing and buttons. `browser_select_option` for `<select>`.
5. After a mutation, reload the same URL and snapshot again so the proof is not a single transient screen.
6. `browser_take_screenshot` for the visual proof.
7. `browser_cdp` method `Runtime.evaluate` with `returnByValue: true` to read `localStorage.getItem` for the key the feature names. Use this only as the second view of a value the page already stored. Do not write product state through it except the cleanup step below.
8. `browser_lock` with `action` `unlock` when the browser work for this run is finished.

The feature map is `.cursor/skills/verify-noah-ark/features/`. Read `features/README.md`, then the file for the feature you are proving. A proof of one entry point does not cover the others the map lists.

## Evidence

Write proof under `.cursor/skills/verify-noah-ark/artifacts/<feature-id>/`. Keep the action and the resulting state: the snapshot text after the action, a screenshot that shows the page, and for a stored answer the `localStorage` JSON read back after reload. Name the feature id and the entry point in a `notes.txt` beside those files.

Exercise the real control a visitor uses. Do not call `buildBagList`, set React state, or seed `localStorage` to fake a completed form. There is no network backend; the side effect to verify is the `localStorage` key and the sentence the page shows from it. `window.print` opens the browser print dialog and is not a completed proof.

## Cleanup

After capturing evidence, clear only the keys this run wrote, from the page:

```
localStorage.removeItem('<key>')
```

via `Runtime.evaluate` on the verification origin. Then stop the server this run started:

```
node .cursor/skills/verify-noah-ark/cleanup.mjs
```

That kills the pid in `run.json` (on Windows, `taskkill /PID <pid> /T /F`) and deletes the `run/` directory. It does not kill a process by name and it does not delete `artifacts/`. After cleanup, confirm the artifact files are still on disk and that `doctor.mjs` reports no instance.

If a drive fails halfway, run cleanup before the next launch so the port and origin are not left occupied.

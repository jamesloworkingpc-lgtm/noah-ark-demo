# Household team

A visitor names a shared plan, the people taking part, and who handles four tasks. The summary under the form repeats those names and they remain after reload.

## Sub-features

- `family-open` shows empty fields and `尚未指派` for each task.
- `family-assign` copies the plan name, members, and water task into the summary.
- `family-reload` reads the same values back from `noah-ark-family`.

## How to get to it (user POV)

- Open `/family`.
- Open the header group `準備`, then `家庭團隊`.
- Open `/en/family` for English labels.

## Driving it with the Cursor browser

Preconditions:

- `doctor.mjs` reports the isolated origin.
- `localStorage` on that origin has no `noah-ark-family` key.

- **Open the form.** Go to `/family`. The heading is `住戶分工`. Textboxes `共享計劃名稱`, `參與成員（用逗號分隔）`, and `食水與食物` are empty. The summary shows `（待填）` and `尚未指派`.
- **Assign.** Put `驗證計劃` in `共享計劃名稱`, `甲、乙` in `參與成員（用逗號分隔）`, and `甲` in `食水與食物`. The summary heading is `驗證計劃`, the members line contains `甲、乙`, and the water line contains `食水與食物：甲`.
- **Confirm the stored answer.** Reload `/family`. The same three strings are in the fields and in the summary. `localStorage.getItem('noah-ark-family')` includes `"planName":"驗證計劃"`, `"members":"甲、乙"`, and `"water":"甲"`.
- **Proof.** Save the reloaded snapshot to `artifacts/family/summary.aria.txt`, a screenshot to `artifacts/family/summary.png`, and the stored JSON plus the path `/family` to `artifacts/family/notes.txt`.

## Gotchas

- Medicine, document copies, and pet stay `尚未指派` when left empty. That is the empty state, not a dropped field.
- The summary updates as the visitor types. Reload is still required, because the summary can be on screen before the stored JSON is read back.
- Clear `noah-ark-family` during cleanup. Leave the artifact files.

# Go bag

A visitor picks a place, a household size, and who needs extra packing. The page lists three days of supplies, including a drinking-water line, and keeps the choices after reload.

## Sub-features

- `bag-open` shows the Hong Kong list for 3 people when nothing is stored.
- `bag-people` changes the water line to 9 litres for 1 person.
- `bag-infant` adds the infant formula line and keeps it after reload.

## How to get to it (user POV)

- Open `/bag`.
- Open the header group `準備`, then `逃生包`.
- Open `/en/bag` for the English labels.

## Driving it with the Cursor browser

Preconditions:

- `doctor.mjs` reports the isolated origin.
- `localStorage` on that origin has no `noah-ark-bag` key.

- **Open the list.** Go to `/bag`. The heading is `逃生包清單`. The place combobox `國家或地區` is `香港`. The people combobox `家庭人數（計算食水與食物）` is `3`. The water row shows `約 27 公升`.
- **Set one person.** Choose `1` in `家庭人數（計算食水與食物）`. The water row shows `約 9 公升`.
- **Add an infant.** Check `嬰幼兒`. A row contains `配方奶或副食品、清潔食水與奶瓶`.
- **Confirm the stored answer.** Reload `/bag`. The people combobox is still `1`, `嬰幼兒` is still checked, and both rows are still present. `localStorage.getItem('noah-ark-bag')` includes `"people":1` and `"infant":true`.
- **Proof.** Save the reloaded snapshot to `artifacts/go-bag/list.aria.txt`, a screenshot to `artifacts/go-bag/list.png`, and the stored JSON plus the path `/bag` to `artifacts/go-bag/notes.txt`.

## Gotchas

- The people control only offers 1 through 8. A household of 12 is outside this screen. Do not type into the combobox.
- A stored place id the list does not contain is shown as 香港. If the screen opens on 香港 while the stored JSON still has another id, reload once and read the JSON again before calling the rewrite a failure.
- The water quantity on this screen is the proof of the visitor path. The exhaustive quantity check is `verify-bag-list`, not a substitute for this screen.
- Clear `noah-ark-bag` during cleanup. Leave the artifact files.

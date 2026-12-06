# 現代挪亞方舟 verification map

This directory is the maintained source for verifying visitor-facing behavior. Read this index, then use the matching feature file.

## Baseline preconditions

- Launch with `node .cursor/skills/verify-noah-ark/launch.mjs` so the app is at `http://127.0.0.1:5199/`.
- Run `node .cursor/skills/verify-noah-ark/doctor.mjs` and require `doctor ok` for that pid and URL.
- Start from an empty `localStorage` on that origin. Do not reuse a visitor's open tab on port 5173.
- Drive only the instance this run started.

## Driving conventions

- Start every recipe from the baseline unless its preconditions say otherwise.
- Prefer ARIA roles and accessible names over CSS selectors or pixel coordinates.
- If the header shows a button named `選單`, open it before choosing `學習`, `準備`, or `關於`. Those groups are not buttons while the menu is collapsed.
- Treat labels, button names, and paths in the feature file as literal.
- Use the Cursor IDE browser tools named in the skill.
- Reload after a save and read the `localStorage` key back. The confirmation sentence alone is not the stored value.
- Do not delete `artifacts/` during cleanup.

## Proof and skip reporting

- Capture the visitor action and the resulting state, not only the final screen.
- UI proof is an accessibility snapshot plus a screenshot.
- Stored-answer proof is the JSON from `localStorage` after reload, next to the sentence the page renders from it.
- Record the feature id and the entry point in `artifacts/<feature-id>/notes.txt`.
- If an entry point cannot be reached, report the attempted path and the unmet precondition. Do not mark it verified through a different path.

## Feature entry contract

Each feature file has an H1, one opening paragraph, then exactly these H2 sections in order: `Sub-features`, `How to get to it (user POV)`, `Driving it with the Cursor browser`, `Gotchas`.

## Features

- [Contact enquiry](./contact.md) covers the personal enquiry form, the received sentence, and `noah-ark-contact`.
- [Go bag](./go-bag.md) covers place, household size, infant packing, and `noah-ark-bag`.
- [Language](./language.md) covers Traditional Chinese and English, and languages that do not navigate.
- [Courses and workshops](./courses.md) covers the four one-day courses and the two workshops.
- [Household team](./family.md) covers the shared plan, four tasks, and `noah-ark-family`.

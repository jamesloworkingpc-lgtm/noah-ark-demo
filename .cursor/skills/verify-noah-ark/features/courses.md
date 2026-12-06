# Courses and workshops

A visitor opens four one-day courses and compares two workshops. Each course and workshop has its own page.

## Sub-features

- `learn-four` lists 地震, 颱風／洪水, 火災, and 工業事故 with a fee of HK$480.
- `learn-open` opens one course page from its card.
- `workshop-two` lists 野外求生體驗 and 社區防災工坊.
- `workshop-open` opens one workshop from `查看這門工作坊`.

## How to get to it (user POV)

- Open `/learn`.
- Open the header group `學習`, then `課程`.
- Open `/courses`.
- Open the header group `學習`, then `工作坊`.
- Open `/en/learn` or `/en/courses` for English.

## Driving it with the Cursor browser

Preconditions:

- `doctor.mjs` reports the isolated origin.

- **Four courses.** Go to `/learn`. The heading is `四門一日課程`. The page has links `地震`, `颱風／洪水`, `火災`, and `工業事故`. Each card shows `學費 HK$480`.
- **Open a course.** Choose `地震`. The address is `/learn/earthquake` and the page heading contains `地震`.
- **Two workshops.** Go to `/courses`. The heading is `兩門工作坊`. Headings `野外求生體驗` and `社區防災工坊` are both visible, with links named `查看這門工作坊`.
- **Open a workshop.** Choose the `查看這門工作坊` link in the `野外求生體驗` section. The address is `/courses/wilderness`.
- **Proof.** Save the `/learn` snapshot to `artifacts/courses/learn.aria.txt` and a screenshot to `artifacts/courses/learn.png`. Record the path `/learn` and that `/courses/wilderness` was the workshop entry point in `artifacts/courses/notes.txt`.

## Gotchas

- 山火, 極端高溫, and 大型意外 are not on `/learn`. Finding them absent is the current page, not a missing render.
- `/learn` and `/courses` are different lists. A pass on one does not cover the other.
- Quiz scores appear on a course card only after that lesson's quiz has been stored in `noah-ark-resilience`. An empty origin has no score line.

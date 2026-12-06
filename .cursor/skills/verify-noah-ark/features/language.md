# Language

A visitor reads the site in Traditional Chinese, or in English under `/en`. The header language control lists other names that do not open a page.

## Sub-features

- `lang-zh` serves Traditional Chinese at `/` with document language `zh-Hant`.
- `lang-en` opens English at `/en` from the language menu and keeps the same section when switched from a deeper page.
- `lang-unavailable` shows `简体中文` in the menu and does not navigate.

## How to get to it (user POV)

- Open `/`.
- Choose the header button `語言`, then the link `English`.
- On an English page, choose `Language`, then `繁體中文`.
- Type a path that already contains `/en`, such as `/en/learn`.

## Driving it with the Cursor browser

Preconditions:

- `doctor.mjs` reports the isolated origin.
- Start at `/` on that origin.

- **Chinese home.** Go to `/`. The document title is `現代挪亞方舟`. `document.documentElement.lang` is `zh-Hant`. The header button's accessible name is `語言`.
- **Switch to English.** Choose `語言`, then the link `English`. The address ends in `/en`. The document title is `Modern Noah’s Ark`. `document.documentElement.lang` is `en`.
- **Switch back on a section.** Go to `/learn`, choose `語言`, then `English`. The address is `/en/learn` and the heading is `Four one-day courses`.
- **Unavailable language.** Choose `Language` on that English page. `简体中文` is visible and is not a link. The address stays `/en/learn`.
- **Proof.** Save the English courses snapshot to `artifacts/language/en-learn.aria.txt` and a screenshot to `artifacts/language/en-learn.png`. Record the path `/en/learn` in `artifacts/language/notes.txt`.

## Gotchas

- The flag button has the accessible name `語言` or `Language`. The flag image is not the name.
- `English` and `繁體中文` are the only entries that navigate. Treating a visible language name as a working locale reports a pass for a page the visitor cannot open.
- The apostrophe in `Modern Noah’s Ark` is the typographic character `’`.

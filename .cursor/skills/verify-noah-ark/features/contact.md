# Contact enquiry

A visitor sends a name, email, and message. The page replaces the form with a sentence that the enquiry was received, and that sentence is still there after a reload.

## Sub-features

- `contact-open` shows an empty form from the contact path and from the header.
- `contact-send` stores the trimmed name and shows the received sentence.
- `contact-reload` shows the same sentence after a fresh load, from `noah-ark-contact`.

## How to get to it (user POV)

- Open `/contact`.
- Open the header group `關於`, then `聯絡我們`.
- Open `/en/contact`, or switch the open contact page to English and use `Send`.

## Driving it with the Cursor browser

Preconditions:

- `doctor.mjs` reports the isolated origin.
- `localStorage` on that origin has no `noah-ark-contact` key.

- **Open the form.** Go to `/contact`. The heading is `工作日內回覆`. Textboxes `姓名`, `電郵`, and `訊息` are empty. The button is `送出`.
- **Fill the form.** Put `驗證甲` in `姓名`, `verify-contact@example.com` in `電郵`, and `請回覆這則驗證。` in `訊息`.
- **Send.** Choose `送出`. A status reads `我們已收到 驗證甲 的查詢。` The form is gone.
- **Confirm the stored answer.** Reload `/contact`. The same status is visible. `localStorage.getItem('noah-ark-contact')` is `{"done":true,"name":"驗證甲"}`.
- **Proof.** Save the reloaded snapshot to `artifacts/contact/status.aria.txt`, a screenshot to `artifacts/contact/status.png`, and the stored JSON plus the path `/contact` to `artifacts/contact/notes.txt`.

## Gotchas

- The received sentence inserts the trimmed name between `我們已收到` and `的查詢。`. Assert the name that was stored, not a draft that still contains spaces.
- Email and message are required by the form and are not written to `localStorage`. A status with the right name and a missing `noah-ark-contact` value is a failed proof.
- English copy is `We have received 驗證甲’s enquiry.` on `/en/contact`. Do not treat the Chinese sentence as proof of the English entry point.
- Clear `noah-ark-contact` during cleanup. Leave the artifact files.

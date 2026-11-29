# Quote requests → Google Sheet

1. Open the sheet → **Extensions → Apps Script**, replace the code with:

```js
const SECRET = "CHANGE_ME"; // same value as SECRET in .env

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.secret !== SECRET) return out({ ok: false });
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Date", "Name", "Organization", "Email", "Phone", "Products", "Count", "Message"]);
  }
  sheet.appendRow([new Date(), d.name, d.organization, d.email, "'" + d.phone, d.products, d.count, d.message]);
  return out({ ok: true });
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
```

2. **Deploy → New deployment → Web app**; Execute as: **Me**, Who has access: **Anyone**. Copy the `/exec` URL.
3. Add to `.env` or `.env.local` and restart `next dev`:

```
SHEET=https://script.google.com/macros/s/XXXX/exec
SECRET=CHANGE_ME
```

`GOOGLE_SHEET_WEBHOOK_URL` and `GOOGLE_SHEET_SECRET` are still read as fallbacks when `SHEET` / `SECRET` are not set.

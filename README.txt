SRI RAMANJANEYA PG MANAGER - PREMIUM V18 (OFFLINE PWA)
=======================================================
Built directly from your V16 file. Your data lives in this browser's LocalStorage under the SAME keys as V16
(srpg_data_v1, srpg_pin_v1, ...). V18 only adds fields/lists; nothing is reset or replaced.

IMPORTANT - READ FIRST
- The app's data is stored ONLY in the browser on each device. Browser address (origin) decides which data you see.
  V16 opened from a local file (file://) and V18 on an https:// address are DIFFERENT storage areas.
  To move data: in V16 click "Download Backup", then in V18 (Reports & Backup) click "Restore Backup".
  Do this BEFORE you start entering anything new in V18.
- Installation/offline needs the app hosted on HTTPS (or http://localhost). A file opened via file:// cannot be installed
  and has no service worker, so it will not work offline as a PWA. (It still works as a normal page.)
- The first visit must be ONLINE so the app files can be cached. After that it opens and saves offline.

FILES IN THIS ZIP
index.html, manifest.webmanifest, service-worker.js, icons/icon-192.png, icons/icon-512.png,
icons/icon-512-maskable.png, README.txt  (keep them together, in the same folder structure)

1. EXTRACT
   Right-click the ZIP -> Extract All (Windows) / use Files app (Android). You get a folder with the files above.

2. HOST FREE ON HTTPS (pick one)
   A) Netlify Drop: go to app.netlify.com/drop, drag the EXTRACTED FOLDER onto the page. You get an https://....netlify.app address.
   B) Cloudflare Pages: Workers & Pages -> Create -> Pages -> Upload assets -> upload the folder.
   C) GitHub Pages: create a public repository, upload all files (keep the icons folder), Settings -> Pages -> deploy from main branch.
   Always open the same address on every device. Changing the address later means a different, empty data area
   (restore a backup to move).

3. INSTALL ON ANDROID (Chrome)
   Open your https address -> wait for it to load -> menu (three dots) -> "Install app" / "Add to Home screen".
   Or tap the "Install App" button in the app header.

4. INSTALL ON WINDOWS (Chrome or Edge)
   Open the address -> click the install icon at the right end of the address bar (or menu -> Install Sri Ramanjaneya PG Manager).
   Or use the "Install App" button in the header. The button disappears once installed.

5. USING OFFLINE
   Open the app once online. Afterwards you can open it with no internet and add tenants, payments and expenses;
   everything saves on the device. WhatsApp links need internet to open.

6. BACKUPS AND RESTORE
   Reports & Backup -> Download Backup (JSON). Keep copies on a pen drive / phone / email to yourself.
   Restore Backup -> choose the .json file -> check the counts shown -> confirm. The app first saves a safety copy of
   current data (Settings -> "Undo Last Restore"). V16 backup files restore in V18.
   Clearing browser data / site data DELETES the records on that device - always keep a downloaded backup.

7. UPDATES
   When a new version is hosted, a bar says "A new version is ready". Tap "Update now" (it waits if a form is open).
   Updates replace app files only; your records are not touched.

WHAT V18 ADDS TO V16
- PWA: manifest, service worker, install button + manual instructions, offline cache, safe update prompt.
- Activity Log tab: tenant added/edited (with before values), payment added, expense added/edited, deletions.
- Delete payment / edit + delete expense with confirmation; deleted copies kept in "Deletion history".
- Expenses: payment mode (Cash/UPI/Bank), Maintenance category, category totals.
- Dashboard: Monthly Profit label, pending-rent dues and recent payments lists.

HONEST LIMITS (not done in this build)
- Not tested in a real browser or on Android/Windows devices by the builder: only JavaScript syntax and manifest checks were run.
  Please test using the checklist: install, go offline, add a payment, close/reopen, backup, restore.
- Not added: separate "Other income" entries, daily/yearly/vacant-bed report pages and Excel files (CSV and Print/PDF from V16 remain),
  payment EDITING (V16 has none; delete + re-enter, history kept), vacating/advance-expiry reminders, bottom navigation bar
  (V16's slide-out menu is kept), optional PIN (V16's PIN is still required and stored as plain text, as in V16).
- Security deposits remain tracked in the separate Advance Ledger and are not counted in profit (as in V16).

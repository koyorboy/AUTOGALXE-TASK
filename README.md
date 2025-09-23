# 🚀 Galxe Auto Task Clicker

Userscript untuk **otomatis klik task belum selesai di [Galxe](https://app.galxe.com/)**.  
Script ini dibuat menggunakan **Tampermonkey** dan berjalan langsung di browser.

---

## ✨ Fitur
- Klik otomatis semua task yang belum diverifikasi (Like, Retweet, Join, Follow, dll).
- Otomatis refresh status setelah klik task.
- Deteksi **CAPTCHA** (akan berhenti jika muncul).
- Panel kontrol Start/Stop langsung di halaman Galxe.
- Auto close popup konfirmasi saat berpindah halaman.

---

## 📦 Instalasi

1. **Install Tampermonkey** extension di browser:
   - [Chrome Web Store](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
   - [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/tampermonkey/)
   - Edge / Opera juga tersedia.

2. Klik icon Tampermonkey → **Create a new script...**

3. Copy-paste kode berikut ke editor Tampermonkey:

   ```js
   // ==UserScript==
   // @name         Galxe Auto Task Clicker
   // @namespace    http://tampermonkey.net/
   // @version      1.2
   // @description  Otomatis klik task belum selesai di Galxe
   // @match        https://app.galxe.com/*
   // @grant        none
   // @run-at       document-idle
   // ==/UserScript==
   (function () {
     'use strict';
     // ... (isi script kamu di sini)
   })();

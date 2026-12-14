# Privacy Policy for Filo Desktop

*Updated: December 14, 2026*  
*Hosted URL: `https://pr4xh4r.github.io/filo-desktop-public/privacy-policy.html`*

## 1. Overview
Filo Desktop ("the App") is a client-side application on Linux, macOS, Windows, and mobile companion devices:
- **No app backend servers:** We do not run servers that store your data or account information.
- **No access to your files:** Encryption and key generation happen locally on your device.
- **No ads or tracking SDKs:** The app does not include ad networks or usage analytics.

Your files stay on your device and in your own private Telegram channel.

---

## 2. Data We Do Not Collect
- We do **not** collect your name, email address, or phone number.
- We do **not** collect file names, folder names, file contents, or file types.
- We do **not** collect advertising IDs, location history, or click tracking.

---

## 3. Login, Encryption, and Pairing

### 3.1 Connecting to Telegram
When you sign in, Filo connects directly from your device to Telegram's servers using Telegram's MTProto library (TDLib) or the official Telegram Bot API.
Your phone number, login codes, 2FA password, or Bot Token go directly to Telegram FZ-LLC and never pass through any developer server.

### 3.2 Client-Side Encryption & Key Storage
Before uploading files to an encrypted folder (`filo enc`):
1. Files and folder metadata are encrypted on your device with **AES-256-GCM**.
2. Your encryption key is derived locally from your passphrase using **Argon2id**.
3. Telegram receives only encrypted data for encrypted folders and cannot read their contents. Files saved in optional Viewable folders (`filo view`) are uploaded as normal Telegram media so they can play inside Telegram.
4. Your wrapped master key is stored only in your system credential store (Windows Credential Manager / DPAPI, macOS Login Keychain, Linux Secret Service via `libsecret`, or iOS Keychain / Android Keystore on mobile). Non-sensitive UI settings such as theme preference are saved locally in `filo_local_prefs.json`.

### 3.3 Offline QR Pairing
On Filo Desktop, device pairing reads user-selected QR code images (`.png` / `.jpg`) or pasted pairing tokens locally on your computer without camera permissions or external network calls.

---

## 4. Network Connections
Filo makes network requests only to:
- **Telegram (Telegram FZ-LLC):** Used solely as your chosen storage backend and governed by Telegram's Privacy Policy and Terms of Service. **Filo is an independent app and is not affiliated with, sponsored by, or endorsed by Telegram FZ-LLC.**
- **GitHub (`raw.githubusercontent.com` / `api.github.com` / `github.com`):** Non-store builds may check a static `broadcast.json` file or release list in `pr4xh4r/filo-desktop-public` for release notices (store builds compiled with `STORE_BUILD=true` disable external update checks). GitHub/Fastly CDN logs standard HTTP request metadata (IP address and User-Agent) under GitHub's Privacy Statement. No account details or file data are sent.

---

## 5. Exporting and Deleting Data
- **Export:** Use **Export Everything** in Settings to save a decrypted ZIP archive of your files or export an encrypted `.filobackup` index file.
- **Delete:** Use **Delete All My Data** in Settings to erase messages from your Telegram storage channel and wipe local databases, cached files, and saved keys from your device.

---

## 6. Children's Privacy
Filo does not knowingly collect personal information from children under 13 (or the minimum digital consent age in your region).

---

## 7. Contact
Questions about this Privacy Policy or Filo Desktop can be submitted via the [Support page](https://pr4xh4r.github.io/filo-desktop-public/support.html) or at `https://github.com/pr4xh4r/filo-desktop-public`.

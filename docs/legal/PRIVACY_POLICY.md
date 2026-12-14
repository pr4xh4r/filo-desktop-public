# Privacy Policy for Filo Desktop

*Last Updated: December 14, 2026*  
*Canonical Hosted URL: `https://pr4xh4r.github.io/filo-desktop-public/privacy-policy.html`*

## 1. Introduction & Core Principle
Filo Desktop ("we", "our", or "the App") is committed to user privacy across desktop (Linux, macOS, Windows) and companion mobile platforms. Our foundational architecture is **zero-knowledge and client-side**:
- **We do not operate application backend servers.**
- **We do not store your files, encryption keys, or vault metadata.**
- **We do not embed advertising SDKs or third-party behavioral analytics.**

Everything you store in your Filo space remains exclusively on your personal device and in your own private Telegram channel.

---

## 2. Information We Do NOT Collect
- We do **not** collect or store your name, email address, or phone number on developer-operated servers.
- We do **not** collect your file names, folder names, file contents, or MIME types.
- We do **not** collect advertising IDs, precise location data, or usage/click telemetry.

---

## 3. How Authentication, Encryption, and Pairing Work

### 3.1 Telegram Authentication & Storage
When you authenticate within Filo, the connection is established directly between your device and Telegram's official servers using Telegram's MTProto protocol (TDLib) or the official Telegram Bot API.
Your phone number, verification codes, two-factor authentication (2FA) passwords, or Bot Tokens are transmitted directly between your device and Telegram FZ-LLC and are never received, recorded, or intercepted by the developers of Filo.

### 3.2 On-Device Encryption & Secure Key Storage
Before any file or metadata in an encrypted space (`filo enc`) is uploaded to your Telegram account:
1. It is encrypted directly on your device using **AES-256-GCM**.
2. The encryption key is derived on-device from your secret passphrase using **Argon2id**.
3. Telegram only receives authenticated ciphertext for encrypted spaces. Telegram cannot view the contents or encrypted metadata of those files. (Files placed in optional Viewable spaces `filo view` are stored as standard Telegram media for direct Telegram playback.)
4. Your wrapped master key and derived credentials are saved exclusively in your operating system's secure storage (Windows Credential Manager / DPAPI, macOS Login Keychain, Linux Secret Service via `libsecret` / GNOME Keyring / KWallet, or iOS Keychain / Android Keystore on mobile sibling clients). Non-sensitive UI preferences such as theme mode are stored locally on disk (`filo_local_prefs.json`).

### 3.3 Offline QR Code Pairing
On Filo Desktop, cross-device pairing decodes user-selected QR code images (`.png` / `.jpg`) or manually pasted pairing tokens completely offline inside a local isolate without requesting camera access or contacting any external server.

---

## 4. Third-Party Services & Network Requests
Filo communicates over the network only with:
- **Telegram (Telegram FZ-LLC)**: Used solely as a user-directed authentication and storage backend. Your use of Telegram is governed by Telegram's own Privacy Policy and Terms of Service. **Filo is an independent software application and is NOT affiliated with, authorized by, sponsored by, or endorsed by Telegram FZ-LLC.**
- **GitHub (`raw.githubusercontent.com` / `api.github.com` / `github.com`)**: Non-store builds of Filo may fetch a static public announcement manifest (`broadcast.json`) or check GitHub Releases metadata from `pr4xh4r/filo-desktop-public` to display release or service notices (in store builds compiled with `STORE_BUILD=true`, external app-update download prompts are suppressed). When this HTTPS request is made, GitHub/Fastly CDN processes standard HTTP transport metadata (such as your IP address and User-Agent) under GitHub's Privacy Statement. No personal vault data, credentials, or file metadata are included in this request.

Filo does not embed advertising trackers or third-party behavioral analytics SDKs.

---

## 5. Data Deletion and Portability (GDPR & CCPA Compliance)
You retain total control over your data:
- **Export All Data**: The app provides an **Export Everything** tool to decrypt and package your stored files into a standard ZIP archive, plus off-Telegram encrypted `.filobackup` catalog export.
- **Delete All Data**: The app provides a **Delete All My Data** feature that permanently erases remote messages in your Telegram vault channel and wipes local databases, decrypted session caches, and OS secure storage credentials.

---

## 6. Children's Privacy
Filo does not knowingly collect or solicit data from children under the age of 13 (or the applicable age of digital consent in your jurisdiction).

---

## 7. Contact
For questions regarding this Privacy Policy or Filo Desktop, please visit our [Support Page](https://pr4xh4r.github.io/filo-desktop-public/support.html) or public distribution repository at `https://github.com/pr4xh4r/filo-desktop-public`.

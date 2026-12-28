title: How Vaultix Protects Your Passwords | Security & Privacy
description: What Vaultix encrypts, where the key is kept, how backups are protected and what the app can't protect you from, in plain words with the technical detail.
h1: How Vaultix protects your vault, and where its limits are
lede: A password app asks for a lot of trust. This page tells you what it does, what it doesn't and what is up to you.
keyword: is Vaultix secure
updated: 2026-12-28

## The short version

- Your vault is stored on your phone. We don't run a server that receives or stores it.
- Passwords, usernames, notes, two-factor keys, cards, IDs, documents and private media are encrypted with AES-256-GCM.
- It opens with your fingerprint, face or screen lock.
- We can't open your vault, and we can't recover it. Backups are up to you.

## What is encrypted, and what isn't

| Encrypted | Kept readable in the app's private storage |
|---|---|
| Usernames, passwords and login notes | Names of logins, website addresses, categories |
| Text of secure notes | Note titles and folders |
| Two-factor setup keys | Service and account names for codes |
| All card, ID, bank and Wi-Fi details | The type and title of each card |
| Document files, photos and videos | File names, sizes and dates |

The readable labels let search and lists work quickly. Android keeps each app's private storage away from other apps, but these labels don't have the extra encryption layer. Keep secrets out of titles.

## The encryption

Vaultix uses AES with a 256-bit key in GCM mode, a widely used standard described by [NIST](https://csrc.nist.gov/pubs/sp/800/38/d/final). Every item gets a fresh random 96-bit nonce, so two identical passwords look different once encrypted. A 128-bit authentication tag lets the app detect and reject data that has been changed.

## The key

A random 256-bit key is made on your phone when you create the vault. It is kept in encrypted app storage that is protected by the [Android Keystore](https://developer.android.com/privacy-and-security/keystore), and it is removed from the app's memory when the vault locks. There is no master password, so the key doesn't depend on something you chose.

:::note
The fingerprint or screen lock check is made by Android, and Vaultix loads the key after it succeeds. That means your phone's own lock is part of your vault's security. Use a long PIN or a password, not a simple pattern.
:::

## Everyday protections

- **Auto-lock.** The vault locks as soon as you leave the app. You can change this to 1 or 5 minutes.
- **Hidden values.** Revealing or copying a username, password or card detail needs your fingerprint or screen lock.
- **Clipboard clearing.** Copied secrets are cleared after 30 seconds by default. You can choose 15 or 60.
- **Screenshot blocking.** Screenshots, screen recording and the recent-apps preview are blocked by default.

## Backups

A Google Drive backup is encrypted on your phone before upload. It includes the vault's key, because a new phone needs it to read your data. So the backup is only as strong as its passphrase.

- **If you set a passphrase,** the file is protected by a key made from it. Use at least five random words.
- **If you leave it empty,** Vaultix makes a passphrase from your Google account email. Someone who got hold of the file and knew your email address could be able to open it. Please set your own.

Document files, private photos and videos aren't in backups. See [what a backup includes](~features/backup-and-import/).

## The leak check

It is off until you turn it on. Your phone sends the first 5 characters of a password's SHA-1 hash to Have I Been Pwned's [Pwned Passwords](https://haveibeenpwned.com/Passwords) service and does the matching itself. The password and its full hash stay on your phone.

## What we collect

We don't have accounts, and the app has no analytics or crash reporting that sends your activity to us. The free plan shows ads through Google AdMob, which processes device and advertising data. Pro doesn't start the ad service. Voice commands use your phone's speech service, which may process audio online. The [privacy policy](~privacy-policy.html) lists every case.

## What Vaultix can't protect you from

- **A compromised phone.** Malware with deep access, or a rooted phone, can defeat protections in any app.
- **Someone who knows your screen lock.** They may be able to open Vaultix.
- **Fake websites.** If you type or paste a password into a scam page, encryption doesn't help.
- **A lost phone with no backup.** Nobody can bring that vault back.
- **Files you export.** A CSV export is plain text.

## Claims we don't make

Vaultix has not had an independent security audit, and it has no security certification. We don't call it "zero-knowledge" or "unhackable". If that changes, we'll link to the evidence here.

## Report a security problem

Email [appdev.varun@gmail.com](mailto:appdev.varun@gmail.com?subject=Vaultix%20security%20report) with the steps to reproduce it. Please don't include real passwords, and give us a chance to fix the problem before you publish it.

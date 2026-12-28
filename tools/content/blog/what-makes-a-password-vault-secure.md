title: What Makes a Password Vault Secure? A Clear Guide
description: Past the "AES-256" badge: how vault keys are made, why the number of rounds matters, what happens on a server breach and seven questions to ask any app.
h1: What makes a password vault secure?
lede: Nearly every app says "AES-256". That tells you very little. The interesting part is the key.
card: Why the key matters more than the cipher, and seven questions to ask any app.
category: choosing
tags: encryption, AES-256, security
keyword: secure password vault
coverAlt: Rows of encrypted hexadecimal text with an AES-256-GCM label
related: how-to-choose-a-password-manager, what-is-a-password-manager, password-manager-vs-browser
features: offline-password-manager, backup-and-import
published: 2026-12-28
updated: 2026-12-28

"Bank-level encryption" is a slogan. AES-256 is a real standard, but almost every password manager uses it or something equally good. Comparing vaults by cipher is like comparing safes by the colour of the steel. Ask how the key is made, where it's kept and who can use it.

## The cipher: necessary, not decisive

AES scrambles data with a key. With a 256-bit key, trying every possibility isn't realistic. The *mode* matters as well. A mode such as GCM also adds a tag that shows whether the data has been changed. [1]

You can watch this happen in the demo on [our home page](~#sealed). Encrypt the same word twice and the result is different each time, because a fresh random number is mixed in.

## The key: where vaults differ

**Key from a master password.** The app runs your password through a slow calculation many times to make the key. Slow is good, because it slows down guessing too. OWASP currently recommends 600,000 rounds for one common method, PBKDF2 with SHA-256. [2] Newer methods such as Argon2id also use a lot of memory to make guessing costly.

Even so, no calculation can rescue "football1".

**Key held by the device.** The app makes a truly random key and lets the phone's secure hardware or system protect it. There's nothing to guess. But access now depends on the phone's screen lock, and you need a plan for moving the key to a new phone.

## Where the vault lives

If a company stores your encrypted vault, assume that it may be stolen one day. The question is what a thief could do with it. If the key never reached the company and your master password is strong, the answer is "not much". If the password is weak, a thief can guess for as long as they like.

If the vault stays on your device, there's no central store to steal. In exchange, a lost phone and a missing backup mean a lost vault.

## The parts people forget

- **What isn't encrypted.** Some vaults leave website addresses or titles readable. That can reveal where you have accounts.
- **The backup.** A strong vault with a weakly protected backup is a weak vault.
- **When it locks.** An app that stays open for an hour is open to whoever picks up the phone.
- **The clipboard.** Copied passwords should clear themselves.

## Seven questions to ask any app

1. Where is my vault stored, and who holds the key?
2. How is the key made? If from a password, which method and how many rounds?
3. What is left unencrypted?
4. How are backups protected?
5. How do I get back in if I lose my phone?
6. Has anyone independent reviewed it? Can I read the report?
7. Can I export my data and leave?

A trustworthy company answers all seven without a sales call.

## Our own answers

It's only fair. Vaultix keeps the vault on your phone with a random 256-bit key protected by the Android Keystore. Titles and website addresses aren't encrypted. Drive backups are only as strong as the passphrase you set, and the automatic one is weak. There has been no independent audit so far. You can export your logins at any time. The [security page](~security/) has the full version.

:::sources
NIST SP 800-38D: Galois/Counter Mode (GCM) | https://csrc.nist.gov/pubs/sp/800/38/d/final
OWASP: Password Storage Cheat Sheet | https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html

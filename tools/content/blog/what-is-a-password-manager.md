title: What Is a Password Manager and How Does It Work?
description: A password manager remembers your logins in an encrypted vault so each one can be different. See how it works, what can go wrong and how to start.
h1: What is a password manager and how does it work?
lede: It's an app that remembers your passwords so that each one can be long, random and different. Here's what happens inside.
card: What the vault is, what unlocks it and what happens when you sign in.
category: basics
tags: password manager, encryption, beginners
keyword: what is a password manager
coverAlt: A list of hidden passwords for email, bank, shopping and streaming, opened with one unlock
related: why-use-a-password-manager, what-makes-a-password-vault-secure, how-to-choose-a-password-manager
features: password-manager, autofill
published: 2026-12-28
updated: 2026-12-28

A password manager is an app that stores your logins in an encrypted file, usually called a vault. You unlock the vault with one thing, such as a master password or your fingerprint, and it gives you the right password for each website.

The point isn't only convenience. Once you don't have to remember passwords, they no longer have to be memorable. Each can be a long string of random characters that you've never used anywhere else.

## What happens when you sign in

1. You open a sign-in page and tap the username box.
2. The manager recognises the website or app and suggests the login you saved for it.
3. You unlock the vault.
4. It decrypts that login and fills it in, or copies it for you to paste.

When you join a new site, it works the other way round. The manager generates a password, you sign up with it and the manager saves it. You may never see the password at all.

## What the vault looks like from outside

Encryption turns your passwords into data that is meaningless without a key. If someone copies the vault file but not the key, they get noise.

So the important question is where the key comes from. There are two common designs:

- **From a master password.** The app calculates the key from something only you know. A weak master password makes a weak key.
- **From the device.** The app creates a random key and lets the phone's secure storage guard it. The phone's screen lock or fingerprint then decides who gets in.

Many managers combine both. Vaultix uses the second design, which is why it has no master password.

## Three kinds of password manager

| Type | Where the vault lives | Good for | Watch out for |
|---|---|---|---|
| Cloud-based | On the company's servers, encrypted, and synced to your devices | People who use several devices | You depend on the company's service and your account security |
| Local or offline | On one device | People who want no online account | You must make your own backups |
| Built into a browser | In your browser or its account | A quick start at no cost | Often tied to one browser or company |

All three beat reusing one password. CISA, the US cyber security agency, says that a manager is one of the easiest ways to protect your accounts, and that some free ones are already in your web browser. [1]

## Isn't it risky to put everything in one place?

It does concentrate the risk, so the vault deserves better protection than any single account. But compare it with the usual alternative: one password, slightly varied, on fifty websites. Every one of those sites is then a place where your password can leak.

With a manager, you defend one strong thing with care. With reuse, you rely on the weakest website you ever signed up to.

The risks that remain are real:

- Malware on your device could read what you unlock.
- You could be tricked into pasting a password on a fake page.
- You could lose access, if you forget the master password or lose the only device without a backup.

Good habits help with all three. Keep your phone updated, use [two-step sign-in](~blog/how-to-protect-your-accounts/) and make a backup.

## How to start without a lost weekend

1. Pick a manager. Our [checklist for choosing one](~blog/how-to-choose-a-password-manager/) takes ten minutes.
2. Import the passwords your browser already saved.
3. Change your email password to a new, generated one. It can reset the others, so it comes first.
4. Do the same for your bank and any shop that has your card.
5. Leave the rest. Replace each one the next time you sign in there.
6. Set up a backup and test that you can restore it.

You don't have to fix a hundred accounts today. The first five give you most of the benefit.

:::sources
CISA: Use Strong Passwords | https://www.cisa.gov/secure-our-world/use-strong-passwords

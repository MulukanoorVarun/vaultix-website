name: Two-factor authenticator
icon: timer
title: 2FA Authenticator App with Password Manager | Vaultix
description: Scan a QR code and get 6-digit two-factor codes in Vaultix, next to the login they protect. Codes work offline and setup keys are encrypted on your phone.
h1: Two-factor codes next to the logins they protect
lede: Scan the QR code a website shows you and Vaultix makes the 6-digit codes, even with no signal.
card: Scan a QR code and get 6-digit codes, linked to the right login.
keyword: authenticator app with password manager
shot: authenticator
shotAlt: The Vaultix authenticator with 6-digit codes and countdown rings
facts: Free plan = 5 accounts; Pro = Unlimited; Works offline = Yes; Included in Drive backup = Yes
related: password-manager, security-center, backup-and-import
updated: 2026-12-28

## How it works

When you turn on two-factor sign-in, the website shows a QR code. It contains a secret key. Vaultix scans the key, encrypts it and uses it with your phone's clock to make a new code, usually every 30 seconds. This is the open TOTP standard, so it works with most services that support an authenticator app.

1. Open the security settings of your account and choose "authenticator app".
2. In Vaultix, open the authenticator and scan the QR code, or type the setup key.
3. Enter the 6-digit code on the website to finish.
4. Save the recovery codes the website gives you in a [secure note](~features/secure-notes/).

## Link a code to a login

Link the code to a saved login and you'll see both on one screen. When [autofill](~features/autofill/) fills a login that has a linked code, Vaultix also copies the code so that you can paste it next.

## Should codes and passwords live in the same app?

It is a fair question. Keeping both together is convenient, and it still protects you when a website leaks your password or someone guesses it. But anyone who gets into your vault gets both. For your most important accounts, such as your main email, you may prefer a separate authenticator or a hardware key.

## Questions

? Will my codes work without internet?
Yes. The code comes from the saved key and the time. If codes are rejected, check that your phone sets its time automatically.

? What happens to my codes if I change phones?
They are included in a Google Drive backup. Restore it on the new phone and test one code before you wipe the old one.

? Can I move codes from Google Authenticator?
Vaultix reads standard setup QR codes. The safest route is to set up two-factor again on each website and scan the new code.

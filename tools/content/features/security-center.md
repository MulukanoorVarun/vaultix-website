name: Security Center
icon: radar
title: Password Health & Leak Check | Vaultix Security Center
description: Find weak, reused, old and leaked passwords in your vault. The optional leak check compares them with known breaches without sending your passwords.
h1: See which passwords to fix first
lede: One score, four kinds of problem and a direct route to each login that needs work.
card: Find weak, reused, old and leaked passwords, and fix the worst first.
keyword: check weak and reused passwords
shot: home
shotAlt: Vaultix home screen with a vault health score of 83 and counts of strong, weak and reused passwords
facts: Free plan = Included; Weak and reused checks = On your phone; Leak check = Off until you turn it on; Data source = Have I Been Pwned
related: password-generator, password-manager, authenticator
updated: 2026-12-28

## What it looks for

| Problem | What it means |
|---|---|
| Weak | Short or simple enough to guess |
| Reused | The same password on more than one login |
| Old | The login hasn't been updated for over a year |
| Leaked | Found in public breach data, if you turn on the leak check |

Weak and leaked passwords lower your score the most. Age counts least, because an old password that is strong and unique is usually fine.

## How the leak check protects your password

1. Your phone turns the password into a SHA-1 hash, a 40-character code.
2. It sends only the first 5 characters to Pwned Passwords, a service run by Have I Been Pwned.
3. The service returns every leaked hash that starts the same way, mixed with decoys.
4. Your phone looks for a match in that list.

The service never receives the password or the full hash. The check is off until you turn it on.

## What to fix first

Start with your email, because it can reset almost everything else. Then banking and shopping accounts that hold a card. Then anything marked leaked, then reused. Our guide to [managing many passwords](~blog/managing-multiple-passwords/) has a plan you can do in short sessions.

## Questions

? If a password isn't found, is it safe?
Not necessarily. It means it isn't in that collection of breaches. A short password can still be guessed.

? Should I change old passwords regularly?
Only if they are weak, reused or may have leaked. Current NIST guidance tells services not to force regular changes without a reason.

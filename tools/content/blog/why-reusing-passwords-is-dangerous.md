title: Why Reusing Passwords Is Dangerous (and How to Stop)
description: One leaked password can open every account that shares it. See how credential stuffing works, whether small changes help and which passwords to fix first.
h1: Why reusing passwords is dangerous
lede: The risk isn't that someone guesses your password. It's that a website you forgot about gives it away.
card: How one old account can open the others, and the order to fix them in.
category: accounts
tags: password reuse, credential stuffing, data breaches
keyword: why is reusing passwords dangerous
coverAlt: One reused password with red lines leading to email, bank, shop and work accounts
related: managing-multiple-passwords, how-to-create-strong-passwords, how-to-protect-your-accounts
features: security-center, password-generator
published: 2026-12-28
updated: 2026-12-28

Imagine you joined a small forum in 2016. You used your normal email and your normal password. You posted twice and forgot about it.

Last month, the forum's database was stolen. Nobody told you, because nobody runs the forum any more. Your email and password are now in a list, and a program is trying that pair on every popular shop, streaming service and email provider.

## The attack has a name

It's called credential stuffing. OWASP, a well-known software security foundation, describes it as the automated use of stolen username and password pairs on website login forms. [1] It works for one reason: many people use the same pair in several places.

Notice what the attacker *doesn't* need. They don't break any encryption. They don't target you. They don't care how clever the password is. A 20-character masterpiece is useless once it's on the list.

## "But I change it a little each time"

Adding "fb" for Facebook or "1" for the bank feels like a system. It's also a system that anyone can see through after one leak. If the leaked password is `Monsoon!amazon`, the one for your email isn't hard to imagine. Programs try such variations automatically.

## "Those accounts don't matter"

Some don't. But an unimportant account often holds something that helps with an important one: your address, your date of birth, the last digits of a card, or a private message. And if it shares a password with your email, it matters a great deal.

## Why email comes first

Think about what happens when you click "Forgot password?". The link goes to your email. Whoever controls your inbox can reset almost everything else, then delete the evidence. Give your email a password that exists nowhere else, and [turn on two-step sign-in](~blog/how-to-protect-your-accounts/).

## Find out if a password has leaked

The Pwned Passwords service from Have I Been Pwned lets you check a password against real breach data. It uses a careful method: only the first five characters of a scrambled version, called a hash, leave your device. [2] Vaultix's [Security Center](~features/security-center/) can use the same service for the logins in your vault, if you turn it on.

If a password shows up there, treat it as public. It doesn't matter whether the leak was yours or someone else's who chose the same one.

## Stop reusing, in this order

1. **Email.** Every address you use for sign-ups.
2. **Money.** Bank, payment apps, tax.
3. **Shops with a saved card.**
4. **Social media and messaging.** Attackers use these to trick your friends.
5. **Work.** Never share a password between work and home.
6. **Everything else,** as you happen to sign in.

Do the first three groups in one sitting. For most people, that's fewer than ten accounts.

## If you can't fix them all today

Turn on two-step sign-in for the first two groups now. A stolen password alone then won't be enough. After that, change one reused password each time you sign in somewhere. Our guide to [managing many passwords](~blog/managing-multiple-passwords/) turns this into a routine.

:::sources
OWASP: Credential stuffing | https://owasp.org/www-community/attacks/Credential_stuffing
Have I Been Pwned: Pwned Passwords | https://haveibeenpwned.com/Passwords

name: Backup and import
icon: swap
title: Import Passwords & Back Up Your Vault | Vaultix
description: Import passwords from Chrome, Bitwarden, LastPass or 1Password, and back up your Vaultix vault to your own Google Drive. See what a backup includes.
h1: Bring your passwords in, and keep a way back
lede: Move from another app in a few minutes, then set up a backup before you rely on it.
card: Import from browsers and other managers. Back up to your own Google Drive.
keyword: import passwords from Chrome
shot: import
shotAlt: The Vaultix import screen listing supported browsers and password managers
facts: Free plan = Included; Import from = 8 apps or any CSV; Backup goes to = Your Google Drive; Documents and photos = Not in backups
related: offline-password-manager, password-manager, security-center
updated: 2026-12-28

## Import from another app

1. In your browser or old manager, export passwords as a CSV file.
2. In Vaultix, open **Settings > Import passwords** and choose the file.
3. Check the preview. Duplicates are marked, and you choose what to keep.
4. Delete the CSV file, and empty the bin. It is plain text that anyone can read.

Vaultix recognises files from Chrome, Edge, Firefox, Bitwarden, LastPass, 1Password, Dashlane and KeePass. Other CSV files usually work if they have a header row.

## Back up to your Google Drive

Sign in with Google and Vaultix saves one encrypted file in a hidden app folder in your own Drive. It asks only for access to that folder, not to your other files.

| In the backup | Not in the backup |
|---|---|
| Logins and categories | Document files (only the list is saved) |
| Two-factor codes | Private photos and videos |
| Secure notes | |
| Cards and IDs | |

:::warn
**Set your own backup passphrase.** If you leave it empty, Vaultix makes one from your Google account email, which protects the file far less. Choose at least five random words, and keep them somewhere other than this phone. We can't recover a forgotten passphrase.
:::

## Restore on a new phone

Install Vaultix, sign in to the same Google account, enter your passphrase and restore. The backup **replaces** what is already in Vaultix on that phone. Check a few logins and one two-factor code before you erase the old phone.

## Leaving Vaultix

You can export your logins to a CSV file that Chrome and most managers can import. It needs your fingerprint or screen lock, and the file isn't encrypted, so delete it as soon as you've used it.

## Questions

? Are backups automatic?
No. A backup is made when you tap **Back Up to Google Drive Now**. Do it after any change you would hate to lose.

? Can Google read my backup?
The file is encrypted before it leaves your phone. With your own strong passphrase, Google can't practically read it. With the automatic passphrase, the protection is much weaker, because it is based on your email address.

// The home page. Text that describes the app must match what the app does.
export const homeMeta = {
  title: 'Vaultix: Password Manager That Stays on Your Phone',
  description: 'Vaultix is a password manager that keeps your vault on your Android phone. Logins, 2FA codes, cards and documents, encrypted. No account needed.',
  updated: '2026-12-28',
};
const local = ['Passwords, usernames and notes', 'Two-factor keys', 'Cards, IDs and bank details', 'Documents, photos and videos', 'Your fingerprint, which Android never shares with us'];
const online = [
  ['Ads', 'Device data to Google AdMob', 'Free plan'],
  ['Drive backup', 'An encrypted file to your own Google Drive', 'If you use it'],
  ['Leak check', '5 characters of a password’s hash', 'If you turn it on'],
  ['Voice commands', 'Speech to your phone’s speech service', 'If you use it'],
  ['Purchases and updates', 'Handled by Google Play', 'When needed'],
];
export const homeHtml = ({ r, c, ICON, shot, cta, dial, features, blogCards, sealed, live }) => `
<section class="hero night">
<div class="container hero-grid">
<div class="hero-copy">
<h1>The password manager that stays on your phone</h1>
<p class="lede">Vaultix keeps your logins, two-factor codes, cards and documents in one encrypted vault. It opens with your fingerprint, and there’s no account to create.</p>
<div class="actions">${cta(`${c}-hero`)}<a class="btn btn-line" href="${r}security/">See how it protects you</a></div>
<p class="fine">${live ? 'Free on Google Play' : 'Free plan and optional Pro'}. For Android 7.0 and newer.</p>
</div>
<div class="hero-art">${dial()}
<div class="phones">${shot(r, 'authenticator', 'Vaultix authenticator showing two-factor codes with countdown rings', 'eager', '(max-width: 640px) 40vw, 250px', 'phone back')}${shot(r, 'home', 'Vaultix home screen with a vault health score, quick actions and two-factor codes', 'eager', '(max-width: 640px) 56vw, 300px', 'phone front', true)}</div></div>
</div>
</section>

<section class="section" id="sealed">
<div class="container seal">
<div>
<h2>Watch a password get sealed</h2>
<p>This is the same kind of encryption that Vaultix uses, AES-256-GCM, running in your browser right now. Type something made up. Nothing you type leaves this page.</p>
<label class="field"><span>Made-up password</span><input id="seal-in" type="text" value="${sealed.text}" maxlength="40" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
<button class="btn btn-soft" id="seal-again" type="button" hidden>${ICON.refresh} Seal it again</button>
</div>
<div class="seal-out" id="seal-out" aria-live="off">
<div><h3>Nonce</h3><code data-part="nonce">${sealed.nonce}</code><p>A fresh random number each time, so the same password never looks the same twice.</p></div>
<div><h3>Tag</h3><code data-part="tag">${sealed.tag}</code><p>Shows whether anyone has changed the data.</p></div>
<div class="is-text"><h3>Your password, encrypted</h3><code data-part="text">${sealed.data}</code><p>Useless without the key, which Vaultix keeps on your phone.</p></div>
</div>
</div>
</section>

<section class="section" id="features">
<div class="container">
<h2 class="wide-title">One place for the things you’d hate to lose</h2>
<div class="rows">
<article class="feature-row"><div class="row-copy"><h3>Sign in without remembering anything</h3><p>Save as many logins as you like. Tap a sign-in box, unlock with your fingerprint and Vaultix fills in the right one, in apps and in browsers.</p><p class="links"><a href="${r}features/password-manager/">Password manager</a><a href="${r}features/autofill/">Autofill</a></p></div><div class="row-art">${shot(r, 'vault', 'A saved login in Vaultix with its hidden password and two-factor code')}</div></article>
<article class="feature-row flip"><div class="row-copy"><h3>Know which passwords to fix first</h3><p>The Security Center finds weak, reused and old passwords. Turn on the leak check to compare them with known breaches, without sending the passwords themselves.</p><p class="links"><a href="${r}features/security-center/">Security Center</a><a href="${r}password-generator/">Free password generator</a></p></div><div class="row-art">${shot(r, 'home', 'Vault health score of 83 with counts of strong, weak and reused passwords')}</div></article>
<article class="feature-row"><div class="row-copy"><h3>Papers and IDs, minus the paper</h3><p>Encrypt PDFs and scans, and keep card, passport, PAN and Aadhaar details where you can find them. Each one opens only after you unlock.</p><p class="links"><a href="${r}features/document-vault/">Document vault</a><a href="${r}features/digital-wallet/">Card and ID wallet</a></p></div><div class="row-art">${shot(r, 'documents', 'Encrypted documents in Vaultix sorted by category')}</div></article>
</div>
<h3 class="also">Also in Vaultix</h3>
<ul class="index">${features.map((f) => `<li><a href="${r}${f.path}">${ICON[f.icon]}<span><strong>${f.name}</strong>${f.card}</span></a></li>`).join('')}</ul>
</div>
</section>

<section class="section night" id="security">
<div class="container">
<h2 class="wide-title">What stays on your phone, and what doesn’t</h2>
<p class="lede">“Offline” should mean something. Here is every reason Vaultix goes online.</p>
<div class="ledger">
<div class="stays"><h3>Stays on your phone</h3><ul>${local.map((x) => `<li>${x}</li>`).join('')}</ul><p>If you make a Drive backup, an encrypted copy of some items goes to your own Google Drive.</p></div>
<div class="goes"><h3>Uses the internet</h3><dl>${online.map(([a, b, d]) => `<div><dt>${a}</dt><dd>${b}<span>${d}</span></dd></div>`).join('')}</dl></div>
</div>
<p class="links"><a href="${r}security/">Read how the security works, including its limits</a></p>
</div>
</section>

<section class="section">
<div class="container fit">
<div><h2>Is Vaultix right for you?</h2><p>We’d rather you picked the right app than ours.</p><p class="links"><a href="${r}blog/how-to-choose-a-password-manager/">How to choose a password manager</a></p></div>
<div class="fit-yes"><h3>A good fit if you</h3><ul><li>do most things on one Android phone</li><li>don’t want another online account</li><li>want codes, cards and documents next to your passwords</li><li>will set up a backup</li></ul></div>
<div class="fit-no"><h3>Look elsewhere if you</h3><ul><li>need the same passwords on a computer</li><li>use an iPhone</li><li>share logins with a team</li><li>need an app with an independent audit</li></ul></div>
</div>
</section>

<section class="section tint" id="plans">
<div class="container">
<h2 class="wide-title">Unlimited passwords, free</h2>
<div class="table-wrap" tabindex="0" role="group" aria-label="Plans, scroll sideways if needed"><table class="plans"><thead><tr><th scope="col">What you get</th><th scope="col">Free</th><th scope="col">Pro</th></tr></thead><tbody>
${[['Passwords, autofill and generator', 'Unlimited', 'Unlimited'], ['Import, export and Drive backup', 'Included', 'Included'], ['Two-factor codes', '5', 'Unlimited'], ['Secure notes', '10', 'Unlimited'], ['Documents', '25', 'Unlimited'], ['Cards and IDs', '5', 'Unlimited'], ['Private photos and videos', '30', 'Unlimited'], ['Ads', 'Yes', 'None']].map(([a, b, d]) => `<tr><th scope="row">${a}</th><td>${b}</td><td>${d}</td></tr>`).join('')}
</tbody></table></div>
<p class="fine">Pro is a monthly or yearly subscription through Google Play, which shows the price for your country. If you stop, everything you saved stays available.</p>
</div>
</section>

<section class="section">
<div class="container"><h2 class="wide-title">Learn the basics</h2><div class="posts">${blogCards}</div><p class="links"><a href="${r}blog/">All articles</a></p></div>
</section>

<section class="section" id="faq">
<div class="container faq-split"><div><h2>Before you trust it with your passwords</h2><p class="links"><a href="${r}faq/">All questions</a></p></div><div class="faq-list">
<details><summary>What happens if I lose my phone?</summary><p>You need a backup. Install Vaultix on a new phone, sign in to the same Google account and restore with your passphrase. Without a backup, nobody can recover the vault, including us.</p></details>
<details><summary>Can you see my passwords?</summary><p>No. Your vault isn’t sent to us, so there’s nothing for us to look at, reset or hand over.</p></details>
<details><summary>Is everything backed up?</summary><p>Not everything. Logins, codes, notes, cards and IDs are. Document files, private photos and videos aren’t, so keep another copy of those. <a href="${r}features/backup-and-import/">See the full list</a>.</p></details>
<details><summary>Can I bring my passwords from Chrome?</summary><p>Yes. Export them as a CSV file and import it in Settings. Bitwarden, LastPass, 1Password and others work too. Delete the file afterwards.</p></details>
</div></div>
</section>`;

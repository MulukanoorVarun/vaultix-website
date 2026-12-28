// Site settings. After changing anything here, run: node tools/build.mjs
export default {
  // Must end with a slash. Change it if the site moves to its own domain.
  siteUrl: 'https://mulukanoorvarun.github.io/vaultix-website/',
  appName: 'Vaultix: Password Manager',
  playPackage: 'com.vaultix.password.docs.vault',

  // The public Google Play page returned "not found" on 28 December 2026.
  // Set this to true once it opens: every download button then goes to Google Play.
  playStoreLive: false,

  email: 'appdev.varun@gmail.com',

  // Search Console > Settings > Ownership verification > HTML tag: only the code inside content="...".
  googleSiteVerification: '',
  bingSiteVerification: '',

  // Google Analytics 4 measurement ID, such as G-XXXXXXXXXX. Empty means no analytics at all.
  // When set, visitors are asked first and nothing loads unless they accept.
  ga4MeasurementId: '',
};

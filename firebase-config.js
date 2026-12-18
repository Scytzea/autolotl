// Autolotl team saving settings.
//
// 1. Paste your Firebase web app config below
//    (Firebase console → Project settings → General → Your apps → Web app → "SDK setup and configuration" → Config).
// 2. "owner" is the Google account that manages team codes. It must match the email in firestore.rules.
//
// Leave apiKey empty and the app still works, but routes and robots only save in each person's browser.
// These values are not secret: Firebase web configs are meant to be public. The security comes from firestore.rules.

window.AUTOLOTL_FIREBASE = {
  owner: "omer.kamran001@gmail.com",
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  }
};

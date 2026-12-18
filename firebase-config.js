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
    apiKey: "AIzaSyC9n4OWp31iBtbqFAtZH6j1k6djSja22J0",
    authDomain: "autolotl.firebaseapp.com",
    projectId: "autolotl",
    storageBucket: "autolotl.firebasestorage.app",
    messagingSenderId: "924616709046",
    appId: "1:924616709046:web:819c6f19923bd987d0e717"
  }
};

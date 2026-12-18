# Autolotl

Route planner, simulator and PROS + LemLib code generator for VEX V5 (15442X and sister teams).

The whole app is `index.html`. Team saving uses a free Firebase project:
people sign in with Google, and each team's routes and robots are locked with that team's join code.

Without Firebase set up, everything still works, but routes and robots only save in each person's browser.

---

## 1. Put it on GitHub Pages (about 5 minutes)

1. Make a GitHub account if you don't have one, then click **New repository**. Name it `autolotl`, make it **Public**, and create it.
2. Click **uploading an existing file** and drag in all of these files: `index.html`, `firebase-config.js`, `firestore.rules`, `README.md`. Click **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, pick **Deploy from a branch**, branch **main**, folder **/ (root)**, and click **Save**.
4. Wait a minute, then refresh that page. Your link shows at the top: `https://YOUR-USERNAME.github.io/autolotl/`.

At this point the app works, but nothing is shared between people yet.

## 2. Turn on team saving with Firebase (about 10 minutes, free)

1. Go to <https://console.firebase.google.com>, sign in, and click **Create a project**. Name it `autolotl`. You can turn Google Analytics off.
2. **Sign-in:** in the left menu open **Build → Authentication → Get started**. Under *Sign-in method*, choose **Google**, turn it on, pick your support email, and **Save**.
   Then open the **Settings** tab → **Authorized domains** → **Add domain** → type `YOUR-USERNAME.github.io` → **Add**.
3. **Database:** open **Build → Firestore Database → Create database**. Pick a location near you (for example `us-west2`), choose **Start in production mode**, and create it.
   Open the **Rules** tab, delete what's there, paste everything from `firestore.rules`, and click **Publish**.
4. **Connect the app:** click the gear ⚙ next to *Project Overview* → **Project settings**. Under *Your apps*, click the **</>** (Web) button, name it `autolotl`, and click **Register app** (skip Firebase Hosting).
   It shows a `firebaseConfig` with `apiKey`, `authDomain` and so on. Copy those six values into `firebase-config.js`.
5. On GitHub, open `firebase-config.js`, click the ✏️ pencil, paste the values in, and **Commit changes**. Give GitHub Pages a minute to update.

> The Firebase config is not a secret. It's meant to be in the page. What protects the data is `firestore.rules` plus each team's join code.

## 3. First run

1. Open your GitHub Pages link and click **Sign in** (top right) with the owner Google account (`omer.kamran001@gmail.com`, set in both `firebase-config.js` and `firestore.rules`).
2. Go to **Saved routes**. At the bottom you'll see **Team access** (only the owner sees it). Add your teams and give each one a join code. Use 8 or more characters that are hard to guess.
3. Give each team its code. When people open the app, they sign in with Google, pick their team, and type the code. They only see their own team's routes and robots.

## Moving routes over from the Claude version

The Claude version's team library doesn't copy over by itself. For each route: open it in the Claude version, **Copy code**, then in the GitHub version paste it into **Import code** and click **Save to team**. Robot profiles: create them again from your code files.

## Good to know

- **Changing a team's code** (owner only) re-locks that team's saved routes with the new code. Everyone on that team has to type the new code.
- **Anyone signed in can delete items**, because Firebase can't check a team code. The data stays unreadable to other teams, but share the link only with people you trust.
- **Free limits:** Firebase's free plan allows 50,000 reads and 20,000 writes a day, which is far more than 4 robotics teams will use.
- **Updating the app:** upload a new `index.html` to the repo. Don't overwrite your filled-in `firebase-config.js`.     

# Big Brains

A browser-based math practice app for third through sixth graders. Choose a grade, topic, and number of problems, then check answers for sparkles and encouragement or reveal the answer key. Fifth grade includes decimal addition; sixth grade adds fraction division, decimal multiplication, and expressions.

Run a local web server from this folder, for example:

```powershell
npx serve .
```

Open the address printed by the server in a browser. To run the math generation tests, use `npm test` with Node.js installed.

## Deploy to GitHub Pages

1. In the GitHub repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
2. Commit and push the project to the `main` branch. The Pages workflow runs the tests and publishes the app; subsequent pushes to `main` redeploy it.
3. Check the **Actions** tab for deployment progress and the site URL. The workflow can also be started manually from the Actions tab.

The workflow publishes only the app files, and their relative paths work for both a repository site and a user site. The site is publicly accessible when published.

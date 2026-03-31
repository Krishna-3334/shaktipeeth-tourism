ShaktiPeeth Darshan — Static site

This repository contains a static HTML/CSS/JS site showcasing the 51 Shaktipeeths.

Quick deploy to GitHub Pages

1) Create a new GitHub repository (via web UI) or use an existing one.

2) Locally (in this project folder) run:

```bash
# initialize git (if not already initialized)
git init

git add .
git commit -m "Initial commit — ShaktiPeeth Darshan"

git branch -M main
# replace <your-username> and <repo> below with your GitHub repo URL
# choose either SSH or HTTPS remote URL
# SSH example:
git remote add origin git@github.com:<your-username>/<repo>.git
# or HTTPS example:
# git remote add origin https://github.com/<your-username>/<repo>.git

git push -u origin main
```

3) After pushing, GitHub Actions (workflow in `.github/workflows/deploy.yml`) will automatically run and publish the site to the `gh-pages` branch using the repository's `GITHUB_TOKEN`.

4) Open your repository on GitHub -> Settings -> Pages. If required, set the Source to `gh-pages` branch and root (`/`). The site should be live at `https://<your-username>.github.io/<repo>/` within a few minutes.

Notes & tips
- If GitHub Pages doesn't show immediately, check the Actions tab for the deploy workflow logs (it will show any errors). 
- If some external image hosts block hotlinking, images may not appear; consider adding a local `assets/images/placeholder.jpg` fallback and update code to use it.
- To use a custom domain, add a `CNAME` file containing the domain root and configure DNS.

If you want, I can:
- Add a local placeholder image and update the code to fall back to it when external images fail.
- Initialize a git repo and (optionally) attempt to push — but I won't add a remote or push without your credentials.


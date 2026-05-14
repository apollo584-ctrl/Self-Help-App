# GitHub + Netlify Auto-Deploy Guide

This guide is for the next step after the first manual Netlify upload.

Manual upload works, but it means you rebuild and upload `dist/` every time you change Bloom. GitHub + Netlify auto-deploy changes that workflow:

```text
Change Bloom locally -> commit to GitHub -> Netlify rebuilds automatically
```

## What Changed In The Project

This project now includes:

```text
netlify.toml
```

That file tells Netlify:

```toml
[build]
  command = "npm run web:export"
  publish = "dist"
```

Plain English:

- Netlify should run `npm run web:export`.
- The finished hosted site will be in `dist/`.

It also includes route fallback:

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

That keeps refreshes and direct links from breaking.

## One-Time GitHub Setup

Your local GitHub CLI is not logged in yet. You can use either the website or the CLI.

### Easiest Path: GitHub Website

1. Go to:

```text
https://github.com/new
```

2. Create a new repository.

Suggested repository name:

```text
bloom
```

3. Keep it private or public, whichever you prefer.

4. Do not add a README, `.gitignore`, or license on GitHub if it asks. This local project already has files.

5. After GitHub creates the empty repo, it will show commands for pushing an existing repository.

Use the commands that look like this, replacing `YOUR_USERNAME` with your GitHub username:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/bloom.git
git push -u origin main
```

### CLI Path

If you want to use the GitHub CLI:

```powershell
gh auth login
```

Then create and push the repo:

```powershell
gh repo create bloom --private --source . --remote origin --push
```

Use `--public` instead of `--private` if you want it public.

## Connect Netlify To GitHub

After the repo is on GitHub:

1. Open your Netlify project dashboard.
2. Go to site settings or deploy settings.
3. Look for an option like:

```text
Link repository
Connect to Git provider
Continuous deployment
```

4. Choose GitHub.
5. Pick the `bloom` repository.
6. Netlify should detect `netlify.toml`.

If Netlify asks manually:

```text
Build command: npm run web:export
Publish directory: dist
```

7. Save and deploy.

## Daily Workflow After This

When you change Bloom:

```powershell
git status
git add .
git commit -m "Describe the change"
git push
```

Netlify will notice the push and rebuild the public site.

## What Not To Commit

Do not commit:

```text
dist/
node_modules/
bloom-netlify-dist.zip
```

Those are generated or local-only files.

The important source/config files are committed instead, and Netlify generates `dist/` itself.

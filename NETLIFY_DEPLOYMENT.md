# Bloom Netlify Deployment Guide

This guide explains what this project is, what the hosted web build does, and how to put Bloom on Netlify Free.

If you are already on Netlify and just need the short upload steps, use:

```text
NETLIFY_UPLOAD_CHECKLIST.md
```

## The Plain-English Picture

Right now, when Bloom runs at:

```text
http://localhost:8092
```

that means your own computer is serving the app. `localhost` means "this machine." Other people on the internet cannot use that address.

To make Bloom public, we create a production web build. That build is a folder named:

```text
dist/
```

Think of `dist/` as the boxed-up version of the app. It contains the files a hosting service can serve to the public:

```text
dist/
  index.html
  _redirects
  _expo/
  assets/
  metadata.json
```

Netlify hosts those files and gives you a real public URL.

## What Bloom Is

Bloom is an Expo + React Native web app. The app source lives in folders like:

```text
app/
components/
constants/
store/
utils/
```

Do not upload those source folders manually to Netlify for the beginner deploy path.

For manual Netlify deploys, upload the production output:

```text
dist/
```

## Build The Hosted Web Version

From the project root, run:

```powershell
use-cases\04-hosted-web-build\build-hosted-web.bat
```

That script does four things:

1. Checks that dependencies are installed.
2. Runs TypeScript checks.
3. Runs Jest tests.
4. Exports the production web app into `dist/`.

If it succeeds, you should see:

```text
Build complete.
Upload the contents of the dist folder to Netlify.
```

## Preview Before Uploading

Before putting the app online, preview the exact production files:

```powershell
use-cases\04-hosted-web-build\preview-hosted-web.bat
```

Then open:

```text
http://localhost:4173
```

This is different from `localhost:8092`.

- `8092` is the Expo development server.
- `4173` is the production preview of the exported `dist/` folder.

Use the preview to make sure the app loads and buttons work before deploying.

## Deploy To Netlify Free

1. Go to Netlify:

```text
https://www.netlify.com/
```

2. Sign in or create a free account.

3. In the Netlify dashboard, create a new site using manual deploy.

Netlify's docs call this creating a deploy. Their manual deploy flow lets you upload a folder or deploy manually from your computer.

Official docs:

```text
https://docs.netlify.com/site-deploys/create-deploys/
```

4. Upload the `dist/` folder contents.

Make sure these files/folders are included together:

```text
index.html
_redirects
_expo/
assets/
metadata.json
```

5. Netlify will give you a public URL.

It may look something like:

```text
https://some-generated-name.netlify.app
```

That is your hosted Bloom web app.

## Why `_redirects` Matters

Bloom is a single-page app. That means the browser loads `index.html`, and Bloom handles the internal app screens.

This file:

```text
public/_redirects
```

contains:

```text
/*    /index.html   200
```

When you export the app, Expo copies it into:

```text
dist/_redirects
```

That tells Netlify: if someone opens a route directly, send them back through `index.html` so Bloom can handle the screen.

Without this, refreshing certain app routes can cause a Netlify 404 page.

## Updating The Live Site Later

When you make app changes:

1. Run the build script again:

```powershell
use-cases\04-hosted-web-build\build-hosted-web.bat
```

2. Preview again:

```powershell
use-cases\04-hosted-web-build\preview-hosted-web.bat
```

3. Upload the new `dist/` output to the same Netlify site.

Manual deploy means you rebuild and upload each time.

Later, we can connect GitHub so Netlify rebuilds automatically after every push.

The GitHub auto-deploy setup is covered in:

```text
GITHUB_NETLIFY_AUTODEPLOY.md
```

## What Not To Do

Do not upload the whole project folder.

Do not upload:

```text
node_modules/
app/
components/
store/
utils/
```

Those are source/development files. Netlify only needs the finished web build in `dist/`.

## Common Problems

### I do not see a `dist/` folder

Run:

```powershell
use-cases\04-hosted-web-build\build-hosted-web.bat
```

The `dist/` folder is created by the export step.

### Netlify shows a blank page

Check that you uploaded the contents of `dist/`, including `_expo/` and `assets/`.

If `index.html` is uploaded without its asset folders, the page can load blank.

### Refreshing a page gives a 404

Check that `_redirects` exists in the deployed files.

It should be:

```text
dist/_redirects
```

### The production preview works but Netlify does not

Re-upload the full `dist/` output. Do not hand-pick files.

## Official References

- Expo web publishing:

```text
https://docs.expo.dev/guides/publishing-websites/
```

- Netlify deploy docs:

```text
https://docs.netlify.com/site-deploys/create-deploys/
```

- Netlify CLI deploy docs, useful later:

```text
https://cli.netlify.com/commands/deploy/
```

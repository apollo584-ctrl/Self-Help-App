# Hosted Web Build: Netlify Free

This folder is for turning Bloom into a real hosted web app, instead of something that only runs on `localhost`.

For the full beginner deployment walkthrough, see the root guide:

```text
NETLIFY_DEPLOYMENT.md
```

Plain English: `localhost:8092` means "my own computer is serving the app." A hosted web build means the app is exported into static files in `dist/`, then uploaded to a service like Netlify so anyone with the URL can open it.

## First-Time Requirements

Install Node.js LTS on the machine that builds the app.

Then from the project root, or by double-clicking the batch file in this folder, run:

```powershell
use-cases\04-hosted-web-build\build-hosted-web.bat
```

That script checks dependencies, runs TypeScript, runs Jest, and exports the web app into:

```text
dist/
```

## Preview Before Uploading

After the build succeeds, run:

```powershell
use-cases\04-hosted-web-build\preview-hosted-web.bat
```

Then open:

```text
http://localhost:4173
```

This previews the exported production files, not the Expo dev server. That matters because it is closer to what Netlify will serve.

The preview server uses Node and serves unknown paths through `index.html`, which matches the Netlify `_redirects` behavior.

## Deploy To Netlify

Beginner path:

1. Create or sign in to a free Netlify account.
2. Use Netlify's manual deploy flow.
3. Upload the `dist` folder contents.
4. Netlify gives you a public URL.

Later path:

Connect the project to GitHub and let Netlify rebuild after each push.

## Why `_redirects` Exists

Bloom is a single-page app. That means the browser loads `index.html`, and then Expo Router handles the screens inside the app.

The file `public/_redirects` tells Netlify:

```text
/*    /index.html   200
```

So if someone refreshes a route or opens a nested app URL directly, Netlify still sends the request to Bloom instead of showing a 404 page.

## What Not To Upload

Do not upload the whole project folder to Netlify manually.

Upload only the exported site files from:

```text
dist/
```

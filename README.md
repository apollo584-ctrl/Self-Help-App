# Bloom

Bloom is a local-first mental wellness and mindfulness app built with Expo, React Native, and TypeScript.

## Run Locally

For day-to-day development on this computer:

```powershell
launch.bat
```

That starts Expo Web on:

```text
http://localhost:8092
```

## Open Mobile Mockups

Clickable prototype mockups are available without starting Expo:

```text
mockups\ios\index.html
mockups\android\index.html
```

These are separate iOS and Android visual mockups for reviewing the phone experience before native build setup.

## Host As A Free Web App

To build Bloom for a real public web host like Netlify Free, use:

```powershell
use-cases\04-hosted-web-build\build-hosted-web.bat
```

The hosted build output is:

```text
dist/
```

Upload the contents of `dist/` to Netlify.

To preview the hosted build locally before uploading:

```powershell
use-cases\04-hosted-web-build\preview-hosted-web.bat
```

Then open:

```text
http://localhost:4173
```

For the full beginner walkthrough, read:

```text
NETLIFY_DEPLOYMENT.md
```

For the short checklist to use while uploading on Netlify, read:

```text
NETLIFY_UPLOAD_CHECKLIST.md
```

To connect GitHub so Netlify rebuilds automatically after each push, read:

```text
GITHUB_NETLIFY_AUTODEPLOY.md
```

## Checks

Run TypeScript:

```powershell
& 'C:\Program Files\nodejs\node.exe' '.\node_modules\typescript\bin\tsc' --noEmit
```

Run tests:

```powershell
& 'C:\Program Files\nodejs\node.exe' '.\node_modules\jest\bin\jest.js' --runInBand
```

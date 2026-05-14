# Netlify Upload Checklist

Use this when you are sitting on the Netlify website and ready to upload Bloom.

## The File To Upload

Upload this file:

```text
bloom-netlify-dist.zip
```

It is already built from the `dist/` folder and contains the files Netlify needs at the zip root:

```text
index.html
_redirects
_expo/
assets/
metadata.json
```

## What To Do On Netlify

1. Go to:

```text
https://www.netlify.com/
```

2. Sign in or create a free account.

3. In the dashboard, look for one of these paths:

```text
Add new site
Deploy manually
Manual deploy
Drag and drop
```

Netlify changes wording sometimes, but the idea is the same: you want the option that lets you upload files from your computer.

4. Upload:

```text
bloom-netlify-dist.zip
```

If Netlify asks for a folder instead of a zip, upload:

```text
dist/
```

5. Wait for Netlify to finish the deploy.

6. Netlify will give you a public URL that looks like:

```text
https://something-random.netlify.app
```

That is the live Bloom app.

## Quick Checks After Deploy

Open the public Netlify URL and check:

1. The app loads.
2. The first button you see can be tapped/clicked.
3. Refresh the page.
4. Open a deeper route if available, then refresh again.

The `_redirects` file is included so refreshes should keep working.

## If Something Goes Wrong

### Blank page

You probably uploaded only `index.html` without the asset folders. Upload the full zip or the full `dist/` folder again.

### 404 after refresh

Check that `_redirects` was included in the deploy.

### You cannot find the upload option

Search the Netlify dashboard for:

```text
manual deploy
```

or:

```text
drag and drop
```

## When You Get The URL

Copy the Netlify URL and paste it back into Codex. Then we can verify it from the public side and decide the next step.

# Company Test Extension

A small Chrome extension for testing the GPO install and S3 update pipeline.

## Folder layout

```
my-extension/          <- packed into the .crx as is (no build step)
  manifest.json
  background.js
  widget/              popup (popup.html, popup.js, popup.css)
  icons/               icon16.png, icon48.png, icon128.png
test/
  web-app-check.html   checks the web app can find the extension
.github/workflows/
  release-extension.yml
```

## Test locally

1. Open `chrome://extensions`, turn on Developer mode, click **Load unpacked**, pick `my-extension/`.
2. Click the extension icon. Install type shows "Loaded unpacked (developer)".

## Test the pipeline

1. Run the workflow from the Actions tab on a release branch.
2. On a GPO pilot computer, open `chrome://policy` and click **Reload policies**.
3. Click the extension icon. Install type shows "Installed by company policy" and the version matches the release.
4. Run the workflow again. After Chrome updates, "Last event" shows "Updated from …".

## Notes

- Keep `version` as `major.minor.0` in `my-extension/manifest.json`. The pipeline replaces the last part with the run number.
- Change `externally_connectable` to your web app's domain.
- Never commit the `.pem` key or put it inside `my-extension/`.

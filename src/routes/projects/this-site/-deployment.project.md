## How this page gets to you

I write the pages in React and TypeScript. TanStack Start renders each route to HTML during the build. You can read the page before JavaScript loads. After that, the router can start loading your next page as soon as you hover over a link or focus it with the keyboard.

## The deployment pipeline

1. **Push** I merge a change into `main`.
2. **Build** GitHub Actions checks and prerenders the site.
3. **Publish** A separate job writes the static files to the `site` branch.
4. **Serve** My homelab picks up the new version.

These steps in the [deployment workflow](https://github.com/JacobSartin/jacobsartin.com/blob/main/.github/workflows/deploy.yaml) connect the running site to the code I pushed.

```yaml
- name: Check
  run: vp run check

- name: Build
  env:
    VITE_COMMIT_SHA: ${{ github.sha }}
  run: vp run build
```

The build checks each rendered page for content, a unique title and sharing metadata. If a check fails, the previous version stays online.

The short build ID in the footer links to the source commit. A second workflow builds a [GitHub Pages mirror](https://jacobsartin.github.io/jacobsartin.com/) with the same ID and a different base path.

## What happens to an open tab?

Imagine opening the homepage, leaving the tab alone, and visiting Projects after I publish an update. The old tab may ask for a JavaScript file that the new build has replaced.

When that request fails, the page can reload to pick up the new files. A timestamp in session storage prevents repeated reloads within ten seconds. The page stays put when the browser is offline, when it can’t store the timestamp, or while the color picker is loading.

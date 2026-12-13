# KatachiIcons website

The icon browser and CDN served from this branch with GitHub Pages.

The icon listing in `data/icons.js` and the CDN folders are generated from `master` by `tools/build.mjs`. The release workflow runs it automatically.

To run it by hand:

```sh
git worktree add ../katachiicons-master master
node tools/build.mjs ../katachiicons-master --cdn
```

This publishes the fonts to `cdn/<version>/`. When it is the newest stable version, it also replaces `cdn/latest/` and the icon listing. `cdn/versions.json` lists every published version. Without `--cdn`, only the listing is rebuilt.

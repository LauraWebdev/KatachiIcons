# KatachiIcons

KatachiIcons is a set of open-source neutral-style system symbols for designers and developers. Unlike a patchwork icon library, 3100+ icons are all elaborately crafted so that they are born with the genes of readability, consistency, and perfect pixels. Each icon was designed in "Outlined" and "Filled" styles based on a 24x24 grid. Of course, all the icons are free for both personal and commercial use.

[![icon demo](./.github/files/preview.svg)](https://github.com/LauraWebdev/KatachiIcons)

## Usage

Browse and search all icons at [laurawebdev.github.io/KatachiIcons](https://laurawebdev.github.io/KatachiIcons/).

### Webfont via CDN

Every release is published to the CDN under its version number. Link the stylesheet and use the `ki-` classes:

```html
<link rel="stylesheet" href="https://laurawebdev.github.io/KatachiIcons/cdn/1.0.0/katachiicons.css">

<i class="ki-admin-line"></i>
```

Replace `1.0.0` with `latest` to always get the newest release. A pinned version is safer for production, since `latest` can change without notice.

### npm via GitHub Packages

KatachiIcons is published to the GitHub npm registry as `@laurawebdev/katachiicons`. GitHub requires a [personal access token](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry#authenticating-to-github-packages) with the `read:packages` scope, even for public packages. Add this to your project's `.npmrc`:

```
@laurawebdev:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

Then install it and import the stylesheet:

```sh
npm install @laurawebdev/katachiicons
```

```js
import '@laurawebdev/katachiicons/fonts/katachiicons.css';
```

### SVG Sprite Usage

Download the [`katachiicons.symbol.svg`](./fonts/katachiicons.symbol.svg) file into your project directory, then use icons with the `<use>` element, such as:

```html
<svg class="katachiicons">
    <use xlink:href="your-path/katachiicons.symbol.svg#ki-admin-fill"></use>
</svg>
```

```css
.katachiicons {
    width: 24px;
    height: 24px;
    fill: #333;
}
```

> **Note:** `ki-admin-fill` after the `#` in the above example can be replaced with any valid icon name of KatachiIcons. You can browse the [`icons`](./icons) folder to check the name of the icons. `-line` means the outlined style icon, and `-fill` means the filled style icon.

## Contributing

> **Note:** In order to ensure the quality of each icon, we currently do not accept third-party drawn icons. If you want to contribute an icon to KatachiIcons, you can create an [issue](https://github.com/LauraWebdev/KatachiIcons/issues) with a screenshot or URL to your svg-format file.

### Icon Request

If there is no suitable icon for your usage scenario, you can create an [issue](https://github.com/LauraWebdev/KatachiIcons/issues) with the title of "Icon request: `<Icon name>`" and fill in the issue template.

> KatachiIcons is mainly focused on user interface icons. If we did not include the logo icons you were looking for, I recommend this icon library - [Simple Icons](https://github.com/simple-icons/simple-icons)

### Icon Search Keywords

We use the [`tags.json`](./tags.json) file to manage the search keywords of the icons. But at the moment, we don't have a good automatic method to complete the keywords for each icon. So we hope you can help us to improve the `tags.json` file by creating [issues](https://github.com/LauraWebdev/KatachiIcons/issues) or a pull request for the tags.json file. Especially when one of our icons matches your scene but you don't find the icon with your keywords.

## Releasing

Create a branch named `release/<version>` from `master`, for example `release/1.1.0`, and push it. The [release workflow](./.github/workflows/release.yml) then:

1. Sets the version in `package.json` and the font file headers, and commits that to the release branch.
2. Copies the font files to the CDN at `cdn/<version>/` on the `gh-pages` branch. If it is the newest stable version, it also updates `cdn/latest/` and the icon listing on the website.
3. Creates the GitHub release `v<version>` with the font bundle `katachiicons.zip`.
4. Publishes `@laurawebdev/katachiicons` to GitHub Packages.

Versions with a suffix, such as `release/2.0.0-beta.1`, become prereleases. They are published under the npm tag `next` and never replace `latest`.

## License

KatachiIcons is released under the [Apache License Version 2.0](./License). Feel free to use these icons in your products and distribute them.

## Attribution

KatachiIcons is a fork of [Remix Icon](https://github.com/Remix-Design/RemixIcon) v4.8.0, created by [Remix Design](https://remixicon.com), and includes their icons. Remix Icon v4.8.0 was released under the [Apache License, Version 2.0](./License), and a copy of that license is included in this repository.

KatachiIcons contains modifications to the original Remix Icon work. All changes made since the fork are listed in this repository's commit history. KatachiIcons is not affiliated with or endorsed by Remix Design.

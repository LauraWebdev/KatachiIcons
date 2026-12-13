# KatachiIcons

KatachiIcons is a set of open-source neutral-style system symbols for designers and developers. Unlike a patchwork icon library, 3100+ icons are all elaborately crafted so that they are born with the genes of readability, consistency, and perfect pixels. Each icon was designed in "Outlined" and "Filled" styles based on a 24x24 grid. Of course, all the icons are free for both personal and commercial use.

[![icon demo](./.github/files/preview.svg)](https://github.com/LauraWebdev/KatachiIcons)

## Usage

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

## License

KatachiIcons is released under the [Apache License Version 2.0](./License). Feel free to use these icons in your products and distribute them.

## Attribution

KatachiIcons is a fork of [Remix Icon](https://github.com/Remix-Design/RemixIcon) v4.8.0, created by [Remix Design](https://remixicon.com), and includes their icons. Remix Icon v4.8.0 was released under the [Apache License, Version 2.0](./License), and a copy of that license is included in this repository.

KatachiIcons contains modifications to the original Remix Icon work. All changes made since the fork are listed in this repository's commit history. KatachiIcons is not affiliated with or endorsed by Remix Design.

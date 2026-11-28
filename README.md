<!--
Goldenage Retro
Copyright © 2026 Doug Trier

Licensed under the Apache License, Version 2.0.
See the LICENSE file in the project root for license information.
SPDX-License-Identifier: Apache-2.0
-->
# GoldenAge Retro website

The companion site for GoldenAge Retro, a free, controller-first Android launcher. It shows the Library and Theme studio on real app screens, introduces the handhelds used for testing, and guides players to the signed APK.

**[Preview locally](#preview-locally)** · [Update a release](#update-a-release) · [Publish the site](#publish-the-site) · [App source and installation guide][app]

![GoldenAge Retro sharing card with a purple AYN Thor displaying the Library and a companion game-detail screen](site/assets/images/social-card.jpg)

## Preview locally

From the root of this repository, start a local server with Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory site
```

Open [the local preview](http://127.0.0.1:8000/) in your browser. The same files are deployed to GitHub Pages. The site uses plain HTML, CSS and JavaScript and needs no package installation or build step.

| To change | Edit |
| --- | --- |
| Page copy, download details, FAQ and social metadata | [site/index.html](site/index.html) |
| Typography, responsive layout and colors | [site/assets/site.css](site/assets/site.css) |
| Navigation, screenshot gallery and device viewer | [site/assets/site.js](site/assets/site.js) |
| Screenshots, device artwork and the social preview | [site/assets/images/](site/assets/images/) |

## Update a release

The app repository hosts the release notes, the signed APK and its checksum. The website links to that tagged release so players download the same file from either project.

1. In [site/index.html](site/index.html), update the displayed version, APK size and SHA-256 using the **signed** artifact.
2. Set the APK link, checksum link and release-notes link to the same tag. Where the tag contains a plus sign, the URLs in this project use `%2B` (for example, `v1.33.0.0%2B8`).
3. Preview the **Download** section. Once the app release is public, follow all three links while signed out, download the APK, and compare its SHA-256 with both the checksum file and the value on the page.

For version **1.33.0.0**, the site links to the [signed APK][apk], the [SHA-256 file][checksum] and the [GitHub release][release]. The [release notes in source][notes] are also available to repository readers while the release is a draft.

## Publish the site

1. Publish the app release and verify the downloads as described above.
2. In this repository, select **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Open **Actions → Publish the website → Run workflow** and choose `main`. The [deployment workflow](.github/workflows/pages.yml) uploads the contents of `site/` on manual request.
4. Open the [GitHub Pages site][pages] after the deployment succeeds. Check the download, checksum and release notes there, then open a gallery image and a device profile on a narrow screen.

## Support and credits

Report website issues in the [GoldenAge Retro issue tracker][issues]. Players can also use the [app support guide][support]. For a security concern, follow the [private reporting instructions][security].

Copyright © 2026 Doug Trier. The website source uses the [Apache License 2.0](LICENSE). Selawik and Monoton retain their [bundled font licenses](site/assets/legal/). App captures, device renders, composites and the artwork shown in them are Doug Trier’s work. Game titles and device names belong to their respective owners and identify the products shown.

[app]: https://github.com/DougTrier/GoldenAge-Retro
[notes]: https://github.com/DougTrier/GoldenAge-Retro/blob/main/docs/releases/v1.33.0.0.md
[apk]: https://github.com/DougTrier/GoldenAge-Retro/releases/download/v1.33.0.0%2B8/GoldenAge-Retro-1.33.0.0.apk
[checksum]: https://github.com/DougTrier/GoldenAge-Retro/releases/download/v1.33.0.0%2B8/GoldenAge-Retro-1.33.0.0.apk.sha256
[release]: https://github.com/DougTrier/GoldenAge-Retro/releases/tag/v1.33.0.0%2B8
[pages]: https://dougtrier.github.io/GoldenAge-Retro-Website/
[issues]: https://github.com/DougTrier/GoldenAge-Retro/issues
[support]: https://github.com/DougTrier/GoldenAge-Retro/blob/main/SUPPORT.md
[security]: https://github.com/DougTrier/GoldenAge-Retro/blob/main/SECURITY.md

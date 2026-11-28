<!--
Goldenage Retro
Copyright © 2026 Doug Trier

Licensed under the Apache License, Version 2.0.
See the LICENSE file in the project root for license information.
SPDX-License-Identifier: Apache-2.0
-->
# GoldenAge Retro website

The website for [GoldenAge Retro](https://github.com/DougTrier/GoldenAge-Retro), a free, controller-first Android
launcher for your own game collection. Its GitHub Pages address at launch will be
**https://dougtrier.github.io/GoldenAge-Retro-Website/**.

- `site/` is the page itself: plain HTML, CSS and images, no build step.
- The download button, checksum file and release notes link to the same version tag in the app repository.
  When updating the site for a new release, update all three links and the signed APK's displayed size and SHA-256 together.
- At launch, make the app release accessible to visitors and verify its downloads while signed out. In the website
  repository, choose **Settings → Pages → Source → GitHub Actions**, then run **Publish the website** from the
  **Actions** tab on `main`. The workflow deploys `site/` on manual request.

The app's source, releases and issue tracker live in
[DougTrier/GoldenAge-Retro](https://github.com/DougTrier/GoldenAge-Retro). Report problems with the website there too.

The page's own files are licensed under the Apache License 2.0 ([LICENSE](LICENSE)). The fonts keep their own licences,
included under `site/assets/legal/`.

The images on the page (app screenshots, device renders and composites, and the artwork shown in them) are Doug
Trier's own captures and creations, published here by him (confirmed by the owner, November 25, 2026). Game titles and
device names shown are their owners' marks, used only to describe compatibility.

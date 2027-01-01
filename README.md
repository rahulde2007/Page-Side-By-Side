<h1 align="center">Page Side By Side</h1>

<p align="center">Compact dark token-selection card with an animated transition to an amount view.</p>

<div align="center">

[![HTML5](https://img.shields.io/badge/HTML5-orange?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-blue?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-yellow?logo=javascript&logoColor=222)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

</div>

## Features

- Compact dark token-selection card for Ethereum (ETH), Avalanche (AVAX), and BNB
- Embedded PNG and SVG token icons
- Selecting a token transitions to an amount page; the Back button returns to the token list
- Side-by-side page transitions use horizontal movement, opacity, and blur
- Responsive card positioning and reduced-motion support

## Tech Stack

- HTML5
- CSS3
- JavaScript

## Project Setup

1. Open the `Page Side By Side` project folder.
2. Open `index.html` in a modern web browser.
3. Select a token to view the amount page, then use Back to return.

No build step or package installation is required.

## Integration Guide

Include `style.css` and `script.js` in the page. The example shows the component structure; keep each embedded token `<img>` data URI exactly as it appears in `index.html`.

```html
<head>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="project-container">
    <article class="card">
      <div class="card-stage">
        <div class="stage-inner p8-stage-inner">
          <div class="p8-modal" data-proto-p8 data-page="1">
            <div class="page-title"></div>
            <div class="page page-1">
              <div class="tokens">
                <button class="token-row" type="button" data-token="ETH">
                  <div class="token-left">
                    <div class="token-icon eth">
                      <!-- Keep the existing embedded ETH image from index.html. -->
                    </div>
                    <div class="token-text">
                      <span class="name">Ethereum</span>
                      <span class="sym">ETH</span>
                    </div>
                  </div>
                </button>
                <button class="token-row" type="button" data-token="AVAX">
                  <div class="token-left">
                    <div class="token-icon avax">
                      <!-- Keep the existing embedded AVAX image from index.html. -->
                    </div>
                    <div class="token-text">
                      <span class="name">Avalanche</span>
                      <span class="sym">AVAX</span>
                    </div>
                  </div>
                </button>
                <button class="token-row" type="button" data-token="BNB">
                  <div class="token-left">
                    <div class="token-icon bnb">
                      <!-- Keep the existing embedded BNB image from index.html. -->
                    </div>
                    <div class="token-text">
                      <span class="name">BNB</span>
                      <span class="sym">BNB</span>
                    </div>
                  </div>
                </button>
              </div>
            </div>
            <button class="chip-btn back-btn" type="button" aria-label="Back" data-p8-back>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 4L6 8L10 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <div class="page page-2">
              <div class="amount-screen">
                <div class="amount-value">$10</div>
                <div class="pills">
                  <div class="pill">25%</div>
                  <div class="pill">50%</div>
                  <div class="pill">Max</div>
                </div>
                <div class="amount-available">$66.11 available</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  </main>
</body>
```

Keep `data-page="1"` on `.p8-modal` initially, `data-token` on each token button, and `data-p8-back` on the Back button. The script delegates clicks from `[data-proto-p8]` and switches the modal to page 2 or page 1.

## Customization

- Adjust text, muted, skeleton, and card-surface colors in the `:root` and `html[data-theme="dark"]` declarations in `style.css`, including `--text`, `--text-muted`, `--muted`, `--skeleton`, and `--material-bg`.
- Tune page transitions with `--p8-slide-dur`, `--p8-fade-dur`, `--p8-distance`, `--p8-blur`, `--p8-stagger`, `--p8-exit-enabled`, `--p8-slide-ease`, and `--p8-fade-ease`.
- The default transition settings use `--duration-fast`, `--distance-base`, `--blur-medium`, and `--ease-smooth-out`.
- Keep the `.project-container`, `.p8-modal`, `.tokens`, `.token-icon`, and `.amount-screen` dimensions coordinated to preserve the compact layout.

<div align="center">

<h2 align="center">Author</h2>

<p align="center"><strong>RAHUL DE</strong></p>

<h2 align="center">License</h2>

<p align="center"><a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT"></a></p>

<p align="center"><strong>Created with ❤️ by RAHUL DE</strong></p>

</div>

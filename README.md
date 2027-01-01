<h1 align="center">Page Side By Side</h1>

<p align="center">A dark token-selection interface with a forward and backward side-by-side page transition.</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
</p>

## Features

- Dark Ethereum, Avalanche, and BNB token-selection screen.
- Embedded original PNG and SVG token icons.
- Forward and backward page transitions using opacity, horizontal movement, and blur.
- Responsive centered layout with reduced-motion support.
- No external libraries or runtime dependencies.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript

## Project Setup

1. Download or clone this project.
2. Open `index.html` in a modern browser.

No build step or package installation is required.

## Integration Guide

1. Copy `index.html`, `style.css`, and `script.js` into your project.
2. Keep the stylesheet and script references in the HTML, or update their paths to match your folder structure.
3. Place the `.p8-modal` markup inside a `.p8-stage-inner` element. The token rows use `data-token`; the back control uses `data-p8-back`.
4. Keep `data-page="1"` on the modal initially. The script delegates clicks and changes it to page 2 for a token click, or page 1 for a back click.

## Customization

- Adjust the dark theme colors and typography in the `:root` declarations in `style.css`.
- The page-transition duration, distance, blur, easing, stagger, and exit settings are defined by the `--p8-*` custom properties.
- Keep the `.p8-modal`, token icon, token-list, and amount-screen dimensions together to preserve the original component layout.

<h2 align="center">Author</h2>

<p align="center"><strong>RAHUL DE</strong></p>

<p align="center">
  <img src="https://img.shields.io/badge/License-MIT-green.svg" alt="MIT License" />
</p>

<p align="center">Created with ❤️ by RAHUL DE</p>

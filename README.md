# Web animation tutorials

Short video tutorials for TikTok and Reels. Each one is a small project with one animation effect.
The code is open source. Take it, run it, change it.

Built with **Next.js**, **TypeScript** and **SCSS** (CSS Modules).

## Projects

| # | Project | What you learn |
|---|---------|----------------|
| 01 | [`01-button-hover`](01-button-hover) | A button with a glow and a ring on hover |
| 02 | [`02-card-to-page`](02-card-to-page) | A card that grows into a full page (View Transitions API) |
| 03 | [`03-card-flip`](03-card-flip) | A 3D card that flips over on click (`backface-visibility`) |
| 04 | [`04-christmas-tree`](04-christmas-tree) | A Christmas tree that builds itself, then lights up (SVG and CSS) |
| 05 | [`05-button-morph`](05-button-morph) | A button that morphs into a spinner, then a check mark |
| 06 | [`06-like-heart`](06-like-heart) | A like button: the heart pops and bursts into sparks |
| 08 | [`08-arc-menu`](08-arc-menu) | A round button that opens five icons in an arc (CSS variables and spring easing) |
| 09 | [`09-burger-menu`](09-burger-menu) | A burger button that turns into an X and opens a full-screen menu (`clip-path` circle) |
| 10 | [`10-theme-switch`](10-theme-switch) | A sun and moon switch. The new theme spreads as a circle (View Transitions API) |
| 11 | [`11-mouse-gradient`](11-mouse-gradient) | A soft light that follows the pointer (CSS variables and `@property`) |
| 12 | [`12-loader-reveal`](12-loader-reveal) | A spinner that turns into a logo, then the page rises in (`stroke-dasharray`) |
| 13 | [`13-pill-navbar`](13-pill-navbar) | A dark pill navbar. A white slider glides to the item under the mouse |

Each project folder has its own recorded video in `videos/`.

## Run a project

Every project is separate. Open its folder first.

```bash
cd 02-card-to-page
npm ci
npm run dev
```

Then open the address that the terminal shows.

## How the screen works

- The page is a **1080 × 1920** canvas, the size of a TikTok or Reels video.
  It scales to any window.
- The `px()` Sass function turns canvas pixels into a scalable unit.
  `px(540)` means 540 pixels on the 1080 wide canvas.
- A scripted cursor moves to the effect. Two code panels then appear one after another.

Keys in the browser:

| Key | Action |
|-----|--------|
| `R` | Play the video again |
| `G` | Show the TikTok and Reels safe zones |
| `H` | Hide the helper text |

## Browser support

Project 02 uses the View Transitions API.
It works in Chrome and Edge 111+, Safari 18+ and Firefox 144+.
In an older browser the page still opens, but without the animation.

## License

[MIT](LICENSE)

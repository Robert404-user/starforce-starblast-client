[![StarForce for Starblast.io – custom HUD, radar, camera and ship styles](assets/starforce.jpg)](https://starforce-5hn.pages.dev/install)

# StarForce for Starblast.io

**Make the minimap bigger, keep the scoreboard small, and cut the screen shake when a fight gets crowded.** StarForce is an unofficial Starblast.io quality-of-life (QoL) client that runs in your browser as a Tampermonkey userscript. Tap <kbd>Shift</kbd> to tune your setup in game.

**[Install StarForce](https://starforce-5hn.pages.dev/install)** · [Download the userscript](https://starforce-5hn.pages.dev/download/starforce.user.js) · [Release notes](https://github.com/Robert404-user/starforce-starblast-client/releases) · [Discord](https://discord.gg/pFrF5CYxrc)

## Starblast enhancements

| Feature | What you can do |
| --- | --- |
| **Custom HUD** | Resize the minimap, scoreboard, status bars and upgrade buttons independently. |
| **Radar & camera** | Press <kbd>E</kbd> in flight to cycle between centered, fixed and original map views. Adjust wheel zoom and field of view. |
| **Ship styles & tags** | Try Neon Grid or Ember, add colored outlines and choose which stats appear beside your ship. |
| **Team colors** | Pick distinct colors for allies and opponents so ships, bases and markers are easier to tell apart. |
| **Effects** | Quiet the background, reduce camera shake and turn off particles or explosion lights. |
| **FPS & stats** | Toggle the FPS counter with <kbd>F9</kbd>. Check average FPS and 1% lows during flight, and keep local kill and win totals. |

![StarForce settings showing the centered Starblast minimap, camera frame and wheel zoom controls](assets/radar-and-camera.png)

## Get started

1. Install [Tampermonkey](https://www.tampermonkey.net/). In Chrome, enable **Allow User Scripts** for the extension.
2. Open [starforce.user.js](https://starforce-5hn.pages.dev/download/starforce.user.js) and choose **Install** or **Update**. Keep just one copy enabled.
3. Open or reload [Starblast.io](https://starblast.io/) and choose a layout. Select **Verify with Cloudflare** and finish the check in the new tab. Your full settings menu and saved preferences will load automatically. You can play in basic mode and press <kbd>Shift</kbd> to finish setup later.

**First flight tip** — Try **Radar & camera → Centered** and **Effects → Quiet background** together. Tap <kbd>Shift</kbd> again to close the menu.

## Before you play

The full client requires a Cloudflare check once per browser for this version. Basic mode keeps zoom, FPS and privacy controls available. No game key or password is required for verification. If the check provides a code, choose **Enter code** in the StarForce setup panel.

The layout chooser shows a timed Discord invitation. A code shared on Discord unlocks the switch to hide promotions. In Desktop mode, eligible Commander Pass players may see a one-time change to their badge, finish, laser and color. You can change them in the game.

Optional usage statistics are off by default. You can enable or disable them in **Shift → Performance**. See [Privacy](https://starforce-5hn.pages.dev/#privacy) for what gets sent.

## Fair play

StarForce is designed for fair play. You steer, aim and fire your ship. It has no aimbot or automatic firing. Optional features include enemy aim lines, a wider field of view and automatic respawn. Check your server or tournament rules before using them.

## What's in this repository?

This is the public [loader](starforce.user.js) and [update metadata](starforce.meta.js) for StarForce. Tampermonkey fetches the versioned client from the StarForce download site and checks its SHA-256 hash against the one in the loader. Updates come from the same site.

[Current checksums](https://starforce-5hn.pages.dev/release.json) · [Troubleshooting](https://starforce-5hn.pages.dev/install#troubleshooting) · [Privacy](https://starforce-5hn.pages.dev/#privacy)

Made by **Robert (RbtNotFound)**. Independent fan project, unaffiliated with Starblast.io. © Robert. All rights reserved.

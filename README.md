[![StarForce for Starblast.io – custom HUD, radar, camera and ship styles](assets/starforce.jpg)](https://starforce-5hn.pages.dev/install)

# StarForce for Starblast.io

**Make the minimap bigger, keep the scoreboard small, and cut the screen shake when a fight gets crowded.** StarForce is an unofficial Starblast.io quality-of-life (QoL) client that runs in your browser as a Tampermonkey userscript. Tap <kbd>Shift</kbd> to tune your setup in game.

**[Install StarForce](https://starforce-5hn.pages.dev/install)** · [Download the userscript](https://starforce-5hn.pages.dev/download/starforce.user.js) · [Release notes](https://github.com/Robert404-user/starforce-starblast-client/releases) · [Discord](https://discord.gg/pFrF5CYxrc)

## Starblast enhancements

| Feature | What you can do |
| --- | --- |
| **Custom HUD** | Resize the minimap, scoreboard, status bars and upgrade buttons independently. |
| **Radar & camera** | Choose Centered, Fixed world or Original in Radar & camera. Adjust wheel zoom and field of view. |
| **Keybinds** | Open Settings → Keybinds to search for an action, press a new key, swap conflicts or undo a change. <kbd>Insert</kbd> always opens settings. |
| **Emote chat** | Press <kbd>C</kbd> for all 24 emotes in Team and Survival. Press <kbd>E</kbd> for Love. <kbd>V</kbd> sends Discord directly in flight. □ marks icons that may appear blank without StarForce. After five emotes, the next key starts a fresh message. |
| **Default keys** | <kbd>R</kbd> toggles radar. <kbd>,</kbd> drops crystals. In chat, use <kbd>-</kbd> for Attack, <kbd>;</kbd> for Skill Issue, <kbd>.</kbd> for Wait, <kbd>/</kbd> for Base and <kbd>]</kbd> for Defend. |
| **Respawn** | Auto respawn waits for the game to enable the button. Last-second respawn acts with five seconds left. |
| **Ship styles & tags** | Try Neon Grid or Ember, add colored outlines and choose which stats appear beside your ship. |
| **Team colors** | Pick distinct colors for allies and opponents so ships, bases and markers are easier to tell apart. |
| **Effects** | Quiet the background, reduce camera shake and turn off particles or explosion lights. |
| **FPS & stats** | Toggle the FPS counter with <kbd>F9</kbd>. Check average FPS and 1% lows during flight, and keep local kill and win totals. |

![StarForce settings showing the centered Starblast minimap, camera frame and wheel zoom controls](assets/radar-and-camera.png)

## Get started

**Already on an older loader?** [Update StarForce once](https://starforce-5hn.pages.dev/install#upgrade) if Tampermonkey has not already installed loader 2.8.19 or later. Keep your browser profile and saved settings. Future client releases load automatically when you open Starblast. You can finish a match on the version you started with.

1. Install [Tampermonkey](https://www.tampermonkey.net/). In Chrome, enable **Allow User Scripts** for the extension.
2. Open [starforce.user.js](https://starforce-5hn.pages.dev/download/starforce.user.js) and choose **Install** or **Update**. Keep just one copy enabled.
3. Open or reload [Starblast.io](https://starblast.io/) and choose a layout. Select **Verify with Cloudflare** and finish the check in the new tab. Your full settings menu and saved preferences will load automatically. You can play in basic mode and press <kbd>Shift</kbd> to finish setup later.

**First flight tip** — Try **Radar & camera → Centered** and **Effects → Quiet background** together. Tap <kbd>Shift</kbd> again to close the menu.

## Before you play

The full client requires a Cloudflare check once per browser for this version. Basic mode keeps zoom, FPS and privacy controls available. No game key or password is required for verification. If the check provides a code, choose **Enter code** in the StarForce setup panel.

The layout chooser shows a timed Discord invitation. A code shared on Discord unlocks the switch to hide promotions. In Desktop mode, eligible Commander Pass players may see a one-time change to their badge, finish, laser and color. You can change them in the game.

**Usage sharing is on by default.** StarForce counts installs, daily active players, time in flight and average FPS. An existing opt-out stays off. Turn off **Share usage statistics** in basic settings or **Shift → Performance**. See [Privacy](https://starforce-5hn.pages.dev/#privacy) for what gets sent.

## Fair play

StarForce is designed for fair play. You steer, aim and fire your ship. It has no aimbot or automatic firing. Optional features include enemy aim lines, a wider field of view and automatic respawn. Check your server or tournament rules before using them.

## What's in this repository?

The [loader](starforce.user.js) and [update metadata](starforce.meta.js) have their own version number. At launch the loader reads the [selected client version](current.json) from GitHub and loads that client from Cloudflare. The browser checks the release automatically. If GitHub is unavailable, the launcher can use a copy of the selection on Cloudflare. Both services receive standard network details such as your IP address. No game credentials go to either service.

[Current checksums](https://starforce-5hn.pages.dev/release.json) · [Troubleshooting](https://starforce-5hn.pages.dev/install#troubleshooting) · [Privacy](https://starforce-5hn.pages.dev/#privacy)

Made by **Robert (RbtNotFound)**. Independent fan project, unaffiliated with Starblast.io. © Robert. All rights reserved.

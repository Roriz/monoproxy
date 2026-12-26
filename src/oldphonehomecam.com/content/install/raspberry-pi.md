---
title: "A Raspberry Pi"
heading: "Install the home computer on a Raspberry Pi"
description: "Use a Raspberry Pi with a 64-bit system as the home computer for Old Phone Home Cam. It can record from its own camera module too."
job: home
status: untried
icon: board
weight: 20
gain: "A small, quiet home computer you can leave on all year. Its own camera can record too."
---
**I've only tried it on a simulated Pi, not on a real one yet.** There it installed, recorded from the Pi's camera and made its recaps. If you try it, [tell me how it went](https://github.com/oldphonehomecam/oldphonehomecam/issues).

## What you get

- **Everything the home computer does:** your video at home, live view, recaps, no subscription.
- **Small and quiet:** it fits behind the router and can stay on all year.
- **Its own camera, if it has one:** the Pi's camera module or a USB webcam can be one of your cameras.

## What you need

- A Raspberry Pi with the **64-bit** Raspberry Pi OS. In a terminal, `getconf LONG_BIT` must say `64`.
- 2 GB of memory to build it the first time. Once built, it runs in 1 GB.
- A USB disk for the video, of 64 GB or more. The home always leaves 20 GB free, and memory cards wear out when they're written to all day.

## Install it

1. Plug in the USB disk, and set it to be there after every restart.
2. Install the tools:

   ```sh
   sudo apt update && sudo apt install -y build-essential pkg-config git curl gzip brotli binaryen ffmpeg
   ```

3. Follow the [Linux steps](/install/home-computer/), with an AI agent or by hand. When it asks where to keep the video, give a folder on the USB disk. To use the Pi's camera, say **yes** when it asks about the webcam.

The first build can take 30 minutes or more.

## If something's wrong

- **`getconf LONG_BIT` says `32`.** That's the 32-bit system. Install the 64-bit one.
- **The build stops at `wasm-opt`.** The system's `binaryen` is too old. Get a current one from [its releases page](https://github.com/WebAssembly/binaryen/releases).
- **The build runs out of memory.** Close other programs, or add swap space.

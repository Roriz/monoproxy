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
- 1 GB of memory or more.
- A USB disk for the video, of 64 GB or more. The home always leaves 20 GB free, and memory cards wear out when they're written to all day.

## Install it

There's nothing to build: this takes the ready-made package, which is a test version for now.

1. Plug in the USB disk, and set it up so it's there after every restart. For a disk with one Linux partition, `/dev/sda1` in the list `lsblk` shows:

   ```sh
   sudo mkdir -p /mnt/video
   echo "UUID=$(lsblk -no UUID /dev/sda1) /mnt/video ext4 defaults,nofail 0 2" | sudo tee -a /etc/fstab
   sudo mount -a && sudo chown $USER /mnt/video
   ```

2. Get the package and install it:

   ```sh
   sudo apt update && sudo apt install -y ffmpeg curl
   curl -LO https://github.com/oldphonehomecam/oldphonehomecam/releases/download/v0.1.0/oldphonehomecam-linux-arm64.tar.gz
   tar xzf oldphonehomecam-linux-arm64.tar.gz
   cd oldphonehomecam
   ./install.sh
   ```

3. Answer its questions: the home's name, where to keep the video (`/mnt/video`), and the owner password. To use the Pi's own camera, say **yes** when it asks about the webcam.
4. Open the address it prints, like `http://192.168.1.10:8766/`, on a phone on the same Wi-Fi.

## Check that it works

The page shows your home's name. If you added the Pi's camera, log in as the owner to see it, then walk past it: a video shows on the page.

## If something's wrong

- **"This system is 32-bit."** Install the 64-bit Raspberry Pi OS.
- **It says no webcam was found.** `rpicam-hello --list-cameras` must list your camera. If it doesn't, check its cable.
- **To update it later,** get the new package, unpack it over this one, and run `./install.sh` again. It asks nothing.
- **All packages** are on [the releases page](https://github.com/oldphonehomecam/oldphonehomecam/releases).

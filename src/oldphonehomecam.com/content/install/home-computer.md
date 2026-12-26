---
title: "A Linux computer"
heading: "Install the home computer on Linux"
description: "Turn an old laptop or a mini PC with Linux into the computer that keeps your home cameras' video. With an AI coding agent, or by hand with a ready-made package."
job: home
status: works
icon: computer
weight: 10
gain: "Keeps all your video in your house, free, and works without the internet. An old laptop is enough."
---
The home computer keeps the video, serves the page your family opens, and makes each day's recap. Install it before any camera.

## What you get

- **Your video stays in your house,** as plain files in folders by camera and by day.
- **No subscription.** Recording, live view and recaps are free, for as many cameras as the computer and its disk can take.
- **It works without the internet.** Recording and watching at home need only your Wi-Fi.
- **It looks after itself.** It starts again after a restart, and deletes the oldest video first when space runs low.

## What you need

- A Linux computer that stays on, with 1 GB of memory. Building it yourself wants about 2 GB.
- About 0.5 to 0.9 GB of disk per camera per day.
- Your home Wi-Fi or a network cable.

## Install it with an AI coding agent

Paste this into Claude Code, Codex or any AI coding agent, on that computer:

```prompt
Set up Old Phone Home Cam on this Linux computer as my home camera hub. Clone https://github.com/oldphonehomecam/oldphonehomecam and follow "Setting up a home" in its AGENTS.md, step by step.
```

It asks for the home's name and where to keep the video, and installs what's missing. You run the commands that need your computer's password, and you choose the owner password yourself: the AI never sees it.

## Or by hand

This takes the ready-made package, which is a test version for now. It's for Debian 12, Ubuntu 24.04 or anything newer:

```sh
sudo apt update && sudo apt install -y ffmpeg curl
curl -LO https://github.com/oldphonehomecam/oldphonehomecam/releases/download/v0.1.0/oldphonehomecam-linux-x86_64.tar.gz
tar xzf oldphonehomecam-linux-x86_64.tar.gz
cd oldphonehomecam
./install.sh
```

It asks for the home's name, where to keep the video and the owner password. Then open the address it prints, like `http://192.168.1.10:8766/`, on a phone on the same Wi-Fi.

## Or build it yourself

For any other Linux, or to always have the newest code:

1. Get the code and see what's missing:

   ```sh
   git clone https://github.com/oldphonehomecam/oldphonehomecam.git
   cd oldphonehomecam
   ./install.sh --check
   ```

2. Install what it lists, then run:

   ```sh
   ./install.sh
   ```

   The first build takes 10 to 30 minutes on a small computer.

## Check that it works

The page shows your home's name, with "Watch the cameras" and "Use this device as a camera". Next, [add your first camera](/install/#cameras).

## If something's wrong

- **Phones can't open the page.** The computer's firewall may be on: the installer prints the command that opens it to your home network only. A guest Wi-Fi also keeps devices apart.
- **An old laptop stops when you close the lid.** Set it to stay awake with the lid closed, in its power settings.
- **To update it later,** unpack a [new package](https://github.com/oldphonehomecam/oldphonehomecam/releases) over the old one, or run `git pull` if you built it yourself. Then run `./install.sh` again. It asks nothing.

---
title: "A second computer, as a spare"
heading: "Add a spare home computer"
description: "Add a second Linux computer to your home. It keeps a copy of all the video and takes over in about 30 seconds when the main one is off."
job: home
status: works
icon: copies
weight: 30
gain: "Keeps a copy of everything and takes over in about 30 seconds when the main one is off."
---
If one computer breaks or gets unplugged, the other one carries on.

## What you get

- **A second copy** of every video, picture and setting.
- **It takes over by itself** in about 30 seconds when the main computer is off. Cameras move to it and back.
- **Nothing to manage.** When the main one returns, it catches up first and then takes its place again.

## What you need

- A home that's [already set up](/install/home-computer/), updated and with its owner password.
- Another Linux computer that stays on, on the same network, with room for its own copy of the video.

## Install it

1. On the **main** computer, update it, in its `oldphonehomecam` folder:

   ```sh
   git pull && ./install.sh
   ```

2. On the **second** computer:

   ```sh
   git clone https://github.com/oldphonehomecam/oldphonehomecam.git
   cd oldphonehomecam
   ./install.sh --check
   ./install.sh --join
   ```

   Install what `--check` lists before the last command. It then finds your home on the Wi-Fi and shows a code.

3. Open your home's page and log in as the owner. It says that computer wants to join. **Let it in only if both show the same code.**

## Check that it works

In Settings, "Home computers" lists both. The first copy can take a while if the home has a lot of video.

## If something's wrong

- **"No home found."** The main computer is off or out of date, or a firewall blocks UDP port 5353.
- **You turned it away by mistake.** Run `./install.sh --join` on it again.

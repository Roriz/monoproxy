---
title: "A webcam on the home computer"
heading: "Use the home computer's webcam"
description: "Use a USB or built-in webcam on your Linux home computer as a camera. It starts with the computer and records with the screen off."
job: camera
status: works
icon: webcam
weight: 30
gain: "Starts with the computer, needs no Wi-Fi and has no page to keep open."
---
One machine does both jobs: it records, and it keeps everyone's video.

## What you get

- **It starts by itself** when the computer does.
- **It doesn't need the Wi-Fi** to record: the camera and the home are the same machine.
- **No page to keep open.** On a desktop, a red dot on the bar shows when it records, and one click stops it.

## What you need

- [The home computer](/install/home-computer/), with a built-in or USB webcam. On a Raspberry Pi, its own camera module works too.

## If you're installing the home now

Say **yes** when the installer asks about this computer's webcam, and name it by where it is, like "Office". With an AI agent, tell it you want the webcam too.

## If your home is already running

1. Check that the computer sees the webcam. This must list `/dev/video0` (for a Raspberry Pi's own camera, skip this and use `INPUT_DEV=rpicam` below):

   ```sh
   ls /dev/video*
   ```

2. In your `oldphonehomecam` folder, add the webcam to your home's settings and start it:

   ```sh
   cat >> ~/.config/homecam/homecam.env <<'END'
   CAM_NAME="Office"
   INPUT_DEV=/dev/video0
   SIZE=1280x720
   END
   sed "s#%h/projects/homecam#$PWD#g" systemd/homecam-camera.service > ~/.config/systemd/user/homecam-camera.service
   systemctl --user daemon-reload
   systemctl --user enable --now homecam-camera
   ```

3. On your home's page, log in as the owner and approve it.

## Check that it works

Move in front of it, then look at your home's page. This also says if it's running:

```sh
systemctl --user status homecam-camera
```

## If something's wrong

- **It keeps restarting.** Another program has the webcam, or the webcam doesn't do 1280x720. Try `SIZE=640x480`, then `systemctl --user restart homecam-camera`.
- **To stop it,** run `systemctl --user disable --now homecam-camera`.

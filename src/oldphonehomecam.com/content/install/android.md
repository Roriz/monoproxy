---
title: "An Android phone or tablet"
heading: "Use an old Android phone as a camera"
description: "Install the Old Phone Home Cam app on an old Android phone. It records with the screen off and keeps recording when the Wi-Fi drops. Android 10 and later."
job: camera
status: test
icon: phone
weight: 10
gain: "The best camera you already own: it records with the screen off, and keeps going when the Wi-Fi drops."
image: phone-on-shelf.jpg
imageAlt: "An old Android phone on a shelf, plugged into its charger, recording with the screen off."
---
**The app is in a private test on Google Play.** I'll link it here when it opens to everyone. Until then, [use the phone's browser](#until-the-app-is-out).

## What you get with the app

- **It records with the screen off.** A notification stays while it records, with a button to stop it.
- **Nothing is lost when the Wi-Fi drops.** It keeps up to 2 GB on the phone and sends it when the home is back.
- **It finds your home by itself** on the Wi-Fi. You type only the camera's name.
- **It tells you what's wrong:** a low battery, too much heat, or another app using the camera.

## What you need

- A phone or tablet with **Android 10 or later**. Android 8 and 9 come with the next version.
- Its charger. On battery it records at a lower quality.
- [A home computer](/install/home-computer/) on the same Wi-Fi.

## Install it

1. Install the app from Google Play and open it on your home Wi-Fi. It says "Found" and your home's name.
2. Name the camera by where it is, like "Front door".
3. Press **Start camera**, and choose **While using the app** when Android asks for the camera.
4. On your home's page, log in as the owner and approve the new camera.
5. If the app says Android may stop it to save battery, tap **Open the battery list** and choose **Don't optimize** for it.
6. Put the phone on its side, plug it in and point it at the room.

## Check that it works

Walk past the camera. The app says "Recording a video", and the video shows on your home's page. Turn the screen off: it keeps recording.

## Until the app is out {#until-the-app-is-out}

The camera page is for phones too, while it's open and the screen is on. I've checked it in Chrome on computers, not on a phone yet:

1. In Chrome on the phone, open your home's address, like `http://192.168.1.10:8766/`.
2. Choose **Use this device as a camera**, name it, press **Start camera** and allow the camera.
3. Approve it on your home's page, and leave the phone plugged in.

## If something's wrong

- **It can't find your home.** Check that the phone isn't on a guest Wi-Fi, then type the home's address in the app.
- **The phone restarted.** Tap its notification to start the camera again. Android doesn't let a camera start by itself.
- **The picture is sideways.** On your home's page, open the camera's settings and fix it under "Picture".

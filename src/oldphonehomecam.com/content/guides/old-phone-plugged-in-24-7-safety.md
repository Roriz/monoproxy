---
title: "Is it safe to leave an old phone plugged in 24/7 as a security camera? (2026)"
heading: "Is it safe to leave an old phone plugged in 24/7 as a security camera?"
description: "An honest, practical guide to lithium-ion battery swelling, heat buildup, 80% charge limits (Samsung, Pixel, Motorola, Xiaomi), smart plugs, and safe mounting when reusing an old phone as a home camera."
date: 2026-12-31
lastmod: 2026-12-31
faqs:
  - q: "Can leaving an old phone plugged in 24/7 cause the battery to swell?"
    a: "Yes. Keeping an aging lithium-ion battery at 100% voltage while the camera and Wi-Fi generate continuous heat accelerates electrolyte breakdown and gas buildup, which can cause swelling. Limiting charge to 80%, keeping the phone cool and out of direct sunlight, and inspecting it monthly sharply reduces the risk."
  - q: "How do I limit an Android phone to 80% charge when used as a camera?"
    a: "Samsung Galaxy (One UI 6.1+): Settings → Battery → Battery protection → Maximum (80%). Google Pixel (Android 15+): Settings → Battery → Charging optimization → Limit to 80%. Motorola: Settings → Battery → Overcharge protection. Sony/ASUS/LineageOS have similar battery care limits. On older phones without a built-in cap, use a smart plug timer to cycle power."
  - q: "Should I leave the screen on or off on an old phone security camera?"
    a: "Off whenever possible. Leaving the display lit 24/7 adds significant heat and burns in OLED panels. On Android, using a native foreground-service camera app lets the phone keep recording with the screen off; browser-based cameras and iPhones require the screen to stay on, so dim brightness to the lowest setting."
  - q: "What should I do if an old phone's battery starts to swell?"
    a: "Unplug it immediately, stop using it as a camera, and move it away from flammable surfaces. Never puncture, press, or throw a swollen lithium-ion battery in regular trash—take it to an electronics recycling drop-off that accepts lithium batteries."
---

> **The short answer:** Leaving an old phone plugged in 24/7 as a security camera **carries a real risk of lithium-ion battery swelling** if the phone sits at 100% charge and runs hot in a sunny or enclosed spot. It can be done safely **only with active precautions**: enable an **80% charge limit** (or cycle power with a smart plug), record **with the screen off** and motion-only capture to cut heat, keep the phone bare on a hard surface out of direct sunlight, and inspect it every few weeks. If a battery ever bulges or lifts the screen, unplug and recycle it immediately.

*Last verified: 31 December 2026. Published by Old Phone Home Cam. The hardware physics and safety practices below apply to every phone-camera app—whether you use Old Phone Home Cam, AlfredCamera, IP Webcam, or anything else.*

---

## Why 24/7 camera phones swell (the two causes)

Lithium-ion batteries degrade slowly in normal daily use because they cycle up and down and cool off in your pocket. A wall-plugged security camera hits the two worst stressors at the exact same time:

1. **Sustained high voltage (100% charge):** Sitting continuously at 4.2–4.4 V stresses the cathode and electrolyte, especially in a battery that is already 3–6 years old.
2. **Continuous heat:** Encoding video, keeping Wi-Fi active, and trickle-charging inside a phone case raise internal temperatures above 35–40 °C. Heat + 100% voltage accelerates chemical gas generation inside the sealed pouch—causing the battery to swell, lift the screen, or crack the back cover.

---

## 6 practical rules to run an old phone safely

### 1. Cap the charge at 80% (or cycle it with a smart plug)
Keeping a lithium-ion cell at **60–80%** instead of 100% dramatically reduces voltage stress and gas buildup.

- **Samsung Galaxy (One UI 6.1+):** `Settings → Battery → Battery protection → Maximum` (caps charging at 80%).
- **Google Pixel (Android 15+):** `Settings → Battery → Charging optimization → Limit to 80%`.
- **Motorola:** `Settings → Battery → Overcharge protection` (holds around 80% when plugged in continuously).
- **ASUS / Sony / Lenovo:** Built-in *Steady Charging* / *Battery Care* / *Charging Limit* in Battery settings.
- **Older phones without a built-in cap:** Plug the charger into a **$10 smart plug** on a schedule (for example, power ON for 2 hours, OFF for 4 hours, tuned to how long the phone lasts on battery) so the battery cycles gently between ~40% and ~80%.

### 2. Cut heat: take off the case and turn the screen off
- **Remove thick rubber or silicone cases** so the back of the phone can radiate heat freely.
- **Turn the screen off:** An always-on display is one of the biggest heat sources in a phone. On Android, use an app that records with the screen off (such as the [Old Phone Home Cam Android app](/install/android/)). If you are using a browser camera or iPhone (where Apple requires the screen to stay on), drop screen brightness to minimum.
- **Record movement, not 24/7 continuous video:** Motion-triggered recording reduces storage writes and sustained network upload load. Old Phone Home Cam also automatically drops capture resolution and frame rate if the phone reports thermal pressure or switches to battery.

### 3. Pick a safe surface and avoid windows in direct sun
- Place the phone on a **hard, non-flammable surface** (wood shelf, metal bracket, tile, glass) — never on fabric, bedding, curtains, or tucked inside a tight cardboard/plastic box.
- **Never point a phone straight through a sun-baked window** where midday sunlight hits the dark screen or back glass; greenhouse heat alone can push a phone past 50 °C even before the camera turns on.
- Use a reputable, UL/CE-certified 5V/1A–2A charger rather than a cheap no-name adapter or aggressive 65W fast charger.

### 4. Isolate old phones that no longer get Android security patches
Phones sitting in a drawer for 4–5 years rarely receive OS security updates.
- Keep camera phones on your **home Wi-Fi** (or a dedicated IoT VLAN / guest-isolated subnet) and avoid installing unnecessary apps or logging into sensitive personal accounts on them.
- With [Old Phone Home Cam's free home computer setup](/install/home-computer/), camera phones can record entirely over your local Wi-Fi with **no internet access required at all**.

### 5. Inspect every camera phone once a month
Put a quick monthly check on your calendar:
- Feel the back of the phone: warm is normal; hot to the touch is a warning sign.
- Look along the edges: any gap between screen and frame, rocking on a flat table, or bulging back cover means the battery is swelling.
- **If you see swelling:** Unplug it immediately, do not press or puncture it, keep it away from combustibles, and drop it at an e-waste / battery recycling center.

### 6. Know when to skip the old phone and buy a dedicated camera
An old phone is a great zero-cost indoor camera on a shelf, but it is **not** the right hardware for every spot:
- **Outdoors, attics, garages, or hot sun-facing windows:** Buy a weatherproof plug-in camera with **no lithium battery** (such as a $25–$40 RTSP/ONVIF Wi-Fi camera from Reolink or TP-Link Tapo). Old Phone Home Cam can record those [RTSP/ONVIF Wi-Fi cameras](/install/wifi-camera/) right alongside your indoor phones.

---

## Frequently asked questions

### Can leaving an old phone plugged in 24/7 cause the battery to swell?
Yes. Keeping an aging lithium-ion battery at 100% voltage while the camera and Wi-Fi generate continuous heat accelerates electrolyte breakdown and gas buildup, which can cause swelling. Limiting charge to 80%, keeping the phone cool and out of direct sunlight, and inspecting it monthly sharply reduces the risk.

### How do I limit an Android phone to 80% charge when used as a camera?
Samsung Galaxy (One UI 6.1+): Settings → Battery → Battery protection → Maximum (80%). Google Pixel (Android 15+): Settings → Battery → Charging optimization → Limit to 80%. Motorola: Settings → Battery → Overcharge protection. Sony/ASUS/LineageOS have similar battery care limits. On older phones without a built-in cap, use a smart plug timer to cycle power.

### Should I leave the screen on or off on an old phone security camera?
Off whenever possible. Leaving the display lit 24/7 adds significant heat and burns in OLED panels. On Android, using a native foreground-service camera app lets the phone keep recording with the screen off; browser-based cameras and iPhones require the screen to stay on, so dim brightness to the lowest setting.

### What should I do if an old phone's battery starts to swell?
Unplug it immediately, stop using it as a camera, and move it away from flammable surfaces. Never puncture, press, or throw a swollen lithium-ion battery in regular trash—take it to an electronics recycling drop-off that accepts lithium batteries.

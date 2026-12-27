---
title: "Eine Webcam am Computer zu Hause"
heading: "Die Webcam am Computer zu Hause als Kamera nutzen"
description: "Nutze eine USB-Webcam oder die eingebaute Webcam an deinem Computer zu Hause mit Linux. Die Kamera startet mit dem Computer und nimmt bei ausgeschaltetem Bildschirm auf."
job: camera
icon: webcam
weight: 30
gain: "Startet mit dem Computer und braucht weder WLAN noch eine geöffnete Seite."
---
Ein Computer macht beides. Er nimmt selbst auf und speichert die Videos aller Kameras.

## Was du bekommst

- Die Kamera startet mit dem Computer.
- Sie nimmt auch ohne WLAN auf. Kamera und Speicher sind auf demselben Computer.
- Du musst dafür keine Seite offen lassen. Auf dem Desktop zeigt ein roter Punkt in der Leiste die Aufnahme an. Ein Klick stoppt sie.

## Was du brauchst

- [Den Computer zu Hause](/install/home-computer/) mit einer eingebauten Webcam oder einer USB-Webcam. Beim Raspberry Pi kannst du auch das eigene Kameramodul nutzen.

## Wenn du dein Zuhause gerade einrichtest

Bestätige die Frage des Installationsprogramms nach der Webcam dieses Computers mit **Ja**. Benenne die Kamera nach ihrem Standort, zum Beispiel „Büro“. Wenn du einen KI-Agenten nutzt, sag ihm, dass du auch die Webcam nutzen möchtest.

## Wenn dein Zuhause schon eingerichtet ist

1. Prüfe, ob der Computer die Webcam erkennt. Der Befehl muss `/dev/video0` auflisten. Für das eigene Kameramodul des Raspberry Pi überspringst du diesen Schritt und nutzt unten `INPUT_DEV=rpicam`:

   ```sh
   ls /dev/video*
   ```

2. Füge im Ordner `oldphonehomecam` die Webcam zu den Einstellungen deines Zuhauses hinzu und starte sie:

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

3. Melde dich auf der Seite für dein Zuhause als Besitzer an und gib die Webcam frei.

## So prüfst du, ob die Webcam aufnimmt

Beweg dich vor der Webcam und schau auf der Seite für dein Zuhause nach. Dieser Befehl zeigt dir ebenfalls, ob sie läuft:

```sh
systemctl --user status homecam-camera
```

## Wenn etwas nicht klappt

- **Die Webcam startet immer wieder neu.** Ein anderes Programm nutzt die Webcam oder die Webcam unterstützt die Auflösung 1280 × 720 nicht. Probier `SIZE=640x480` aus und führe dann `systemctl --user restart homecam-camera` aus.
- **Zum Stoppen** führst du `systemctl --user disable --now homecam-camera` aus.

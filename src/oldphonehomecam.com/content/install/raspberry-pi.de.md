---
title: "Ein Raspberry Pi"
heading: "Einen Raspberry Pi als Computer zu Hause einrichten"
description: "Nutze einen Raspberry Pi mit einem 64-Bit-System als Computer zu Hause für Old Phone Home Cam. Er kann auch mit seinem eigenen Kameramodul aufnehmen."
job: home
icon: board
weight: 20
gain: "Ein kleiner, leiser Computer für zu Hause, den du das ganze Jahr eingeschaltet lassen kannst. Du kannst auch sein Kameramodul zum Aufnehmen nutzen."
---
Ein Raspberry Pi übernimmt alle Aufgaben des Computers zu Hause und passt in einem kleinen Gehäuse hinter den Router. Hat er eine Kamera, kannst du sie auch nutzen.

## Was du bekommst

- Deine Videos bleiben zu Hause. Du bekommst ein Livebild und einen Tagesrückblick, ohne Abo.
- Der Computer braucht wenig Strom. Du kannst ihn das ganze Jahr eingeschaltet lassen.
- Eine weitere Kamera, wenn du das Kameramodul des Pi oder eine USB-Webcam anschließt.

## Was du brauchst

- Einen Raspberry Pi mit **64-Bit**-Raspberry Pi OS. Im Terminal muss `getconf LONG_BIT` den Wert `64` ausgeben.
- Mindestens 1 GB Arbeitsspeicher.
- Einen USB-Datenträger mit mindestens 64 GB für die Videos. Das Programm lässt immer 20 GB frei. Speicherkarten verschleißen, wenn du den ganzen Tag Daten darauf speicherst.

## So installierst du es auf dem Raspberry Pi

1. Schließ den USB-Datenträger an und richte ihn so ein, dass er nach jedem Neustart verfügbar ist. Bei einem Datenträger mit einer Linux-Partition, die in der Ausgabe von `lsblk` als `/dev/sda1` erscheint, geht das so:

   ```sh
   sudo mkdir -p /mnt/video
   echo "UUID=$(lsblk -no UUID /dev/sda1) /mnt/video ext4 defaults,nofail 0 2" | sudo tee -a /etc/fstab
   sudo mount -a && sudo chown $USER /mnt/video
   ```

2. Lade das Paket herunter und installiere es:

   ```sh
   sudo apt update && sudo apt install -y ffmpeg curl
   curl -LO https://github.com/oldphonehomecam/oldphonehomecam/releases/download/{release}/oldphonehomecam-linux-arm64.tar.gz
   tar xzf oldphonehomecam-linux-arm64.tar.gz
   cd oldphonehomecam
   ./install.sh
   ```

3. Gib deinem Zuhause einen Namen, leg den Speicherort für die Videos fest (`/mnt/video`) und wähle ein Passwort für den Besitzer. Wenn du die eigene Kamera des Pi nutzen willst, bestätige die Frage nach der Webcam mit **Ja**.
4. Öffne die angezeigte Adresse, zum Beispiel `http://192.168.1.10:8766/`, auf einem Handy im selben WLAN.

## So prüfst du die Einrichtung

Die Seite zeigt den Namen deines Zuhauses. Wenn du die Kamera des Pi hinzugefügt hast, melde dich als Besitzer an, um sie zu sehen. Geh dann an ihr vorbei. Auf der Seite erscheint ein Video.

## Wenn etwas nicht klappt

- **„Dieses System ist ein 32-Bit-System.“** Installiere die 64-Bit-Version von Raspberry Pi OS.
- **Es wurde keine Webcam gefunden.** `rpicam-hello --list-cameras` muss deine Kamera auflisten. Falls sie fehlt, prüfe das Kamerakabel.
- **Für ein späteres Update** lädst du das neue Paket herunter, entpackst es über das alte und führst `./install.sh` erneut aus. Das Installationsprogramm stellt keine Fragen.
- **Etwas anderes?** [Frag auf GitHub nach](https://github.com/oldphonehomecam/oldphonehomecam/issues) und schreib dazu, welchen Pi du hast.

---
title: "Ein Linux-Computer"
heading: "Den Computer zu Hause mit Linux einrichten"
description: "Nutze einen alten Laptop oder Mini-PC mit Linux, um die Videos deiner Überwachungskameras zu Hause zu speichern. Richte ihn mit einem KI-Programmieragenten ein oder installiere das fertige Paket von Hand."
job: home
icon: computer
weight: 10
gain: "Speichert alle Videos kostenlos bei dir zu Hause und funktioniert ohne Internet. Ein alter Laptop reicht."
---
Der Computer zu Hause speichert die Videos, stellt die Seite für deine Familie bereit und erstellt die Tagesrückblicke. Richte ihn vor den Kameras ein.

## Was du bekommst

- Deine Videos bleiben bei dir zu Hause. Sie liegen als normale Dateien in Ordnern nach Kamera und Tag.
- Aufnahmen, Livebild und Tagesrückblicke sind kostenlos, für so viele Kameras, wie dein Computer und der verfügbare Speicherplatz erlauben.
- Zum Aufnehmen und Zuschauen zu Hause reicht dein WLAN. Beides geht auch, wenn das Internet ausfällt.
- Das Programm startet nach einem Neustart von selbst. Wenn der Speicherplatz knapp wird, löscht es die ältesten Videos zuerst.

## Was du brauchst

- Einen Linux-Computer mit 1 GB Arbeitsspeicher, der eingeschaltet bleibt. Wenn du das Programm selbst baust, braucht er etwa 2 GB.
- Etwa 0,5 bis 0,9 GB Speicherplatz pro Kamera und Tag.
- Dein WLAN zu Hause oder ein Netzwerkkabel.

## Mit einem KI-Programmieragenten installieren

Füge diesen Text auf dem Computer in Claude Code, Codex oder einen anderen KI-Programmieragenten ein:

```prompt
Richte Old Phone Home Cam auf diesem Linux-Computer als Zentrale für meine Kameras zu Hause ein. Klone https://github.com/oldphonehomecam/oldphonehomecam und folge Schritt für Schritt dem Abschnitt "Setting up a home" in der Datei AGENTS.md. Sprich bitte Deutsch mit mir.
```

Der Agent fragt, wie dein Zuhause heißen soll und wo die Videos gespeichert werden sollen. Er installiert, was fehlt. Befehle, für die du das Passwort deines Computers eingeben musst, führst du selbst aus. Das Passwort für den Besitzer legst du selbst fest. Die KI sieht es nie.

## Von Hand installieren {#or-by-hand}

Für Debian 12, Ubuntu 24.04 oder neuere Versionen gibt es ein fertiges Paket:

```sh
sudo apt update && sudo apt install -y ffmpeg curl
curl -LO https://github.com/oldphonehomecam/oldphonehomecam/releases/download/{release}/oldphonehomecam-linux-x86_64.tar.gz
tar xzf oldphonehomecam-linux-x86_64.tar.gz
cd oldphonehomecam
./install.sh
```

Das Installationsprogramm fragt nach dem Namen für dein Zuhause, dem Speicherort der Videos und dem Passwort für den Besitzer. Öffne dann die angezeigte Adresse, zum Beispiel `http://192.168.1.10:8766/`, auf einem Handy im selben WLAN.

## Das Programm selbst bauen

Für andere Linux-Versionen oder wenn du immer den neuesten Code nutzen willst:

1. Hol den Code und prüfe, was noch fehlt:

   ```sh
   git clone https://github.com/oldphonehomecam/oldphonehomecam.git
   cd oldphonehomecam
   ./install.sh --check
   ```

2. Installiere, was auf der Liste steht, und führe dann diesen Befehl aus:

   ```sh
   ./install.sh
   ```

   Beim ersten Mal dauert das Kompilieren auf einem kleinen Computer 10 bis 30 Minuten.

## So prüfst du die Einrichtung

Auf der Seite steht der Name deines Zuhauses. Du siehst „Kameras ansehen“ und „Dieses Gerät als Kamera nutzen“. Als Nächstes [fügst du deine erste Kamera hinzu](/install/#cameras).

## Wenn etwas nicht klappt

- **Handys können die Seite nicht öffnen.** Vielleicht ist die Firewall deines Computers eingeschaltet. Das Installationsprogramm zeigt dir den Befehl an, der den Zugriff nur aus deinem Heimnetz erlaubt. Auch in einem Gast-WLAN können Geräte voneinander getrennt sein.
- **Ein alter Laptop hört auf, sobald du ihn zuklappst.** Stell in den Energieeinstellungen ein, dass er bei geschlossenem Deckel eingeschaltet bleibt.
- **Für ein späteres Update** entpackst du ein [neues Paket](https://github.com/oldphonehomecam/oldphonehomecam/releases) über das alte. Wenn du das Programm selbst gebaut hast, führe `git pull` aus. Führe dann erneut `./install.sh` aus. Das Installationsprogramm stellt keine Fragen.

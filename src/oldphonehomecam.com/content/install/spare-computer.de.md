---
title: "Ein zweiter Computer als Ersatz"
heading: "Einen zweiten Computer zu Hause als Ersatz einrichten"
description: "Füge einen zweiten Linux-Computer hinzu. Er speichert eine Kopie aller Videos und übernimmt in etwa 30 Sekunden, wenn der Hauptcomputer aus ist."
job: home
icon: copies
weight: 30
gain: "Speichert eine Kopie von allem und übernimmt in etwa 30 Sekunden, wenn der Hauptcomputer aus ist."
---
Wenn ein Computer kaputtgeht oder vom Strom getrennt wird, macht der andere weiter.

## Was du bekommst

- Eine zweite Kopie aller Videos, Bilder und Einstellungen.
- Wenn der Hauptcomputer aus ist, übernimmt der Ersatzcomputer in etwa 30 Sekunden. Die Kameras wechseln zu ihm.
- Sobald der Hauptcomputer wieder läuft, holt er die fehlenden Daten nach und übernimmt wieder. Du brauchst nichts zu tun.

## Was du brauchst

- Ein [eingerichtetes Zuhause](/install/home-computer/) mit aktueller Software und einem Passwort für den Besitzer.
- Einen weiteren Linux-Computer im selben Netz, der eingeschaltet bleibt und Platz für eine eigene Kopie der Videos hat.

## So richtest du den Ersatzcomputer ein

1. Aktualisiere die Software auf dem **Hauptcomputer** in seinem Ordner `oldphonehomecam`:

   ```sh
   git pull && ./install.sh
   ```

2. Auf dem **zweiten** Computer:

   ```sh
   git clone https://github.com/oldphonehomecam/oldphonehomecam.git
   cd oldphonehomecam
   ./install.sh --check
   ./install.sh --join
   ```

   Installiere vor dem letzten Befehl alles, was `--check` auflistet. Danach findet das Programm dein Zuhause im WLAN und zeigt einen Code an.

3. Öffne die Seite für dein Zuhause und melde dich als Besitzer an. Dort steht, dass der Computer beitreten möchte. **Gib ihn nur frei, wenn auf beiden Geräten derselbe Code steht.**

## So prüfst du die Einrichtung

In den Einstellungen stehen unter „Computer zu Hause“ beide Computer. Das erste Kopieren kann eine Weile dauern, wenn du viele Videos hast.

## Wenn etwas nicht klappt

- **„Kein Zuhause gefunden.“** Der Hauptcomputer ist aus, die Software ist veraltet oder eine Firewall blockiert den UDP-Port 5353.
- **Du hast den Computer versehentlich abgelehnt.** Führe auf ihm erneut `./install.sh --join` aus.

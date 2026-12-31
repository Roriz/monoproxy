---
title: "Datenschutzerklärung"
description: "Wie Old Phone Home Cam Daten bei kostenlosen Zuhause-Namen, beim optionalen Cloud-Abo, auf der Website und in den Apps verarbeitet."
---

Zuletzt aktualisiert: {{< date "privacyDate" >}}  
Dies ist eine Übersetzung, für die bei Abweichungen die englische Fassung maßgeblich ist.

**Kurz gesagt:**
- Bei den kostenlosen Diensten bleiben deine Videos auf deinem eigenen Computer. Mein Server gibt deinem Zuhause nur eine kostenlose sichere Adresse. Dafür speichert er eine zufällige ID und den Hash eines Geheimwerts, aber keine Videos.
- Beim Cloud-Abo speichere ich die Videos und Bilder deines Zuhauses für dich, bis zu 180 Tage lang und im Rahmen des Speicherlimits deines Abos. Sie gehören dir. Ich sehe sie mir nicht an, verkaufe sie nicht, zeige keine Werbung und trainiere damit keine KI.
- Stripe wickelt die Zahlungen ab. Ich sehe deine Kartennummer nie.
- Wenn du deine Daten einsehen, berichtigen oder löschen lassen möchtest, schreib an {{< param "contactEmail" >}}.

---

## 1. Wer ich bin

Hinter Old Phone Home Cam (oldphonehomecam.com) steht eine Person: Ich, {{< param "operatorName" >}}, habe den Dienst entwickelt und betreibe ihn in {{< param "country" >}}. Für vertrauliche Anliegen erreichst du mich unter **{{< param "contactEmail" >}}**.

Diese Erklärung gilt für meine kostenlosen Dienste (Zuhause-Namen, kostenloses Ansehen von unterwegs, die Website und den App-Download), das Cloud-Abo und für die Android-App und die Kameraseite, soweit sie Daten an mich senden. Sie gilt nicht für die Software, sobald sie auf deinem eigenen Computer läuft: Was sie dort speichert, sehe ich nie.

## 2. Deine Daten und deine Aufnahmen

| Daten | Wer über die Verwendung entscheidet | Meine Rolle |
|---|---|---|
| Dein Konto, deine Zahlungen, Zuhause-Namen, Serverprotokolle | Ich | Verantwortlicher |
| Im Cloud-Abo gespeicherte Videos und Bilder | Du | Auftragsverarbeiter: Ich speichere sie, erstelle deine Tagesrückblicke und zeige sie dir. Mehr nicht |
| Videos und Bilder auf deinem eigenen Computer | Du | Keine: Ich erhalte sie nie |

Für Aufnahmen in der Cloud halte ich mich an die Regeln zur Auftragsverarbeitung in Abschnitt 6 der [Nutzungsbedingungen](/terms/).

## 3. Kostenlose Zuhause-Namen

Die kostenlose Software speichert deine Videos auf deinem Computer. Mein Server tut für ein kostenloses Zuhause nur eines: Er gibt ihm einen **Zuhause-Namen**. Das ist eine sichere Adresse, unter der Browser die Seite ohne Warnung öffnen.

Das Installationsprogramm schaltet Zuhause-Namen ein. Du kannst sie ausschalten, indem du in der Einstellungsdatei deines Zuhauses `NAMES_SERVER=` ohne Wert einträgst. Dein Zuhause funktioniert dann wie bisher, aber Browser zeigen beim Öffnen der Seite eine Warnung an, und mich erreicht nichts.

Sind Zuhause-Namen eingeschaltet, fragt dein Zuhause einmal bei meinem Server nach einer zufälligen ID. Der Name der Seite enthält dann die Adresse in deinem WLAN, zum Beispiel `192-168-1-5.<id>.home.oldphonehomecam.com`. So eine Adresse funktioniert nur innerhalb eines Zuhauses, und viele Heimnetze verwenden dieselbe Adresse. Alle 60 Tage erneuert dein Zuhause sein Zertifikat bei Let's Encrypt. Um nachzuweisen, dass ihm der Name gehört, gibt es meinem Server einen kurzen Code zur Prüfung.

Das erhält mein Server:

| Was | Warum | Wie lange |
|---|---|---|
| Die zufällige ID deines Zuhauses | Um Abfragen für den Namen deines Zuhauses zu beantworten | Wird 12 Monate nach der letzten Zertifikatserneuerung gelöscht, auf Anfrage auch früher |
| Ein Einweg-Hash des Geheimwerts deines Zuhauses | Damit nur dein Zuhause seine Codes festlegen kann | Genauso lange wie die ID |
| Der kurze Code für jede Zertifikatsprüfung | Let's Encrypt liest ihn aus | Nur im Arbeitsspeicher, nach der Prüfung entfernt. Wird nie auf die Festplatte geschrieben |
| Die öffentliche Internetadresse, die eine neue ID anfordert, und die Anzahl der von ihr angeforderten IDs | Um neue IDs auf 10 pro Tag und Adresse zu begrenzen | Nur im Arbeitsspeicher. Wird nie auf die Festplatte geschrieben und geht beim Neustart des Servers verloren |
| Bei jeder Namensabfrage das Netz, aus dem sie kommt (der erste Teil der Adresse) | Um eine Flut von Abfragen zu begrenzen | Nur im Arbeitsspeicher. Wird nie auf die Festplatte geschrieben und geht beim Neustart des Servers verloren |

**Namensabfragen.** Wenn ein Browser die Seite deines Zuhauses öffnet, erreicht eine Abfrage nach ihrem Namen meinen Server. Sie enthält die ID deines Zuhauses und seine Adresse im WLAN. Mein Server antwortet und **protokolliert die Abfrage nicht.** Die Anfrage läuft normalerweise über den DNS-Dienst deines Internetanbieters oder Routers. Dieser sieht sie ebenfalls.

**Öffentliche Zertifikatsprotokolle.** Jedes Webzertifikat wird in öffentlichen Protokollen aufgeführt. Das Zertifikat deines Zuhauses gilt für `*.<id>.home.oldphonehomecam.com`. Es zeigt die zufällige ID, aber keine Adresse und keine Angaben zu dir.

**Let's Encrypt.** Dein Zuhause verbindet sich direkt mit Let's Encrypt, ohne Umweg über mich, und sendet keine E-Mail-Adresse dorthin. Let's Encrypt sieht die öffentliche Internetadresse deines Zuhauses. Es gilt die eigene Datenschutzerklärung von Let's Encrypt: <https://letsencrypt.org/privacy/>.

### Kostenloses Ansehen von unterwegs

Wenn du einen Computer zu Hause mit einem kostenlosen Konto verbindest (`./install.sh link`), speichert mein Server deine E-Mail-Adresse, deine Anmeldedaten, dein monatliches Übertragungsvolumen sowie Namen, ID, Zeitzone, Hash des Verbindungsschlüssels, Kameraliste und Zustand deines Zuhauses (dieselben Konto- und Zuhause-Daten wie in Abschnitt 4). **Auf meinem Server werden keine Videos oder Bilder gespeichert:** Live-Video und auf deinem Computer gespeicherte Aufnahmen laufen nur während des Ansehens über meinen Server an deinen Browser durch.

## 4. Das Cloud-Abo

Beim Cloud-Abo speichere ich entweder eine Kopie deines Zuhauses oder betreibe dein Zuhause für dich (deine Kameras senden direkt an meinen Server). In beiden Fällen speichert mein Server Folgendes:

**Deine Aufnahmen** (du entscheidest, ich speichere sie für dich):
- **Videos**, die bei Bewegung aufgenommen werden. Sie haben keinen Ton: Die Apps nehmen keinen Ton auf.
- **Bilder**: eins pro Minute, wenn sich nichts bewegt, und eins pro Video.
- **Angaben zu den Videos**: wann jedes Video begonnen und geendet hat und welche Kamera es aufgenommen hat.
- **Tagesrückblicke**: ein Bild mit den Momenten des Tages und ein bis zu 45 Sekunden langes Video. Die tägliche E-Mail mit der Zusammenfassung enthält dieses Bild, aber nie das Video. Du kannst die E-Mail in den Einstellungen oder über den Link in der E-Mail abbestellen. Wenn du ein Video löschst, bleibt sein Bild in bereits verschickten E-Mails.

Wenn du eine Kopie deines eigenen Zuhauses speicherst, sendet es meinem Server die Bilder, Angaben zu den Videos und Tagesrückblicke, selbst wenn du die Videos nur zu Hause speicherst. So kannst du von überall sehen, was passiert ist. Vollständige Videos kommen nur auf meinen Server, wenn du als Speicherort „Server“ auswählst. Das Livebild und zu Hause gespeicherte Videos laufen über meinen Server zu dir und werden dort nicht gespeichert.

**Deine Stimme**, wenn du über eine Kamera sprichst: Was du sagst, läuft in Abschnitten von höchstens 30 Sekunden über meinen Server zur Kamera, die es abspielt. Weder der Server noch die Kamera speichern es. Zu Hause auf deinem eigenen Computer erreicht es mich gar nicht.

**Dein Konto und dein Zuhause** (ich entscheide):

| Was | Warum |
|---|---|
| Deine E-Mail-Adresse, von Stripe | Für deine Anmeldung und damit ich dir zu deinem Konto schreiben kann |
| Anmeldedaten: dein Passwort als Einweg-Hash (ich kann es nicht lesen), dein Geheimwert für die Anmeldung in zwei Schritten, falls du sie einschaltest, und deine Sitzungen | Damit du dich anmelden kannst. Auch dein Computer zu Hause erhält den Passwort-Hash, damit dein Passwort zu Hause funktioniert, wenn das Internet ausfällt |
| Ob es für deine E-Mail-Adresse, deine Karte oder dein Zuhause schon einen kostenlosen Monat gab: ein Einweg-Hash der E-Mail-Adresse, der Kartenfingerabdruck von Stripe (ohne Kartennummer) und die ID des Zuhauses | Damit es den kostenlosen Monat nur einmal gibt |
| Der Name und die Zeitzone deines Zuhauses und ein Hash seines Verknüpfungsschlüssels | Um dir dein Zuhause anzuzeigen und sicherzustellen, dass nur dein Computer zu Hause sich damit verknüpfen kann |
| Deine Kameras: IDs, Namen, Einstellungen, wann jede zuletzt erreichbar war und ob du sie freigegeben hast | Um sie anzuzeigen und zu verwalten |
| Der Zustand deines Zuhauses: Speicherplatz, seine Adressen in deinem WLAN, Akkustand und Temperatur jeder Kamera | Für die Statusanzeige und damit ein Handy von unterwegs sein Zuhause findet |
| Deine Speichereinstellungen, ausstehende Freigaben für dein Zuhause und welche Videos du gelöscht hast | Damit ich die Einstellungen, Freigaben und Löschungen auch zu Hause umsetzen kann |
| Fehlgeschlagene Anmeldungen pro Internetadresse, nur im Arbeitsspeicher | Um das Erraten von Passwörtern zu verlangsamen |

**Serverprotokolle.** Wenn sich dein Computer zu Hause mit meinem Server verbindet, landen die ID und der Name deines Zuhauses sowie die öffentliche Internetadresse, von der die Verbindung kam, im Protokoll. Fehler werden ebenfalls protokolliert. Der vorgeschaltete Webserver führt keine Zugriffsprotokolle.

## 5. Zahlungen

Stripe nimmt Zahlungen auf seiner eigenen Seite entgegen. Ich sehe und speichere deine Kartennummer nie. Stripe teilt mir deinen Namen, deine E-Mail-Adresse, dein Land und dein Abo mit und sagt mir, ob und wann du bezahlt hast. Stripe kann mir die Kartenmarke, die letzten 4 Ziffern deiner Karte und einen Kartenfingerabdruck anzeigen, an dem ich erkenne, ob dieselbe Karte schon einmal verwendet wurde, ohne ihre Nummer zu kennen. Ich nutze diese Angaben, um dein Konto zu verwalten und die gesetzlich vorgeschriebenen Steuerunterlagen zu führen. Stripe nutzt Daten auch für eigene Zwecke, etwa zur Betrugsprüfung. Dafür gilt <https://stripe.com/privacy>.

## 6. Website, App und Support

**Die Website** setzt keine Cookies und nutzt weder Werbung noch Tracker. Der Webserver führt keine Zugriffsprotokolle. Sie zählt Besuche mit Umami, das auf meinem eigenen Server läuft, sodass kein Analyseunternehmen sie erhält. Für jede Seite erfasst es die Adresse und den Titel, die Seite, von der du kommst, deinen Browser, dein System, deinen Gerätetyp, deine Bildschirmgröße und Sprache sowie Land, Region und Stadt, abgeleitet aus deiner Internetadresse. Deine Adresse wird nicht gespeichert: Sie wird mit deinem Browser zu einem Besuchercode verrechnet, der sich jeden Monat ändert. Sendet dein Browser Global Privacy Control oder Do Not Track, wird nichts gezählt.

**Die Cloud-Web-App** setzt ein Cookie namens `__Host-hc_session`, damit du 30 Tage lang angemeldet bleibst. Damit sie schneller öffnet, legt sie auch die zuletzt angezeigten Daten im Browserspeicher auf deinem Gerät ab: die E-Mail-Adresse und das Abo deines Kontos, die Namen und Einstellungen deiner Zuhause und Kameras sowie Listen der Videos und Tagesrückblicke. Bilder und Videos speichert sie dort nicht. Wenn du dich abmeldest, werden diese Daten gelöscht. Beim Öffnen der App werden Daten gelöscht, die älter als 7 Tage sind. Bei der Nutzung im Browser unter `app.oldphonehomecam.com` zählt sie Seitenaufrufe mit demselben selbst betriebenen Umami (nur den Pfad – nie Parameter, Codes, Links oder Namen deiner Zuhause und Kameras; nie auf deinem Heimcomputer oder in der Android-App; deaktiviert bei Global Privacy Control oder Do Not Track).

**Die Kameraseite** legt den Schlüssel der Kamera und noch nicht gesendete Videos im Browserspeicher auf deinem Gerät ab.

**Die Android-App** nutzt weder Analysedienste noch Werbung oder Absturzberichte. Sie fragt weder nach Zugriff auf das Mikrofon noch nach deinem Standort. Sie sendet Videos an deinen Computer zu Hause oder an meinen Server, wenn ich dein Zuhause betreibe. Sie nimmt nur dann Kontakt zu meinem Server auf, wenn du „Ich habe ein Cloud-Konto“ auswählst: um dich anzumelden, zuzuschauen, dein Konto zu verwalten oder eine Kamera hinzuzufügen.

**Der Support auf GitHub ist öffentlich.** Jeder kann lesen, was du in ein GitHub-Issue schreibst. Es gilt die Datenschutzerklärung von GitHub. Veröffentliche dort nie Videos, Bilder, Passwörter oder persönliche Angaben. Falls dir das aus Versehen passiert ist, sag mir Bescheid. Ich entferne die Inhalte dann. Schreib bei vertraulichen Anliegen an {{< param "contactEmail" >}}.

## 7. Was ich nicht tue

- Ich verkaufe oder teile deine Daten nicht für Werbezwecke und zeige keine Werbung.
- Ich trainiere keine KI mit deinen Videos oder Bildern.
- Ich sehe mir deine Aufnahmen nicht an. Sie sind auf einem Server gespeichert, den ich betreibe. Ich *kann* sie also ansehen. Ich öffne sie nur, wenn du mich darum bittest (zum Beispiel, um ein Problem zu beheben), wenn das Gesetz es verlangt oder um einen gemeldeten, eindeutigen Verstoß gegen die Nutzungsbedingungen zu unterbinden. Ich sehe nur das Nötige an und sage dir Bescheid, sofern das Gesetz es mir nicht verbietet.
- Ich treffe keine automatisierten Entscheidungen über dich, die dir gegenüber rechtliche oder ähnlich erhebliche Auswirkungen haben.

## 8. Warum ich deine Daten verwende

| Verwendung | Rechtsgrundlage (Art. 6 DSGVO, Art. 7 LGPD) |
|---|---|
| Zuhause-Namen, das Cloud-Abo, das Speichern deiner Aufnahmen | Vertrag |
| Zahlungen und Steuerunterlagen | Vertrag und rechtliche Verpflichtung |
| Begrenzungen, Protokolle, Eindämmung von Missbrauch | Berechtigtes Interesse an einem sicheren, funktionierenden Dienst |
| Besuche der Website und der Cloud-Web-App zählen | Berechtigtes Interesse daran, zu wissen, wie viele Menschen sie besuchen und welche Ansichten sie nutzen. Zum Widerspruch schalte Global Privacy Control oder Do Not Track ein |
| Den kostenlosen Monat nur einmal anbieten | Berechtigtes Interesse daran, dass das Angebot nicht missbraucht wird |
| Dir antworten | Berechtigtes Interesse oder Vertrag |

Du musst mir keine Daten geben. Ohne E-Mail-Adresse und Zahlung kann ich kein Cloud-Konto betreiben. Ohne Zuhause-Namen funktioniert dein Zuhause weiterhin, aber der Browser zeigt eine Warnung an.

## 9. Wer sonst Daten verarbeitet

| Wer | Wofür |
|---|---|
| Mein Cloud-Hostinganbieter (EU) | Der Server: alles aus den Abschnitten 3 und 4 sowie die Besuchszahlen |
| Stripe (Vereinigte Staaten) | Zahlungen |
| GitHub (Vereinigte Staaten) | Code und öffentlicher Support |
| {{< param "emailProvider" >}} | Versand von E-Mails zum Konto: deine Zugangsdaten, Hinweise zu deinem Konto und die tägliche Zusammenfassung mit Bild |
| {{< param "mailboxProvider" >}} | Mein Postfach: E-Mails, die du an {{< param "contactEmail" >}} schickst |

Ich gebe Daten nur dann an andere weiter, wenn das Gesetz es verlangt, etwa bei einer gültigen gerichtlichen Anordnung. Wenn das Gesetz es erlaubt, sage ich dir vorher Bescheid. Dein Zuhause kommuniziert direkt mit Let's Encrypt, ohne Umweg über mich.

Wenn ich den Dienst übergebe, gehen deine Daten gemäß dieser Erklärung an den neuen Besitzer. Ich sage dir vorher Bescheid, und du kannst dein Konto vor der Übertragung löschen.

Für Daten, die die EU, das Vereinigte Königreich oder Brasilien verlassen, gelten die gesetzlich zulässigen Garantien: ein Angemessenheitsbeschluss, der EU-US-Datenschutzrahmen oder Standardvertragsklauseln.

## 10. Wie lange ich die Daten speichere

| Was | Wie lange |
|---|---|
| Kostenloser Zuhause-Name | 12 Monate nach der letzten Erneuerung oder bis du um Löschung bittest |
| Alles, was ein Zuhause in der Cloud speichert: Videos, Bilder, Angaben zu den Videos, Tagesrückblicke | Bis zu 180 Tage im Rahmen des Speicherlimits deines Abos. Tagesrückblicke: 30 Tage. Ältere Aufnahmen werden automatisch gelöscht. Ist das Limit erreicht, werden die ältesten Aufnahmen zuerst gelöscht |
| Vermerke über gelöschte Videos | 7 Tage |
| Anmeldesitzungen | 30 Tage oder bis du dich abmeldest |
| Das vorläufige Passwort in deiner Willkommens-E-Mail | Bis du ein eigenes Passwort festlegst oder 7 Tage lang |
| Vermerke darüber, wer einen kostenlosen Monat hatte | 3 Jahre nach diesem kostenlosen Monat, auch wenn das Konto gelöscht wird |
| Dein Cloud-Konto nach Ablauf deines Abos | 30 Tage lang nur Lesezugriff, danach wird es endgültig gelöscht. Solange nur Lesezugriff besteht, wird nichts aufgrund seines Alters gelöscht |
| Serverprotokolle | 14 Tage |
| Besuchszahlen der Website und Cloud-Web-App | Solange es die Website gibt. Nach dem Monat, in dem sie entstanden sind, kann sie niemand, auch ich nicht, einem Besucher zuordnen |
| Sicherungskopien | {{< param "backupRule" >}} |
| Zahlungs- und Steuerunterlagen | {{< param "taxYears" >}} Jahre, wie es das Steuerrecht verlangt |
| E-Mail-Verkehr mit dir | 2 Jahre nach der letzten E-Mail |

Du kannst Videos jederzeit selbst löschen. Die Löschung wird an die Cloud, dein Zuhause und deine Kameras weitergegeben.

## 11. Deine Rechte

Alle haben dieselben Rechte, egal wo sie wohnen. Du kannst
- die Daten einsehen, die ich über dich habe, und eine Kopie zur Verwendung bei anderen verlangen,
- die Daten berichtigen lassen,
- sie löschen lassen,
- verlangen, dass ich eine Verarbeitung deiner Daten beende oder einschränke, oder der Verarbeitung widersprechen,
- erfahren, an wen ich die Daten weitergebe.

Schreib an **{{< param "contactEmail" >}}**. Gib bei einem kostenlosen Zuhause seine ID an (sie steht in `name.json` im Ordner deines Zuhauses). Ich kann dich bitten, mir den Geheimwert daneben zu zeigen, damit ich weiß, dass die Anfrage von dir kommt. Schreib bei einem Cloud-Konto von der E-Mail-Adresse deines Kontos aus. Ich antworte innerhalb von 15 Tagen. Wenn ich deiner Bitte nicht nachkommen kann, sage ich dir, warum. Es kostet dich nichts, diese Rechte auszuüben.

Nach dem brasilianischen LGPD bin ich auch der Datenschutzbeauftragte (encarregado), erreichbar unter {{< param "contactEmail" >}}.

Du kannst dich auch bei deiner Datenschutzbehörde beschweren, etwa bei der Behörde deines Landes in der EU oder bei der ANPD in Brasilien.

## 12. Wenn dich jemand mit einer Kamera gefilmt hat

Über diese Aufnahmen entscheidet der Besitzer der Kamera. Liegen sie auf seinem eigenen Computer, habe ich keinen Zugriff darauf. Liegen sie im Cloud-Abo, wende dich zuerst an den Besitzer. Wenn das nicht geht, schreib an {{< param "contactEmail" >}}. Nenne das Zuhause oder die Adresse und gib ungefähr an, wann du gefilmt wurdest. Ich leite deine Anfrage an den Besitzer weiter. Ich lösche Aufnahmen auf Anweisung des Besitzers oder von mir aus, wenn das Gesetz es verlangt oder die Aufnahme eindeutig gegen die Nutzungsbedingungen verstößt (zum Beispiel bei einer Kamera in einem Bad). Ich schicke dir keine Aufnahmen anderer Personen.

## 13. Kinder

Für ein Cloud-Konto musst du mindestens 18 Jahre alt sein. Die Android-App ist für Personen ab 13 Jahren gedacht. Der Dienst ist nicht für kleine Kinder gedacht. Wenn ein Kind ein Konto hat, schreib mir, dann lösche ich es. Kameras in einem Zuhause können Kinder filmen: Der Besitzer der Kamera ist für diese Aufnahmen verantwortlich.

## 14. Sicherheit

- Der Datenverkehr über das Internet sowie zu und von meinem Server ist verschlüsselt (HTTPS).
- In deinem WLAN zu Hause sendet die Android-App Videos unverschlüsselt an deinen Computer zu Hause. Kameras im Browser nutzen HTTPS. Jede Kamera weist bei jeder Verbindung nach, dass sie ihren Schlüssel hat.
- Passwörter, Sitzungsschlüssel, Verknüpfungsschlüssel und Geheimwerte für Zuhause-Namen werden nur als Einweg-Hashes gespeichert. Das vorläufige Passwort in deiner Willkommens-E-Mail funktioniert nur einmal, bis du ein eigenes festlegst.
- Die Anmeldung in zwei Schritten ist möglich. Wiederholte Anmeldeversuche mit falschen Passwörtern werden zuerst verlangsamt, dann gesperrt.
- Nur ich kann mich auf dem Server anmelden.
- Jeder in deinem WLAN zu Hause kann ohne Anmeldung über deine Kameras zuschauen.

Wenn eine Datenschutzverletzung deine Daten gefährdet, informiere ich dich und die Behörden, wie es das Gesetz verlangt.

## 15. Änderungen

Wenn ich diese Erklärung ändere, aktualisiere ich das Datum oben auf der Seite. Bei wichtigen Änderungen informiere ich Cloud-Kunden mindestens 30 Tage vorher per E-Mail. Jede frühere Fassung ist öffentlich auf GitHub.

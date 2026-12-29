---
title: "Nutzungsbedingungen"
description: "Nutzungsbedingungen für die kostenlosen Zuhause-Namen von Old Phone Home Cam, das optionale Cloud-Abo und die Website."
---

Zuletzt aktualisiert: {{< date "legalDate" >}}  
Dies ist eine Übersetzung, für die bei Abweichungen die englische Fassung maßgeblich ist.

**Kurz gesagt:**
- Die Software ist kostenlos und steht unter der Open-Source-Lizenz AGPL-3.0. Diese Bedingungen gelten nur für meine Dienste: Zuhause-Namen, das Cloud-Abo und die Website.
- Das Cloud-Abo kostet 3 US$ im Monat oder 29 US$ im Jahr pro Zuhause (in Brasilien R$ 15 oder R$ 149, im Euroraum 3 € oder 29 €, anderswo den Preis in US-Dollar umgerechnet in deine Währung, wie auf der Bezahlseite angezeigt). Der erste Monat ist kostenlos. Du kannst jederzeit im Abrechnungsportal kündigen.
- Du entscheidest, wohin deine Kameras zeigen. Halte dich an das Gesetz und respektiere die Menschen, die du filmst.
- Das ist kein Alarm- oder Notfalldienst. Verlass dich für die Sicherheit von Menschen nicht darauf.

---

## 1. Wer ich bin und wofür diese Bedingungen gelten

Hinter Old Phone Home Cam (oldphonehomecam.com) steht eine Person: Ich, {{< param "operatorName" >}}, habe den Dienst entwickelt und betreibe ihn in {{< param "country" >}}. Mit „du“ ist die Person gemeint, die meine Dienste nutzt.

Diese Bedingungen gelten für meine Dienste:
- **Zuhause-Namen:** die kostenlose sichere Adresse, die mein Server jedem Zuhause gibt.
- **Von unterwegs ansehen (kostenlos):** einen Computer zu Hause mit einem kostenlosen Konto verbinden, um von unterwegs zuzusehen.
- **Das Cloud-Abo:** der kostenpflichtige Dienst auf meinem Server.
- **Die Website** und der App-Download.

Zuhause-Namen, das kostenlose Ansehen von unterwegs, die Website und der App-Download sind **die kostenlosen Dienste**.

**Für den Code gelten andere Regeln.** Die Software für den Computer zu Hause, die Android-App, die Kameraseite und die Web-App stehen unter der Open-Source-Lizenz **GNU Affero General Public License, Version 3 (AGPL-3.0)**. Für den Code gilt nur die AGPL. Diese Nutzungsbedingungen stellen keine zusätzlichen Anforderungen an den Code. Wie in der AGPL beschrieben, wird der Code ohne Gewährleistung bereitgestellt. Wenn du ihn selbst ausführst, bleiben deine Videos auf deinem Computer, und du bist dafür zuständig, sie zu schützen.

In der [Datenschutzerklärung](/privacy/) steht, welche Daten ich speichere und warum.

Um das Cloud-Abo zu kaufen, musst du mindestens 18 Jahre alt sein.

## 2. Zuhause-Namen (kostenlos)

Mein Server beantwortet Namensabfragen für `home.oldphonehomecam.com`, damit die Seite jedes Zuhauses ein echtes Zertifikat erhält und Browser sie ohne Warnung öffnen.

- Der Dienst ist kostenlos und wird **wie besehen** bereitgestellt. Ich kann ihn ändern oder einschränken. Wenn ich vorhabe, ihn einzustellen, kündige ich das nach Möglichkeit 60 Tage vorher auf der Website und auf GitHub an. Ohne den Dienst funktioniert dein Zuhause weiterhin, aber der Browser zeigt eine Warnung an.
- Dein Zuhause erhält sein Zertifikat direkt von **Let's Encrypt**. Dabei akzeptiert es in deinem Namen als Teilnehmer von Let's Encrypt dessen Teilnehmervereinbarung (<https://letsencrypt.org/repository/>). Wenn du die Vereinbarung nicht akzeptierst, schalte Zuhause-Namen aus.
- Let's Encrypt begrenzt die Zahl der Zertifikate, die es ausstellt. Ein neues Zuhause muss deshalb eventuell warten.
- Die Namen verweisen nur auf Adressen innerhalb eines Heimnetzes.

### Von unterwegs ansehen (kostenlos)

Du kannst **einen** Computer zu Hause mit einem kostenlosen Konto unter `app.oldphonehomecam.com` verbinden (`./install.sh link`), um deine Kameras von unterwegs anzusehen.

- **Deine Videos bleiben auf deinem Computer.** Auf meinem Server wird nichts gespeichert; Live-Video und Aufnahmen laufen nur während des Ansehens über meinen Server an deinen Browser durch.
- **Grenzen:** ein verbundenes Zuhause pro kostenlosem Konto, bis zu **10 GB im Monat** Übertragungsvolumen und ein Zeitlimit pro Live-Stream (standardmäßig 30 Minuten).
- Der Dienst ist kostenlos und wird **wie besehen** bereitgestellt. Ich kann ihn ändern oder einschränken. Wenn ich vorhabe, ihn einzustellen, kündige ich das nach Möglichkeit 60 Tage vorher auf der Website und auf GitHub an. Ohne ihn funktioniert dein Zuhause in deinem Heim-WLAN weiterhin.

## 3. Das Cloud-Abo

### Was du bekommst

Für **3 US$ im Monat oder 29 US$ im Jahr pro Zuhause, einschließlich aller Steuern, die ich erheben muss** (in Brasilien R$ 15 oder R$ 149, im Euroraum 3 € oder 29 €. Anderswo zeigt die Bezahlseite den Preis in US-Dollar umgerechnet in deine Währung an. Dieser Betrag wird abgebucht):

- Ich betreibe dein Zuhause für dich (deine Kameras senden direkt an meinen Server, ohne Computer zu Hause) oder speichere eine Kopie deines eigenen Zuhauses.
- Du kannst von überall zuschauen.
- Ich bewahre alles, was dein Zuhause bei mir speichert (Videos, Bilder und Angaben zu den Videos), **bis zu 180 Tage lang und bis zu einem Speicherlimit von 100 GB** auf. Tagesrückblicke speichere ich 30 Tage lang. Ältere Aufnahmen werden automatisch gelöscht. Ist das Limit erreicht, werden die ältesten Aufnahmen zuerst gelöscht.
- Wenn du mehr Platz brauchst, bekommst du für **2 US$ im Monat oder 19 US$ im Jahr je weitere 100 GB** (in Brasilien R$ 10 oder R$ 99, im Euroraum 2 € oder 19 €) mehr Speicherplatz im selben Abo.

### Zahlung

- Du bezahlst per Karte über **Stripe**. Ich sehe deine Kartennummer nie.
- **Der erste Monat ist einmalig kostenlos.** Er beginnt, wenn du dich registrierst. Für dieselbe E-Mail-Adresse, dieselbe Karte oder dasselbe Zuhause gibt es den kostenlosen Monat nur einmal. Wenn ich das schon vor der Zahlung feststellen kann (an deiner E-Mail-Adresse), verlangt die Bezahlseite die erste Zahlung gleich zu Beginn. Wenn ich es erst nach der Registrierung feststellen kann (an deiner Karte oder am verknüpften Zuhause), endet dein kostenloser Monat zu diesem Zeitpunkt. Stripe zieht die erste Zahlung ein und ich schreibe dir eine E-Mail.
- Stripe fragt bei der Registrierung nach deiner Karte. **Wenn du nicht kündigst, zieht Stripe am Ende des kostenlosen Monats 3 US$ ein (oder den oben genannten Preis in deiner Währung). Danach zieht Stripe den Betrag jeden Monat am selben Tag ein (beim Jahresabo 29 US$ und danach jedes Jahr), bis du kündigst.**
- Auf der Bezahlseite und in der Bestätigungs-E-Mail von Stripe stehen der Preis, das Datum der ersten Abbuchung und die Anleitung zur Kündigung. Ich schreibe dir etwa 7 Tage vor Ende deines kostenlosen Monats eine E-Mail.
- Wenn du in US-Dollar bezahlst, kann deine Bank eigene Gebühren berechnen. Wenn die Bezahlseite deine Währung anzeigt, ist die Umrechnung im Preis schon berücksichtigt.
- Ein Abo gilt für ein Zuhause.

### Dein Konto

- Gleich nach der Registrierung schicke ich dir per E-Mail deine Zugangsdaten für **app.oldphonehomecam.com**: deine E-Mail-Adresse und ein vorläufiges Passwort. Bei der ersten Anmeldung legst du ein eigenes Passwort fest. Das vorläufige Passwort funktioniert danach nicht mehr.
- Du meldest dich mit deiner E-Mail-Adresse und deinem Passwort an. Du kannst die Anmeldung in zwei Schritten einschalten.
- Wenn du eine Kopie deines eigenen Zuhauses speichern willst, findest du auf deiner Kontoseite einen Einmalcode. Dein Computer zu Hause verknüpft sich damit (`./install.sh link <code>`).
- Gib dein Passwort nicht weiter. Du bist dafür verantwortlich, was mit deinen Zugangsdaten geschieht, es sei denn, ich habe es verschuldet.

### Kündigung

- Du kannst **jederzeit** im **Abrechnungsportal** kündigen (Stripe betreibt es, und auf jedem Beleg findest du den Link dorthin).
- Dein Abo läuft bis zum Ende des Monats weiter, für den du bezahlt hast.
- Wenn du im kostenlosen Monat kündigst, zahlst du nichts.

**Widerruf.** Wenn du Verbraucher in der EU oder im Vereinigten Königreich bist, kannst du den Vertrag innerhalb von 14 Tagen nach der Registrierung ohne Angabe von Gründen widerrufen. In Brasilien beträgt diese Frist 7 Tage. Der erste Monat ist kostenlos. Wenn du in dieser Frist im Abrechnungsportal kündigst oder mir eine E-Mail schreibst, kostet dich das nichts. Du kannst das Muster-Widerrufsformular am Ende dieser Bedingungen verwenden oder einfach an {{< param "contactEmail" >}} schreiben.

### Rückerstattungen

Wenn du kündigst, erstatte ich keinen Teil eines Monats. Wenn der Dienst für dich in einem Monat nicht funktioniert hat, für den du bezahlt hast, schreib mir innerhalb von 30 Tagen. Ich erstatte dir dann diesen Monat. Deine Rechte nach dem Verbraucherschutzrecht an deinem Wohnort bleiben bestehen.

### Preisänderungen

Ich schreibe dir mindestens **30 Tage** vor einer Preisänderung, die dich betrifft, eine E-Mail. Der neue Preis gilt ab deiner nächsten Zahlung nach diesen 30 Tagen. Wenn du mit dem neuen Preis nicht einverstanden bist, kündige vorher.

### Wenn dein Abo endet

Wenn du kündigst, endet dein Abo am Ende des bezahlten Monats. Es endet auch, wenn Stripe nach einer fehlgeschlagenen Zahlung keine weiteren Zahlungsversuche unternimmt. Dann gilt:

1. Auf dein Cloud-Konto hast du **30 Tage lang nur Lesezugriff**. Du kannst dich anmelden, zuschauen und Aufnahmen herunterladen. **In der Cloud wird nichts Neues gespeichert. Wenn ich dein Zuhause betreibe, hören deine Kameras auf aufzunehmen** (siehe Abschnitt 7). Solange du nur Lesezugriff hast, wird nichts aufgrund seines Alters gelöscht: Du behältst, was am Ende deines Abos vorhanden war.
2. Nach diesen 30 Tagen werden dein Konto und **alle zugehörigen Aufnahmen endgültig gelöscht.**
3. **Der eigene Ordner deines Zuhauses auf deinem Computer bleibt immer unangetastet.**

Wenn du innerhalb der 30 Tage wieder zahlst, wird alles so wiederhergestellt, wie es war.

## 4. Deine Aufnahmen und die Menschen darauf

**Du entscheidest, wohin deine Kameras zeigen, und bist für ihre Aufnahmen verantwortlich.** Aufnahmen von Menschen sind fast überall gesetzlich geregelt. Die Regeln unterscheiden sich je nach Land und Bundesstaat. Diese Gesetze gelten unabhängig davon, wie du die Software betreibst. Beim Cloud-Abo ist ihre Einhaltung auch eine Voraussetzung nach diesen Nutzungsbedingungen.

- **Informiere die Menschen.** Sag den Menschen, die mit dir zusammenleben, und deinen Gästen, dass es Kameras gibt. Bring ein Hinweisschild an, wenn das Gesetz es verlangt. Hol die Einwilligung ein, wenn das Gesetz sie vorschreibt.
- **Menschen, die bei dir zu Hause arbeiten**, etwa Kinderbetreuer, Reinigungskräfte und Pflegekräfte, genießen oft besonderen Schutz. Eventuell musst du sie schriftlich informieren.
- **Nie an privaten Orten:** in Bädern, Umkleiden, Schlafzimmern von Gästen oder Beschäftigten oder an anderen Orten, an denen Menschen Privatsphäre erwarten.
- **Nachbarn und die Straße.** Richte die Kameras auf dein eigenes Zuhause. Filme das Zuhause deiner Nachbarn oder öffentliche Bereiche nur so weit, wie das örtliche Recht es erlaubt. In der EU kann eine Kamera, die einen öffentlichen Bereich filmt, Pflichten nach der DSGVO für dich mit sich bringen.
- **Kinder.** Kameras können Kinder filmen. Du bist für diese Aufnahmen verantwortlich.
- **Anfragen.** Wenn dich jemand, den du gefilmt hast, bittet, seine Aufnahmen einzusehen oder zu löschen, beantwortest du die Anfrage. Ich helfe dir, wenn die Aufnahmen im Cloud-Abo liegen.

**Deine Aufnahmen gehören dir.** Du erlaubst mir, sie zu speichern, zu kopieren, zu senden und zu löschen, ausschließlich um dir das Cloud-Abo bereitzustellen.

## 5. Was du nicht tun darfst

Das darfst du mit Zuhause-Namen oder dem Cloud-Abo nicht tun:

- Menschen heimlich oder dort aufnehmen, wo Aufnahmen verboten sind.
- Jemandem nachstellen, jemanden belästigen, ausspionieren oder kontrollieren, auch in einer Partnerschaft oder in der Familie.
- Sexuelle Bilder einer Person ohne ihre Einwilligung oder Bilder, die ein Kind sexuell ausbeuten, speichern oder weitergeben.
- Gesetze oder die Rechte anderer verletzen.
- Auf ein fremdes Zuhause, Konto oder eine fremde Kamera zugreifen.
- Meinen Server oder den Namensdienst angreifen, überlasten oder ausforschen oder ihn zur Verstärkung von Angriffen nutzen.
- Begrenzungen umgehen, etwa für neue Namen oder Anmeldungen.
- Das Cloud-Abo weiterverkaufen oder ein Abo für mehrere Zuhause nutzen.

Wenn du dagegen verstößt, kann ich dein Konto sperren oder schließen (Abschnitt 9) und rechtswidrige Inhalte melden, wenn das Gesetz es verlangt.

## 6. Wenn ich Aufnahmen für dich speichere

Beim Cloud-Abo speichere ich Aufnahmen für dich als dein Auftragsverarbeiter (Art. 28 DSGVO). Dazu verpflichte ich mich:

- Ich handle nur auf deine Weisung, also nach den Einstellungen, die du auswählst.
- Ich behandle die Aufnahmen vertraulich. Nur ich habe Zugriff.
- Ich schütze sie, wie es in Abschnitt 14 der Datenschutzerklärung beschrieben ist.
- Ich setze nur meinen Hostinganbieter als Unterauftragsverarbeiter ein und kündige dir jede Änderung 30 Tage vorher an, damit du widersprechen oder kündigen kannst.
- Ich helfe dir bei der Beantwortung von Anfragen gefilmter Personen.
- Ich informiere dich unverzüglich über eine Datenschutzverletzung.
- Wenn dein Abo endet, lösche ich alles nach den in Abschnitt 3 genannten Fristen.
- Ich gebe dir die Informationen, die du brauchst, um das alles zu prüfen.

## 7. Kein Alarm- oder Notfalldienst

Old Phone Home Cam nimmt Bewegungen auf, damit du später nachsehen kannst, was passiert ist. **Es ist kein Sicherheits-, Alarm- oder Überwachungsdienst.** Niemand beobachtet deine Kameras, und der Dienst ruft niemanden an. Derzeit versendet er keine Warnmeldungen.

**Verlass dich nicht darauf, dass der Dienst Menschen, Haustiere oder dein Eigentum schützt.** Nutze ihn nicht als Ersatz für jemanden, der ein Baby beaufsichtigt oder nach einem Menschen schaut, der Pflege braucht.

Aufnahmen können ausbleiben: wegen des Akkus oder der Temperatur eines Handys, weil Android die App beendet, weil das WLAN, das Internet, dein Computer zu Hause oder mein Server ausfällt, weil die Festplatte voll oder die Sicht versperrt ist oder weil eine Bewegung unentdeckt bleibt.

Ruf im Notfall die örtliche Notrufnummer an.

## 8. Verfügbarkeit

Ich betreibe den Dienst allein. Ich versuche, ihn am Laufen zu halten, **garantiere aber keine Verfügbarkeit.** Mein Server kann wegen Wartung oder Störungen ausfallen, manchmal ohne Vorankündigung. Wenn ich dein Zuhause betreibe und mein Server ausfällt, nehmen deine Kameras möglicherweise nicht auf oder verlieren Aufnahmen.

Ich kann Funktionen ändern. Wenn durch eine Änderung etwas Wesentliches im Cloud-Abo wegfällt, schreibe ich dir 30 Tage vorher eine E-Mail, und du kannst kündigen. Wenn ich das Cloud-Abo endgültig einstelle, kündige ich das mindestens **60 Tage vorher** an, damit du deine Aufnahmen herunterladen kannst. Ich erstatte dir jeden Monat, den du bezahlt hast und nicht nutzen kannst.

Bewahre von allem Wichtigen eine eigene Kopie auf.

## 9. Kündigung, Sperrung und Schließung

**Du** kannst jederzeit aufhören. Kündige dazu im Abrechnungsportal. Wenn dein Konto oder dein Zuhause-Name früher gelöscht werden soll, schreib an {{< param "contactEmail" >}}.

**Ich** kann dein Konto sperren oder schließen, wenn du gegen Abschnitt 4 oder 5 oder gegen das Gesetz verstößt, wenn dein Konto den Dienst oder andere Menschen gefährdet oder wenn eine Behörde es verlangt. Wenn möglich, warne ich dich zuerst und gebe dir Zeit, das Problem zu beheben. Bei einem schweren Verstoß, etwa einer Kamera in einem Bad oder einem Angriff auf den Server, tue ich das nicht. Wenn ich ein bezahltes Konto ohne triftigen Grund nach diesen Bedingungen schließe, erstatte ich dir den Rest des bezahlten Monats. Danach gilt Abschnitt 3 „Wenn dein Abo endet“. Wenn ich ein Konto wegen eines schweren Verstoßes schließe, gibt es keinen Lesezugriff: Ich lösche das Konto oder bewahre nur auf, was ich laut Gesetz aufbewahren muss (zum Beispiel für die Behörden).

## 10. Gewährleistung und Haftung

Zuhause-Namen werden **wie besehen** bereitgestellt. Ich stelle das Cloud-Abo mit angemessener Sorgfalt und Sachkunde bereit. Darüber hinaus verspreche ich, soweit gesetzlich zulässig, weder einen unterbrechungsfreien Betrieb noch, dass der Dienst jedes Ereignis aufzeichnet oder sich für deinen Zweck eignet.

Soweit gesetzlich zulässig:

- Ich hafte nicht für mittelbare Schäden oder für etwas, das eine Kamera nicht aufgezeichnet hat.
- Ich hafte nicht für Diebstahl, Einbrüche, Brand, Verletzungen oder andere Ereignisse, die die Kameras nicht aufgezeichnet oder verhindert haben.
- Ich hafte nicht dafür, was du aufnimmst oder wie du die Aufnahmen verwendest.
- Meine gesamte Haftung dir gegenüber ist pro Jahr auf den Betrag begrenzt, den du mir in den 12 Monaten vor dem Anspruch bezahlt hast, oder auf 50 US$, wenn du nur die kostenlosen Dienste nutzt.

**Diese Bedingungen beschränken meine Haftung nicht, soweit sie gesetzlich nicht beschränkt werden darf**, etwa bei Tod oder Verletzung durch meine Fahrlässigkeit oder bei Betrug. Auch deine Rechte als Verbraucher bleiben bestehen.

## 11. Ansprüche wegen deiner Aufnahmen

Wenn jemand einen Rechtsanspruch gegen mich geltend macht, weil du gegen Abschnitt 4 oder 5 verstoßen hast, erklärst du dich bereit, meine daraus entstehenden angemessenen Kosten zu tragen, soweit das Gesetz es erlaubt.

## 12. Änderungen dieser Bedingungen

Ich trage das neue Datum oben ein und informiere Cloud-Kunden bei einer wesentlichen Änderung mindestens **30 Tage** vorher per E-Mail. Wenn du mit der Änderung nicht einverstanden bist, kündige, bevor sie gilt. Jede frühere Fassung ist öffentlich auf GitHub.

## 13. Anwendbares Recht und Streitigkeiten

Es gilt brasilianisches Recht. Die Gerichte dieses Landes entscheiden über Streitigkeiten. Als Verbraucher behältst du den gesetzlichen Schutz deines Wohnorts und kannst dich an die dortigen Gerichte wenden. Wenn wir uns uneinig sind, schreib mir bitte zuerst. Die meisten Probleme lassen sich im Gespräch lösen.

## 14. Kontakt

- **Fragen zum Produkt und Fehlermeldungen:** GitHub-Issues unter {{< param "repoUrl" >}}. **Issues sind öffentlich.** Veröffentliche dort keine Videos, Bilder, Passwörter oder persönlichen Angaben.
- **Abrechnung, Karte, Belege und Kündigung:** das Abrechnungsportal, das auf jedem Beleg verlinkt ist.
- **Nur für vertrauliche Anliegen:** {{< param "contactEmail" >}}. Nutze die Adresse für Datenschutzanfragen, Probleme mit dem Konto oder der Rückerstattung, die nicht öffentlich sein können, und rechtliche Mitteilungen. Sie ist nicht für Produktsupport gedacht.

## 15. Weitere Bestimmungen

- Wenn ein Gericht einen Teil dieser Bedingungen für unwirksam erklärt, gilt der Rest weiter.
- Du darfst dein Konto nur mit meiner Zustimmung übertragen. Ich kann diese Bedingungen an jemanden übertragen, der den Dienst übernimmt. Ich sage dir vorher Bescheid, und du kannst kündigen.
- Diese Bedingungen und die Datenschutzerklärung bilden die gesamte Vereinbarung über meine Dienste.

---

## Anhang: Muster-Widerrufsformular

Füll das Formular nur aus und schick es ab, wenn du den Vertrag widerrufen willst (Abschnitt 3).

> An: {{< param "operatorName" >}}, {{< param "contactEmail" >}}
>
> Hiermit widerrufe ich meinen Vertrag über das Cloud-Abo.
>
> Registriert am: \_\_\_\_\_\_ · Name: \_\_\_\_\_\_ · E-Mail-Adresse bei der Registrierung: \_\_\_\_\_\_ · Datum: \_\_\_\_\_\_

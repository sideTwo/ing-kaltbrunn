# ing-kaltbrunn.de – Relaunch 2026

Webseite für das Ingenieurbüro Kaltbrunn (Kfz-Sachverständiger Nurettin Sogukcesme, Heppenheim).
Konzept C „Prüfstand“ (seit 2026-12-23): räumliche Prüf-Oberfläche mit erhabenen Karten, dunklen Navy-Ebenen, Pillen und kräftigen, schmalen Titeln
(Sofia Sans Semi Condensed). Genau ein Akzent: Kaltbrunn-Blau #003DA5 aus dem Logo. Stilvorlage war ein Dribbble-Shot (InspectAI von RonDesignLab),
übernommen ist nur das Prinzip.

- **Prüfstand** (Startseite, `pruefstand()` in `_quelle/bausteine.mjs`): fünf echte Fälle als Reiter, Messpunkte und Fadenkreuz auf dem Foto,
  daneben die Akte mit den Befunden. Punkte stehen in `BEFUNDE` (`_quelle/helfer.mjs`), Angaben in % des Fotos.
- **Ebenen**: Grund, Wanne (`.stimmen`), Karte (`.karte`), dunkle Bühne (`.nacht` stellt nur die Farbvariablen um). `data-neigen` = Karte neigt sich zur Maus.
- **Seitenkopf**: `grund` = Foto als dunkles Band, `bild` = Anlage als Karte. Jede dritte Inhaltskarte ist automatisch dunkel (`abschnitt()`).
- **Messzeichnungen** (`_quelle/zeichnungen.mjs`) für Leistungen ohne eigenes Foto. Sobald echte Fotos da sind, in `LEISTUNGSFOTO` eintragen.
- **Schriften**: Titel in Sofia Sans Semi Condensed (`--titel`, von Bilal gewählt), Fließtext und Buttons in Host Grotesk (`--schrift`). Beide lokal in `schrift/`.
- **Anruf-Button nur einmal**: oben in der Kopfzeile, am Handy in der Leiste unten. Im Inhalt stehen WhatsApp und Anfrage, die Nummer höchstens als Text.
- **Knöpfe**: immer über `knopf({ text, href, ico, art, attr })` in `_quelle/helfer.mjs`. Farben je Art als Variablen `--k-…` in `stil.css`, `--an` = 0 Ruhe / 1 gefüllt.
- **Wer zahlt?**: Ring und Balken zeigen den Anteil der Gegenseite. Die Rechtslage dazu steht in `QUELLEN` (`helfer.mjs`) und auf `/ablauf-und-kosten/`.
- **Was ist passiert?**: Text bleibt im Browser, bis er per WhatsApp oder über das Formular verschickt wird.

Frühere Konzepte: A „Das Gutachten“ in `../_material/konzept-a/`, B „Streiflicht“ (dunkel, gelb) im Commit `8b6db26`.

## Bauen

```
node _quelle/bauen.mjs
```

Erzeugt alle HTML-Seiten, `sitemap.xml`, `robots.txt` und `llms.txt`. **Erzeugte HTML nie von Hand ändern.**
Der Build prüft Title (≤ 60), Description (70–155), genau ein h1 und tote interne Links.

- `_quelle/helfer.mjs`: Betriebsdaten, Stand-Datum, Leistungen, Bewertungen, Anlagen (Fotos)
- `_quelle/seiten.mjs`, `leistungen.mjs`, `fragen.mjs`: Inhalte
- `_quelle/bausteine.mjs`: wiederkehrende Bausteine (Prüfstand, Kosten-Ring, Abschnitt, Formular, Lageskizze)
- `assets/stil.css`, `assets/seite.js`: Gestaltung und Verhalten
- Bilder: `../_material/werkzeug/bilder-bauen.sh` (AVIF + WebP, EXIF entfernt)

Vorschau: `.claude/launch.json` → `ing-kaltbrunn`, http://localhost:5070/ing-kaltbrunn/

## Vor dem Livegang

1. In `_quelle/bauen.mjs` `LIVE = true` setzen (entfernt `noindex`, 404-Basis auf `/`), neu bauen.
2. **Postfach `website@ing-kaltbrunn.de` im KAS anlegen** (Absender des Formulars, sonst SPF-Fehler).
   Empfänger ist `info@ing-kaltbrunn.de` (`kontakt.php`).
3. `.htaccess` erst aktivieren, wenn SSL für Domain und www aktiv ist.
4. Upload als ZIP (Inhalt dieses Ordners ohne `_quelle`, `README.md`, `.gitignore`), im KAS-WebFTP entpacken, ZIP löschen.
5. Search Console: neue Sitemap einreichen.

Die URLs `/`, `/impressum/`, `/datenschutz/` bleiben gleich wie auf der alten Astro-Seite.

## Offene Punkte – nur der Kunde kann sie beantworten

- Preise oder Preisrahmen (Wertgutachten, Gutachten prüfen, technische Analyse). Bisher steht nur „vorher genannt“.
- Kommt er zur Besichtigung zum Kunden? Wie weit? (Einsatzgebiet ist bisher Text aus der alten Seite)
- Eigene Arbeitsfotos und ein größeres Porträt (bisher nur 256 px), dazu je ein Foto zu Wertgutachten, Lkw/Transporter und Wohnmobil
- Nachweise zu VDA 6.3, DGQ und Hochvolt-Qualifikation: Bezeichnung und Jahr bestätigen
- Echte Fälle mit Ort, falls Ortsseiten gewünscht sind
- Messpunkte auf den Fotos (`BEFUNDE`): sitzen sie fachlich richtig?
- Rechtstexte „Wer zahlt?“ und „Worauf sich das stützt“ gegenlesen, am besten auch vom Anwalt
- USt-IdNr. für das Impressum, falls vorhanden
- Alle Texte gegenlesen, besonders „nie im Auftrag von Versicherungen“ und die Angaben zur Wertminderung
- Vertrag zur Auftragsverarbeitung mit ALL-INKL abgeschlossen?
- Google-Unternehmensprofil und neue Bewertungen pflegt er selbst.

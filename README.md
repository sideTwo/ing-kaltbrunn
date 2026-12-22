# ing-kaltbrunn.de – Relaunch 2026

Webseite für das Ingenieurbüro Kaltbrunn (Kfz-Sachverständiger Nurettin Sogukcesme, Heppenheim).
Konzept B „Streiflicht“: Der Gutachter macht sichtbar, was man mit bloßem Auge nicht sieht. Dunkler Lack-Graphit,
Prüflicht-Gelb als einziger Akzent, Saira Semi Condensed + Atkinson Hyperlegible. Im Hero spiegeln sich Lichtstreifen
wie im Lack und verdrehen sich um den Mauszeiger zu einer „Delle“ (Canvas, `assets/seite.js`). Fotos sind „Anlagen“:
Mit der Maus wird das Bild zur Prüflampe und zeigt die Befund-Punkte (`BEFUNDE` in `_quelle/helfer.mjs`, Angaben in %).
Konzept A „Das Gutachten“ wurde verworfen und liegt in `../_material/konzept-a/`.

## Bauen

```
node _quelle/bauen.mjs
```

Erzeugt alle HTML-Seiten, `sitemap.xml`, `robots.txt` und `llms.txt`. **Erzeugte HTML nie von Hand ändern.**
Der Build prüft Title (≤ 60), Description (70–155), genau ein h1 und tote interne Links.

- `_quelle/helfer.mjs`: Betriebsdaten, Stand-Datum, Leistungen, Bewertungen, Anlagen (Fotos)
- `_quelle/seiten.mjs`, `leistungen.mjs`, `fragen.mjs`: Inhalte
- `_quelle/bausteine.mjs`: wiederkehrende Bausteine (Schriftfeld, Abschnitt, Formular, Lageskizze)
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
- Eigene Arbeitsfotos und ein größeres Porträt (bisher nur 256 px)
- Nachweise zu VDA 6.3, DGQ und Hochvolt-Qualifikation: Bezeichnung und Jahr bestätigen
- Echte Fälle mit Ort, falls Ortsseiten gewünscht sind
- USt-IdNr. für das Impressum, falls vorhanden
- Alle Texte gegenlesen, besonders „nie im Auftrag von Versicherungen“ und die Angaben zur Wertminderung
- Vertrag zur Auftragsverarbeitung mit ALL-INKL abgeschlossen?
- Google-Unternehmensprofil und neue Bewertungen pflegt er selbst.

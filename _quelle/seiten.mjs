// Inhalte aller Seiten außer den Leistungsseiten (die stehen in leistungen.mjs).

import { DOMAIN, BETRIEB, STAND, ANLAGEN, STIMMEN, QUELLEN, PFEIL } from "./helfer.mjs";
import {
  abschnitt, marke, eyebrow, knoepfe, figurAnlage, pruefstand, quellen, ansprechpartner, tabelle, fragenListe, fragenSchema,
  stimmen, seitenkopf, schluss, leistungsZeilen, formular, lageskizze, mappe, rueckfrage,
} from "./bausteine.mjs";
import { leistungsSeiten, leistungenHub } from "./leistungen.mjs";
import { GRUPPEN, ALLE_FRAGEN, frage } from "./fragen.mjs";

const ORTSLISTE = "Heppenheim, Bensheim, Lorsch, Zwingenberg, Bürstadt, Lampertheim, Biblis, Viernheim, Weinheim, Lindenfels, Fürth im Odenwald, Mannheim, Worms, Darmstadt und Heidelberg";

const ABLAUF = [
  ["Anfrage", `Sie rufen an oder schreiben per WhatsApp: ${BETRIEB.telefon.replace(" ", "&nbsp;")}. Wir klären, was passiert ist und welches Gutachten Sie brauchen. Die Erstanfrage ist kostenlos.`],
  ["Besichtigung", "Wir vereinbaren einen Termin. Ich sehe mir das Fahrzeug an und dokumentiere den Schaden mit Fotos und Maßstab, bevor repariert wird."],
  ["Gutachten", "Ich kalkuliere die Reparatur und ermittle Wertminderung, Wiederbeschaffungswert und Reparaturdauer. Alles nachvollziehbar begründet."],
  ["Regulierung", "Sie bekommen das Gutachten und reichen es bei der Versicherung des Unfallgegners oder über Ihren Anwalt ein."],
];
const ablaufListe = () => `<ol class="ablauf">
${ABLAUF.map(([t, x], i) => `  <li class="karte ablauf__schritt" data-neigen="3"><b class="ablauf__nr" aria-hidden="true">${i + 1}</b><span class="ablauf__balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span><h3>${t}</h3><p>${x}</p></li>`).join("\n")}
</ol>`;

const kontaktDaten = (s) => `<dl class="karte daten">
  <div><dt>Telefon und WhatsApp</dt><dd><a href="${BETRIEB.telefonLink}">${BETRIEB.telefon}</a></dd></div>
  <div><dt>Erreichbar</dt><dd>${BETRIEB.zeitenLang}</dd></div>
  <div><dt>E-Mail</dt><dd><a href="mailto:${BETRIEB.mail}">${BETRIEB.mail}</a></dd></div>
  <div><dt>Büro</dt><dd>${BETRIEB.name}<br>${BETRIEB.strasse}<br>${BETRIEB.plz} ${BETRIEB.ort}<br><a class="link" href="${BETRIEB.route}" rel="noopener">Route planen ${PFEIL}</a></dd></div>
</dl>
<div class="karte nacht nacht--karte bereit"><h3>Gut, wenn Sie das zur Hand haben</h3>
  <ul><li>Fahrzeugschein</li><li>Daten des Unfallgegners</li><li>Schadennummer, falls vorhanden</li><li>Ihre Fotos vom Unfallort</li></ul>
  <p>Fehlt etwas, ist das kein Grund zu warten. <a class="link" href="${s.u("nach-dem-unfall/")}">Was nach dem Unfall zu tun ist</a></p></div>`;

/* =========================== Startseite =========================== */
const FAELLE = [
  ["bmw-x1-streifschaden", "BMW X1"],
  ["toyota-corolla-stossfaenger", "Corolla, Heck"],
  ["bmw-dellensegel-lack", "Delle im Lack"],
  ["toyota-corolla-heck-links", "Corolla, Achse"],
  ["audi-a6-heck-rechts", "Audi A6"],
];
function startseite(s) {
  const kurzfragen = ["Wer zahlt das Gutachten", "Darf ich den Gutachter", "Ab welcher Schadenhöhe", "Darf ich das Auto vor", "In welchem Gebiet"].map(frage);
  return {
    pfad: "",
    titel: "Kfz-Gutachter Heppenheim – Ingenieurbüro Kaltbrunn",
    beschreibung: "Kfz-Gutachter und Kfz-Sachverständiger in Heppenheim: Unfallgutachten, Wertgutachten, Gegengutachten. Nach unverschuldetem Unfall zahlt der Gegner.",
    llms: { name: "Startseite", text: "Überblick: Leistungen, wer das Gutachten zahlt, Aufnahmen aus Gutachten, Ihr Recht nach dem Unfall, Ablauf, Gebiet, Kontakt." },
    klasse: "start",
    inhalt: `<section class="start-kopf rahmen">
  <h1>Kfz<span class="bs">-</span>Gutachter <em>in Heppenheim</em></h1>
  <p class="lead">War der Unfall nicht Ihre Schuld, zahlt die Versicherung des Unfallgegners das Gutachten. Den Kfz-Sachverständigen wählen Sie selbst. Ich bin Ingenieur und arbeite nie im Auftrag einer Versicherung.</p>
  ${knoepfe("#kontakt")}
</section>
${pruefstand(s, FAELLE)}
<section class="satz nacht" aria-labelledby="satz-titel">
  <div class="satz__bild" aria-hidden="true">${s.bild("mercedes-e-klasse-front-massstab", { alt: "", sizes: "(min-width: 1000px) 66vw, 100vw" })}</div>
  <div class="rahmen satz__innen">
  <h2 id="satz-titel">Was nicht fotografiert ist, hat es im Streit nicht gegeben.</h2>
  <div class="karte satz__karte" data-neigen="2">
    <p>Eine Versicherung, die kürzen will, sucht die Lücke in der Dokumentation. Deshalb lieber dreißig Aufnahmen zu viel als eine zu wenig. Der Maßstab im Bild hält die Höhe über der Fahrbahn fest und ist oft das Einzige, womit sich eine falsche Schadendarstellung widerlegen lässt.</p>
    <p class="hinweis">Alle Bilder stammen aus abgeschlossenen Aufträgen. Kennzeichen sind unkenntlich gemacht.</p>
  </div>
  </div>
</section>
${abschnitt({ nr: "1", rand: "Leistungen", notiz: "Sechs Arten von Gutachten, ein Ansprechpartner.", frei: true, inhalt: `<h2>Wobei ich Ihnen helfe</h2>
${leistungsZeilen(s)}
<p><a class="link" href="${s.u("leistungen/")}">Welches Gutachten passt zu Ihnen? Zur Übersicht ${PFEIL}</a></p>` })}
<section class="recht rahmen" aria-labelledby="recht-titel">
  <div class="recht__innen">
    ${marke("2", "Ihr Recht")}
    <h2 id="recht-titel">Nach einem unverschuldeten Unfall entscheiden Sie.</h2>
    ${mappe(s)}
    <ol class="recht__punkte">
      <li><h3>Freie Gutachterwahl</h3><p>Sie dürfen Ihren Gutachter selbst wählen. Auf einen Gutachter, den die Versicherung des Unfallgegners schickt, müssen Sie sich nicht einlassen.</p></li>
      <li><h3>Kosten trägt der Verursacher</h3><p>Das Gutachten gehört zum Schaden. Bezahlt wird es von der Haftpflichtversicherung des Unfallverursachers.</p></li>
      <li><h3>Schutz vor Kürzungen</h3><p>Versicherungen rechnen Schäden gern klein. Ein unabhängiges Gutachten hält fest, was Ihnen zusteht, mit Fotos als Beweis.</p></li>
    </ol>
    <p class="recht__weiter"><a class="link" href="${s.u("ablauf-und-kosten/")}">Wer was bezahlt: Ablauf und Kosten ${PFEIL}</a> <a class="link" href="${s.u("nach-dem-unfall/")}">Checkliste nach dem Unfall ${PFEIL}</a></p>
  </div>
</section>
${abschnitt({ nr: "3", rand: "Zur Person", notiz: "Viele Kunden nennen mich einfach Nuri.", frei: true, inhalt: `<div class="person">
  <div class="person__text">
    <h2>Vom Blaumann über das Studium zum Gutachter</h2>
    <p>Angefangen habe ich als Nutzfahrzeug-Mechatroniker in der Werkstatt. Dann habe ich Maschinenbau studiert und als Qualitätsingenieur bei einem Premium-Automobilhersteller gearbeitet. Dort ging es jeden Tag um die Frage: Stimmt das, was hier gebaut wurde?</p>
    <p>Diese Frage stelle ich heute bei jedem Schaden. Wenn Sie anrufen, sprechen Sie direkt mit mir. Es gibt kein Callcenter.</p>
    <ul class="plaketten"><li>Prozessauditor VDA 6.3</li><li>DGQ-Qualitätsmanager</li><li>Elektrofachkraft für Hochvolt-Komponenten</li><li>15+ Jahre Branchenerfahrung</li></ul>
    <p><a class="link" href="${s.u("ueber-mich/")}">Mehr über mich ${PFEIL}</a></p>
  </div>
  ${ansprechpartner(s)}
  <ol class="weg">
    <li class="karte"><span>Werkstatt</span><strong>Nutzfahrzeug-Mechatroniker</strong></li>
    <li class="karte"><span>Studium</span><strong>B. Eng. Maschinenbau</strong></li>
    <li class="karte"><span>Industrie</span><strong>Qualitätsingenieur im Automobilbau</strong></li>
    <li class="karte weg__heute"><span>Heute</span><strong>Freier Kfz-Sachverständiger</strong></li>
  </ol>
</div>` })}
${abschnitt({ id: "stimmen", nr: "4", rand: "Stimmen", notiz: "Wörtlich aus dem Google-Profil, Namen gekürzt.", frei: true, inhalt: `${stimmen(3, 0, "Was meine Kunden auf Google schreiben")}` })}
${abschnitt({ nr: "5", rand: "Ablauf", notiz: "Vom ersten Anruf bis zur Zahlung.", frei: true, klasse: "nacht nachtband", inhalt: `<h2>So läuft ein Unfallgutachten ab</h2>\n${ablaufListe()}\n<p><a class="link" href="${s.u("ablauf-und-kosten/")}">Ablauf und Kosten im Detail ${PFEIL}</a></p>` })}
${abschnitt({ nr: "6", rand: "Kurz beantwortet", notiz: "Allgemeine Hinweise, keine Rechtsberatung.", beiseite: rueckfrage(s), inhalt: `<h2>Das fragen fast alle zuerst</h2>
${fragenListe(kurzfragen)}
<p><a class="link" href="${s.u("fragen/")}">Alle Fragen und Antworten ${PFEIL}</a></p>` })}
${abschnitt({ nr: "7", rand: "Gebiet", notiz: "Sitz: Mannheimer Straße 1, Heppenheim.", frei: true, inhalt: `<div class="gebiet nacht nacht--karte">
  <div>
    <h2>Von Heppenheim aus für die ganze Region</h2>
    <p>Mein Büro liegt in Heppenheim an der Bergstraße. Ich bin ${BETRIEB.region} tätig. Dazu gehören zum Beispiel ${ORTSLISTE}.</p>
    <p>Ihr Ort ist nicht dabei? Rufen Sie trotzdem an. Wir klären am Telefon, wie es am besten geht.</p>
  </div>
  ${lageskizze()}
</div>` })}
${abschnitt({ id: "kontakt", nr: "8", rand: "Kontakt", notiz: "Die Erstanfrage ist kostenlos.", frei: true, inhalt: `<h2>Schreiben Sie mir oder rufen Sie an</h2>
<div class="kontakt">
  ${formular(s)}
  <div class="kontakt__neben">${kontaktDaten(s)}</div>
</div>` })}`,
  };
}

/* =========================== Ablauf und Kosten =========================== */
function ablaufUndKosten(s) {
  const kette = [["ablauf-und-kosten/", "Ablauf und Kosten"]];
  return {
    pfad: "ablauf-und-kosten/", kette,
    titel: "Was kostet ein Kfz-Gutachten? Ablauf und Kosten",
    beschreibung: "Wer zahlt das Kfz-Gutachten? Nach unverschuldetem Unfall die gegnerische Versicherung. Übersicht für Haftpflicht, Kasko, Wertgutachten und Ablauf.",
    llms: { name: "Ablauf und Kosten", text: "Wer das Gutachten zahlt (Haftpflicht, Teilschuld, Kasko, Wertgutachten) und wie der Ablauf in vier Schritten ist." },
    inhalt: `${seitenkopf(s, { kette, eyebrow: "Die wichtigste Frage zuerst", grund: "audi-a5-front-massstab", h1: "Ablauf und Kosten eines <em>Kfz-Gutachtens</em>",
      lead: "Fast jeder fragt zuerst: Was kostet mich das? Die Antwort hängt davon ab, wer den Schaden verursacht hat.",
      kurzText: "Nach einem unverschuldeten Unfall kostet Sie das Gutachten nichts. Die Haftpflichtversicherung des Unfallverursachers zahlt es. Bei Wertgutachten, Kaskoschäden und Prüfungen ohne Unfallgegner zahlt der Auftraggeber." })}
${abschnitt({ nr: "1.0", rand: "Wer zahlt", notiz: "Allgemeine Hinweise, keine Rechtsberatung.", inhalt: `<h2>Wer das Gutachten bezahlt</h2>
${tabelle({ kopf: ["Ihre Lage", "Wer zahlt das Gutachten", "Gut zu wissen"], zeilen: [
  ["Unfall, der andere war allein schuld", "Haftpflichtversicherung des Unfallverursachers", "Sie wählen den Gutachter selbst. Gilt bei Schäden über der Bagatellgrenze (meist 750 bis 1.000 Euro)."],
  ["Unfall, Schuld geteilt", "Aufgeteilt nach der Haftungsquote", "Das Gutachten sichert den Schaden trotzdem, solange er sichtbar ist."],
  ["Unfall selbst verursacht (Vollkasko)", "Meist beauftragt Ihre Versicherung den Gutachter", "Eine eigene, zweite Einschätzung zahlen Sie in der Regel selbst."],
  ["Wild, Hagel, Sturm (Teilkasko)", "Wie bei der Kasko", "Schaden sofort fotografieren und melden."],
  ["Wertgutachten", "Sie als Auftraggeber", "Preis vorher erfragen."],
  ["Gutachten prüfen, Gegengutachten", "Je nach Fall", "Nach unverschuldetem Unfall können die Kosten zum Schaden gehören."],
] })}` })}
${abschnitt({ nr: "2.0", rand: "Ablauf", notiz: "Erstkontakt innerhalb von 24 Stunden.", frei: true, klasse: "nacht nachtband", inhalt: `<h2>So läuft es ab</h2>\n${ablaufListe()}` })}
${abschnitt({ nr: "3.0", rand: "Bereithalten", inhalt: `<h2>Was Sie bereithalten sollten</h2>
<ul class="liste">
  <li>Fahrzeugschein (Zulassungsbescheinigung Teil I)</li>
  <li>Name, Anschrift, Kennzeichen und Versicherung des Unfallgegners</li>
  <li>Schadennummer, falls die Versicherung schon eine vergeben hat</li>
  <li>Ihre Fotos vom Unfallort, falls vorhanden</li>
  <li>Rechnungen früherer Reparaturen und das Serviceheft</li>
</ul>
<p>Fehlt etwas davon, ist das kein Grund zu warten. Den Schaden zu sichern ist wichtiger.</p>` })}
${abschnitt({ nr: "4.0", rand: "Preis", notiz: "Wenn Sie selbst zahlen, kennen Sie den Preis vorher.", inhalt: `<h2>Wovon der Preis abhängt, wenn Sie selbst zahlen</h2>
<p>Bei Wertgutachten, Prüfungen und technischen Analysen zahlen Sie selbst. Der Aufwand hängt ab von:</p>
<ul class="liste">
  <li>der Fahrzeugart: Pkw, Nutzfahrzeug, Wohnmobil</li>
  <li>dem Umfang: kurze Bewertung oder ausführliches Gutachten</li>
  <li>dem Zweck: Kauf, Verkauf, Versicherung, Streitfall</li>
  <li>zusätzlichen Arbeiten wie einer Karosserievermessung</li>
</ul>
<p>Fragen Sie bei der kostenlosen Erstanfrage nach dem Preis für Ihren Fall.</p>` })}
${abschnitt({ nr: "5", rand: "Grundlagen", notiz: "Geprüft im Dezember 2026.", inhalt: `<h2>Worauf sich das stützt</h2>
<p>Dass die Gegenseite das Gutachten zahlt, steht so nicht wörtlich im Gesetz. Es folgt aus dem Schadensersatzrecht und aus Urteilen des Bundesgerichtshofs:</p>
${quellen()}` })}
${abschnitt({ nr: "6", rand: "Fragen", inhalt: `<h2>Häufige Fragen zu den Kosten</h2>\n${fragenListe(GRUPPEN[0].fragen.slice(0, 5))}` })}
${schluss(s)}`,
    schema: [fragenSchema(GRUPPEN[0].fragen.slice(0, 5))],
    zitate: QUELLEN,
  };
}

/* =========================== Nach dem Unfall =========================== */
const SCHRITTE = [
  ["Unfallstelle sichern", "Warnblinker an, Warnweste anziehen, Warndreieck aufstellen. Verletzte versorgen und den Notruf 112 wählen."],
  ["Polizei rufen, wenn nötig", "Immer, wenn Menschen verletzt sind, die Schuldfrage strittig ist, ein Beteiligter flüchten will oder Alkohol im Spiel sein könnte."],
  ["Fotos machen", "Übersicht der Unfallstelle, Endstellung der Fahrzeuge, Schäden aus der Nähe, Bremsspuren, Kennzeichen. Möglichst bevor die Fahrzeuge bewegt werden, wenn das gefahrlos geht."],
  ["Daten austauschen", "Name und Anschrift von Fahrer und Halter, Kennzeichen, Versicherung. Zeugen mit Telefonnummer notieren. Der Europäische Unfallbericht hilft dabei."],
  ["Nichts unterschreiben", "Geben Sie an der Unfallstelle kein Schuldanerkenntnis ab. Das ist nicht nötig und kann Ihnen später schaden."],
  ["Schaden melden", "Melden Sie den Schaden der Versicherung des Unfallgegners. Wenn Sie die Versicherung nicht kennen, hilft der Zentralruf der Autoversicherer anhand des Kennzeichens weiter."],
  ["Gutachter selbst wählen", "Sie müssen nicht den Gutachter nehmen, den die gegnerische Versicherung vorschlägt. Beauftragen Sie einen unabhängigen."],
  ["Werkstatt selbst wählen", "Auch die Werkstatt suchen Sie selbst aus. Lassen Sie erst reparieren, wenn der Schaden dokumentiert ist."],
  ["Mietwagen oder Nutzungsausfall", "Für die Zeit ohne Auto steht Ihnen ein Mietwagen oder eine Nutzungsausfallentschädigung zu. Wie lange, ergibt sich aus der Reparaturdauer im Gutachten."],
  ["Anwalt einschalten", "Nach einem unverschuldeten Unfall gehören auch die Anwaltskosten zum Schaden. Gerade wenn die Versicherung kürzt, lohnt sich das."],
];
function nachDemUnfall(s) {
  const kette = [["nach-dem-unfall/", "Nach dem Unfall"]];
  return {
    pfad: "nach-dem-unfall/", kette,
    titel: "Unfall gehabt? Was jetzt zu tun ist – Checkliste",
    beschreibung: "Unfall mit dem Auto: Was ist jetzt zu tun? Zehn Schritte von der Unfallstelle bis zur Regulierung, vom Kfz-Sachverständigen aus Heppenheim erklärt.",
    llms: { name: "Nach dem Unfall: was tun?", text: "Checkliste in zehn Schritten von der Unfallstelle bis zur Regulierung." },
    inhalt: `${seitenkopf(s, { kette, eyebrow: "Checkliste", grund: "toyota-corolla-stossfaenger", h1: "Nach dem Unfall: was jetzt <em>zu tun ist</em>",
      lead: "Ein Unfall bringt genug Ärger mit sich. Diese zehn Schritte helfen, dass Sie am Ende bekommen, was Ihnen zusteht.",
      kurzText: "Unfallstelle sichern, Fotos machen, Daten austauschen, nichts unterschreiben. Danach den Schaden melden und Gutachter und Werkstatt selbst wählen. Nach einem unverschuldeten Unfall zahlt die gegnerische Versicherung Gutachter, Mietwagen und Anwalt." })}
${abschnitt({ nr: "1.0", rand: "An der Unfallstelle", notiz: "Ausdrucken und ins Handschuhfach legen.", frei: true, inhalt: `<h2>Zehn Schritte nach einem Unfall</h2>
<ol class="checkliste">
${SCHRITTE.map(([t, x], i) => `  <li class="karte"><span class="checkliste__nr">${String(i + 1).padStart(2, "0")}</span><h3>${t}</h3><p>${x}</p></li>`).join("\n")}
</ol>
<p class="hinweis">Diese Liste gibt allgemeine Hinweise und ersetzt keine Rechtsberatung.</p>` })}
${abschnitt({ nr: "2.0", rand: "Danach", inhalt: `<h2>Und jetzt das Gutachten</h2>
<p>Wenn der Unfall nicht Ihre Schuld war, ist der wichtigste Schritt nach dem Melden das unabhängige Gutachten. Es legt fest, was die Versicherung zahlen muss. Was drinsteht und wer es bezahlt, steht unter <a class="link" href="${s.u("leistungen/unfallgutachten/")}">Unfallgutachten</a> und <a class="link" href="${s.u("ablauf-und-kosten/")}">Ablauf und Kosten</a>.</p>` })}
${schluss(s)}`,
    schema: [{
      "@type": "HowTo", name: "Was nach einem Autounfall zu tun ist", inLanguage: "de-DE",
      step: SCHRITTE.map(([t, x], i) => ({ "@type": "HowToStep", position: i + 1, name: t, text: x })),
    }],
  };
}

/* =========================== Fragen =========================== */
function fragenSeite(s) {
  const kette = [["fragen/", "Häufige Fragen"]];
  let n = 0;
  return {
    pfad: "fragen/", kette,
    titel: "Häufige Fragen zum Kfz-Gutachten – Kosten, Recht, Ablauf",
    beschreibung: "Wer zahlt das Gutachten, darf ich den Gutachter wählen, ab wann lohnt es sich? Antworten vom Kfz-Sachverständigen Nurettin Sogukcesme aus Heppenheim.",
    llms: { name: "Häufige Fragen", text: `${ALLE_FRAGEN.length} Fragen und Antworten zu Kosten, Recht, Ablauf und Qualifikation.` },
    seitentyp: "FAQPage",
    inhalt: `${seitenkopf(s, { kette, eyebrow: "Fragen und Antworten", grund: "toyota-corolla-heck-links", h1: "Häufige Fragen zum <em>Kfz-Gutachten</em>",
      lead: "Die Fragen, die mir am Telefon am häufigsten gestellt werden. Jede Antwort beginnt mit dem Wichtigsten.",
      kurzText: "Nach einem unverschuldeten Unfall wählen Sie den Gutachter selbst, und die Versicherung des Unfallgegners zahlt ihn. Bei Kasko, Wertgutachten und Prüfungen zahlt meist der Auftraggeber." })}
${GRUPPEN.map((g) => abschnitt({ nr: `${++n}.0`, rand: g.titel, notiz: n === 1 ? "Allgemeine Hinweise, keine Rechtsberatung." : "", inhalt: `<h2>${g.titel}</h2>\n${fragenListe(g.fragen)}` })).join("\n")}
${schluss(s, { titel: "Ihre Frage war nicht dabei?", text: `Rufen Sie an oder schreiben Sie per WhatsApp. ${BETRIEB.zeitenLang}.` })}`,
  };
}

/* =========================== Referenzen =========================== */
function referenzen(s) {
  const kette = [["referenzen/", "Referenzen"]];
  return {
    pfad: "referenzen/", kette,
    titel: "Referenzen – Aufnahmen aus echten Kfz-Gutachten",
    beschreibung: "Sieben Fälle aus echten Gutachten: Streifschaden, gebrochene Lenkachse, Delle im Dellensegel. Mit Fotos, Maßstab und Erklärung, dazu Kundenstimmen.",
    llms: { name: "Referenzen", text: "Sieben dokumentierte Fälle mit Fotos und Erklärung, dazu sechs Google-Bewertungen im Wortlaut." },
    seitentyp: "CollectionPage",
    inhalt: `${seitenkopf(s, { kette, eyebrow: "Anlagen 1 bis 7", grund: "bmw-x1-streifschaden", h1: "Aufnahmen aus meinen <em>Gutachten</em>",
      lead: "Alle Bilder stammen aus abgeschlossenen Aufträgen. Kennzeichen sind unkenntlich gemacht, Namen und Anschriften der Auftraggeber nenne ich nicht.",
      kurzText: "Ein Gutachten ist nur so gut wie seine Dokumentation. Diese sieben Fälle zeigen, worauf ich achte: Maßstab im Bild, Detailaufnahmen, verdeckte Schäden." })}
${abschnitt({ nr: "1.0", rand: "Fälle", notiz: "Klicken Sie ein Bild an, um es groß zu sehen.", frei: true, inhalt: `<h2 class="nur-leser">Sieben Fälle</h2>
<div class="faelle">
${ANLAGEN.map((a) => figurAnlage(s, a.bild, { mitText: true, klasse: "karte", id: a.bild, sizes: "(min-width: 1000px) 44vw, 100vw" })).join("\n")}
</div>` })}
${abschnitt({ nr: "2.0", rand: "Warum", inhalt: `<h2>Warum so viele Bilder?</h2>
<p>Eine Versicherung, die kürzen will, sucht die Lücke in der Dokumentation. Was nicht fotografiert ist, hat es im Streitfall nicht gegeben. Deshalb lieber dreißig Aufnahmen zu viel als eine zu wenig.</p>
<p>Der Maßstab im Bild ist kein Schmuck. Er hält die Höhe über der Fahrbahn fest und ist oft das Einzige, womit sich eine falsche Schadendarstellung der Gegenseite widerlegen lässt. Der Datumsstempel der Kamera belegt, wann das Bild entstanden ist.</p>` })}
${abschnitt({ nr: "3.0", rand: "Stimmen", notiz: "Wörtlich aus dem Google-Profil, Namen gekürzt.", frei: true, inhalt: `<h2>Was Kunden schreiben</h2>\n${stimmen(STIMMEN.length)}` })}
${schluss(s)}`,
    schema: [{ "@type": "ImageGallery", name: "Aufnahmen aus Kfz-Gutachten", image: ANLAGEN.map((a) => ({ "@type": "ImageObject", contentUrl: `${DOMAIN}bilder/${a.bild}-1600.webp`.replace("mercedes-e-klasse-front-massstab-1600", "mercedes-e-klasse-front-massstab-1340"), caption: `${a.wagen}: ${a.titel} (${a.monat})` })) }],
  };
}

/* =========================== Über mich =========================== */
function ueberMich(s) {
  const kette = [["ueber-mich/", "Über mich"]];
  const weg = [
    ["Ausbildung", "Nutzfahrzeug-Mechatroniker", "Lkw, Transporter, Busse: Fahrzeugtechnik von Grund auf, mit den eigenen Händen."],
    ["Studium", "Bachelor of Engineering Maschinenbau", "Das Rechnen und Herleiten hinter der Technik."],
    ["Industrie", "Qualitätsingenieur bei einem Premium-Automobilhersteller", "Prüfen, ob gebaut wurde, was gebaut werden sollte. Prozessauditor nach VDA 6.3, DGQ-Qualitätsmanager."],
    ["Heute", "Freier Kfz-Sachverständiger, Ingenieurbüro Kaltbrunn", `${BETRIEB.strasse}, ${BETRIEB.plz} ${BETRIEB.ort}. Unabhängig, nur für Fahrzeughalter, Anwälte und Gerichte.`],
  ];
  return {
    pfad: "ueber-mich/", kette,
    titel: "Kfz-Sachverständiger Heppenheim – Nurettin Sogukcesme",
    beschreibung: "Nutzfahrzeug-Mechatroniker, Ingenieur für Maschinenbau, Qualitätsingenieur: Nurettin Sogukcesme ist freier Kfz-Sachverständiger in Heppenheim.",
    llms: { name: "Über mich", text: "Werdegang und Qualifikationen von Nurettin Sogukcesme." },
    seitentyp: "ProfilePage",
    inhalt: `${seitenkopf(s, { kette, eyebrow: "Über mich", grund: "mercedes-e-klasse-front-massstab", h1: "Nurettin Sogukcesme, <em>Kfz-Sachverständiger</em>",
      lead: "Ich bin Ingenieur für Maschinenbau und habe als Mechatroniker angefangen. Viele Kunden nennen mich einfach Nuri.",
      kurzText: "Gelernter Nutzfahrzeug-Mechatroniker, Ingenieur für Maschinenbau (B. Eng.), früher Qualitätsingenieur bei einem Premium-Automobilhersteller. Heute freier Kfz-Sachverständiger in Heppenheim, nie im Auftrag von Versicherungen." })}
${abschnitt({ nr: "1.0", rand: "Werdegang", notiz: "Vom Blaumann zum Ingenieur.", frei: true, inhalt: `<div class="person">
  <div class="karte person__text">
    <h2>Mein Weg</h2>
    <ol class="werdegang">
${weg.map(([k, t, x]) => `      <li><span>${k}</span><h3>${t}</h3><p>${x}</p></li>`).join("\n")}
    </ol>
  </div>
  ${ansprechpartner(s)}
</div>` })}
${abschnitt({ nr: "2.0", rand: "Haltung", inhalt: `<h2>Warum ich unabhängig arbeite</h2>
<p>Ich arbeite für Fahrzeughalter, für Anwälte und für Gerichte. Niemals im Auftrag einer Versicherung. So kann ich in jedes Gutachten schreiben, was der Schaden ist, und nicht, was jemand zahlen möchte.</p>
<p>Bei mir gibt es kein Callcenter. Wenn Sie anrufen, sprechen Sie mit mir. Ich erkläre Ihnen, was ich sehe, und warum es im Gutachten so steht.</p>` })}
${abschnitt({ nr: "3.0", rand: "Nachweise", inhalt: `<h2>Qualifikationen</h2>
<dl class="nachweise">
  <div><dt>Abschluss</dt><dd>Bachelor of Engineering Maschinenbau</dd></div>
  <div><dt>Ausbildung</dt><dd>Nutzfahrzeug-Mechatroniker</dd></div>
  <div><dt>Qualitätswesen</dt><dd>Prozessauditor VDA 6.3</dd></div>
  <div><dt>Qualitätswesen</dt><dd>DGQ-Qualitätsmanager</dd></div>
  <div><dt>Hochvolt</dt><dd>Elektrofachkraft für HV-Komponenten</dd></div>
  <div class="nachweise__zahl"><dt>Branchenerfahrung</dt><dd>15+ Jahre</dd></div>
</dl>` })}
${abschnitt({ nr: "4.0", rand: "Stimmen", frei: true, inhalt: `${stimmen(3, 3, "Was Kunden über mich schreiben")}` })}
${schluss(s)}`,
  };
}

/* =========================== Kontakt =========================== */
function kontakt(s) {
  const kette = [["kontakt/", "Kontakt"]];
  return {
    pfad: "kontakt/", kette,
    titel: "Kontakt – Kfz-Gutachter Heppenheim, Mannheimer Straße 1",
    beschreibung: "Kfz-Gutachter in Heppenheim erreichen: Telefon und WhatsApp 0176 37998836, Mo–Fr 8–18 Uhr, Mannheimer Straße 1. Die Erstanfrage ist kostenlos.",
    llms: { name: "Kontakt", text: "Telefon, WhatsApp, E-Mail, Adresse, Zeiten und Anfrageformular." },
    seitentyp: "ContactPage",
    inhalt: `${seitenkopf(s, { kette, eyebrow: "Kontakt", grund: "audi-a6-heck-rechts", h1: "Kontakt zum <em>Ingenieurbüro Kaltbrunn</em>",
      lead: "Am schnellsten geht es per Telefon oder WhatsApp. Sie sprechen direkt mit mir.",
      kurzText: `Telefon und WhatsApp: ${BETRIEB.telefon}, ${BETRIEB.zeitenLang}. Büro: ${BETRIEB.strasse}, ${BETRIEB.plz} ${BETRIEB.ort}. Die Erstanfrage ist kostenlos.` })}
${abschnitt({ nr: "1.0", rand: "Anfrage", notiz: "Erstkontakt innerhalb von 24 Stunden.", frei: true, inhalt: `<h2>Anfrage schreiben</h2>
<div class="kontakt">
  ${formular(s)}
  <div class="kontakt__neben">${kontaktDaten(s)}</div>
</div>` })}
${abschnitt({ nr: "2.0", rand: "Lage", frei: true, inhalt: `<div class="gebiet nacht nacht--karte">
  <div>
    <h2>Wo Sie mich finden</h2>
    <p>${BETRIEB.name}, ${BETRIEB.strasse}, ${BETRIEB.plz} ${BETRIEB.ort}. Ich bin ${BETRIEB.region} tätig, zum Beispiel in ${ORTSLISTE}.</p>
    <p>Eine Karte bette ich bewusst nicht ein, damit beim Aufruf dieser Seite keine Daten an Dritte gehen. Für die Route: <a class="link" href="${BETRIEB.route}" rel="noopener">in Google Maps öffnen ${PFEIL}</a></p>
  </div>
  ${lageskizze()}
</div>` })}`,
  };
}

/* =========================== Rechtliches, Danke, 404 =========================== */
function impressum(s) {
  const kette = [["impressum/", "Impressum"]];
  return {
    pfad: "impressum/", kette, robots: "noindex, follow",
    titel: "Impressum – Ingenieurbüro Kaltbrunn", beschreibung: "Impressum des Ingenieurbüros Kaltbrunn, Heppenheim.",
    klasse: "recht-seite",
    inhalt: `${seitenkopf(s, { kette, eyebrow: "Rechtliches", h1: "Impressum" })}
<div class="rahmen text-spalte">
  <h2>Angaben gemäß § 5 DDG</h2>
  <p>${BETRIEB.name}<br>Inhaber: ${BETRIEB.inhaber}<br>${BETRIEB.strasse}<br>${BETRIEB.plz} ${BETRIEB.ort}</p>
  <h2>Kontakt</h2>
  <p>Telefon: <a href="${BETRIEB.telefonLink}">${BETRIEB.telefonIntl}</a><br>E-Mail: <a href="mailto:${BETRIEB.mail}">${BETRIEB.mail}</a></p>
  <h2>Berufsbezeichnung</h2>
  <p>Ingenieur (B. Eng. Maschinenbau), verliehen in der Bundesrepublik Deutschland. Tätigkeit als freier Kfz-Sachverständiger.</p>
  <h2>Verantwortlich für den Inhalt</h2>
  <p>${BETRIEB.inhaber}, Anschrift wie oben.</p>
  <h2>Verbraucherstreitbeilegung</h2>
  <p>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
  <h2>Haftung für Inhalte und Links</h2>
  <p>Die Inhalte dieser Seiten wurden mit Sorgfalt erstellt. Die Hinweise zu Recht und Kosten sind allgemein und ersetzen keine Rechtsberatung. Für Inhalte verlinkter fremder Seiten sind deren Betreiber verantwortlich.</p>
  <h2>Bilder</h2>
  <p>Alle Fotos stammen aus eigenen Gutachten des ${BETRIEB.name}s. Kennzeichen sind unkenntlich gemacht.</p>
  <h2>Gestaltung und Umsetzung</h2>
  <p><a href="https://sidetwo.de">sideTwo</a></p>
</div>`,
  };
}

function datenschutz(s) {
  const kette = [["datenschutz/", "Datenschutz"]];
  return {
    pfad: "datenschutz/", kette, robots: "noindex, follow",
    titel: "Datenschutz – Ingenieurbüro Kaltbrunn", beschreibung: "Datenschutzerklärung des Ingenieurbüros Kaltbrunn.",
    klasse: "recht-seite",
    inhalt: `${seitenkopf(s, { kette, eyebrow: "Rechtliches", h1: "Datenschutzerklärung" })}
<div class="rahmen text-spalte">
  <h2>1. Verantwortlicher</h2>
  <p>${BETRIEB.name}, ${BETRIEB.inhaber}, ${BETRIEB.strasse}, ${BETRIEB.plz} ${BETRIEB.ort}<br>Telefon: ${BETRIEB.telefonIntl} · E-Mail: <a href="mailto:${BETRIEB.mail}">${BETRIEB.mail}</a></p>
  <h2>2. Das Wichtigste in Kürze</h2>
  <p>Diese Website verwendet kein Tracking, setzt keine Cookies und lädt beim Aufruf nichts von fremden Servern, auch keine Schriften und keine Karten. Deshalb gibt es kein Cookie-Banner.</p>
  <h2>3. Hosting und Server-Logfiles</h2>
  <p>Die Website wird bei der ALL-INKL.COM – Neue Medien Münnich, Inhaber René Münnich, Hauptstraße 68, 02742 Friedersdorf, gehostet. Beim Aufruf verarbeitet der Server technisch notwendige Daten (IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browser), um die Seite auszuliefern und die Sicherheit zu gewährleisten (Art. 6 Abs. 1 lit. f DSGVO). Mit dem Hoster besteht ein Vertrag zur Auftragsverarbeitung nach Art. 28 DSGVO.</p>
  <h2>4. Kontaktaufnahme</h2>
  <p>Wenn Sie das Anfrageformular nutzen, werden Ihre Angaben (Name, Telefon, E-Mail, Fahrzeug, Anliegen, Nachricht) an unseren Server übertragen und von dort per E-Mail an uns geschickt. Wir verwenden sie nur zur Bearbeitung Ihrer Anfrage (Art. 6 Abs. 1 lit. b DSGVO). Es wird kein externer Dienst eingesetzt.</p>
  <p>Zum Schutz vor Missbrauch speichern wir kurzzeitig einen nicht umkehrbaren Hashwert Ihrer IP-Adresse, um zu viele Anfragen in kurzer Zeit zu begrenzen. Er wird nach spätestens einer Stunde gelöscht (Art. 6 Abs. 1 lit. f DSGVO).</p>
  <p>Rufen Sie uns an oder schreiben Sie eine E-Mail, verarbeiten wir Ihre Angaben ebenfalls nur zur Bearbeitung Ihres Anliegens. Wir löschen sie, sobald sie nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten bestehen.</p>
  <h2>5. WhatsApp und Links zu Google</h2>
  <p>Text im Feld „Was ist passiert?“ bleibt in Ihrem Browser, bis Sie ihn abschicken. Mit „Per WhatsApp schicken“ wird er an WhatsApp übergeben, mit „Ins Formular übernehmen“ nur in das Anfrageformular dieser Seite kopiert.</p>
  <p>Die Knöpfe „WhatsApp schreiben“, „Alle Bewertungen auf Google ansehen“ und „Route planen“ sind einfache Links. Erst wenn Sie darauf tippen, öffnet sich der jeweilige Dienst. Dann gelten die Datenschutzbestimmungen der WhatsApp Ireland Ltd. bzw. der Google Ireland Ltd.</p>
  <h2>6. Ihre Rechte</h2>
  <p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit sowie Widerspruch (Art. 15–21 DSGVO). Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim Hessischen Beauftragten für Datenschutz und Informationsfreiheit in Wiesbaden.</p>
  <p><small>Stand: ${STAND.text}</small></p>
</div>`,
  };
}

function danke(s) {
  return {
    pfad: "danke/", robots: "noindex, nofollow",
    titel: "Danke – Ingenieurbüro Kaltbrunn", beschreibung: "Ihre Anfrage ist eingegangen.",
    inhalt: `<section class="rahmen text-spalte seite-kurz">
  ${eyebrow("Anfrage eingegangen")}
  <h1>Danke für Ihre Nachricht.</h1>
  <p class="lead">Ich melde mich so schnell wie möglich, ${BETRIEB.zeitenLang}. Wenn es eilt, rufen Sie direkt an.</p>
  ${knoepfe()}
  <p><a class="link" href="${s.u()}">Zur Startseite</a></p>
</section>`,
  };
}

function seite404(s) {
  return {
    pfad: "", datei: "404.html", robots: "noindex, nofollow",
    titel: "Seite nicht gefunden – Ingenieurbüro Kaltbrunn", beschreibung: "Diese Seite gibt es nicht.",
    inhalt: `<section class="rahmen text-spalte seite-kurz">
  ${eyebrow("Fehler 404")}
  <h1>Diese Seite gibt es nicht.</h1>
  <p class="lead">Vielleicht hilft eine dieser Seiten weiter:</p>
  <ul class="querverweise"><li><a href="./">Startseite ${PFEIL}</a></li><li><a href="leistungen/">Leistungen ${PFEIL}</a></li><li><a href="nach-dem-unfall/">Nach dem Unfall: was tun? ${PFEIL}</a></li><li><a href="kontakt/">Kontakt ${PFEIL}</a></li></ul>
  ${knoepfe()}
</section>`,
  };
}

/* =========================== Alle Seiten =========================== */
export function alleSeiten(kontext) {
  const k = (p) => kontext(p);
  const fragen = fragenSeite(k("fragen/"));
  // Auf /fragen/ ist die Seite selbst die FAQPage: Fragen direkt anhängen
  fragen.schema = [];
  fragen.faqKnoten = { mainEntity: fragenSchema(ALLE_FRAGEN).mainEntity };
  return [
    startseite(k("")),
    leistungenHub(k("leistungen/")),
    ...leistungsSeiten(k("leistungen/x/")),
    ablaufUndKosten(k("ablauf-und-kosten/")),
    nachDemUnfall(k("nach-dem-unfall/")),
    fragen,
    referenzen(k("referenzen/")),
    ueberMich(k("ueber-mich/")),
    kontakt(k("kontakt/")),
    impressum(k("impressum/")),
    datenschutz(k("datenschutz/")),
    danke(k("danke/")),
    seite404(k("")),
  ];
}

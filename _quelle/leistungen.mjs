// Die sechs Leistungsseiten. Jede: H1 mit Leistung, Antwort zuerst („Kurz gesagt“), eigener Text,
// echtes Foto wo vorhanden, Fragen, Querverweise, Schluss mit Telefon.

import { DOMAIN, BETRIEB, LEISTUNGEN } from "./helfer.mjs";
import { abschnitt, seitenkopf, tabelle, fragenListe, fragenSchema, schluss, weitereLeistungen, stimmen, leistungsZeilen } from "./bausteine.mjs";
import { frage } from "./fragen.mjs";

const BUERO = DOMAIN + "#buero";

function leistungsSeite(s, o) {
  const l = LEISTUNGEN.find((x) => x.slug === o.slug);
  const pfad = `leistungen/${o.slug}/`;
  const kette = [["leistungen/", "Leistungen"], [pfad, l.name]];
  const nr = (i) => `${i}.0`;
  let i = 0;
  const teile = o.abschnitte.map((a) => abschnitt({ ...a, nr: nr(++i) }));
  teile.push(abschnitt({
    nr: nr(++i), rand: "Fragen", notiz: "Allgemeine Hinweise, keine Rechtsberatung.",
    inhalt: `<h2>Häufige Fragen zum Thema</h2>\n${fragenListe(o.fragen)}\n<p><a class="link" href="${s.u("fragen/")}">Alle Fragen und Antworten</a></p>`,
  }));
  teile.push(abschnitt({
    nr: nr(++i), rand: "Weitere Gutachten",
    inhalt: `<h2>Das könnte auch passen</h2>\n${weitereLeistungen(s, o.slug)}\n<p>Wer was bezahlt und wie es abläuft: <a class="link" href="${s.u("ablauf-und-kosten/")}">Ablauf und Kosten eines Gutachtens</a>.</p>`,
  }));
  return {
    pfad, kette, titel: o.titel, beschreibung: o.beschreibung,
    llms: { name: l.name, text: o.kurz.replace(/<[^>]+>/g, "") },
    inhalt: `${seitenkopf(s, { kette, eyebrow: o.eyebrow, h1: o.h1, lead: o.lead, kurzText: o.kurz, bild: o.bild })}
${teile.join("\n")}
${schluss(s, o.schluss)}`,
    schema: [
      { "@type": "Service", "@id": DOMAIN + pfad + "#leistung", name: l.name, serviceType: o.typ, description: o.kurz.replace(/<[^>]+>/g, ""), url: DOMAIN + pfad, provider: { "@id": BUERO },
        areaServed: [{ "@type": "City", name: "Heppenheim (Bergstraße)" }, { "@type": "AdministrativeArea", name: "Kreis Bergstraße" }] },
      fragenSchema(o.fragen),
    ],
  };
}

export function leistungsSeiten(s) {
  return [
    /* ---------------- Unfallgutachten ---------------- */
    leistungsSeite(s, {
      slug: "unfallgutachten", typ: "Unfallgutachten (Haftpflichtschaden)",
      titel: "Unfallgutachten Heppenheim – unabhängiger Kfz-Gutachter",
      beschreibung: "Unfall nicht Ihre Schuld? Dann zahlt die gegnerische Versicherung das Gutachten. Unabhängiges Unfallgutachten vom Ingenieur in Heppenheim.",
      eyebrow: "Leistung 1 · Haftpflicht- und Kaskoschaden",
      h1: "Unfallgutachten in <em>Heppenheim</em>",
      lead: "Ein Unfallgutachten hält fest, was der Unfall an Ihrem Fahrzeug angerichtet hat. Es ist die Grundlage dafür, was Ihnen die Versicherung zahlen muss.",
      kurz: "Nach einem unverschuldeten Unfall wählen Sie den Gutachter selbst. Die Kosten trägt die Haftpflichtversicherung des Unfallverursachers. Im Gutachten stehen Reparaturkosten, Wertminderung und Nutzungsausfall.",
      bild: "toyota-corolla-heck-links",
      abschnitte: [
        { rand: "Wann", notiz: "Der Schaden hinter dem Stoßfänger ist oft größer als der davor.", inhalt: `<h2>Wann Sie ein Unfallgutachten brauchen</h2>
<p>Immer dann, wenn jemand anderes Ihren Schaden verursacht hat und der Schaden über einer Bagatelle liegt. Die Gerichte ziehen diese Grenze meist irgendwo zwischen 750 und 1.000 Euro. Darunter reicht oft ein Kostenvoranschlag der Werkstatt.</p>
<p>Von außen lässt sich die Schadenhöhe selten sicher schätzen. Hinter einem eingedrückten Stoßfänger sitzen Träger, Halter und Sensoren. Beim Toyota oben sah man Stoßfänger und Radlauf. Gebrochen war die Lenkachse. Ob sich ein Gutachten lohnt, klären wir deshalb vorher bei der kostenlosen Erstanfrage.</p>` },
        { rand: "Inhalt", notiz: "Jede Position ist Geld, das Ihnen zusteht.", inhalt: `<h2>Was im Gutachten steht</h2>
${tabelle({ kopf: ["Position", "Was das für Sie bedeutet"], zeilen: [
  ["Reparaturkosten", "Kalkulation der Reparatur: Ersatzteile, Arbeitszeit, Lackierung."],
  ["Wertminderung", "Ein reparierter Unfallwagen bringt beim Verkauf weniger. Dieser merkantile Minderwert wird Ihnen ersetzt."],
  ["Wiederbeschaffungswert und Restwert", "Bei einem Totalschaden: was ein gleichwertiges Fahrzeug kostet und was Ihres noch wert ist."],
  ["Reparaturdauer", "Wie lange das Auto ausfällt. Danach richten sich Mietwagen oder Nutzungsausfallentschädigung."],
  ["Fotodokumentation", "Aufnahmen mit Maßstab, bevor das Fahrzeug bewegt oder repariert wird. Im Streitfall ist das Ihr Beweis."],
] })}` },
        { rand: "Kosten", inhalt: `<h2>Wer das Gutachten bezahlt</h2>
<p><strong>Unverschuldeter Unfall:</strong> Die Haftpflichtversicherung des Unfallverursachers zahlt das Gutachten. Die Kosten gehören zu Ihrem Schaden.</p>
<p><strong>Schuld geteilt:</strong> Die Kosten werden nach der Haftungsquote aufgeteilt. Das Gutachten lohnt sich trotzdem, weil es den Schaden sichert, solange er sichtbar ist.</p>
<p><strong>Selbst verursacht:</strong> Dann zahlt Ihre Vollkasko den Schaden, und meist beauftragt sie den Gutachter. Eine eigene, zweite Einschätzung ist möglich, die zahlen Sie in der Regel selbst.</p>
<p>Die Urteile des Bundesgerichtshofs dazu stehen unter <a class="link" href="${s.u("ablauf-und-kosten/")}">Ablauf und Kosten</a>.</p>` },
        { rand: "Unabhängig", notiz: "Auftraggeber: Sie. Nie eine Versicherung.", inhalt: `<h2>Warum ein eigener Gutachter</h2>
<p>Die Versicherung des Unfallgegners bietet oft an, einen Gutachter zu schicken. Das klingt bequem. Dieser Gutachter arbeitet aber in ihrem Auftrag, und sie zahlt am Ende den Schaden.</p>
<p>Ich arbeite für Fahrzeughalter, Anwälte und Gerichte, nie für Versicherungen. Bevor ich Ingenieur wurde, habe ich als Nutzfahrzeug-Mechatroniker selbst repariert. Später habe ich als Qualitätsingenieur bei einem Premium-Hersteller Fahrzeuge geprüft. Ich weiß, wo ein Schaden weitergeht, als man von außen sieht.</p>` },
      ],
      fragen: [frage("Wer zahlt das Gutachten"), frage("Darf ich den Gutachter"), frage("Darf ich das Auto vor"), frage("Was passiert bei einem Totalschaden")],
    }),

    /* ---------------- Wertgutachten ---------------- */
    leistungsSeite(s, {
      slug: "wertgutachten", typ: "Wertgutachten für Kraftfahrzeuge",
      titel: "Wertgutachten Auto Heppenheim – Fahrzeugwert belegen",
      beschreibung: "Wertgutachten für Kauf, Verkauf oder Versicherung: Ingenieur Nurettin Sogukcesme ermittelt in Heppenheim den Wert Ihres Fahrzeugs nachvollziehbar.",
      eyebrow: "Leistung 2 · Kauf, Verkauf, Versicherung",
      h1: "Wertgutachten für Ihr <em>Fahrzeug</em>",
      lead: "Ein Wertgutachten belegt, was Ihr Fahrzeug an einem bestimmten Tag wert ist. Mit Zustand, Ausstattung und allem, was den Wert drückt oder hebt.",
      kurz: "Ein Wertgutachten hält Zustand und Wert Ihres Fahrzeugs am Tag der Besichtigung fest. Sie legen es einem Käufer, einem Verkäufer oder Ihrer Versicherung vor. Bezahlt wird es vom Auftraggeber.",
      bild: "audi-a5-front-massstab",
      abschnitte: [
        { rand: "Wofür", notiz: "Ein Wert ohne Beleg ist eine Meinung.", inhalt: `<h2>Wofür Sie ein Wertgutachten brauchen</h2>
${tabelle({ kopf: ["Anlass", "Wozu das Gutachten dient"], zeilen: [
  ["Verkauf", "Sie zeigen dem Käufer schwarz auf weiß, was das Fahrzeug wert ist und in welchem Zustand es ist."],
  ["Kauf", "Sie wissen vor der Unterschrift, ob der Preis passt und ob Vorschäden verschwiegen wurden."],
  ["Versicherung", "Sie belegen den Wert, bevor etwas passiert. Im Schadenfall muss niemand mehr schätzen."],
] })}` },
        { rand: "Prüfung", notiz: "Vorschäden verraten sich im Lack und im Spaltmaß.", inhalt: `<h2>Was ich mir ansehe</h2>
<p>Der Wert eines Fahrzeugs hängt nicht nur an Modell, Baujahr und Kilometerstand. Er hängt daran, wie es gepflegt wurde und ob es schon einmal einen Schaden hatte. Deshalb sehe ich mir an:</p>
<ul class="liste">
  <li>Karosserie und Lack: Dellen, Lackierungen, ungleiche Spaltmaße als Hinweis auf frühere Reparaturen</li>
  <li>Technik und Verschleiß: Reifen, Bremsen, sichtbare Undichtigkeiten</li>
  <li>Ausstattung und Sonderausstattung</li>
  <li>Unterlagen: Fahrzeugschein, Serviceheft, Rechnungen früherer Reparaturen</li>
</ul>
<p>Flache Dellen sieht man auf dunklem Lack mit bloßem Auge kaum. Mit einem Dellensegel, einem gespiegelten Streifenmuster, werden sie sichtbar. In der Fertigung prüft man so Oberflächen. Mehr dazu unter <a class="link" href="${s.u("leistungen/technische-analyse/")}">Karosserievermessung und technische Analyse</a>.</p>` },
        { rand: "Kosten", inhalt: `<h2>Was ein Wertgutachten kostet</h2>
<p>Ein Wertgutachten zahlen Sie selbst, denn es gibt keinen Unfallgegner. Der Preis hängt vom Fahrzeug und vom Zweck ab. Fragen Sie ihn vorher bei der kostenlosen Erstanfrage.</p>
<p>Das Gutachten gilt für den Tag der Besichtigung. Ändert sich der Zustand oder vergeht viel Zeit, lohnt eine neue Bewertung.</p>` },
      ],
      fragen: [frage("Was kostet ein Wertgutachten"), frage("Wie läuft eine Besichtigung"), frage("Arbeiten Sie auch für Versicherungen")],
      schluss: { titel: "Wert belegen lassen?", text: `Rufen Sie an oder schreiben Sie per WhatsApp. ${BETRIEB.zeitenLang}.` },
    }),

    /* ---------------- Gegengutachten ---------------- */
    leistungsSeite(s, {
      slug: "gegengutachten", typ: "Gutachtenprüfung und Gegengutachten",
      titel: "Gegengutachten Kfz Heppenheim – Gutachten prüfen lassen",
      beschreibung: "Versicherung kürzt Ihr Gutachten oder ein Gutachten wirkt nicht schlüssig? Ich prüfe es Punkt für Punkt und halte dagegen. Kfz-Sachverständiger Heppenheim.",
      eyebrow: "Leistung 3 · Strittige Fälle",
      h1: "Gutachten prüfen und <em>Gegengutachten</em>",
      lead: "Manchmal liegt schon ein Gutachten auf dem Tisch, aber es passt nicht. Oder die Versicherung streicht Positionen, die Ihnen zustehen.",
      kurz: "Ich prüfe vorhandene Gutachten und Prüfberichte von Versicherungen Punkt für Punkt. Wo etwas fehlt oder falsch angesetzt ist, begründe ich das schriftlich – als Stellungnahme oder als eigenes Gutachten.",
      bild: "toyota-corolla-stossfaenger",
      abschnitte: [
        { rand: "Typische Fälle", notiz: "Gekürzt wird selten laut, meist in einem Prüfbericht.", inhalt: `<h2>Wann eine Prüfung sinnvoll ist</h2>
<ul class="liste">
  <li><strong>Die Versicherung kürzt.</strong> Statt zu zahlen, schickt sie einen Prüfbericht und streicht Positionen, zum Beispiel Stundensätze, Aufschläge auf Ersatzteile oder Verbringungskosten.</li>
  <li><strong>Die Wertminderung ist zu niedrig</strong> oder fehlt ganz.</li>
  <li><strong>Totalschaden oder nicht?</strong> Wiederbeschaffungswert und Restwert sind strittig.</li>
  <li><strong>Ein Gutachten der Gegenseite</strong> liegt vor und passt nicht zum Schaden, den Sie sehen.</li>
</ul>` },
        { rand: "Vorgehen", notiz: "Prüfen ist mein Beruf, seit ich in der Qualitätssicherung angefangen habe.", inhalt: `<h2>So gehe ich vor</h2>
<ol class="schritte-liste">
  <li><strong>Unterlagen sichten.</strong> Gutachten, Prüfbericht, Fotos, Rechnung der Werkstatt.</li>
  <li><strong>Fahrzeug ansehen,</strong> wenn es noch nicht repariert ist. Sonst arbeite ich mit der vorhandenen Dokumentation.</li>
  <li><strong>Abweichungen begründen.</strong> Jede strittige Position bekommt eine nachvollziehbare technische Begründung.</li>
  <li><strong>Schriftlich festhalten,</strong> als Stellungnahme oder eigenes Gutachten, für Sie, Ihren Anwalt oder das Gericht.</li>
</ol>
<p>Als Prozessauditor nach VDA 6.3 und Qualitätsingenieur habe ich gelernt, Prüfberichte nicht zu glauben, sondern nachzurechnen. Das hilft hier.</p>` },
        { rand: "Kosten", inhalt: `<h2>Wer die Prüfung bezahlt</h2>
<p>Das hängt vom Fall ab. Nach einem unverschuldeten Unfall können die Kosten zum Schaden gehören. Im Zweifel klärt das Ihr Anwalt. Was die Prüfung kostet, erfahren Sie vorher.</p>` },
      ],
      fragen: [frage("Was ist der Unterschied zwischen Gutachten"), frage("Was passiert bei einem Totalschaden"), frage("Arbeiten Sie auch für Versicherungen")],
      schluss: { titel: "Gutachten liegt vor und passt nicht?", text: `Schicken Sie mir die Unterlagen per WhatsApp oder rufen Sie an. ${BETRIEB.zeitenLang}.` },
    }),

    /* ---------------- Nutzfahrzeuge & Fuhrpark ---------------- */
    leistungsSeite(s, {
      slug: "nutzfahrzeuge-fuhrpark", typ: "Gutachten für Nutzfahrzeuge und Fuhrparks",
      titel: "Gutachter Nutzfahrzeuge und Fuhrpark – Lkw, Transporter, Bus",
      beschreibung: "Schaden an Lkw, Transporter, Bus oder Anhänger? Gutachten vom gelernten Nutzfahrzeug-Mechatroniker und Ingenieur, dazu Betreuung ganzer Fuhrparks.",
      eyebrow: "Leistung 4 · Lkw, Transporter, Busse, Anhänger",
      h1: "Gutachten für Nutzfahrzeuge und <em>Fuhrparks</em>",
      lead: "Angefangen habe ich als Nutzfahrzeug-Mechatroniker. Hier bin ich zu Hause.",
      kurz: "Ich begutachte Schäden an Lkw, Transportern, Bussen und Anhängern und ermittle ihren Wert. Für Betriebe mit mehreren Fahrzeugen übernehme ich die technische Betreuung des ganzen Fuhrparks – planbar und mit Blick auf die Kosten.",
      abschnitte: [
        { rand: "Fahrzeuge", notiz: "Vom Blaumann in der Nutzfahrzeugwerkstatt zum Ingenieur.", inhalt: `<h2>Welche Fahrzeuge ich begutachte</h2>
${tabelle({ kopf: ["Fahrzeug", "Typische Anlässe"], zeilen: [
  ["Lkw und Sattelzugmaschinen", "Unfallschaden, Wert bei Kauf oder Verkauf, technische Beurteilung"],
  ["Transporter und Kleintransporter", "Unfallschaden, Wert, technische Beurteilung"],
  ["Busse", "Unfallschaden, technische Beurteilung"],
  ["Anhänger und Aufbauten", "Schaden an Aufbau, Fahrgestell und Anbauteilen"],
] })}` },
        { rand: "Unterschied", notiz: "Jeder Tag Standzeit kostet Geld.", inhalt: `<h2>Was bei Nutzfahrzeugen anders ist</h2>
<p>Ein Nutzfahrzeug verdient Geld. Steht es, fehlt es im Betrieb. Deshalb kommt es bei einem Schaden auf zwei Dinge an: dass schnell klar ist, was zu tun ist, und dass Aufbau, Fahrgestell und Sonderausstattung richtig bewertet werden.</p>
<p>Ein Kofferaufbau, eine Kühlbox oder eine Ladebordwand werden in einem Pkw-Gutachten nicht vorkommen. Ich kenne diese Fahrzeuge aus der Werkstatt, nicht nur vom Papier.</p>` },
        { rand: "Fuhrpark", inhalt: `<h2>Technische Betreuung für Fuhrparks</h2>
<p>Für Betriebe mit mehreren Fahrzeugen bin ich ein fester Ansprechpartner. Schäden werden einheitlich dokumentiert, Reparaturen geprüft und der Zustand der Fahrzeuge bewertet. So wissen Sie, wo Ihre Flotte steht, und können Kosten planen statt nur zu bezahlen.</p>
<p>Wie die Betreuung für Ihren Betrieb aussehen kann, besprechen wir am besten persönlich.</p>` },
      ],
      fragen: [frage("Wer zahlt das Gutachten"), frage("Welche Qualifikation haben Sie"), frage("Wie erreiche ich Sie")],
      schluss: { titel: "Nutzfahrzeug beschädigt oder Fuhrpark betreuen lassen?", text: `Rufen Sie an, dann klären wir das Weitere. ${BETRIEB.zeitenLang}.` },
    }),

    /* ---------------- Wohnmobil & Wohnwagen ---------------- */
    leistungsSeite(s, {
      slug: "wohnmobil-wohnwagen", typ: "Gutachten für Wohnmobile und Wohnwagen",
      titel: "Gutachter Wohnmobil und Wohnwagen – Schaden und Wert",
      beschreibung: "Unfall, Hagel oder Verkauf: Gutachten für Wohnmobil und Wohnwagen vom Kfz-Sachverständigen in Heppenheim. Schaden bewerten, Wert ermitteln, Technik prüfen.",
      eyebrow: "Leistung 5 · Reisemobile und Caravans",
      h1: "Gutachten für Wohnmobil und <em>Wohnwagen</em>",
      lead: "Ein Wohnmobil ist Fahrzeug und Wohnung zugleich. Ein Gutachten muss beides können.",
      kurz: "Ich bewerte Schäden an Wohnmobilen und Wohnwagen, ermittle ihren Wert und beurteile die Technik – vom Fahrgestell bis zum Aufbau. Für Unfall, Kauf, Verkauf oder Versicherung.",
      abschnitte: [
        { rand: "Schaden", notiz: "Ein Riss im Aufbau ist mehr als ein Kratzer.", inhalt: `<h2>Schäden am Wohnmobil richtig bewerten</h2>
<p>Bei einem Unfall, bei Hagel oder Sturm geht es selten nur um Blech. Am Aufbau zählt, ob Wasser eindringen kann. Ein kleiner Riss in der Außenhaut kann später teurer werden als die Delle selbst. Deshalb gehört der Aufbau genauso ins Gutachten wie das Fahrgestell.</p>
<p>War der Unfall nicht Ihre Schuld, zahlt auch hier die Versicherung des Unfallgegners das Gutachten. Bei Hagel und Sturm ist es ein Fall für die Teilkasko. Mehr dazu unter <a class="link" href="${s.u("leistungen/unfallgutachten/")}">Unfallgutachten</a>.</p>` },
        { rand: "Wert", inhalt: `<h2>Den Wert ermitteln</h2>
<p>Gebrauchte Wohnmobile werden oft nach Gefühl gehandelt. Ein Wertgutachten hält Zustand, Ausstattung und Pflege fest. Markise, Fahrradträger, Solaranlage oder Umbauten verändern den Wert, und zwar in beide Richtungen.</p>` },
        { rand: "Technik", inhalt: `<h2>Technik beurteilen</h2>
<p>Viele Wohnmobile stehen auf einem Transporter-Fahrgestell. Das kenne ich aus meiner Zeit als Nutzfahrzeug-Mechatroniker. Ich beurteile Fahrgestell, Aufbau und Anbauteile und halte fest, was in Ordnung ist und was nicht.</p>` },
      ],
      fragen: [frage("Wer zahlt das Gutachten"), frage("Brauche ich bei einem Kaskoschaden"), frage("Was kostet ein Wertgutachten")],
      schluss: { titel: "Wohnmobil oder Wohnwagen begutachten lassen?", text: `Rufen Sie an oder schreiben Sie per WhatsApp. ${BETRIEB.zeitenLang}.` },
    }),

    /* ---------------- Karosserievermessung & technische Analyse ---------------- */
    leistungsSeite(s, {
      slug: "technische-analyse", typ: "Karosserievermessung und technische Analyse",
      titel: "Karosserievermessung und technische Analyse – Heppenheim",
      beschreibung: "Verdeckte Vorschäden finden, Reparaturen kontrollieren, unklare Fehlerbilder klären: Karosserievermessung und technische Analyse vom Ingenieur.",
      eyebrow: "Leistung 6 · Wenn die Ursache unklar ist",
      h1: "Karosserie&shy;vermessung und <em>technische Analyse</em>",
      lead: "Nicht jeder Schaden erklärt sich von selbst. Dann muss man messen, vergleichen und herleiten.",
      kurz: "Die Karosserievermessung zeigt, ob ein Fahrzeug nach einem Unfall oder einer Reparatur wieder maßhaltig ist und ob es verdeckte Vorschäden hat. Bei unklaren Fehlerbildern gehe ich der Ursache technisch auf den Grund und leite die Bewertung nachvollziehbar her.",
      bild: "bmw-x1-streifschaden",
      abschnitte: [
        { rand: "Vermessung", notiz: "Millimeter entscheiden über Fahrverhalten und Reifenverschleiß.", inhalt: `<h2>Karosserie&shy;vermessung</h2>
${tabelle({ kopf: ["Wofür", "Was die Vermessung zeigt"], zeilen: [
  ["Unfallschaden nachweisen", "Ob sich die Karosserie verzogen hat, auch wenn außen nur Blech eingedrückt ist."],
  ["Vorschäden finden", "Ob ein Fahrzeug früher schon einen Unfall hatte, etwa vor einem Kauf."],
  ["Reparatur kontrollieren", "Ob nach der Reparatur wieder alle Maße stimmen."],
] })}` },
        { rand: "Analyse", notiz: "Die Höhe des Schadens verrät, welches Fahrzeug passt.", inhalt: `<h2>Technische Analyse</h2>
<p>Manchmal ist strittig, wie ein Schaden entstanden ist. Beim BMW X1 oben hält der Maßstab die Höhe des Streifschadens über der Fahrbahn fest. Daraus lässt sich ableiten, welche Fahrzeughöhe zum Schadenbild passt und welche nicht.</p>
<p>Genauso gehe ich bei komplexen Fehlerbildern vor: Ich sammle die Befunde, prüfe sie gegeneinander und leite die Bewertung so her, dass sie auch ein Gericht nachvollziehen kann. Das ist die Arbeitsweise, die ich als Qualitätsingenieur bei einem Premium-Hersteller gelernt habe.</p>` },
        { rand: "Hochvolt", inhalt: `<h2>Hybrid- und Elektrofahrzeuge</h2>
<p>Ich bin Elektrofachkraft für Hochvolt-Komponenten. Bei Hybrid- und Elektrofahrzeugen gehört die Hochvolttechnik zur Beurteilung dazu, etwa wenn nach einem Unfall unklar ist, ob Batterie oder Leitungen betroffen sind.</p>` },
      ],
      fragen: [frage("Was ist der Unterschied zwischen Gutachten"), frage("Welche Qualifikation haben Sie"), frage("Wie läuft eine Besichtigung")],
      schluss: { titel: "Technische Frage zu Ihrem Fahrzeug?", text: `Rufen Sie an und schildern Sie kurz den Fall. ${BETRIEB.zeitenLang}.` },
    }),
  ];
}

// Hub /leistungen/
export function leistungenHub(s) {
  const kette = [["leistungen/", "Leistungen"]];
  return {
    pfad: "leistungen/", kette,
    titel: "Leistungen – Kfz-Gutachten in Heppenheim und Umgebung",
    beschreibung: "Unfallgutachten, Wertgutachten, Gegengutachten, Nutzfahrzeuge, Wohnmobile, Karosserievermessung: alle Gutachten des Ingenieurbüros Kaltbrunn im Überblick.",
    llms: { name: "Leistungen", text: "Überblick über alle sechs Gutachtenarten." },
    seitentyp: "CollectionPage",
    inhalt: `${seitenkopf(s, { kette, eyebrow: "Leistungen", grund: "audi-a5-front-massstab", h1: "Kfz-Gutachten aus <em>einer Hand</em>",
      lead: "Sechs Arten von Gutachten, ein Ansprechpartner. Sie sprechen von der ersten Frage bis zum fertigen Gutachten mit mir.",
      kurzText: "Nach einem Unfall brauchen Sie meist ein Unfallgutachten. Für Kauf oder Verkauf ein Wertgutachten. Liegt schon ein Gutachten vor, das nicht passt, eine Prüfung. Für Lkw, Transporter und Wohnmobile gelten eigene Regeln." })}
${abschnitt({ nr: "1.0", rand: "Übersicht", notiz: "Nicht sicher, welches Gutachten passt? Rufen Sie an.", inhalt: `<h2>Welches Gutachten brauchen Sie?</h2>\n${tabelle({ kopf: ["Ihre Lage", "Passendes Gutachten", "Wer zahlt"], zeilen: [
  ["Unfall, der andere war schuld", `<a class="link" href="${s.u("leistungen/unfallgutachten/")}">Unfallgutachten</a>`, "Versicherung des Unfallgegners"],
  ["Unfall selbst verursacht", `<a class="link" href="${s.u("leistungen/unfallgutachten/")}">Unfallgutachten</a> (meist über Ihre Kasko)`, "Meist beauftragt Ihre Kasko den Gutachter"],
  ["Auto kaufen, verkaufen, versichern", `<a class="link" href="${s.u("leistungen/wertgutachten/")}">Wertgutachten</a>`, "Sie als Auftraggeber"],
  ["Versicherung kürzt, Gutachten passt nicht", `<a class="link" href="${s.u("leistungen/gegengutachten/")}">Prüfung oder Gegengutachten</a>`, "Je nach Fall"],
  ["Lkw, Transporter, Bus, Fuhrpark", `<a class="link" href="${s.u("leistungen/nutzfahrzeuge-fuhrpark/")}">Nutzfahrzeuge und Fuhrpark</a>`, "Wie oben, je nach Anlass"],
  ["Wohnmobil oder Wohnwagen", `<a class="link" href="${s.u("leistungen/wohnmobil-wohnwagen/")}">Wohnmobil und Wohnwagen</a>`, "Wie oben, je nach Anlass"],
  ["Vorschaden? Reparatur in Ordnung?", `<a class="link" href="${s.u("leistungen/technische-analyse/")}">Karosserievermessung und Analyse</a>`, "Sie als Auftraggeber"],
] })}` })}
${abschnitt({ nr: "2.0", rand: "Alle Leistungen", frei: true, inhalt: `<h2>Alle Gutachten im Einzelnen</h2>\n${leistungsZeilen(s)}` })}
${abschnitt({ nr: "3.0", rand: "Stimmen", frei: true, inhalt: `${stimmen(2, 1, "Was Kunden schreiben")}` })}
${schluss(s)}`,
  };
}

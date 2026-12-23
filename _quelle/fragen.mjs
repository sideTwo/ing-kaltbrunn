// Häufige Fragen. Werden auf /fragen/ komplett gezeigt und als FAQPage ausgezeichnet.
// Antworten: erster Satz beantwortet die Frage – so können Suchmaschinen und KI-Suchen ihn zitieren.
// Allgemeine Hinweise, keine Rechtsberatung (steht auf der Seite).

import { BETRIEB } from "./helfer.mjs";

export const GRUPPEN = [
  {
    titel: "Kosten und Ihr Recht",
    fragen: [
      { frage: "Wer zahlt das Gutachten nach einem Unfall?",
        antwort: "War der Unfall nicht Ihre Schuld, zahlt die Haftpflichtversicherung des Unfallverursachers das Gutachten. Die Kosten gehören zum Schaden, der Ihnen ersetzt wird. Ist die Schuld geteilt, zahlt die Gegenseite nur ihren Anteil (Haftungsquote, BGH VI ZR 133/11)." },
      { frage: "Darf ich den Gutachter selbst aussuchen?",
        antwort: "Ja. Nach einem unverschuldeten Unfall wählen Sie den Gutachter selbst. Sie müssen sich nicht auf einen Gutachter einlassen, den die Versicherung des Unfallgegners vorschlägt oder schickt." },
      { frage: "Ab welcher Schadenhöhe lohnt sich ein Gutachten?",
        antwort: "Bei sehr kleinen Schäden reicht oft ein Kostenvoranschlag. Die Gerichte ziehen diese Bagatellgrenze meist irgendwo zwischen 750 und 1.000 Euro. Der Bundesgerichtshof hat 2004 nicht beanstandet, dass schon bei rund 716 Euro kein Bagatellschaden mehr vorlag (VI ZR 365/03). Ob Ihr Schaden darüber liegt, sieht man von außen nicht immer, denn hinter Stoßfängern sitzen Träger, Halter und Sensoren. Das klären wir bei der kostenlosen Erstanfrage." },
      { frage: "Was ist der Unterschied zwischen Gutachten und Kostenvoranschlag?",
        antwort: "Ein Kostenvoranschlag nennt nur den Reparaturpreis einer Werkstatt. Ein Gutachten hält zusätzlich Wertminderung, Wiederbeschaffungswert, Restwert und Reparaturdauer fest und sichert den Schaden mit Fotos als Beweis." },
      { frage: "Was passiert bei einem Totalschaden?",
        antwort: "Liegen die Reparaturkosten über dem Wiederbeschaffungswert, spricht man von einem wirtschaftlichen Totalschaden. Ersetzt wird dann in der Regel der Wiederbeschaffungswert abzüglich des Restwerts. Unter bestimmten Bedingungen dürfen Sie trotzdem reparieren lassen, bis zu 130 Prozent des Wiederbeschaffungswerts. Beide Werte stehen im Gutachten." },
      { frage: "Brauche ich bei einem Kaskoschaden einen eigenen Gutachter?",
        antwort: "Meist nicht. Bei Kaskoschäden beauftragt in der Regel Ihre eigene Versicherung den Gutachter. Eine zweite, unabhängige Einschätzung ist möglich, die Kosten tragen Sie dann normalerweise selbst." },
      { frage: "Was kostet ein Wertgutachten?",
        antwort: "Das hängt vom Fahrzeug und vom Zweck ab. Ein Wertgutachten zahlen Sie selbst, weil es keinen Unfallgegner gibt. Fragen Sie vorher nach dem Preis, bevor Sie einen Termin ausmachen." },
    ],
  },
  {
    titel: "Ablauf",
    fragen: [
      { frage: "Darf ich das Auto vor dem Gutachten reparieren lassen?",
        antwort: "Besser nicht. Erst muss der Schaden dokumentiert sein, sonst fehlt Ihnen später der Beweis. Ist das Fahrzeug nicht mehr fahrbereit, rufen Sie an, bevor Sie etwas veranlassen." },
      { frage: "Wie läuft eine Besichtigung ab?",
        antwort: "Ich sehe mir das Fahrzeug an und fotografiere den Schaden aus allen nötigen Blickwinkeln, mit Maßstab für die Höhe über der Fahrbahn. Danach kalkuliere ich die Reparatur und ermittle die Werte. Halten Sie den Fahrzeugschein und die Daten des Unfallgegners bereit." },
      { frage: "Wie erreiche ich Sie am schnellsten?",
        antwort: `Per Telefon oder WhatsApp unter ${BETRIEB.telefon}, ${BETRIEB.zeitenLang}. Sie sprechen direkt mit mir, es gibt kein Callcenter. Die Erstanfrage ist kostenlos.` },
      { frage: "In welchem Gebiet sind Sie tätig?",
        antwort: `Mein Büro ist in der ${BETRIEB.strasse} in ${BETRIEB.ort}. Ich bin ${BETRIEB.region} tätig.` },
    ],
  },
  {
    titel: "Zur Person",
    fragen: [
      { frage: "Arbeiten Sie auch für Versicherungen?",
        antwort: "Nein. Ich arbeite für Fahrzeughalter, Anwälte und Gerichte, niemals im Auftrag einer Versicherung. Deshalb steht in meinem Gutachten, was der Schaden ist, nicht was eine Versicherung zahlen möchte." },
      { frage: "Welche Qualifikation haben Sie?",
        antwort: "Ich bin gelernter Nutzfahrzeug-Mechatroniker und Ingenieur für Maschinenbau (B. Eng.). Danach war ich Qualitätsingenieur bei einem Premium-Automobilhersteller. Ich bin Prozessauditor nach VDA 6.3, DGQ-Qualitätsmanager und Elektrofachkraft für Hochvolt-Komponenten." },
    ],
  },
];

export const ALLE_FRAGEN = GRUPPEN.flatMap((g) => g.fragen);
export const frage = (anfang) => {
  const f = ALLE_FRAGEN.find((x) => x.frage.startsWith(anfang));
  if (!f) throw new Error("Frage fehlt: " + anfang);
  return f;
};

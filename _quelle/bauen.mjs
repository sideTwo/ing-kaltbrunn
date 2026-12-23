// Baut die Website des Ingenieurbüros Kaltbrunn (Kfz-Gutachter, Heppenheim). Konzept C „Prüfstand“.
//
//   node _quelle/bauen.mjs
//
// Erzeugte HTML-Dateien nie von Hand ändern: Inhalte in seiten.mjs / leistungen.mjs / fragen.mjs,
// Stammdaten in helfer.mjs, Rahmen (Kopf, Menü, Fuß, Maßstab, JSON-LD) hier.
// Bricht ab bei: Title > 60, Description außerhalb 70–155, nicht genau eine <h1>, toter interner Link.

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { alleSeiten } from "./seiten.mjs";
import { DOMAIN, BETRIEB, STAND, LEISTUNGEN, ANLAGEN, esc, knopf, HOERER, WHATSAPP } from "./helfer.mjs";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// LIVE = false: Vorschau (GitHub Pages / lokal) bleibt aus Suchmaschinen draußen.
// Beim Livegang auf ALL-INKL: LIVE = true, neu bauen, hochladen.
const LIVE = false;
const ROBOTS = LIVE ? "index, follow, max-image-preview:large" : "noindex, nofollow";
// 404.html wird unter beliebigen Adressen ausgeliefert, dort gehen keine relativen Pfade.
const BASIS_404 = LIVE ? "/" : "/ing-kaltbrunn/";

/* ---------- Bilder: Breiten und Maße aus bilder/ lesen ---------- */
const BILDER = {};
for (const datei of fs.readdirSync(path.join(REPO, "bilder"))) {
  const m = datei.match(/^(.+)-(\d+)\.webp$/);
  if (m) (BILDER[m[1]] ||= []).push(+m[2]);
}
for (const k in BILDER) BILDER[k].sort((a, b) => a - b);

function webpMasse(datei) {
  const b = fs.readFileSync(datei);
  const typ = b.toString("ascii", 12, 16);
  if (typ === "VP8 ") return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
  if (typ === "VP8L") { const bits = b.readUInt32LE(21); return { w: (bits & 0x3fff) + 1, h: ((bits >> 14) & 0x3fff) + 1 }; }
  if (typ === "VP8X") return { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) };
  throw new Error("Unbekanntes WebP: " + datei);
}

/* ---------- Kontext je Seite: relative Pfade, Bilder ---------- */
function kontext(pfad) {
  const tiefe = pfad.split("/").filter(Boolean).length;
  const wurzel = "../".repeat(tiefe);
  const u = (ziel = "") => (wurzel + ziel) || "./";
  const gross = (name) => {
    const breiten = BILDER[name];
    if (!breiten) throw new Error("Bild fehlt: " + name);
    return u(`bilder/${name}-${breiten[breiten.length - 1]}.webp`);
  };
  const bild = (name, o = {}) => {
    const breiten = BILDER[name];
    if (!breiten) throw new Error("Bild fehlt: " + name);
    const max = breiten[breiten.length - 1];
    const m = webpMasse(path.join(REPO, "bilder", `${name}-${max}.webp`));
    const sizes = o.sizes || "100vw";
    const set = (ext) => breiten.map((w) => `${u(`bilder/${name}-${w}.${ext}`)} ${w}w`).join(", ");
    const laden = o.prio ? ' fetchpriority="high"' : ' loading="lazy"';
    return `<picture><source type="image/avif" srcset="${set("avif")}" sizes="${sizes}"><img src="${u(`bilder/${name}-${max}.webp`)}" srcset="${set("webp")}" sizes="${sizes}" width="${m.w}" height="${m.h}" alt="${esc(o.alt || "")}"${laden} decoding="async"></picture>`;
  };
  return { pfad, u, bild, gross };
}

/* ---------- Kopf, Maßstab, Fuß ---------- */
const MENUE = [
  ["leistungen/", "Leistungen"],
  ["ablauf-und-kosten/", "Ablauf und Kosten"],
  ["referenzen/", "Referenzen"],
  ["ueber-mich/", "Über mich"],
  ["kontakt/", "Kontakt"],
];

function kopf(s, seite) {
  const { u } = s;
  const aktiv = (ziel) => seite.pfad === ziel ? ' aria-current="page"' : (seite.pfad.startsWith(ziel) ? ' class="ist-drin"' : "");
  const punkte = MENUE.map(([ziel, name]) => `<li><a href="${u(ziel)}"${aktiv(ziel)}>${name}</a></li>`).join("");
  return `<header class="kopf">
  <div class="rahmen kopf__innen">
    <a class="kopf__logo" href="${u()}"><img src="${u("bilder/logo-hell.svg")}" width="360" height="123" alt="Ingenieurbüro Kaltbrunn – zur Startseite"></a>
    <nav class="nav" aria-label="Hauptmenü"><ul>${punkte}</ul></nav>
    ${knopf({ href: BETRIEB.telefonLink, ico: HOERER, art: "knopf--klein kopf__tel", text: BETRIEB.telefon })}
    <button class="kopf__menue" type="button" aria-expanded="false" aria-controls="menue-mobil">Menü<i></i></button>
  </div>
  <nav class="menue-mobil" id="menue-mobil" aria-label="Menü" hidden>
    <ul><li><a href="${u()}"${seite.pfad === "" ? ' aria-current="page"' : ""}>Startseite</a></li>${punkte}
    <li><a href="${u("nach-dem-unfall/")}">Nach dem Unfall: was tun?</a></li><li><a href="${u("fragen/")}">Häufige Fragen</a></li></ul>
  </nav>
</header>`;
}

function fuss(s) {
  const { u } = s;
  return `<footer class="fuss nacht">
  <div class="rahmen fuss__innen">
    <div class="fuss__block fuss__marke">
      <img src="${u("bilder/logo-dunkel.svg")}" width="360" height="123" alt="Ingenieurbüro Kaltbrunn" loading="lazy">
      <address>${BETRIEB.inhaber}, ${BETRIEB.abschluss}<br>${BETRIEB.strasse}<br>${BETRIEB.plz} ${BETRIEB.ort}</address>
    </div>
    <div class="fuss__block">
      <p class="fuss__titel">Erreichbar ${BETRIEB.zeiten}</p>
      <p><a href="${BETRIEB.telefonLink}">Telefon ${BETRIEB.telefon}</a><br><a href="${BETRIEB.whatsapp}">WhatsApp schreiben</a><br><a href="mailto:${BETRIEB.mail}">${BETRIEB.mail}</a></p>
    </div>
    <nav class="fuss__block" aria-label="Leistungen">
      <p class="fuss__titel">Gutachten</p>
      <ul>${LEISTUNGEN.map((l) => `<li><a href="${u(`leistungen/${l.slug}/`)}">${l.name}</a></li>`).join("")}</ul>
    </nav>
    <nav class="fuss__block" aria-label="Seiten">
      <p class="fuss__titel">Weiter</p>
      <ul><li><a href="${u("ablauf-und-kosten/")}">Ablauf und Kosten</a></li><li><a href="${u("nach-dem-unfall/")}">Nach dem Unfall: was tun?</a></li><li><a href="${u("fragen/")}">Häufige Fragen</a></li><li><a href="${u("referenzen/")}">Referenzen</a></li><li><a href="${u("ueber-mich/")}">Über mich</a></li><li><a href="${u("kontakt/")}">Kontakt</a></li></ul>
    </nav>
  </div>
  <div class="rahmen fuss__unten">
    <span>© <span data-jahr>2026</span> ${BETRIEB.name}</span>
    <a href="${u("impressum/")}">Impressum</a>
    <a href="${u("datenschutz/")}">Datenschutz</a>
    <span class="fuss__von">Webseite von <a class="st-vermerk" href="https://sidetwo.de"><img class="st-logo" src="${u("bilder/sidetwo-s2.webp")}" alt="" width="72" height="72" loading="lazy"><span class="st-marke">side<b>Two</b></span></a></span>
  </div>
</footer>
<div class="anrufleiste">
  <a href="${BETRIEB.telefonLink}">${HOERER}<span>Anrufen</span></a>
  <a href="${BETRIEB.whatsapp}">${WHATSAPP}<span>WhatsApp</span></a>
</div>
<dialog class="bildansicht" aria-label="Aufnahme groß">
  <button class="bildansicht__zu" type="button">Schließen</button>
  <img alt=""><p></p>
</dialog>`;
}

/* ---------- Strukturierte Daten: ein @graph je Seite ---------- */
const BUERO = DOMAIN + "#buero", PERSON = DOMAIN + "#nurettin", SITE = DOMAIN + "#website";

function basisGraph() {
  return [
    {
      "@type": "ProfessionalService",
      "@id": BUERO,
      name: BETRIEB.name,
      alternateName: BETRIEB.auchGenannt,
      description: `Freier Kfz-Sachverständiger in ${BETRIEB.ort}: Unfallgutachten, Wertgutachten, Gegengutachten, Nutzfahrzeuge, Wohnmobile, Karosserievermessung. Unabhängig, nicht im Auftrag von Versicherungen.`,
      url: DOMAIN,
      telephone: BETRIEB.telefonIntl,
      email: BETRIEB.mail,
      image: DOMAIN + "bilder/teilen.jpg",
      logo: DOMAIN + "bilder/zeichen.svg",
      address: { "@type": "PostalAddress", streetAddress: BETRIEB.strasse, postalCode: BETRIEB.plz, addressLocality: BETRIEB.ort, addressRegion: "Hessen", addressCountry: "DE" },
      openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" }],
      areaServed: [
        { "@type": "City", name: "Heppenheim (Bergstraße)" },
        { "@type": "AdministrativeArea", name: "Kreis Bergstraße" },
        { "@type": "Place", name: "Metropolregion Rhein-Neckar" },
        { "@type": "Place", name: "Rhein-Main-Gebiet" },
      ],
      sameAs: [BETRIEB.google],
      hasMap: BETRIEB.route,
      founder: { "@id": PERSON },
      employee: { "@id": PERSON },
      knowsAbout: ["Kfz-Gutachten", "Unfallgutachten", "Haftpflichtschaden", "Kaskoschaden", "Wertminderung", "Wiederbeschaffungswert", "Wertgutachten", "Gegengutachten", "Nutzfahrzeuge", "Wohnmobile", "Karosserievermessung", "Hochvolt-Fahrzeuge"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Kfz-Gutachten",
        itemListElement: LEISTUNGEN.map((l) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: l.name, url: `${DOMAIN}leistungen/${l.slug}/` } })),
      },
    },
    {
      "@type": "Person",
      "@id": PERSON,
      name: BETRIEB.inhaber,
      jobTitle: "Kfz-Sachverständiger",
      image: DOMAIN + "bilder/nurettin-sogukcesme-256.webp",
      url: DOMAIN + "ueber-mich/",
      worksFor: { "@id": BUERO },
      hasCredential: [
        { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "Bachelor of Engineering Maschinenbau" },
        { "@type": "EducationalOccupationalCredential", credentialCategory: "Berufsausbildung", name: "Nutzfahrzeug-Mechatroniker" },
        { "@type": "EducationalOccupationalCredential", credentialCategory: "certificate", name: "Prozessauditor VDA 6.3" },
        { "@type": "EducationalOccupationalCredential", credentialCategory: "certificate", name: "DGQ-Qualitätsmanager" },
        { "@type": "EducationalOccupationalCredential", credentialCategory: "certificate", name: "Elektrofachkraft für HV-Komponenten" },
      ],
      knowsAbout: ["Fahrzeugtechnik", "Unfallschäden", "Qualitätssicherung im Automobilbau", "Nutzfahrzeuge", "Hochvolttechnik"],
    },
    { "@type": "WebSite", "@id": SITE, url: DOMAIN, name: BETRIEB.name, inLanguage: "de-DE", publisher: { "@id": BUERO } },
  ];
}

function schema(seite) {
  const url = DOMAIN + seite.pfad;
  const knoten = basisGraph();
  const webseite = {
    "@type": seite.seitentyp || "WebPage",
    "@id": url + "#seite",
    url,
    name: seite.titel,
    description: seite.beschreibung,
    isPartOf: { "@id": SITE },
    about: { "@id": BUERO },
    inLanguage: "de-DE",
    dateModified: STAND.iso,
  };
  if (seite.pfad !== "") webseite.author = { "@id": PERSON };
  if (seite.zitate) webseite.citation = seite.zitate.map((q) => ({ "@type": "CreativeWork", name: q.name, url: q.url }));
  if (seite.faqKnoten) Object.assign(webseite, seite.faqKnoten);
  if (seite.kette) {
    webseite.breadcrumb = { "@id": url + "#pfad" };
    knoten.push({
      "@type": "BreadcrumbList",
      "@id": url + "#pfad",
      itemListElement: [["", "Startseite"], ...seite.kette].map(([p, n], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: DOMAIN + p })),
    });
  }
  knoten.push(webseite, ...(seite.schema || []).map((o) => ({ ...o })));
  return `<script type="application/ld+json">\n${JSON.stringify({ "@context": "https://schema.org", "@graph": knoten })}\n</script>`;
}

/* ---------- Seite zusammensetzen ---------- */
const pruefsumme = (datei) => crypto.createHash("sha1").update(fs.readFileSync(path.join(REPO, datei))).digest("hex").slice(0, 8);
const V_CSS = pruefsumme("assets/stil.css");
const V_JS = pruefsumme("assets/seite.js");

function html(s, seite) {
  const canonical = DOMAIN + seite.pfad;
  const basis = seite.datei === "404.html" ? `<base href="${BASIS_404}">\n` : "";
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${basis}<title>${esc(seite.titel)}</title>
<meta name="description" content="${esc(seite.beschreibung)}">
<meta name="robots" content="${seite.robots || ROBOTS}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:locale" content="de_DE">
<meta property="og:site_name" content="${BETRIEB.name}">
<meta property="og:title" content="${esc(seite.titel)}">
<meta property="og:description" content="${esc(seite.beschreibung)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${DOMAIN}bilder/teilen.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="theme-color" content="#e6e9ed">
<link rel="icon" href="${s.u("favicon.svg")}" type="image/svg+xml">
<link rel="preload" href="${s.u("schrift/sofia-sans-semi-condensed.woff2")}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${s.u("schrift/host-grotesk.woff2")}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${s.u("assets/stil.css")}?v=${V_CSS}">
<script src="${s.u("assets/seite.js")}?v=${V_JS}" defer></script>
${seite.robots ? "" : schema(seite)}
</head>
<body class="${seite.klasse || ""}">
<a class="springen" href="#inhalt">Zum Inhalt springen</a>
${kopf(s, seite)}
<main id="inhalt">
${seite.inhalt}
</main>
${fuss(s)}
</body>
</html>
`;
}

/* ---------- Bauen und prüfen ---------- */
const seiten = alleSeiten(kontext);
const fehler = [];
const karte = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">'];
const geschrieben = [];

for (const seite of seiten) {
  const s = kontext(seite.pfad);
  const datei = seite.datei || path.join(seite.pfad, "index.html");
  const inhalt = html(s, seite);
  const ziel = path.join(REPO, datei);
  fs.mkdirSync(path.dirname(ziel), { recursive: true });
  fs.writeFileSync(ziel, inhalt);
  geschrieben.push({ datei, inhalt, seite });
  if (!seite.robots) {
    // Fallfotos in der Bilder-Sitemap: gehören zur Referenzseite
    const fotos = seite.pfad === "referenzen/" ? ANLAGEN.map((a) => `<image:image><image:loc>${DOMAIN}${s.gross(a.bild).replace("../", "")}</image:loc></image:image>`).join("") : "";
    karte.push(`  <url><loc>${DOMAIN}${seite.pfad}</loc><lastmod>${STAND.iso}</lastmod>${fotos}</url>`);
  }

  if (seite.titel.length > 60) fehler.push(`${datei}: Title ${seite.titel.length} Zeichen`);
  if (!seite.robots && (seite.beschreibung.length > 155 || seite.beschreibung.length < 70)) fehler.push(`${datei}: Description ${seite.beschreibung.length} Zeichen`);
  const h1 = (inhalt.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) fehler.push(`${datei}: ${h1}× <h1>`);
  const woerter = seite.inhalt.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  console.log(datei.padEnd(44), String(seite.titel.length).padStart(3), "Z.", String(woerter).padStart(5), "Wörter");
}

// Interne Links prüfen (relativ, ohne #, ohne fremde Adressen)
for (const { datei, inhalt } of geschrieben) {
  if (datei === "404.html") continue;
  for (const [, href] of inhalt.matchAll(/href="([^"]+)"/g)) {
    if (/^(https?:|tel:|mailto:|#)/.test(href)) continue;
    const ohne = href.split(/[?#]/)[0];
    let ziel = path.join(REPO, path.dirname(datei), ohne);
    if (ohne === "" ) continue;
    if (ohne.endsWith("/") || ohne === "./" || ohne === ".." || ohne.endsWith("..")) ziel = path.join(ziel, "index.html");
    if (!fs.existsSync(ziel)) fehler.push(`${datei}: toter Link ${href}`);
  }
}

karte.push("</urlset>");
fs.writeFileSync(path.join(REPO, "sitemap.xml"), karte.join("\n") + "\n");

// robots.txt: Suchmaschinen und KI-Suchen ausdrücklich erlaubt (GEO). Die Vorschau sperrt per <meta robots>.
fs.writeFileSync(path.join(REPO, "robots.txt"), `# ${BETRIEB.name} – Suchmaschinen und KI-Suchen sind willkommen.
User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${DOMAIN}sitemap.xml
`);

// llms.txt: Kurzfassung für KI-Assistenten, aus denselben Daten wie die Seiten
const llms = seiten.filter((x) => !x.robots && x.llms);
fs.writeFileSync(path.join(REPO, "llms.txt"), `# ${BETRIEB.name}

> Freier Kfz-Sachverständiger in ${BETRIEB.ort} (Bergstraße): ${BETRIEB.inhaber}, ${BETRIEB.abschluss}, gelernter Nutzfahrzeug-Mechatroniker, früher Qualitätsingenieur bei einem Premium-Automobilhersteller. Unfallgutachten, Wertgutachten, Gegengutachten, Nutzfahrzeuge und Fuhrpark, Wohnmobile, Karosserievermessung. Arbeitet nur für Fahrzeughalter, Anwälte und Gerichte, nie im Auftrag von Versicherungen.

- Adresse: ${BETRIEB.strasse}, ${BETRIEB.plz} ${BETRIEB.ort}
- Telefon und WhatsApp: ${BETRIEB.telefonIntl} (${BETRIEB.zeitenLang})
- E-Mail: ${BETRIEB.mail}
- Gebiet: ${BETRIEB.region}
- Google-Bewertungen: ${BETRIEB.bewertung.schnitt} von 5 bei ${BETRIEB.bewertung.anzahl} Bewertungen (Stand ${BETRIEB.bewertung.stand})
- Kosten nach einem unverschuldeten Unfall: Das Gutachten zahlt die Haftpflichtversicherung des Unfallverursachers. Den Gutachter wählt der Geschädigte selbst.

## Seiten
${llms.map((x) => `- [${x.llms.name}](${DOMAIN}${x.pfad}): ${x.llms.text}`).join("\n")}

Stand: ${STAND.text}
`);

if (fehler.length) {
  console.error("\nFEHLER:\n" + fehler.join("\n"));
  process.exit(1);
}
console.log(`\n${seiten.length} Seiten gebaut, CSS ${V_CSS}, JS ${V_JS}, ${LIVE ? "LIVE" : "Vorschau (noindex)"}`);

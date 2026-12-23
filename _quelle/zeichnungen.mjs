// Messzeichnungen für Leistungen ohne eigenes Gutachtenfoto: Seitenansicht mit Maßlinien, Wertkurve, zwei Blätter.
// Reine Linien, keine Zahlen: Die Zeichnungen zeigen, worum es geht, und behaupten nichts.
const svg = (inhalt) => `<svg class="zeichnung" viewBox="0 0 320 220" aria-hidden="true">${inhalt}</svg>`;
const l = (d, k = "z-linie") => `<path class="${k}" pathLength="1" d="${d}"/>`;
const rad = (x, y, r = 17) => `<circle class="z-flaeche" cx="${x}" cy="${y}" r="${r}"/><circle class="z-linie" pathLength="1" cx="${x}" cy="${y}" r="${r}"/><circle class="z-fein" cx="${x}" cy="${y}" r="${r * .42}"/>`;
const mass = (x1, x2, y) => `<path class="z-fein" d="M${x1} ${y - 7}v14M${x2} ${y - 7}v14M${x1} ${y}H${x2}"/><path class="z-fein" d="M${x1 + 6} ${y - 4}l-6 4 6 4M${x2 - 6} ${y - 4}l6 4-6 4"/>`;
const punkt = (x, y) => `<circle class="z-ring" cx="${x}" cy="${y}" r="13"/><circle class="z-punkt" cx="${x}" cy="${y}" r="5"/>`;

export const ZEICHNUNG = {
  wertgutachten: svg(`${l("M42 28V178H296", "z-fein")}
    <path class="z-fein" d="M42 58h-6M42 88h-6M42 118h-6M42 148h-6M92 178v6M142 178v6M192 178v6M242 178v6"/>
    <path class="z-fuellung" d="M42 44C74 98 116 116 176 130S262 148 296 151V178H42Z"/>
    ${l("M42 44C74 98 116 116 176 130S262 148 296 151")}
    <path class="z-strich" d="M176 130V178M176 130H42"/>${punkt(176, 130)}
    <text x="42" y="203">Neu</text><text x="176" y="203" text-anchor="middle">Heute</text>`),
  gegengutachten: svg(`<g transform="rotate(-8 110 110)"><rect class="z-flaeche" x="52" y="34" width="118" height="156" rx="7"/><rect class="z-fein" x="52" y="34" width="118" height="156" rx="7"/>
    <path class="z-fein" d="M68 60h58M68 82h84M68 104h84M68 126h70M68 148h84"/>${l("M64 104h92")}${l("M64 126h78")}</g>
    <g transform="rotate(5 210 116)"><rect class="z-flaeche z-flaeche--vorn" x="150" y="30" width="126" height="166" rx="7"/><rect class="z-linie" pathLength="1" x="150" y="30" width="126" height="166" rx="7"/>
    <path class="z-fein" d="M168 58h56M192 86h66M192 112h66M192 138h54M192 164h66"/>
    ${l("M168 85l5 5 9-10")}${l("M168 111l5 5 9-10")}${l("M168 137l5 5 9-10")}${l("M168 163l5 5 9-10")}</g>`),
  "nutzfahrzeuge-fuhrpark": svg(`<path class="z-boden" d="M14 164H306"/>
    <path class="z-flaeche" d="M34 46h166v98H34zM206 144V74h38q9 0 13 8l16 30q3 5 3 11v21z"/>
    ${l("M34 46h166v98H34z")}${l("M206 144V74h38q9 0 13 8l16 30q3 5 3 11v21z")}
    <path class="z-fein" d="M218 86h24q5 0 7 4l12 23h-43zM206 120h14M67 46v98M100 46v98M133 46v98M166 46v98"/>
    ${rad(66, 147)}${rad(106, 147)}${rad(238, 147)}${mass(34, 276, 192)}<path class="z-fein" d="M14 46h10M14 144h10M19 46v98"/>${punkt(133, 92)}`),
  "wohnmobil-wohnwagen": svg(`<path class="z-boden" d="M14 164H306"/>
    <path class="z-flaeche" d="M36 144V52q0-10 10-10h182q18 0 22 14l4 16h-14l20 30q24 4 28 20v22z"/>
    ${l("M36 144V52q0-10 10-10h182q18 0 22 14l4 16h-14l20 30q24 4 28 20v22z")}
    <path class="z-fein" d="M56 62h52v30H56zM128 58h34v86h-34zM182 62h34v24h-34zM226 78l18 26h-32V78zM36 116h92M162 116h126"/>
    ${rad(82, 147)}${rad(246, 147)}${mass(36, 288, 192)}<path class="z-fein" d="M14 42h10M14 144h10M19 42v102"/>${punkt(82, 104)}`),
};

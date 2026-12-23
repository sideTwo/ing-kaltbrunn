// Ingenieurbüro Kaltbrunn – Konzept C „Prüfstand“: Menü, Fallwechsel mit Messpunkten und Fadenkreuz, Kosten-Ring,
// Feld „Was ist passiert?“, Großansicht, Formular. Keine Scroll-Effekte: Bewegung nur über Zeit, Maus, Tippen und Klick.
(() => {
  const maus = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Menü am Handy ---------- */
  const knopf = document.querySelector(".kopf__menue");
  const menue = document.getElementById("menue-mobil");
  if (knopf && menue) {
    knopf.addEventListener("click", () => {
      const offen = menue.hidden;
      menue.hidden = !offen;
      knopf.setAttribute("aria-expanded", String(offen));
    });
  }

  document.querySelectorAll("[data-jahr]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- Großansicht ---------- */
  const ansicht = document.querySelector(".bildansicht");
  const zeigeGross = (el) => {
    const gross = el.dataset.gross;
    if (!ansicht || typeof ansicht.showModal !== "function") { location.href = gross; return; }
    const img = ansicht.querySelector("img");
    img.src = gross;
    img.alt = el.querySelector("img")?.alt || "";
    ansicht.querySelector("p").textContent = el.dataset.text || "";
    ansicht.showModal();
  };

  /* ---------- Fadenkreuz: folgt der Maus, der nächste Messpunkt leuchtet auf ----------
     nah(n) meldet den Punkt unter dem Kreuz (oder -1), damit die Akte daneben mitläuft. */
  const fadenkreuz = (feld, ebene, nah) => {
    if (!maus) return;
    const punkte = [...feld.querySelectorAll(".befunde i")];
    let letzter = -1;
    const setze = (n) => { if (n !== letzter) { letzter = n; nah(n, punkte); } };
    feld.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      feld.classList.add("misst");
      const r = ebene.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      feld.style.setProperty("--x", `${x}px`);
      feld.style.setProperty("--y", `${y}px`);
      let bester = -1, weite = Math.max(70, r.width * .13);
      punkte.forEach((p, i) => {
        const d = Math.hypot(parseFloat(p.style.getPropertyValue("--px")) / 100 * r.width - x, parseFloat(p.style.getPropertyValue("--py")) / 100 * r.height - y);
        if (d < weite) { weite = d; bester = i; }
      });
      setze(bester);
    });
    feld.addEventListener("pointerleave", () => { feld.classList.remove("misst"); setze(-1); });
  };

  /* ---------- Tiefe: Karten neigen sich leicht zur Maus, Licht folgt ihr (Stärke: --grad im Stylesheet) ---------- */
  if (maus && !ruhig) document.querySelectorAll("[data-neigen], .stand").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.classList.add("neigt");
      el.style.setProperty("--nx", (x * 2 - 1).toFixed(3));
      el.style.setProperty("--ny", (y * 2 - 1).toFixed(3));
      el.style.setProperty("--lx", `${(x * 100).toFixed(1)}%`);
      el.style.setProperty("--ly", `${(y * 100).toFixed(1)}%`);
    });
    el.addEventListener("pointerleave", () => { el.classList.remove("neigt"); el.style.setProperty("--nx", 0); el.style.setProperty("--ny", 0); });
  });

  // Fotos auf Unterseiten
  document.querySelectorAll(".anlage__bild").forEach((bild) => {
    fadenkreuz(bild, bild, (n, punkte) => punkte.forEach((p, i) => p.classList.toggle("an", i === n)));
    bild.addEventListener("click", () => zeigeGross(bild));
  });

  /* ---------- Prüfstand: Fälle wechseln, Befunde laufen nacheinander durch ----------
     Taktgeber ist die Linie unter dem aktiven Befund (CSS-Animation), beim Ende kommt der nächste. */
  const stand = document.querySelector(".pruefstand");
  if (stand) {
    const reiter = [...stand.querySelectorAll('[role="tab"]')];
    const teile = [...stand.querySelectorAll("[data-teil]")];
    const lauf = stand.querySelector('[data-werkzeug="lauf"]');
    let fall = 0, punkt = 0, sichtbar = true, amZeiger = false;

    const blatt = () => stand.querySelector(`.blatt[data-teil="${fall}"]`);
    const liste = () => [...stand.querySelectorAll(`.akte__fall[data-teil="${fall}"] .befund`)];
    const zeigePunkt = (n) => {
      punkt = n;
      blatt().querySelectorAll(".befunde i").forEach((p, i) => p.classList.toggle("an", i === n));
      liste().forEach((b, i) => b.classList.toggle("ist-an", i === n));
    };
    const halt = () => stand.classList.toggle("haelt", !sichtbar || amZeiger || document.hidden);
    const zeigeFall = (n, fokus) => {
      fall = n;
      teile.forEach((el) => { el.hidden = +el.dataset.teil !== n; el.classList.remove("kommt"); });
      reiter.forEach((r, i) => { r.setAttribute("aria-selected", String(i === n)); r.tabIndex = i === n ? 0 : -1; });
      blatt().classList.add("kommt");
      if (fokus) reiter[n].focus();
      reiter[n].scrollIntoView({ block: "nearest", inline: "nearest" });
      zeigePunkt(0);
    };

    reiter.forEach((r, i) => {
      r.addEventListener("click", () => zeigeFall(i));
      r.addEventListener("keydown", (e) => {
        const schritt = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (schritt) { e.preventDefault(); zeigeFall((i + schritt + reiter.length) % reiter.length, true); }
      });
    });
    stand.querySelectorAll(".befund").forEach((b) => {
      const zeige = () => zeigePunkt(+b.dataset.n);
      b.addEventListener("click", zeige);
      b.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") zeige(); });
    });
    stand.addEventListener("animationend", (e) => {
      if (e.animationName === "fuellen") zeigePunkt((punkt + 1) % liste().length);
    });
    stand.querySelectorAll(".blatt").forEach((b) => {
      fadenkreuz(b, b, (n) => { if (n >= 0) zeigePunkt(n); });
      b.addEventListener("click", () => zeigeGross(b));
    });
    // Unter der Maus oder mit Tastaturfokus steht der Durchlauf still
    stand.querySelectorAll(".fahrzeug, .akte").forEach((k) => {
      k.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { amZeiger = true; halt(); } });
      k.addEventListener("pointerleave", () => { amZeiger = false; halt(); });
    });
    if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { sichtbar = e.isIntersecting; halt(); }).observe(stand.querySelector(".akte"));
    document.addEventListener("visibilitychange", halt);

    const druck = (knopf, an, text) => { knopf.setAttribute("aria-pressed", String(an)); knopf.setAttribute("aria-label", text); };
    if (ruhig) lauf.hidden = true; else stand.classList.add("laeuft");
    lauf.addEventListener("click", () => {
      const an = stand.classList.toggle("laeuft");
      druck(lauf, !an, an ? "Durchlauf anhalten" : "Durchlauf starten");
    });
    stand.querySelector('[data-werkzeug="punkte"]').addEventListener("click", (e) => {
      const aus = stand.classList.toggle("punkte-aus");
      druck(e.currentTarget, aus, aus ? "Messpunkte einblenden" : "Messpunkte ausblenden");
    });
    stand.querySelector('[data-werkzeug="gross"]').addEventListener("click", () => zeigeGross(blatt()));
    blatt().classList.add("kommt");
    zeigePunkt(0);

    /* Wer zahlt? */
    const zahlt = stand.querySelector(".zahlt");
    const ring = zahlt.querySelector(".ring"), balken = zahlt.querySelector(".balken");
    const regler = zahlt.querySelector(".zahlt__regler"), schieber = regler.querySelector("input");
    const anteil = (p) => {
      ring.style.setProperty("--anteil", p);
      balken.style.setProperty("--anteil", p);
      ring.querySelector("strong").textContent = `${p} %`;
      const [a, b] = zahlt.querySelectorAll(".balken__text b");
      a.textContent = `${p} %`;
      b.textContent = `${100 - p} %`;
    };
    zahlt.addEventListener("submit", (e) => e.preventDefault());
    zahlt.querySelectorAll('input[name="lage"]').forEach((r) => {
      const waehle = () => {
        zahlt.querySelector(".zahlt__titel").textContent = r.dataset.titel;
        zahlt.querySelector(".zahlt__text").textContent = r.dataset.text;
        regler.hidden = r.value !== "1";
        anteil(r.value === "1" ? +schieber.value : +r.dataset.anteil);
      };
      r.addEventListener("change", waehle);
      if (r.checked) waehle();
    });
    schieber.addEventListener("input", () => anteil(+schieber.value));

    /* Was ist passiert? Text bleibt im Browser, bis jemand auf Senden tippt */
    const anliegen = stand.querySelector(".anliegen");
    const feld = anliegen.querySelector("textarea");
    const wa = anliegen.querySelector("[data-whatsapp]");
    const waZiel = wa.href;
    let betreff = null;
    anliegen.querySelector(".anliegen__feld").hidden = false;
    anliegen.querySelectorAll(".anliegen__wahl button").forEach((b, _, alle) => {
      b.addEventListener("click", () => {
        const vorher = [...alle].find((x) => x.getAttribute("aria-pressed") === "true");
        const rest = vorher && feld.value.startsWith(vorher.dataset.text) ? feld.value.slice(vorher.dataset.text.length) : feld.value;
        alle.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        betreff = +b.dataset.betreff;
        feld.value = b.dataset.text + rest;
        feld.focus();
        feld.setSelectionRange(feld.value.length, feld.value.length);
      });
    });
    wa.addEventListener("click", () => {
      const text = feld.value.trim();
      wa.href = text ? `${waZiel}?text=${encodeURIComponent(text)}` : waZiel;
    });
    anliegen.querySelector("[data-formular]").addEventListener("click", () => {
      const form = document.querySelector("#kontakt .st-form");
      if (!form) return;
      if (feld.value.trim()) form.elements.nachricht.value = feld.value.trim();
      if (betreff !== null) form.elements.betreff.selectedIndex = betreff;
      setTimeout(() => form.elements.name.focus({ preventScroll: true }), 50); // nach dem Sprung zu #kontakt
    });
  }

  if (ansicht) {
    ansicht.querySelector(".bildansicht__zu").addEventListener("click", () => ansicht.close());
    ansicht.addEventListener("click", (e) => { if (e.target === ansicht) ansicht.close(); });
  }

  /* ---------- Kontaktformular (Standard: Brain/04 Standards/Kontaktformular-Standard.md) ---------- */
  document.querySelectorAll(".st-form").forEach((form) => {
    const status = form.querySelector(".st-form__status");
    const zeige = (text, ok) => {
      status.textContent = text;
      status.hidden = false;
      status.classList.toggle("st-form__status--fehler", !ok);
    };
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const tel = form.elements.telefon.value.trim(), mail = form.elements.email.value.trim();
      if (!form.checkValidity() || (!tel && !mail)) {
        const erstes = form.querySelector(":invalid") || form.elements.telefon;
        zeige(!tel && !mail && form.checkValidity() ? "Bitte geben Sie Telefon oder E-Mail an, damit ich Sie erreiche." : "Bitte füllen Sie Name, Nachricht und die Einwilligung aus.", false);
        erstes.focus();
        return;
      }
      const senden = form.querySelector('button[type="submit"]');
      senden.disabled = true;
      try {
        const antwort = await fetch(form.action, {
          method: "POST", body: new FormData(form), headers: { "X-Requested-With": "fetch" }, credentials: "same-origin",
        });
        const daten = await antwort.json().catch(() => ({ ok: false, text: "Das Formular konnte gerade nicht gesendet werden. Bitte rufen Sie kurz an." }));
        zeige(daten.text, daten.ok);
        if (daten.ok) {
          form.querySelectorAll("label, .formular__reihe, .formular__hinweis, button").forEach((el) => { el.hidden = true; });
        } else {
          senden.disabled = false;
        }
      } catch {
        zeige("Keine Verbindung. Bitte versuchen Sie es erneut oder rufen Sie an.", false);
        senden.disabled = false;
      }
    });
  });
})();

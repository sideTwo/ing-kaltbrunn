// Ingenieurbüro Kaltbrunn – Konzept B „Streiflicht“: Menü, Streifenmuster im Kopf, Prüflampe auf den Fotos,
// Großansicht, Formular. Keine Scroll-Effekte: Bewegung nur über Zeit, Maus, Tippen und Klick.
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

  /* ---------- Streiflicht im Kopf ----------
     Helle Streifen wie das Spiegelbild einer Lichtleiste im Lack. Um die „Lampe“ (Mauszeiger, sonst ein langsam
     wandernder Punkt) verdrehen sich die Streifen zu einem Wirbel – so verrät sich eine Delle. */
  const hero = document.querySelector(".hero");
  const leinwand = hero && hero.querySelector(".hero__streifen");
  const ctx = leinwand && leinwand.getContext ? leinwand.getContext("2d") : null;
  if (ctx) {
    let b = 0, h = 0, sichtbar = true, laeuft = false, fein = null, grob = null;
    const lampe = { x: 0, y: 0, zx: 0, zy: 0, st: 0, zst: .8, aktiv: false };

    const masse = () => {
      const r = leinwand.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      b = r.width; h = r.height;
      leinwand.width = Math.round(b * dpr);
      leinwand.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const schmal = b < 1000;
      fein = ctx.createLinearGradient(0, 0, b, 0);
      fein.addColorStop(0, `rgba(233,236,239,${schmal ? .1 : .04})`);
      fein.addColorStop(schmal ? .5 : .45, `rgba(233,236,239,${schmal ? .16 : .1})`);
      fein.addColorStop(1, "rgba(233,236,239,.5)");
      grob = ctx.createLinearGradient(0, 0, b, 0);
      grob.addColorStop(0, "rgba(233,236,239,0)");
      grob.addColorStop(.5, "rgba(233,236,239,.03)");
      grob.addColorStop(1, "rgba(233,236,239,.09)");
      if (!lampe.x) { lampe.x = lampe.zx = b * .72; lampe.y = lampe.zy = h * .45; }
    };

    const zeichne = (t) => {
      if (!lampe.aktiv) {
        lampe.zx = b * (b < 1000 ? .62 : .7) + Math.sin(t * .00021) * b * .14;
        lampe.zy = h * .48 + Math.sin(t * .00029 + 1.3) * h * .26;
      }
      lampe.x += (lampe.zx - lampe.x) * .08;
      lampe.y += (lampe.zy - lampe.y) * .08;
      lampe.st += (lampe.zst - lampe.st) * .05;

      ctx.clearRect(0, 0, b, h);
      const abstand = Math.max(24, Math.min(40, h / 20));
      const sigma = Math.max(90, Math.min(b, h) * .2);
      const s2 = 2 * sigma * sigma;
      const welle = t * .00032;
      const schritt = 9;

      // weicher Lichtschein der Prüflampe
      const schein = ctx.createRadialGradient(lampe.x, lampe.y, 0, lampe.x, lampe.y, sigma * 1.5);
      schein.addColorStop(0, `rgba(245,196,0,${.14 * lampe.st})`);
      schein.addColorStop(1, "rgba(245,196,0,0)");
      ctx.fillStyle = schein;
      ctx.fillRect(0, 0, b, h);

      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (let i = -3; i * abstand < h + abstand * 3; i++) {
        const y0 = i * abstand;
        ctx.beginPath();
        for (let x = -schritt * 2; x <= b + schritt * 2; x += schritt) {
          // Wölbung des Blechs: sanfte Welle, über die Zeit leicht wandernd
          const yb = y0 + Math.sin(x * .0019 + welle + i * .21) * abstand * .32;
          // Delle: Punkte drehen sich um die Lampe (Wirbel) und wölben sich etwas nach außen
          const dx = x - lampe.x, dy = yb - lampe.y;
          const f = Math.exp(-(dx * dx + dy * dy) / s2) * lampe.st;
          const w = f * 1.25, k = 1 + f * .3;
          const c = Math.cos(w), sn = Math.sin(w);
          const px = lampe.x + (dx * c - dy * sn) * k;
          const py = lampe.y + (dx * sn + dy * c) * k;
          if (x === -schritt * 2) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = grob;
        ctx.lineWidth = abstand * .62;
        ctx.stroke();
        ctx.strokeStyle = fein;
        ctx.lineWidth = abstand * .2;
        ctx.stroke();
      }
    };

    const schleife = (t) => {
      if (!sichtbar || document.hidden) { laeuft = false; return; }
      zeichne(t);
      requestAnimationFrame(schleife);
    };
    const starte = () => {
      if (ruhig) { zeichne(0); return; }
      if (!laeuft) { laeuft = true; requestAnimationFrame(schleife); }
    };

    masse();
    if (ruhig) { lampe.st = lampe.zst; zeichne(0); }
    if ("ResizeObserver" in window) new ResizeObserver(() => { masse(); if (ruhig) zeichne(0); }).observe(leinwand);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => { sichtbar = e.isIntersecting; if (sichtbar) starte(); }).observe(hero);
    }
    document.addEventListener("visibilitychange", () => { if (!document.hidden) starte(); });

    const folge = (e) => {
      const r = leinwand.getBoundingClientRect();
      lampe.zx = e.clientX - r.left;
      lampe.zy = e.clientY - r.top;
      lampe.aktiv = true;
      lampe.zst = 1;
      if (ruhig) { lampe.x = lampe.zx; lampe.y = lampe.zy; lampe.st = 1; zeichne(0); }
    };
    hero.addEventListener("pointermove", folge, { passive: true });
    hero.addEventListener("pointerdown", folge, { passive: true });
    hero.addEventListener("pointerleave", () => { lampe.aktiv = false; lampe.zst = .8; });
    starte();
  }

  /* ---------- Anlagen: Prüflampe mit der Maus, Befunde erscheinen im Lichtkegel, Klick öffnet groß ---------- */
  const ansicht = document.querySelector(".bildansicht");
  document.querySelectorAll(".anlage__bild").forEach((bild) => {
    const ebene = bild.querySelector(".befunde");
    const punkte = [...bild.querySelectorAll(".befunde i")].map((el) => ({
      el, x: parseFloat(el.style.getPropertyValue("--px")) / 100, y: parseFloat(el.style.getPropertyValue("--py")) / 100,
    }));
    if (maus) {
      bild.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") bild.classList.add("licht-an"); });
      bild.addEventListener("pointerleave", () => {
        bild.classList.remove("licht-an");
        punkte.forEach((p) => p.el.classList.remove("an"));
      });
      bild.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const r = bild.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        const radius = Math.max(110, Math.min(230, r.width * .2));
        bild.style.setProperty("--x", `${x}px`);
        bild.style.setProperty("--y", `${y}px`);
        bild.style.setProperty("--r", `${radius}px`);
        // Lage der Punkte über die Befund-Ebene messen (bei beschnittenen Bühnenfotos ist sie größer als das Feld)
        const o = ebene ? ebene.getBoundingClientRect() : r;
        punkte.forEach((p) => p.el.classList.toggle("an", Math.hypot(o.left - r.left + p.x * o.width - x, o.top - r.top + p.y * o.height - y) < radius * .85));
      });
    }
    bild.addEventListener("click", () => {
      const gross = bild.dataset.gross;
      if (!ansicht || typeof ansicht.showModal !== "function") { location.href = gross; return; }
      const img = ansicht.querySelector("img");
      img.src = gross;
      img.alt = bild.querySelector("img")?.alt || "";
      ansicht.querySelector("p").textContent = bild.dataset.text || "";
      ansicht.showModal();
    });
  });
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

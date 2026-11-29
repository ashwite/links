// Ich baue hier aus den Daten in links.js die ganze Seite zusammen.
// Meine Inhalte ändere ich nur in links.js, diese Datei bleibt dabei unverändert.

(function () {
  // Ich verwende einen kleinen Zufallsgenerator mit festem Startwert (mulberry32).
  // Die Kreuze sehen dadurch zufällig verteilt aus, stehen aber bei jedem Laden an derselben Stelle.
  function seeded(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Ich zeichne die gestempelten Kreuze im Hintergrund als SVG.
  function drawCrosses(target) {
    const W = 1000, H = 320;
    const rand = seeded(1312);
    let marks = "";
    let placed = 0;

    for (let tries = 0; placed < 70 && tries < 2000; tries++) {
      const x = rand(), y = rand();
      // Ich setze oben rechts viele Kreuze und nach links und unten immer weniger.
      const density = (0.15 + 0.85 * x) * (1 - y) ** 1.4;
      if (rand() > density) continue;
      placed++;

      const s = 7 + rand() * 13;              // Ich lege die halbe Armlänge fest.
      const k = 0.75 + rand() * 0.5;          // Ich mache den zweiten Arm etwas länger oder kürzer.
      const rot = rand() < 0.5 ? rand() * 15 : 30 + rand() * 30; // Ich drehe das Kreuz zu einem „+“ oder „×“.
      const sw = 3 + rand() * 4;              // Ich wähle die Strichstärke.
      const op = (0.45 + rand() * 0.55).toFixed(2);
      const j = () => ((rand() - 0.5) * s * 0.25).toFixed(1); // Ich lasse die Enden leicht zittern.

      marks +=
        `<g transform="translate(${(x * W).toFixed(1)} ${(y * H).toFixed(1)}) rotate(${rot.toFixed(1)})" ` +
        `opacity="${op}" stroke-width="${sw.toFixed(1)}">` +
        `<line x1="${-s}" y1="${j()}" x2="${s}" y2="${j()}"/>` +
        `<line x1="${j()}" y1="${-s * k}" x2="${j()}" y2="${s * k}"/></g>`;
    }

    target.innerHTML =
      `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMin slice" ` +
      `stroke="currentColor" stroke-linecap="square" fill="none">` +
      `<defs><filter id="stamp" x="-10%" y="-10%" width="120%" height="120%">` +
      // Ich franse die Kanten mit Rauschen aus.
      `<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n1"/>` +
      `<feDisplacementMap in="SourceGraphic" in2="n1" scale="3" xChannelSelector="R" yChannelSelector="G" result="rough"/>` +
      // Ich stanze kleine Fehlstellen hinein, damit es wie Stempelfarbe aussieht.
      `<feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="9" result="n2"/>` +
      `<feColorMatrix in="n2" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  3.2 0 0 0 -0.6" result="holes"/>` +
      `<feComposite in="rough" in2="holes" operator="in"/>` +
      `</filter></defs>` +
      `<g filter="url(#stamp)">${marks}</g></svg>`;
  }

  // Ich baue ein Symbol aus icons.js. Ohne Angabe erkenne ich es an der Domain.
  function makeIcon(name, url) {
    const span = document.createElement("span");
    span.className = "icon";
    const key = name || ICON_DOMAINS[new URL(url).hostname.replace(/^www\./, "")];
    // ICONS ist mein eigener, fester Inhalt, darum setze ich ihn hier per innerHTML ein.
    span.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[key] + "</svg>";
    return span;
  }

  // ── Hell/Dunkel-Schalter ──
  // Ich wechsle beim Klick das Theme und merke mir die Wahl im Browser.
  const root = document.documentElement;
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
  // Ich folge der Systemeinstellung, solange noch niemand selbst umgeschaltet hat.
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    let saved = null;
    try { saved = localStorage.getItem("theme"); } catch (err) {}
    if (!saved) root.dataset.theme = e.matches ? "dark" : "light";
  });

  document.title = PROFILE.name;
  // Mein Name ist ein Schriftzug-Bild. Den Text verwende ich als Alternativtext.
  document.getElementById("name").alt = PROFILE.name;
  document.getElementById("bio").textContent = PROFILE.bio;

  // ── Hintergrund ──
  drawCrosses(document.getElementById("backdrop"));

  // ── Profilbild ──
  document.getElementById("avatar").style.backgroundImage = `url("${PROFILE.avatar}")`;

  // ── Socials ──
  // Ich zeige meine Links nur als Symbole nebeneinander.
  const socialRow = document.getElementById("socials");
  for (const social of SOCIALS) {
    const a = document.createElement("a");
    a.href = social.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    // Die Symbole haben keinen sichtbaren Text. Darum gebe ich den Namen für
    // Screenreader und als Tooltip beim Drüberfahren mit.
    a.setAttribute("aria-label", social.title);
    a.title = social.title;
    a.append(makeIcon(social.icon, social.url));
    socialRow.append(a);
  }

  // ── Projekte ──
  const projectList = document.getElementById("projects");
  for (const project of PROJECTS) {
    const li = document.createElement("li");
    // Jede Karte ist ein Link zum Projekt.
    const card = document.createElement("a");
    card.className = project.featured ? "project featured" : "project";
    card.href = project.url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";

    const icon = makeIcon(project.icon, project.url);

    const text = document.createElement("span");
    text.className = "project-text";
    const title = document.createElement("strong");
    title.textContent = project.title;

    const desc = document.createElement("span");
    desc.className = "project-desc";
    desc.textContent = project.description;

    // Ich zeige als kleine Schlagworte, was man im Projekt findet.
    const tags = document.createElement("span");
    tags.className = "project-tags";
    for (const t of project.tags) {
      const tag = document.createElement("span");
      tag.textContent = t;
      tags.append(tag);
    }

    // Ich hänge eine Aufforderung an, z.B. „Code auf GitLab ansehen ↗“.
    const cta = document.createElement("span");
    cta.className = "project-cta";
    cta.textContent = project.cta + " ↗";

    text.append(title, desc, tags, cta);

    card.append(icon, text);
    li.append(card);
    projectList.append(li);
  }
})();

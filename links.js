// Ich trage hier alles ein, was auf meiner Linkseite stehen soll.
// app.js baut daraus automatisch die Seite.

const PROFILE = {
  name: "Hannah", // Ich zeige den Namen im Browser-Tab und als Alternativtext. Sichtbar ist mein Schriftzug.
  bio: "@ashwite",
  avatar: "avatar.png", // Meine Zeichnung im Kreis.
};

// SOCIALS: Ich zeige meine Links als kleine Symbole unter der Bio.
//   { title: "GitHub", url: "https://github.com/ashwite" },
//   Das Symbol erkenne ich an der Domain (github, gitlab, instagram).
//
// PROJECTS: Ich zeige meine Projekte als Karten mit title, description, url,
//   icon, tags und cta. Mit featured: true wird ein Projekt zur großen,
//   hervorgehobenen Karte.

const SOCIALS = [
  { title: "GitHub", url: "https://github.com/ashwite" },
  { title: "Instagram", url: "https://instagram.com/ashw1te" },
  { title: "GitLab", url: "https://gitlab.com/ashwite" },
];

const PROJECTS = [
  {
    featured: true, // Ich zeige mein Portfolio größer als die anderen Projekte.
    title: "Portfolio",
    description:
      "Hi, ich bin Hannah! Ich mache eine Ausbildung zur Fachinformatikerin für Anwendungsentwicklung " +
      "und interessiere mich sehr für Grafikdesign. In meinem Portfolio zeige ich meine Projekte und " +
      "erzähle, wie ich arbeite und was ich in meiner Ausbildung lerne.",
    tags: ["Projekte", "Lebenslauf", "Über mich", "React", "TypeScript"],
    cta: "Code auf GitLab ansehen",
    url: "https://gitlab.com/ashwite/myspace",
    icon: "gitlab",
  },
  {
    title: "brainly",
    description:
      "Sieben Minispiele für zwischendurch, darunter Sudoku, Mudoku und Wordle. " +
      "In allen Spielen sammelst du XP für dasselbe Level.",
    tags: ["HTML", "CSS", "JavaScript"],
    cta: "Jetzt spielen",
    url: "https://ashwite.github.io/brainly/",
    icon: "bunny",
  },
];

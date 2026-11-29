// Ich verwende kleine Strich-Symbole (Stil und Pfade: Lucide, https://lucide.dev, ISC-Lizenz).
// Ich nutze GitHub, GitLab, Instagram und meinen eigenen Hasen.

const ICONS = {
  github:
    '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  gitlab:
    '<path d="m22 13.29-3.33-10a.42.42 0 0 0-.14-.18.38.38 0 0 0-.22-.11.39.39 0 0 0-.23.07.42.42 0 0 0-.14.18l-2.26 6.67H8.32L6.1 3.26a.42.42 0 0 0-.1-.18.38.38 0 0 0-.26-.08.39.39 0 0 0-.23.07.42.42 0 0 0-.14.18L2 13.29a.74.74 0 0 0 .27.83L12 21l9.69-6.88a.71.71 0 0 0 .31-.83Z"/>',
  instagram:
    '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
  // Mein eigener Hasenkopf: ein Ohr aufrecht, eins abgeknickt, mit Schnurrhaaren.
  bunny:
    '<ellipse cx="12" cy="15" rx="6.5" ry="5.5"/>' +
    '<path d="M8.6 10.3C7.2 6.6 7 3 8.4 2.7c1.5-.3 2.6 3.2 2.6 7"/>' +
    '<path d="M14.6 10c1.4-2.4 4.6-3 5.8-.8 1 1.9-.2 4.2-1.9 4.4"/>' +
    '<line x1="9.6" x2="9.61" y1="14.2" y2="14.2"/><line x1="14.4" x2="14.41" y1="14.2" y2="14.2"/>' +
    '<path d="M11.3 16.1h1.4l-.7.8z"/>' +
    '<path d="M12 16.9v.7m0 0c-.4.6-1.2.6-1.6.2m1.6-.2c.4.6 1.2.6 1.6.2"/>' +
    '<path d="M7.4 16.6l-3-.5M7.4 17.7l-2.9.7M16.6 16.6l3-.5M16.6 17.7l2.9.7"/>',
};

// Ich ordne Domains einem Symbol zu, falls ich bei einem Link kein icon angebe.
const ICON_DOMAINS = {
  "github.com": "github",
  "gitlab.com": "gitlab",
  "instagram.com": "instagram",
};

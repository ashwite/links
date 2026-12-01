# Meine Linkseite

Hi, ich bin Hannah! Hier sammle ich alle meine Links an einem Ort. Ich wollte keine Linkseite von einem Anbieter mit Werbung, also habe ich mir meine eigene gebaut. Die Seite ist schwarz-weiß wie mein Portfolio und verwendet dieselben Schriften.

## Was du hier findest

- **Profil** mit meiner Zeichnung, meinem Schriftzug und **@ashwite**
- **Socials** als kleine Symbole: GitHub, Instagram und GitLab
- **Projekte** als Karten: mein Portfolio als hervorgehobene Karte und brainly mit einem Link zum Spielen
- einen **Hell/Dunkel-Schalter** oben rechts. Die Seite merkt sich die gewählte Darstellung im Browser. Ohne Auswahl folgt sie der Systemeinstellung.
- gestempelte Kreuze im Hintergrund. Sie werden beim Laden gezeichnet und stehen trotzdem immer an derselben Stelle.

## Wie ich die Seite aufgebaut habe

Die Seite kommt ohne Framework und ohne Build-Schritt aus. Sie besteht nur aus HTML, CSS und JavaScript.

| Datei | Inhalt |
| --- | --- |
| [`index.html`](index.html) | das Grundgerüst der Seite und das Skript, das sofort das richtige Theme setzt |
| [`links.js`](links.js) | **meine Inhalte**: Profil, Socials und Projekte |
| [`app.js`](app.js) | baut aus `links.js` die Seite und zeichnet die Kreuze im Hintergrund |
| [`icons.js`](icons.js) | die Symbole für GitHub, GitLab, Instagram und meinen Hasen |
| [`style.css`](style.css) | Layout, Farben für Hell und Dunkel und die eingebetteten Schriften |

Die Bilder liegen direkt im Ordner:

| Bild | Wofür |
| --- | --- |
| `avatar.png` | meine Zeichnung als Profilbild |
| `name-light.png`, `name-dark.png` | mein Schriftzug in Schwarz und Weiß |

### Inhalte ändern

Neue Links und Projekte trage ich nur in `links.js` ein. Die anderen Dateien muss ich dafür nicht anfassen.

Ein Social-Link braucht nur einen Titel und eine Adresse. Das Symbol erkennt die Seite an der Domain:

```js
{ title: "GitHub", url: "https://github.com/ashwite" },
```

Ein Projekt hat einen Titel, eine Beschreibung, eine Adresse, ein Symbol, Schlagworte und eine Aufforderung wie „Jetzt spielen“. Mit `featured: true` wird ein Projekt zur großen, hervorgehobenen Karte.

### Hell und Dunkel

Das Theme hängt als `data-theme` am `<html>`-Element. Ein kleines Skript im `<head>` setzt es sofort beim Laden, damit die Seite nicht kurz im falschen Modus aufblitzt. Mein Schriftzug liegt in zwei Varianten vor und bekommt die Klassen `on-light` und `on-dark`. CSS zeigt dann immer nur die passende.

### Schriften

Jost, DM Mono und Micro 5 sind dieselben Schriften wie in meinem Portfolio. Ich habe sie direkt in `style.css` eingebettet, damit die Seite keine zusätzlichen Dateien und keine Anfragen an fremde Server braucht. Alle drei stehen unter der SIL Open Font License 1.1.

### Symbole

Die Strich-Symbole stammen von [Lucide](https://lucide.dev) und stehen unter der ISC-Lizenz. Der kleine Hasenkopf für brainly ist eine eigene Zeichnung und stammt nicht von Lucide.

## Lokal starten

Die Seite braucht keinen Build und keine zusätzlichen Pakete, nur Node.js. Im Projektordner starte ich meinen kleinen Webserver mit:

```sh
npm run dev
```

Danach rufe ich [http://localhost:5173](http://localhost:5173) im Browser auf. Den Server habe ich in [`.dev/server.js`](.dev/server.js) geschrieben. Er liefert die Dateien aus dem Projektordner aus und schaltet den Cache aus, damit ich Änderungen sofort sehe.

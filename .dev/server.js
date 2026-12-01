// Ich starte hier einen kleinen Webserver, um meine Linkseite lokal anzusehen.
// Er braucht nur Node.js und keine zusätzlichen Pakete. Start: npm run dev
const http = require("http");
const fs = require("fs");
const path = require("path");

// Ich liefere die Dateien aus dem Projektordner aus, also eine Ebene über .dev.
const root = path.join(__dirname, "..");
const port = 5173;

// Ich sage dem Browser, welche Art von Datei er bekommt.
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

http
  .createServer((req, res) => {
    let url = decodeURIComponent(req.url.split("?")[0]);
    if (url.endsWith("/")) url += "index.html";
    const file = path.join(root, path.normalize(url));

    // Ich gebe nur Dateien aus dem Projektordner heraus.
    if (!file.startsWith(root)) {
      res.writeHead(403);
      return res.end();
    }

    fs.readFile(file, (err, data) => {
      if (err) {
        res.writeHead(404);
        return res.end("Nicht gefunden");
      }
      // Ich schalte den Cache aus, damit ich Änderungen sofort sehe.
      res.writeHead(200, {
        "Content-Type": types[path.extname(file)] || "application/octet-stream",
        "Cache-Control": "no-store",
      });
      res.end(data);
    });
  })
  .listen(port, () => console.log(`Meine Linkseite läuft auf http://localhost:${port}`));

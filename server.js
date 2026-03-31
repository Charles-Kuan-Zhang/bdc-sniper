const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT || 3000);
const FRONTEND_DIR = path.join(__dirname, "frontend");

const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
};

function send(res, statusCode, body, headers = {}) {
  res.writeHead(statusCode, headers);
  res.end(body);
}

function contentTypeFor(filePath) {
  return MIME_TYPES[path.extname(filePath).toLowerCase()] || "application/octet-stream";
}

function cacheControlFor(filePath) {
  if (filePath.endsWith("data.js")) {
    return "public, max-age=300";
  }
  if (filePath.endsWith(".css") || filePath.endsWith(".js")) {
    return "public, max-age=86400";
  }
  return "no-cache";
}

function safeResolve(requestPath) {
  const normalized = path.normalize(requestPath).replace(/^(\.\.[/\\])+/, "");
  const candidate = path.join(FRONTEND_DIR, normalized);
  if (!candidate.startsWith(FRONTEND_DIR)) {
    return null;
  }
  return candidate;
}

function serveFile(res, filePath) {
  fs.readFile(filePath, (error, content) => {
    if (error) {
      send(res, 500, "Internal Server Error", { "Content-Type": "text/plain; charset=utf-8" });
      return;
    }
    send(res, 200, content, {
      "Content-Type": contentTypeFor(filePath),
      "Cache-Control": cacheControlFor(filePath),
    });
  });
}

const server = http.createServer((req, res) => {
  const requestUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  if (requestUrl.pathname === "/health") {
    send(
      res,
      200,
      JSON.stringify({
        ok: true,
        service: "bdc-sniper",
      }),
      { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
    );
    return;
  }

  const relativePath = requestUrl.pathname === "/" ? "index.html" : requestUrl.pathname.replace(/^\/+/, "");
  const requestedFile = safeResolve(relativePath);
  const indexFile = path.join(FRONTEND_DIR, "index.html");

  if (!requestedFile) {
    serveFile(res, indexFile);
    return;
  }

  fs.stat(requestedFile, (error, stats) => {
    if (!error && stats.isFile()) {
      serveFile(res, requestedFile);
      return;
    }
    serveFile(res, indexFile);
  });
});

server.listen(PORT, () => {
  process.stdout.write(`BDC Sniper running on http://0.0.0.0:${PORT}\n`);
});

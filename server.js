const http = require("http");
const fs = require("fs");
const path = require("path");

const host = process.env.HOST || "localhost";
const port = Number(process.env.PORT) || 3000;
const rootDir = __dirname;

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

function sendFile(filePath, response) {
  fs.readFile(filePath, (error, content) => {
    if (error) {
      response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Internal Server Error");
      return;
    }

    const extension = path.extname(filePath).toLowerCase();
    const contentType = contentTypes[extension] || "application/octet-stream";

    response.writeHead(200, { "Content-Type": contentType });
    response.end(content);
  });
}

function getRequestPath(urlPathname) {
  let decodedPath;

  try {
    decodedPath = decodeURIComponent(urlPathname);
  } catch {
    return null;
  }

  const requestedPath = path.resolve(rootDir, `.${decodedPath}`);
  const allowedRoot = `${rootDir}${path.sep}`;

  if (requestedPath !== rootDir && !requestedPath.startsWith(allowedRoot)) {
    return null;
  }

  return requestedPath;
}

const server = http.createServer((request, response) => {
  const requestUrl = new URL(request.url, `http://${request.headers.host}`);
  const pathname =
    requestUrl.pathname === "/" ? "/index.html" : requestUrl.pathname;
  const filePath = getRequestPath(pathname);

  if (!filePath) {
    response.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Forbidden");
    return;
  }

  fs.stat(filePath, (error, stats) => {
    if (error || !stats.isFile()) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Not Found");
      return;
    }

    sendFile(filePath, response);
  });
});

server.listen(port, host, () => {
  console.log(`Harbor Health Planner is running at http://${host}:${port}`);
});

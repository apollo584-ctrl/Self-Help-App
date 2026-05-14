import { exec } from "node:child_process";
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDirectory, "..", "..");
const distDirectory = path.join(projectRoot, "dist");
const indexFile = path.join(distDirectory, "index.html");
const port = Number.parseInt(process.env.BLOOM_PREVIEW_PORT ?? "4173", 10);
const host = "localhost";

if (!existsSync(indexFile)) {
  console.error("dist/index.html was not found. Run build-hosted-web.bat first.");
  process.exit(1);
}

const contentTypes = new Map([
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".svg", "image/svg+xml"],
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".ico", "image/x-icon"],
]);

function resolveRequestPath(requestUrl) {
  const parsedUrl = new URL(requestUrl ?? "/", `http://${host}:${port}`);
  const decodedPath = decodeURIComponent(parsedUrl.pathname);
  const relativePath = decodedPath === "/" ? "index.html" : decodedPath.replace(/^\/+/, "");
  const candidatePath = path.resolve(distDirectory, relativePath);

  if (!candidatePath.startsWith(distDirectory)) {
    return null;
  }

  if (existsSync(candidatePath) && statSync(candidatePath).isFile()) {
    return candidatePath;
  }

  return indexFile;
}

const server = createServer((request, response) => {
  const filePath = resolveRequestPath(request.url);

  if (filePath === null) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  response.writeHead(200, {
    "Content-Type": contentTypes.get(path.extname(filePath).toLowerCase()) ?? "application/octet-stream",
  });
  createReadStream(filePath).pipe(response);
});

server.listen(port, host, () => {
  const url = `http://${host}:${port}`;
  console.log("");
  console.log("Bloom hosted-web preview is running:");
  console.log(url);
  console.log("");
  console.log("Press Ctrl+C to stop.");
  console.log("");

  if (process.env.BLOOM_PREVIEW_NO_OPEN !== "1") {
    const command = process.platform === "win32" ? `start "" "${url}"` : `open "${url}"`;
    exec(command);
  }
});

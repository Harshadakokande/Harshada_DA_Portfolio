const fs = require("fs");
const path = require("path");

const root = __dirname;
const output = path.join(root, "dist");
const requiredFiles = [
  "index.html",
  "style.css",
  "script.js",
];

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const file of requiredFiles) {
  const source = path.join(root, file);
  if (!fs.existsSync(source)) {
    throw new Error(`Missing required file: ${file}`);
  }
  fs.copyFileSync(source, path.join(output, file));
}

const assetsSource = path.join(root, "assets");
if (!fs.existsSync(assetsSource)) {
  throw new Error("Missing required assets directory");
}

fs.cpSync(assetsSource, path.join(output, "assets"), { recursive: true });

console.log("Built portfolio successfully in dist/");

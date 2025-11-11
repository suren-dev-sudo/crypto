#!/usr/bin/env node
import { exec } from "child_process";
import path from "path";
import { fileURLToPath } from "url";
import open from "open";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Build folder path (after running npm run build)
const buildPath = path.join(__dirname, "../build");

// Serve the React app on port 3000
exec(`npx serve -s ${buildPath} -l 3000`, (err, stdout, stderr) => {
  if (err) {
    console.error("Error:", stderr);
  } else {
    console.log("React app running at http://localhost:3000");
    open("http://localhost:3000");
  }
});

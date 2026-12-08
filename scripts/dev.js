const { spawn } = require("child_process");
const path = require("path");

const root = path.resolve(__dirname, "..");

function run(dir, command, args = [], label) {
  const cmd = process.platform === "win32" ? "npm.cmd" : "npm";
  const child = spawn(cmd, [...args, "run", command], {
    cwd: path.resolve(root, dir),
    stdio: "inherit",
    shell: true,
  });
  child.on("exit", (code, signal) => {
    if (signal) console.log(`[${label}] terminated by signal ${signal}`);
    else if (code !== 0) console.log(`[${label}] exited with code ${code}`);
  });
  return child;
}

const server = run("server", "dev", [], "server");
const client = run("client", "dev", [], "client");

process.on("SIGINT", () => {
  server.kill("SIGINT");
  client.kill("SIGINT");
  process.exit(0);
});
process.on("SIGTERM", () => {
  server.kill("SIGTERM");
  client.kill("SIGTERM");
  process.exit(0);
});

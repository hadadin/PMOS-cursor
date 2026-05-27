/**
 * Small Windows launcher — built to PM-OS-Dashboard.exe via build-exe.ps1
 * Spawns open-dashboard.bat from the vault next to bin\windows\
 */
const { spawn } = require("child_process");
const path = require("path");
const { exec } = require("child_process");

const vaultRoot = path.resolve(__dirname, "..", "..");
const bat = path.join(__dirname, "open-dashboard.bat");

const child = spawn("cmd.exe", ["/c", bat], {
  cwd: vaultRoot,
  detached: true,
  stdio: "ignore",
  windowsHide: true,
});
child.unref();

exec('start http://localhost:3000', { windowsHide: true });

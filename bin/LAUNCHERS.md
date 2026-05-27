# PM OS — Desktop launchers

Start the dashboard **without typing in Terminal**. You still need **Node.js 20+** installed once (`bin/setup.sh` on Mac, `bin\setup.sh` equivalent on Windows).

## macOS

| Launcher | What it does |
|----------|----------------|
| **`PM OS Dashboard.app`** | Starts server in background, opens http://localhost:3000 |
| **`PM OS Stop Dashboard.app`** | Stops the server on port 3000 |
| `Open PM OS Dashboard.command` | Same as .app (may flash Terminal briefly) |

**First time:** Right-click `PM OS Dashboard.app` → **Open** (Gatekeeper). Then drag both `.app` files to **Applications** or the Dock.

**Requirements:** Run `bin/setup.sh` once so `dashboard/node_modules` exists.

---

## Windows

| Launcher | What it does |
|----------|----------------|
| **`PM OS Dashboard.vbs`** | Starts dashboard, **no black console window** |
| **`PM OS Stop Dashboard.vbs`** | Stops server on port 3000 |
| `open-dashboard.bat` | Same, shows a console briefly |

**First time:**

1. Install Node from https://nodejs.org
2. In Command Prompt: `cd path\to\Cursor PM OS\dashboard` → `npm install`
3. Double-click **`bin\windows\PM OS Dashboard.vbs`**

### Optional real `.exe`

On a **Windows** machine (cannot cross-build reliably from Mac):

```powershell
powershell -ExecutionPolicy Bypass -File bin\windows\build-exe.ps1
```

Creates `bin\windows\PM-OS-Dashboard.exe` — still requires Node/npm on the PC; it wraps the same start script.

---

## Why there isn’t a single offline `.exe` / `.app` with everything inside

The dashboard is **Next.js** and reads your **markdown vault** from disk. A fully self-contained installer would bundle Node + the whole app (~100MB+) and still need your vault folder beside it. v1 uses your installed Node and the repo folder — same as VS Code or Obsidian using local files.

---

## No launcher needed

Open the vault in **Obsidian** — Dataview tables work with zero server.

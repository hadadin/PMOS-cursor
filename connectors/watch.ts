/**
 * File watcher for raw/inbox/ — triggers Brain INGEST when files are dropped.
 * 
 * Usage: npx ts-node connectors/watch.ts
 * 
 * In practice, this runs as a background process or is triggered by a Cursor hook.
 * When a file lands in raw/inbox/, it logs the event so the Brain can pick it up
 * on the next interaction.
 */

import { watch } from "fs";
import { join, resolve } from "path";
import { appendFileSync } from "fs";

const VAULT_ROOT = resolve(__dirname, "..");
const INBOX = join(VAULT_ROOT, "raw", "inbox");
const LOG = join(VAULT_ROOT, "log.md");

console.log(`[watch] Monitoring ${INBOX} for new files...`);

watch(INBOX, (eventType, filename) => {
  if (!filename || filename.startsWith(".")) return;
  if (eventType === "rename") {
    const timestamp = new Date().toISOString().slice(0, 10);
    const entry = `\n## [${timestamp}] system/inbox-drop | ${filename} awaiting ingest\n`;
    appendFileSync(LOG, entry);
    console.log(`[watch] New file detected: ${filename} — logged to log.md`);
  }
});

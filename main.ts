import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `I compressed prod logs at 4:52 PM Friday and freed 100% disk by deleting the database — restore queued Monday, weekend read-only.`;
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");

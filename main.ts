import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const text = `Log 16:55: I broke checkout, fix queued for Monday — dashboard reports failed payments: 0, because checkout is offline.`;
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");

// make.fun entry: Four Words, One Room — writes the entry line to the output file.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "My manager asked who broke the build. I said, 'Not me,' while my screen still showed my name on the last commit.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, ENTRY_LINE + "\n");
chmodSync(outFile, 0o644);

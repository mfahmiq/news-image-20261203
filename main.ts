// news-image-20261203 — writes the entry image to the output directory.
//
// The image is the repository's own entry.png, a one-day news summary for
// Thursday 3 December 2026. This program copies it byte for byte, so the
// two grading runs produce identical output. Nothing is generated at run
// time and no network is used; the copy is a pure function of the file
// shipped in the repository.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const source = join(here, "entry.png");
const target = join(outDir, "entry.png");

if (!existsSync(source)) {
  throw new Error(`entry image missing: ${source}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Fail loudly if the copy did not land whole.
if (statSync(source).size !== statSync(target).size) {
  throw new Error(`entry image copy incomplete: ${target}`);
}

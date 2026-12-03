import { mkdirSync, writeFileSync } from "node:fs";

// A drama queen houseplant, unwatered, speaks: already writing its will
// in fallen leaves, and determined to die fabulous.
// The brief weighs the on-subject complaint first, then drama, then humor.
const O = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(O, { recursive: true });
writeFileSync(
  O + "/entry.txt",
  "Three days without water and I'm already writing my will in fallen leaves — tell the fern I died fabulous."
);

// Copia los decodificadores WASM de pdf.js (JBIG2, JPEG 2000, perfiles ICC) a public/.
// Sin ellos las páginas escaneadas se ven en blanco. Se copian en cada build para
// que siempre coincidan con la versión instalada de pdfjs-dist.
import { copyFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const source = join(dirname(createRequire(import.meta.url).resolve("pdfjs-dist/package.json")), "wasm");
const target = new URL("../public/pdfjs/", import.meta.url);
mkdirSync(target, { recursive: true });
for (const file of ["jbig2.wasm", "openjpeg.wasm", "qcms_bg.wasm"]) {
  copyFileSync(join(source, file), new URL(file, target));
}

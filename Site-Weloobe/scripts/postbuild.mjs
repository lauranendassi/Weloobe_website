// Next 16 (output: "export") écrit les segments RSC dans des sous-dossiers, par ex.
//   out/contact/__next.contact/__PAGE__.txt
// alors que le routeur client les demande sous forme « aplatie » :
//   out/contact/__next.contact.__PAGE__.txt
// Ce script crée les copies aplaties pour que le préchargement fonctionne sur n'importe quel hébergeur statique.
import { copyFile, readdir, stat } from "node:fs/promises";
import { join } from "node:path";

const OUT = "out";
let count = 0;

/** Copie chaque fichier de `dir` (récursivement) dans `target` sous le nom `prefix.chemin.fichier`. */
async function flatten(dir, target, prefix) {
  for (const entry of await readdir(dir)) {
    const full = join(dir, entry);
    const name = `${prefix}.${entry}`;
    if ((await stat(full)).isDirectory()) {
      await flatten(full, target, name);
    } else {
      await copyFile(full, join(target, name));
      count++;
    }
  }
}

async function walk(dir) {
  for (const entry of await readdir(dir)) {
    const full = join(dir, entry);
    if (!(await stat(full)).isDirectory()) continue;
    if (entry.startsWith("__next.")) await flatten(full, dir, entry);
    else if (entry !== "_next") await walk(full);
  }
}

await walk(OUT);
console.log(`postbuild : ${count} fichier(s) RSC aplati(s).`);

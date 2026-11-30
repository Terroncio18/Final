// Stop hook: avisa si queda feina de codi sense desar i el pla sense tocar.
// El problema de la §11.62: una sessió que plega sense commitejar ni marcar res.
// Avisa un sol cop per sessió i per llista de fitxers: com que només es commiteja
// quan Pere ho diu, repetir l'avís a cada final de torn feia un bucle.
import { execSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

try {
  let input = {};
  try {
    input = JSON.parse(readFileSync(0, "utf8") || "{}");
  } catch {
    // Sense entrada llegible: es comporta com un torn normal.
  }
  // Ja s'està continuant per un avís d'aquest hook: no tornis a avisar.
  if (input.stop_hook_active) process.exit(0);

  const out = execSync("git status --porcelain", { encoding: "utf8" });
  const files = out.split("\n").map((l) => l.slice(3).trim()).filter(Boolean);
  const codi = files.filter((f) => /^(web|api|scripts)\//.test(f));
  const pla = files.filter((f) => f.startsWith("docs/pla-poliment/"));

  if (codi.length > 0) {
    const marca = join(tmpdir(), `recorda-desar-${input.session_id ?? "sessio"}.txt`);
    const clau = codi.sort().join("\n");
    if (existsSync(marca) && readFileSync(marca, "utf8") === clau) process.exit(0);
    writeFileSync(marca, clau);

    const avis = [
      `Queden ${codi.length} fitxers de codi sense desar: ${codi.slice(0, 5).join(", ")}${codi.length > 5 ? "…" : ""}.`,
      pla.length === 0
        ? "I el pla de poliment no s'ha tocat: ningú ha marcat què s'ha fet."
        : "El pla sí que s'ha tocat.",
      "Abans de plegar: crida l'agent `bitacola` perquè marqui la fase i commiteji.",
    ].join(" ");
    process.stdout.write(
      JSON.stringify({
        hookSpecificOutput: { hookEventName: "Stop", additionalContext: avis },
      })
    );
  }
} catch {
  // Sense git o fora del repositori: no diguis res.
}

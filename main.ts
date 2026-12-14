import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "My AI assistant still reminds me about the yoga I promised in 2023, with the gentle persistence of a debt collector in leggings.";

for (const target of ["/output/entry.txt", "./entry.txt"]) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line + "\n", "utf8");
  } catch {
    // The sandbox output directory may not exist locally; stdout still carries the line.
  }
}

console.log(line);

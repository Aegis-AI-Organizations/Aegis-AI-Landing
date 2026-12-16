// Note : les clés littérales t("…") sont vérifiées, ainsi que les tableaux de
// tuples `const X: [string, string][] = [...]` (ex. les items de FAQ par
// persona, traduits via t(variable) dans Faq.tsx). Une chaîne transmise par
// une autre voie — prop/paramètre par défaut traduit via t(variable), comme
// Pilot.tsx ou Signup.tsx — n'est elle pas détectée : vérifier ces cas à la main.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import en from "./en.json";

const COMPONENTS_DIR = join(__dirname, "../components");
const SITE_DIRS = [
  "home",
  "site",
  "technology",
  "apply",
  "kubernetes",
  "devops-infogerance",
];
const T_CALL = /\bt\(\s*"((?:[^"\\]|\\.)*)"\s*,?\s*\)/g;
const STRING_TUPLE_ARRAY =
  /:\s*\[string,\s*string\]\[\]\s*=\s*\[([\s\S]*?)\n\];/g;
const QUOTED = /"((?:[^"\\]|\\.)*)"/g;

/** Toutes les chaînes littérales passées à t() dans les composants de la landing. */
const sourceFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return entry.name.endsWith(".tsx") && !entry.name.includes(".test.")
      ? [path]
      : [];
  });

const landingKeys = () =>
  SITE_DIRS.flatMap((dir) => sourceFiles(join(COMPONENTS_DIR, dir))).flatMap(
    (file) => {
      const content = readFileSync(file, "utf8");
      const literal = [...content.matchAll(T_CALL)].map(
        (match) => JSON.parse(`"${match[1]}"`) as string,
      );
      const tuples = [...content.matchAll(STRING_TUPLE_ARRAY)].flatMap(
        (match) =>
          [...match[1].matchAll(QUOTED)].map(
            (m) => JSON.parse(`"${m[1]}"`) as string,
          ),
      );
      return [...literal, ...tuples];
    },
  );

describe("landing i18n", () => {
  it("translates every French string passed to t()", () => {
    const keys = landingKeys();
    expect(keys.length).toBeGreaterThan(0);
    const missing = [...new Set(keys)].filter((key) => !Object.hasOwn(en, key));
    expect(missing, `Missing keys in en.json:\n${missing.join("\n")}`).toEqual(
      [],
    );
  });
});

// Note : seules les clés littérales t("…") sont vérifiées ; les clés dynamiques t(variable) ne le sont pas.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import en from "./en.json";

const COMPONENTS_DIR = join(__dirname, "../components");
const SITE_DIRS = ["home", "site", "technology", "apply"];
const T_CALL = /\bt\(\s*"((?:[^"\\]|\\.)*)"\s*,?\s*\)/g;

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
    (file) =>
      [...readFileSync(file, "utf8").matchAll(T_CALL)].map(
        (match) => JSON.parse(`"${match[1]}"`) as string,
      ),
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

// Reads the dish list straight from the website's public/data.js, so the Reddit app and the
// site always share one list of dishes.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

export const SITE = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "public");

export function loadDishes() {
  const window = {};
  vm.runInNewContext(readFileSync(join(SITE, "data.js"), "utf8"), { window });
  return window.DISHES;
}

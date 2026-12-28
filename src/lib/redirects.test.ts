import test from "node:test";
import assert from "node:assert/strict";
import {
  auditRedirects,
  flattenRedirects,
  formatNetlifyRedirects,
  normalizeSlug,
  resolveRedirectTarget,
} from "./redirects";

test("normalizeSlug strips slashes and post prefix cleanly", () => {
  assert.equal(normalizeSlug("/post/cha-verde/"), "cha-verde");
  assert.equal(normalizeSlug("  /Cha-Branco/ "), "cha-branco");
});

test("auditRedirects catches self-redirects, duplicates, chains, cycles and broken targets", () => {
  const canonical = new Set(["guia-final", "outro-guia"]);

  const cleanReport = auditRedirects(
    [
      { fromSlug: "antigo-a", toSlug: "guia-final", reason: "Duplicata" },
      { fromSlug: "antigo-b", toSlug: "outro-guia", reason: "Mesclado" },
    ],
    canonical
  );
  assert.equal(cleanReport.ok, true);
  assert.equal(cleanReport.chains.length, 0);

  const dirtyReport = auditRedirects(
    [
      { fromSlug: "a", toSlug: "b", reason: "Chain" },
      { fromSlug: "b", toSlug: "guia-final", reason: "Final" },
      { fromSlug: "c", toSlug: "c", reason: "Self" },
      { fromSlug: "d", toSlug: "e", reason: "Cycle 1" },
      { fromSlug: "e", toSlug: "d", reason: "Cycle 2" },
      { fromSlug: "f", toSlug: "inexistente", reason: "Broken" },
      { fromSlug: "antigo-a", toSlug: "guia-final", reason: "Dup 1" },
      { fromSlug: "antigo-a", toSlug: "outro-guia", reason: "Dup 2" },
    ],
    canonical
  );

  assert.equal(dirtyReport.ok, false);
  assert.deepEqual(dirtyReport.selfRedirects, ["c"]);
  assert.deepEqual(dirtyReport.duplicateSources, ["antigo-a"]);
  assert.equal(dirtyReport.chains.length, 1);
  assert.equal(dirtyReport.chains[0].finalSlug, "guia-final");
  assert.ok(dirtyReport.cycles.includes("d"));
  assert.ok(dirtyReport.cycles.includes("e"));
  assert.equal(dirtyReport.brokenTargets[0].fromSlug, "f");
});

test("flattenRedirects collapses multi-hop chains into single direct hops and drops cycles", () => {
  const flattened = flattenRedirects([
    { fromSlug: "a", toSlug: "b", reason: "Passo 1" },
    { fromSlug: "b", toSlug: "c", reason: "Passo 2" },
    { fromSlug: "c", toSlug: "destino", reason: "Final" },
    { fromSlug: "x", toSlug: "y", reason: "Ciclo 1" },
    { fromSlug: "y", toSlug: "x", reason: "Ciclo 2" },
  ]);

  assert.equal(resolveRedirectTarget("a", flattened), "destino");
  assert.equal(resolveRedirectTarget("b", flattened), "destino");
  assert.equal(resolveRedirectTarget("c", flattened), "destino");
  assert.equal(resolveRedirectTarget("x", flattened), null);
});

test("formatNetlifyRedirects outputs direct 301 rules for root and /post paths", () => {
  const out = formatNetlifyRedirects([
    { fromSlug: "cha-velho", toSlug: "cha-novo", reason: "Consolidado" },
  ]);
  assert.match(out, /\/cha-velho \/post\/cha-novo 301/);
  assert.match(out, /\/post\/cha-velho \/post\/cha-novo 301/);
  assert.match(out, /\/\* \/index\.html 200/);
});

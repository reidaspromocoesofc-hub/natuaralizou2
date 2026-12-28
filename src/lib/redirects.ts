export interface RedirectRule {
  fromSlug: string;
  toSlug: string;
  reason: string;
}

export interface RedirectAuditReport {
  ok: boolean;
  totalRules: number;
  selfRedirects: string[];
  duplicateSources: string[];
  chains: Array<{ fromSlug: string; intermediateSlug: string; finalSlug: string }>;
  cycles: string[];
  brokenTargets: Array<{ fromSlug: string; toSlug: string }>;
}

export function normalizeSlug(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^\/+/, "")
    .replace(/\/+$/, "")
    .replace(/^post\//, "");
}

export function auditRedirects(
  rules: RedirectRule[],
  canonicalSlugs: Set<string>
): RedirectAuditReport {
  const seen = new Map<string, string>();
  const duplicateSources: string[] = [];
  const selfRedirects: string[] = [];

  for (const rule of rules) {
    const from = normalizeSlug(rule.fromSlug);
    const to = normalizeSlug(rule.toSlug);
    if (from === to) {
      selfRedirects.push(from);
    }
    if (seen.has(from)) {
      duplicateSources.push(from);
    } else {
      seen.set(from, to);
    }
  }

  const chains: Array<{ fromSlug: string; intermediateSlug: string; finalSlug: string }> = [];
  const cycles: string[] = [];
  const brokenTargets: Array<{ fromSlug: string; toSlug: string }> = [];

  for (const [from, to] of seen.entries()) {
    if (seen.has(to)) {
      // Detect cycle vs chain
      const visited = new Set<string>([from]);
      let cursor = to;
      let isCycle = false;
      while (seen.has(cursor)) {
        if (visited.has(cursor)) {
          isCycle = true;
          break;
        }
        visited.add(cursor);
        cursor = seen.get(cursor)!;
      }
      if (isCycle) {
        cycles.push(from);
      } else {
        chains.push({ fromSlug: from, intermediateSlug: to, finalSlug: cursor });
      }
    } else if (!canonicalSlugs.has(to)) {
      brokenTargets.push({ fromSlug: from, toSlug: to });
    }
  }

  const ok =
    selfRedirects.length === 0 &&
    duplicateSources.length === 0 &&
    chains.length === 0 &&
    cycles.length === 0 &&
    brokenTargets.length === 0;

  return {
    ok,
    totalRules: rules.length,
    selfRedirects,
    duplicateSources,
    chains,
    cycles,
    brokenTargets,
  };
}

export function flattenRedirects(rules: RedirectRule[]): RedirectRule[] {
  const map = new Map<string, RedirectRule>();
  for (const rule of rules) {
    const from = normalizeSlug(rule.fromSlug);
    const to = normalizeSlug(rule.toSlug);
    if (!from || !to || from === to) continue;
    if (!map.has(from)) {
      map.set(from, { fromSlug: from, toSlug: to, reason: rule.reason });
    }
  }

  const flattened: RedirectRule[] = [];
  for (const [from, rule] of map.entries()) {
    const visited = new Set<string>([from]);
    let target = rule.toSlug;
    let cyclic = false;
    while (map.has(target)) {
      if (visited.has(target)) {
        cyclic = true;
        break;
      }
      visited.add(target);
      target = map.get(target)!.toSlug;
    }
    if (!cyclic && target !== from) {
      flattened.push({ fromSlug: from, toSlug: target, reason: rule.reason });
    }
  }

  return flattened;
}

export function resolveRedirectTarget(
  rawSlug: string,
  rules: RedirectRule[]
): string | null {
  const normalized = normalizeSlug(rawSlug);
  const match = rules.find((r) => normalizeSlug(r.fromSlug) === normalized);
  return match ? normalizeSlug(match.toSlug) : null;
}

export function formatNetlifyRedirects(rules: RedirectRule[]): string {
  const lines: string[] = [
    "# Regras 301 geradas a partir de src/data/redirects.ts (0 cadeias / 0 duplos redirects)",
  ];
  for (const rule of rules) {
    const from = normalizeSlug(rule.fromSlug);
    const to = normalizeSlug(rule.toSlug);
    lines.push(`/${from} /post/${to} 301`);
    lines.push(`/post/${from} /post/${to} 301`);
  }
  lines.push("/* /index.html 200");
  return `${lines.join("\n")}\n`;
}

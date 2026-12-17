export function toggleKeyInSet(
  openKeys: ReadonlySet<string>,
  key: string
): Set<string> {
  const next = new Set(openKeys);
  if (next.has(key)) {
    next.delete(key);
  } else {
    next.add(key);
  }
  return next;
}

export function toggleSingleIndex(
  currentIndex: number | null,
  targetIndex: number
): number | null {
  return currentIndex === targetIndex ? null : targetIndex;
}

export function buildDisclosurePanelId(prefix: string, label: string): string {
  const slug = label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${prefix}-${slug || "panel"}`;
}

/**
 * The category filters on the Work page. Pure functions, so they can be tested without a browser.
 *
 * A filter is shown only while at least one project matches it, and a project can match more
 * than one filter. "All" is always there and always shows every project.
 */

export const ALL_FILTER = "all";

export interface FilterRule<T> {
  id: string;
  label: string;
  matches: (item: T) => boolean;
}

export interface FilterOption {
  id: string;
  label: string;
  /** How many projects match. Never 0 for a rule; "All" counts everything. */
  count: number;
}

/** "All" first, then every rule that matches at least one item, in the order the rules are written. */
export function visibleFilters<T>(items: readonly T[], rules: readonly FilterRule<T>[]): FilterOption[] {
  const options: FilterOption[] = [{ id: ALL_FILTER, label: "All", count: items.length }];
  for (const rule of rules) {
    const count = items.filter(rule.matches).length;
    if (count > 0) options.push({ id: rule.id, label: rule.label, count });
  }
  return options;
}

/** The items for a filter. An id that no rule has (for example one that was removed) shows everything. */
export function applyFilter<T>(items: readonly T[], rules: readonly FilterRule<T>[], id: string): T[] {
  const rule = rules.find((candidate) => candidate.id === id);
  return rule ? items.filter(rule.matches) : [...items];
}

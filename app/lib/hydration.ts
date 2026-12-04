let hydrated = false;

export function markHydrated() {
  hydrated = true;
}

export function isHydrated() {
  return hydrated;
}

/**
 * Starting state for entrance animations. Elements in the server-rendered
 * page start at their final state so they are visible before JS loads;
 * elements mounted after hydration (client navigations) animate in.
 */
export function revealFrom(reduce: boolean | null, y: number) {
  return hydrated ? { opacity: 0, y: reduce ? 0 : y } : false;
}

"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/** True only after hydration — safe for portals / document access. */
export function useIsClient() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

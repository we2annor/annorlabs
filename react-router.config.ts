import type { Config } from "@react-router/dev/config";

export default {
  // All five routes are pure static content — prerender at build time
  // to eliminate server round-trips and serve from a CDN edge.
  prerender: true,
} satisfies Config;

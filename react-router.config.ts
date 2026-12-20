import type { Config } from "@react-router/dev/config";

export default {
  // GitHub Pages serves static files, so render the route at build time.
  ssr: true,
  prerender: ["/"],
} satisfies Config;

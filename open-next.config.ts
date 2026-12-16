import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// The site has no ISR or on-demand revalidation, so prerendered pages are
// served from the static assets: no R2, KV, D1 or Durable Objects needed.
// Cache interception stays off because cacheComponents uses PPR.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});

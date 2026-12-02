// Adaptador da Cloudflare (OpenNext). O site é estático (SSG, sem revalidação): cache de leitura nos arquivos
// estáticos do Worker, o mais rápido, sem bucket R2, fila nem cache de tags.
// https://opennext.js.org/cloudflare/caching
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});

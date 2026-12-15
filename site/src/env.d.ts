/// <reference types="astro/client" />

// The dictionary, built from the repository's entry files at build time (see astro.config.mjs).
declare module "virtual:catalog" {
  const catalog: import("@/lib/catalog").Catalog
  export default catalog
}

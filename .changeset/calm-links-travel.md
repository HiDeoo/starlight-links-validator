---
"starlight-links-validator": patch
---

Removes `satteri` and `@astrojs/markdown-satteri` from the runtime dependencies, so the plugin no longer installs a version that can conflict with the one used by Astro or Starlight.

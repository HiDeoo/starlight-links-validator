# starlight-links-validator

## 0.28.1

### Patch Changes

- [#191](https://github.com/HiDeoo/starlight-links-validator/pull/191) [`f0bc52b`](https://github.com/HiDeoo/starlight-links-validator/commit/f0bc52bbfc6831ee4b6bc70c247a4a1982599a87) Thanks [@ocavue](https://github.com/ocavue)! - Removes `satteri` and `@astrojs/markdown-satteri` dependencies to avoid potential duplicate installations.

## 0.28.0

### Minor Changes

- [#189](https://github.com/HiDeoo/starlight-links-validator/pull/189) [`0c64f63`](https://github.com/HiDeoo/starlight-links-validator/commit/0c64f63a8a5aa1fd4386667d762c4038f7cefdcd) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds support for a Markdown reporter.

  When enabled using the `reporters.markdown` option, validation errors are written to the `.starlight-links-validator/errors.md` file, which is only created when validation errors are found.

## 0.27.2

### Patch Changes

- [#187](https://github.com/HiDeoo/starlight-links-validator/pull/187) [`26e5647`](https://github.com/HiDeoo/starlight-links-validator/commit/26e564732bbc65681af1d0090d548b6f38f49c21) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes link validation in MDX files for HTML links and link components parsed as JSX text elements, e.g. an `<a>` element used within a paragraph.

## 0.27.1

### Patch Changes

- [#185](https://github.com/HiDeoo/starlight-links-validator/pull/185) [`75c1f96`](https://github.com/HiDeoo/starlight-links-validator/commit/75c1f96829a0696cc2605253da580631912a45f1) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes link validation when an Astro redirect points to another redirect.

- [#185](https://github.com/HiDeoo/starlight-links-validator/pull/185) [`75c1f96`](https://github.com/HiDeoo/starlight-links-validator/commit/75c1f96829a0696cc2605253da580631912a45f1) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes link validation when an Astro redirect destination includes a query string or hash.

## 0.27.0

### Minor Changes

- [#179](https://github.com/HiDeoo/starlight-links-validator/pull/179) [`20cc2ff`](https://github.com/HiDeoo/starlight-links-validator/commit/20cc2ffcc715989a91955cf04117a649870e35b3) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Distributes package as JavaScript files with dedicated type declaration files instead of TypeScript source files.

## 0.26.0

### Minor Changes

- [#175](https://github.com/HiDeoo/starlight-links-validator/pull/175) [`4b23995`](https://github.com/HiDeoo/starlight-links-validator/commit/4b2399528f4cf79ac0c3cf19a7a2ff190f40d0be) Thanks [@HiDeoo](https://github.com/HiDeoo)! - ⚠️ **BREAKING CHANGE:** The minimum supported version of Starlight is now version `0.42.0`.

  Please use the `@astrojs/upgrade` command to upgrade your project:

  ```sh
  npx @astrojs/upgrade
  ```

## 0.25.3

### Patch Changes

- [#173](https://github.com/HiDeoo/starlight-links-validator/pull/173) [`7f9c3b7`](https://github.com/HiDeoo/starlight-links-validator/commit/7f9c3b7fc5e36e1784f126531bee6998fa67dd8e) Thanks [@pat-s](https://github.com/pat-s)! - Fixes a validation issue with Astro redirects when the `base` option is configured.

- [#173](https://github.com/HiDeoo/starlight-links-validator/pull/173) [`7f9c3b7`](https://github.com/HiDeoo/starlight-links-validator/commit/7f9c3b7fc5e36e1784f126531bee6998fa67dd8e) Thanks [@pat-s](https://github.com/pat-s)! - Fixes a validation issue when using Bun.

## 0.25.2

### Patch Changes

- [#171](https://github.com/HiDeoo/starlight-links-validator/pull/171) [`19b97a0`](https://github.com/HiDeoo/starlight-links-validator/commit/19b97a0ff89b5bd02feec0369579be9116037681) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes link validation issue for frontmatter-only pages when using Sätteri.

## 0.25.1

### Patch Changes

- [#169](https://github.com/HiDeoo/starlight-links-validator/pull/169) [`0016925`](https://github.com/HiDeoo/starlight-links-validator/commit/001692541e033ce75b9a520bc40ac76a64b66d86) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes a potential type error.

## 0.25.0

### Minor Changes

- [#167](https://github.com/HiDeoo/starlight-links-validator/pull/167) [`5019546`](https://github.com/HiDeoo/starlight-links-validator/commit/5019546076cd65c19d1601e584ae237ff092c70d) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds support for Astro v7, drops support for Astro v6.

  ⚠️ **BREAKING CHANGE:** The minimum supported version of Starlight is now `0.41.0`.

  Please follow the [upgrade guide](https://github.com/withastro/starlight/releases/tag/%40astrojs%2Fstarlight%400.41.0) to update your project.

- [#167](https://github.com/HiDeoo/starlight-links-validator/pull/167) [`5019546`](https://github.com/HiDeoo/starlight-links-validator/commit/5019546076cd65c19d1601e584ae237ff092c70d) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds support for the Sätteri Markdown processor.

## 0.24.1

### Patch Changes

- [#163](https://github.com/HiDeoo/starlight-links-validator/pull/163) [`52766c9`](https://github.com/HiDeoo/starlight-links-validator/commit/52766c9fb4ce35be9b72e8f6bb40476a7c6a9d58) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Prevents a warning when used with Astro 6.4+

## 0.24.0

### Minor Changes

- [#157](https://github.com/HiDeoo/starlight-links-validator/pull/157) [`e7663be`](https://github.com/HiDeoo/starlight-links-validator/commit/e7663bec19c14b51527e043bd498047ca7f44e97) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds support for validating links to Astro [redirects](https://docs.astro.build/en/guides/routing/#redirects).

## 0.23.0

### Minor Changes

- [#147](https://github.com/HiDeoo/starlight-links-validator/pull/147) [`424b4c2`](https://github.com/HiDeoo/starlight-links-validator/commit/424b4c2df4275818d8d41949ad9c02d2c5440b7a) Thanks [@mvvmm](https://github.com/mvvmm)! - Adds a new `failOnError` option to control whether link validation issues fail the build.
  - When set to `true`, validation issues fail the build.
  - When set to `false`, validation issues are still reported, but they do not fail the build.

- [#147](https://github.com/HiDeoo/starlight-links-validator/pull/147) [`424b4c2`](https://github.com/HiDeoo/starlight-links-validator/commit/424b4c2df4275818d8d41949ad9c02d2c5440b7a) Thanks [@mvvmm](https://github.com/mvvmm)! - Adds support for a JSON reporter.

  When enabled, validation errors are written to the `.starlight-links-validator/errors.json` file, which is only created when validation errors are found.

- [#147](https://github.com/HiDeoo/starlight-links-validator/pull/147) [`424b4c2`](https://github.com/HiDeoo/starlight-links-validator/commit/424b4c2df4275818d8d41949ad9c02d2c5440b7a) Thanks [@mvvmm](https://github.com/mvvmm)! - Adds a `link_validation_failed` [step output](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/pass-job-outputs) to the GitHub Actions reporter.

### Patch Changes

- [#155](https://github.com/HiDeoo/starlight-links-validator/pull/155) [`045637e`](https://github.com/HiDeoo/starlight-links-validator/commit/045637e6f0f29832cd0bc6a1d858a945b2a8053f) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes a regression in version `0.21.0` where some links were incorrectly reported as invalid or failed to match the `exclude` option.

## 0.22.0

### Minor Changes

- [#151](https://github.com/HiDeoo/starlight-links-validator/pull/151) [`6f66387`](https://github.com/HiDeoo/starlight-links-validator/commit/6f6638730be205d8c92c7faa170a9bca668fea74) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds support for validating frontmatter links transformed by Starlight route data middleware.

## 0.21.0

### Minor Changes

- [#142](https://github.com/HiDeoo/starlight-links-validator/pull/142) [`9ee77ad`](https://github.com/HiDeoo/starlight-links-validator/commit/9ee77ad84d61ba3cfa19a43dde1178100c4210fd) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Refactors internal logic from a remark to a rehype plugin.

  This is an internal update and should not cause any user-facing changes, but it improves plugin performance and fixes some edge-case validation issues.

- [#144](https://github.com/HiDeoo/starlight-links-validator/pull/144) [`b30aa17`](https://github.com/HiDeoo/starlight-links-validator/commit/b30aa172909ba0d3056ffa358105cec943989049) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Redesigns link validation error reporting to be more user-friendly and actionable.

  Most notably, error reporting now includes the following improvements:
  - Errors now include source line numbers.
  - In supported terminals and editors, links can open the source file at the relevant error location.
  - In supported terminals, error messages link to dedicated documentation pages with explanations and suggested fixes.

- [#145](https://github.com/HiDeoo/starlight-links-validator/pull/145) [`82cb4d`](https://github.com/HiDeoo/starlight-links-validator/commit/82cb4de3208e1a4e58b1b342d32ef396a865fe59) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds support for a GitHub Actions reporter.

  When enabled and the plugin runs in GitHub Actions, validation errors are written to the [job summary](https://github.blog/news-insights/product-news/supercharging-github-actions-with-job-summaries/) as a Markdown table.

- [#142](https://github.com/HiDeoo/starlight-links-validator/pull/142) [`9ee77ad`](https://github.com/HiDeoo/starlight-links-validator/commit/9ee77ad84d61ba3cfa19a43dde1178100c4210fd) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds support for validating links transformed by remark and rehype plugins.

  This change allows users to use [portable Markdown links](https://stereobooster.com/posts/portable-markdown-links/), author links that can be followed in an IDE and that are transformed by remark or rehype plugins into proper URLs at build time, while still being validated.

- [#144](https://github.com/HiDeoo/starlight-links-validator/pull/144) [`b30aa17`](https://github.com/HiDeoo/starlight-links-validator/commit/b30aa172909ba0d3056ffa358105cec943989049) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Reduces terminal text styling dependency size by switching to Node.js built-in `util.styleText()`.

### Patch Changes

- [#142](https://github.com/HiDeoo/starlight-links-validator/pull/142) [`9ee77ad`](https://github.com/HiDeoo/starlight-links-validator/commit/9ee77ad84d61ba3cfa19a43dde1178100c4210fd) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes an edge-case link validation issue related to [Astro 6 Markdown heading ID generation](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-markdown-heading-id-generation) changes.

## 0.20.1

### Patch Changes

- [#139](https://github.com/HiDeoo/starlight-links-validator/pull/139) [`01c0073`](https://github.com/HiDeoo/starlight-links-validator/commit/01c0073153a3b7d723864f438f26a164ba9e9a7b) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes a regression in version `0.20.0` incorrectly reporting non HTTP-based URL links as invalid, e.g. `mailto:` links.

## 0.20.0

### Minor Changes

- [#136](https://github.com/HiDeoo/starlight-links-validator/pull/136) [`7f6b843`](https://github.com/HiDeoo/starlight-links-validator/commit/7f6b8434bac3d07511a16152226dea08067e5b7c) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds support for Astro v6, drops support for Astro v5.

  ⚠️ **BREAKING CHANGE:** The minimum supported version of Starlight is now `0.38.0`.

  Please follow the [upgrade guide](https://github.com/withastro/starlight/releases/tag/%40astrojs%2Fstarlight%400.38.0) to update your project.

## 0.19.2

### Patch Changes

- [#131](https://github.com/HiDeoo/starlight-links-validator/pull/131) [`14f4d8d`](https://github.com/HiDeoo/starlight-links-validator/commit/14f4d8db5a6df3d95d3c4859b8a41468a99b3d63) Thanks [@DaniFoldi](https://github.com/DaniFoldi)! - Adds `astro` as a peer dependency to prevent potential build errors in monorepos with hoisting disabled.

## 0.19.1

### Patch Changes

- [#127](https://github.com/HiDeoo/starlight-links-validator/pull/127) [`2c0e83d`](https://github.com/HiDeoo/starlight-links-validator/commit/2c0e83d8abdbe9fca9eedfefc7a054a31c75979e) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes validation issues with links containing query strings when using the Astro `trailingSlash` option.

## 0.19.0

### Minor Changes

- [#123](https://github.com/HiDeoo/starlight-links-validator/pull/123) [`e9cc59d`](https://github.com/HiDeoo/starlight-links-validator/commit/e9cc59de376c7602f70e9310e320fdd6d44a17d3) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds validation of [hero action links](https://starlight.astro.build/reference/frontmatter/#hero) in frontmatter.

- [#123](https://github.com/HiDeoo/starlight-links-validator/pull/123) [`e9cc59d`](https://github.com/HiDeoo/starlight-links-validator/commit/e9cc59de376c7602f70e9310e320fdd6d44a17d3) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds validation of [previous](https://starlight.astro.build/reference/frontmatter/#prev) and [next](https://starlight.astro.build/reference/frontmatter/#next) page links in frontmatter.

## 0.18.1

### Patch Changes

- [#121](https://github.com/HiDeoo/starlight-links-validator/pull/121) [`242bc28`](https://github.com/HiDeoo/starlight-links-validator/commit/242bc2862aa7d911d5de0301e5caa29342e92ffd) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Setups trusted publishing using OpenID Connect (OIDC) authentication — no code changes.

## 0.18.0

### Minor Changes

- [#118](https://github.com/HiDeoo/starlight-links-validator/pull/118) [`efef54a`](https://github.com/HiDeoo/starlight-links-validator/commit/efef54a647f65072d33b70ad92a2ea90b52ddb57) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds [hyperlinks (OSC 8)](https://gist.github.com/egmontkob/eb114294efbcd5adb1944c9f3cb5feda) support to validation terminal output.

  In [supported terminals](https://github.com/Alhadis/OSC8-Adoption/), error slugs can be conveniently used (e.g. with `Ctrl+Click`, `Opt+Click`, `Cmd+Click`, or a context menu) to open the corresponding file using the default associated application.

## 0.17.2

### Patch Changes

- [#115](https://github.com/HiDeoo/starlight-links-validator/pull/115) [`b042c61`](https://github.com/HiDeoo/starlight-links-validator/commit/b042c61d479ad6584a4065bf84dadb6f3078145a) Thanks [@trueberryless](https://github.com/trueberryless)! - Fixes validation issue for links to Starlight page's title anchor, e.g. `/getting-started/#_top`.

## 0.17.1

### Patch Changes

- [#113](https://github.com/HiDeoo/starlight-links-validator/pull/113) [`3e0a88c`](https://github.com/HiDeoo/starlight-links-validator/commit/3e0a88cd2f7f6f84c57248ae72a8e8df32c22dbe) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Prevents plugin remark plugin from running on Markdown and MDX content when using the Astro [`renderMarkdown()`](https://docs.astro.build/en/reference/content-loader-reference/#rendermarkdown) content loader API.

## 0.17.0

### Minor Changes

- [#108](https://github.com/HiDeoo/starlight-links-validator/pull/108) [`82f8ec5`](https://github.com/HiDeoo/starlight-links-validator/commit/82f8ec5cff97d5b9e343440666a3bb67de216b00) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds support for [excluding](https://starlight-links-validator.vercel.app/configuration#exclude) links from validation using a function.

  When using the function syntax, the function should return `true` for any link that should be excluded from validation or `false` otherwise. The function will be called for each link to validate and will receive an object containing various properties to help determine whether to exclude the link or not.

  Check out the [`exclude` configuration option](https://starlight-links-validator.vercel.app/configuration#exclude) documentation for more details and examples.

## 0.16.0

### Minor Changes

- [#104](https://github.com/HiDeoo/starlight-links-validator/pull/104) [`cbeaa0f`](https://github.com/HiDeoo/starlight-links-validator/commit/cbeaa0f10d757947940af77e5e9de308f97993a8) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Ignores query strings when checking for [excluded links](https://starlight-links-validator.vercel.app/configuration#exclude).

  Previously, to exclude links with query strings, you may have needed to rely on fairly loose glob patterns, e.g. `/playground/**` to exclude `/playground/`, `/playground/?id=foo` and `/playground/?id=bar`. With this change, excluding `/playground/` will ignore all query strings, so `/playground/`, `/playground/?id=foo` and `/playground/?id=bar` will all be excluded.

## 0.15.1

### Patch Changes

- [#102](https://github.com/HiDeoo/starlight-links-validator/pull/102) [`88e66a8`](https://github.com/HiDeoo/starlight-links-validator/commit/88e66a8236eeb419ae50e4aac046500600951cc9) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes a regression with version `0.15.0` where the `errorOnLocalLinks` option was not being applied correctly.

## 0.15.0

### Minor Changes

- [#93](https://github.com/HiDeoo/starlight-links-validator/pull/93) [`6d7174b`](https://github.com/HiDeoo/starlight-links-validator/commit/6d7174bcc6a2bb39f287a50bbdda29a6af4c16c8) Thanks [@HiDeoo](https://github.com/HiDeoo)! - ⚠️ **BREAKING CHANGE:** The minimum supported version of Starlight is now version `0.32.0`.

  Please use the `@astrojs/upgrade` command to upgrade your project:

  ```sh
  npx @astrojs/upgrade
  ```

- [#100](https://github.com/HiDeoo/starlight-links-validator/pull/100) [`b238cb7`](https://github.com/HiDeoo/starlight-links-validator/commit/b238cb7bd3db5f8fe848c317ba52d5ab44eb853e) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds a new [`sameSitePolicy` option](https://starlight-links-validator.vercel.app/configuration#samesitepolicy) to configure how external links pointing to the same origin as the one configured in the [Astro `site` option](https://docs.astro.build/en/reference/configuration-reference/#site) should be handled.

  The current default behavior to ignore all external links remains unchanged. This new option allows to error on such links so they can be rewritten without the origin or to validate them as if they were internal links.

- [#100](https://github.com/HiDeoo/starlight-links-validator/pull/100) [`b238cb7`](https://github.com/HiDeoo/starlight-links-validator/commit/b238cb7bd3db5f8fe848c317ba52d5ab44eb853e) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds a new [`components`](https://starlight-links-validator.vercel.app/configuration#components) option to define additional components and their props to validate as links on top of the built-in `<LinkButton>` and `<LinkCard>` Starlight components.

### Patch Changes

- [#99](https://github.com/HiDeoo/starlight-links-validator/pull/99) [`56ea78c`](https://github.com/HiDeoo/starlight-links-validator/commit/56ea78cefa40f554f88a32181daae1a82ec2fa9a) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes validation issue with the [Astro `base` option](https://docs.astro.build/en/reference/configuration-reference/#base) and the [`errorOnFallbackPages` plugin option](https://starlight-links-validator.vercel.app/configuration#erroronfallbackpages) set to `false` in a multilingual project.

## 0.14.3

### Patch Changes

- [#91](https://github.com/HiDeoo/starlight-links-validator/pull/91) [`1ef31b8`](https://github.com/HiDeoo/starlight-links-validator/commit/1ef31b81e7c5321a7481df6111d9161c4608fd4e) Thanks [@DaniFoldi](https://github.com/DaniFoldi)! - Moves `mdast-util-mdx-jsx` package to non-dev dependencies to prevent issues in monorepos with hoisting disabled.

## 0.14.2

### Patch Changes

- [#85](https://github.com/HiDeoo/starlight-links-validator/pull/85) [`57fdb1b`](https://github.com/HiDeoo/starlight-links-validator/commit/57fdb1b2f85f023e4b053480fd9ea5adb69a9e2a) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Improves error message for invalid links to custom pages.

## 0.14.1

### Patch Changes

- [#82](https://github.com/HiDeoo/starlight-links-validator/pull/82) [`b3cbee8`](https://github.com/HiDeoo/starlight-links-validator/commit/b3cbee83fb54f5bd6dd06b01bb8397758c081752) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Fixes regresion introduced in version [`0.14.0`](https://github.com/HiDeoo/starlight-links-validator/releases/tag/starlight-links-validator%400.14.0) of the plugin regarding validation of links to pages with [custom IDs/slugs](https://docs.astro.build/en/guides/content-collections/#defining-custom-ids).

  Note that you must use at least Astro version [`5.1.1`](https://github.com/withastro/astro/releases/tag/astro%405.1.1) to benefit from this fix.

- [#80](https://github.com/HiDeoo/starlight-links-validator/pull/80) [`876cb50`](https://github.com/HiDeoo/starlight-links-validator/commit/876cb5094d10a56a1be04b7cdc27e4f89fb1b681) Thanks [@lukekarrys](https://github.com/lukekarrys)! - Fixes validation issues for pages ending in `index`, e.g. `module_index`.

## 0.14.0

### Minor Changes

- [#77](https://github.com/HiDeoo/starlight-links-validator/pull/77) [`486a379`](https://github.com/HiDeoo/starlight-links-validator/commit/486a379c5bda40584126c376e14a3c82c23bd449) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Adds support for Astro v5, drops support for Astro v4.

  ⚠️ **BREAKING CHANGE:** The minimum supported version of Starlight is now `0.30.0`.

  Please follow the [upgrade guide](https://github.com/withastro/starlight/releases/tag/%40astrojs/starlight%400.30.0) to update your project.

  When using the plugin with the [Content Layer API](https://docs.astro.build/en/guides/content-collections), the plugin will now automatically invalidate the content layer cache so that all links can be properly validated. To avoid unnecessary cache invalidation, it is recommended to conditionally use the plugin only when necessary. Check out the new [“Conditional Validation”](https://starlight-links-validator.vercel.app/guides/conditional-validation/) guide for more information.

  ⚠️ **BREAKING CHANGE:** Due to a [regression](https://github.com/withastro/astro/issues/12778) in Astro v5, links to pages with [custom IDs/slugs](https://docs.astro.build/en/guides/content-collections/#defining-custom-ids) can no longer be validated and will be flagged as invalid. If you rely on this feature, please stay on a previous version of Starlight and Astro in the meantime.

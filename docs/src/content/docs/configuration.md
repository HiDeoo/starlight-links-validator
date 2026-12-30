---
title: Configuration
tableOfContents:
  maxHeadingLevel: 4
---

The Starlight Links Validator plugin can be configured inside the `astro.config.mjs` configuration file of your project:

```js {11}
// astro.config.mjs
import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'
import starlightLinksValidator from 'starlight-links-validator'

export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightLinksValidator({
          // Configuration options go here.
        }),
      ],
      title: 'My Docs',
    }),
  ],
})
```

## Configuration options

You can pass the following options to the Starlight Links Validator plugin.

### `components`

**Type:** `[component: string, prop: string][]`  
**Default:** `[]`

Defines a list of additional components and their props that should be validated as links.

By default, the Starlight Links Validator plugin will validate links defined in the `href` prop of the [`<LinkButton>`](https://starlight.astro.build/components/link-buttons/) and [`<LinkCard>`](https://starlight.astro.build/components/link-cards/) built-in Starlight components.
Adding custom components to this list will allow the plugin to validate links in those components as well.

```js {6}
export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightLinksValidator({
          components: [['CustomLink', 'url']],
        }),
      ],
    }),
  ],
})
```

The example above will validate links in Starlight built-in components and also in the `url` prop of the `<CustomLink>` component.

```mdx title="src/content/docs/example.mdx"
<CustomLink url="/test/" />
```

### `errorOnFallbackPages`

**Type:** `boolean`  
**Default:** `true`

Starlight provides [fallback content](https://starlight.astro.build/guides/i18n/#fallback-content) in the default language for all pages that are not available in the current language.

By default, the Starlight Links Validator plugin will error if a link points to a fallback page.
If you do not expect to have all pages translated in all configured locales and want to use the fallback pages feature built-in into Starlight, you should set this option to `false`.

```js {6}
export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightLinksValidator({
          errorOnFallbackPages: false,
        }),
      ],
    }),
  ],
})
```

### `errorOnInconsistentLocale`

**Type:** `boolean`  
**Default:** `false`

When translating a page in multilingual websites, forgetting to update a link to point to the same language is a common mistake.
If not invalid, such links can be confusing for users as they will move the user to a different locale.

By default, the Starlight Links Validator plugin will not error if a link points to a different locale.
If you want to prevent such links, you can set this option to `true`.

```js {6}
export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightLinksValidator({
          errorOnInconsistentLocale: true,
        }),
      ],
    }),
  ],
})
```

### `errorOnRelativeLinks`

**Type:** `boolean`  
**Default:** `true`

Relative internal links, such as `./test` or `../test`, are usually considered confusing because they can be difficult to reason about, figure out where they point to and require more maintenance when a page is moved.

By default, the Starlight Links Validator plugin will error if a relative internal link is found.
If you prefer to ignore relative links instead of erroring on them, you can set this option to `false` but note that these links will not be validated.

```js {6}
export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightLinksValidator({
          errorOnRelativeLinks: false,
        }),
      ],
    }),
  ],
})
```

### `errorOnInvalidHashes`

**Type:** `boolean`  
**Default:** `true`

By default, the Starlight Links Validator plugin will error if an internal link points to a [hash fragment](https://developer.mozilla.org/en-US/docs/Web/API/URL/hash) that does not exist in the target page.
If you want to only validate that pages exist but ignore hashes, you can set this option to `false`.

This option should be used with caution. It can be useful in large documentation with many contributors where keeping hashes fully up to date may be difficult, and hash validation may happen on a different schedule, for example once a week.

```js {6}
export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightLinksValidator({
          errorOnInvalidHashes: false,
        }),
      ],
    }),
  ],
})
```

### `errorOnLocalLinks`

**Type:** `boolean`  
**Default:** `true`

By default, the Starlight Links Validator plugin will error on local links, e.g. URLs with the `localhost` or `127.0.0.1` hostname, as they are usually intended only for development and should not be present in production content.
If you prefer to ignore local links instead of erroring on them, you can set this option to `false`.

```js {6}
export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightLinksValidator({
          errorOnLocalLinks: false,
        }),
      ],
    }),
  ],
})
```

### `exclude`

**Type:** `string[] | ((infos: { file: string, link: string, slug: string }) => boolean)`
**Default:** `[]`

A list of links or [glob patterns](https://github.com/micromatch/picomatch#globbing-features) that should be excluded from validation.
For more advanced use cases, a function can also be provided to dynamically determine whether a link should be excluded or not.

This option should be used with caution. It can be useful to exclude links that are not meant to be validated like redirects only existing in production or links to [custom pages](https://starlight.astro.build/guides/pages/#custom-pages) that are automatically generated or not part of your documentation.

The following example uses glob patterns to exclude links to the `/social/twitter` page, all links to any pages in the `/api/interface/` and `/api/functions/` directories, and all links to the `/changelog` page, no matter if a trailing slash is used or not, and also all links to any pages in the `/changelog/` directory:

```js {6-16}
export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightLinksValidator({
          exclude: [
            // Exclude links to the `/social/twitter` page.
            '/social/twitter',
            // Exclude all links to any pages in the `/api/interface/`
            // and `/api/functions/` directories.
            '/api/{interface,functions}/**/*',
            // Exclude all links to the `/changelog` page, no matter if a
            // trailing slash is used or not, and also exclude all links to
            // any pages in the `/changelog/` directory.
            '/changelog{,/**/*}',
          ],
        }),
      ],
    }),
  ],
})
```

:::tip

You can use this [webpage](https://www.digitalocean.com/community/tools/glob) to generate and test glob patterns.

:::

When using the function syntax, the function should return `true` for any link that should be excluded from validation or `false` otherwise.
The function will be called for each link to validate and will receive an object with the following properties as the first argument:

- `file` — The absolute path to the file where the link is defined.
- `link` — The link to validate as authored in the content.
- `slug` — The slug of the page where the link is defined.

The following example will exclude all links starting with `/secret/` from validation using a function:

```js {6-8}
export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightLinksValidator({
          exclude: ({ link }) => {
            return link.startsWith('/secret/')
          },
        }),
      ],
    }),
  ],
})
```

### `sameSitePolicy`

**Type:** `'error' | 'ignore' | 'validate'`  
**Default:** `'ignore'`

By default, the Starlight Links Validator plugin will ignore all external links, e.g. links starting with `http://` or `https://`, and will not validate them.

The `sameSitePolicy` option provides more granular control over how external links are handled when they point to the same [origin](https://developer.mozilla.org/en-US/docs/Web/API/URL/origin) as the one configured in the [Astro `site` configuration option](https://docs.astro.build/en/reference/configuration-reference/#site).

- `ignore`: Ignore all external links and do not validate them.
- `error`: Error on external links with an origin matching the Astro `site` configuration option and hint that the link can be rewritten without the origin.
- `validate`: Validate external links with an origin matching the Astro `site` configuration option as if they were internal links.

Other external links having a different origin will be ignored.

The following configuration will error on the `https://example.com/test/` external link and hint that it can be rewritten as `/test/`:

```js {6,11}
export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightLinksValidator({
          sameSitePolicy: 'error',
        }),
      ],
    }),
  ],
  site: 'https://example.com',
})
```

The following configuration will validate the `https://example.com/test/` external link as if it was written as `/test/`:

```js {6,11}
export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightLinksValidator({
          sameSitePolicy: 'validate',
        }),
      ],
    }),
  ],
  site: 'https://example.com',
})
```

### `failOnError`

**Type:** `boolean`  
**Default:** `true`

Controls whether link validation issues fail the build.

When set to `true`, validation issues fail the build.
When set to `false`, validation issues are still reported, but they do not fail the build.

This option should be used with caution. It can be useful when you do not want validation issues to fail the build, but you will usually want to use additional [reporters](#reporters) to make sure those issues are still reported and visible.

```js {6}
export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightLinksValidator({
          failOnError: false,
        }),
      ],
    }),
  ],
})
```

### `reporters`

**Type:** `{ githubActions: boolean, json: boolean, markdown: boolean }`  
**Default:** `{ githubActions: true, json: false, markdown: false }`

Configures additional reporters for the plugin.

#### `githubActions`

**Type:** `boolean`  
**Default:** `true`

Defines whether the GitHub Actions reporter is enabled.

When enabled and the plugin runs in GitHub Actions, it sets a `link_validation_failed` [step output](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/pass-job-outputs) to `'true'` or `'false'`.
When validation errors are found, it also writes them to the GitHub Actions [job summary](https://github.blog/news-insights/product-news/supercharging-github-actions-with-job-summaries/) as a Markdown table.

```js {7}
export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightLinksValidator({
          reporters: {
            githubActions: false,
          },
        }),
      ],
    }),
  ],
})
```

The `link_validation_failed` step output can be useful with the [`failOnError`](#failonerror) option set to `false`, for example to continue building and deploying a preview while failing a subsequent workflow step if validation errors are found.

```yaml {2,5} title=".github/workflows/deploy-and-validate-links.yml"
- name: Build docs
  id: build
  run: astro build
- name: Fail on link validation errors
  if: steps.build.outputs.link_validation_failed == 'true'
  run: exit 1
```

The GitHub Actions job summary available when validation errors are found will look similar to the following:

```md title="GitHub Actions job summary"
| File      | Link        | Position | Error                                                                             |
| --------- | ----------- | :------: | --------------------------------------------------------------------------------- |
| `test.md` | `/unknown/` |  `5:3`   | [invalid link](https://starlight-links-validator.vercel.app/errors/invalid-link/) |
```

#### `json`

**Type:** `boolean`  
**Default:** `false`

Defines whether the JSON reporter is enabled.

When enabled, validation errors are written to the `.starlight-links-validator/errors.json` file, which is only created when validation errors are found.

```js {7}
export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightLinksValidator({
          reporters: {
            json: true,
          },
        }),
      ],
    }),
  ],
})
```

The output file contains a JSON object similar to the following:

```json title=".starlight-links-validator/errors.json"
{
  "errorCount": 1,
  "errorFileCount": 1,
  "errors": [
    {
      "docsPath": "test.md",
      "link": "/unknown/",
      "position": {
        "line": 5,
        "column": 3
      },
      "message": "invalid link",
      "documentationUrl": "https://starlight-links-validator.vercel.app/errors/invalid-link/"
    }
  ]
}
```

The object contains the following properties:

- `errorCount`: Total number of validation errors.
- `errorFileCount`: Number of files containing at least one validation error.
- `errors`: Array of validation errors, each containing:
  - `docsPath`: Path to the file relative to the `src/content/docs/` directory.
  - `link`: The link as authored in the content.
  - `position`: Source position of the link as an object with `line` and `column`, or `null` when unavailable.
  - `message`: Description of the validation error.
  - `documentationUrl`: URL to the plugin documentation for the reported validation error.

#### `markdown`

**Type:** `boolean`  
**Default:** `false`

Defines whether the Markdown reporter is enabled.

When enabled, validation errors are written to the `.starlight-links-validator/errors.md` file, which is only created when validation errors are found.

```js {7}
export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightLinksValidator({
          reporters: {
            markdown: true,
          },
        }),
      ],
    }),
  ],
})
```

The output file contains a Markdown report similar to the following:

```md title=".starlight-links-validator/errors.md"
## Starlight Links Validator

❌ **Link validation failed.**

Found **1** invalid link in **1** file.

| File      | Link        | Position | Error                                                                             |
| --------- | ----------- | :------: | --------------------------------------------------------------------------------- |
| `test.md` | `/unknown/` |  `5:3`   | [invalid link](https://starlight-links-validator.vercel.app/errors/invalid-link/) |
```

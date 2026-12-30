import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'
import starlightLinksValidator from 'starlight-links-validator'

const site =
  process.env['VERCEL_ENV'] !== 'production' && process.env['VERCEL_URL']
    ? `https://${process.env['VERCEL_URL']}`
    : 'https://starlight-links-validator.vercel.app/'

export default defineConfig({
  integrations: [
    starlight({
      editLink: {
        baseUrl: 'https://github.com/HiDeoo/starlight-links-validator/edit/main/docs/',
      },
      head: [
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: new URL('og.jpg', site).href },
        },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Starlight plugin to validate internal links.' } },
      ],
      plugins: process.env['CHECK_LINKS']
        ? [starlightLinksValidator({ reporters: { markdown: true }, sameSitePolicy: 'error' })]
        : [],
      sidebar: [
        {
          label: 'Start Here',
          items: ['getting-started', 'configuration'],
        },
        {
          label: 'Guides',
          items: ['guides/conditional-validation'],
        },
        {
          label: 'Errors',
          items: [{ autogenerate: { directory: 'errors' } }],
        },
        {
          label: 'Resources',
          items: ['resources/showcase', { label: 'Plugins and Tools', link: '/resources/starlight/' }],
        },
      ],
      social: [
        {
          href: 'https://bsky.app/profile/hideoo.dev',
          icon: 'blueSky',
          label: 'Bluesky',
        },
        {
          href: 'https://github.com/HiDeoo/starlight-links-validator',
          icon: 'github',
          label: 'GitHub',
        },
      ],
      title: 'Starlight Links Validator',
    }),
  ],
  site,
  trailingSlash: 'always',
})

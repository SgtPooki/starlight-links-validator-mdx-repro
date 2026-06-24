import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import starlightLinksValidator from 'starlight-links-validator'

export default defineConfig({
  integrations: [
    starlight({
      title: 'slv mdx repro',
      plugins: [starlightLinksValidator()],
    }),
  ],
})

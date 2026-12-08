import { defineConfig } from '@visual-check/cli'

export default defineConfig({
  storybooks: {
    react: { dir: 'packages/react', url: 'http://127.0.0.1:3011' },
    'web-components': { dir: 'packages/web-components', url: 'http://127.0.0.1:6011' },
  },
  // @carbon/colors' Sass entry, index.scss, is generated from these and ignored by git, so the import graph can't
  // see a token change (visual-check#336).
  affected: { selectAll: ['packages/colors/tokens/**', 'packages/colors/src/**'] },
})

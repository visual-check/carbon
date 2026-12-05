import { defineConfig } from '@visual-check/cli'

export default defineConfig({
  storybooks: {
    react: { dir: 'packages/react', url: 'http://127.0.0.1:3011' },
    'web-components': { dir: 'packages/web-components', url: 'http://127.0.0.1:6011' },
  },
})

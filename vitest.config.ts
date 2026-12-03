import { fileURLToPath } from 'node:url'
import { mergeConfig, defineConfig, configDefaults } from 'vitest/config'
import viteConfig from './vite.config.ts'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      setupFiles: ['src/__tests__/setup.ts'],
      // Each week-N project runs its own tests with its own toolchain (week 4 is Nuxt).
      exclude: [...configDefaults.exclude, 'e2e/**', 'week-*/**'],
      root: fileURLToPath(new URL('./', import.meta.url)),
    },
  }),
)

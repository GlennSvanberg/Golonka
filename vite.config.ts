import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

const hasHeroImage = existsSync(resolve('public/images/golonka-hero.webp'))

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  define: {
    __HAS_HERO_IMAGE__: JSON.stringify(hasHeroImage),
  },
  plugins: [devtools(), nitro(), tailwindcss(), tanstackStart(), viteReact()],
})

export default config

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  ssgOptions: {
    dirStyle: 'flat',
    formatting: 'none',
    // Head tags from <Head> are injected first; keep charset and viewport at the very top of <head>.
    onPageRendered(_route, html) {
      const keep = ['<meta charset="UTF-8">', '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">']
      let out = html
      for (const t of keep) out = out.replace(t, '')
      return out.replace('<head>', '<head>' + keep.join(''))
    },
  },
})

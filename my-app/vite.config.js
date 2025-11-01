    import { defineConfig } from 'vite'
    import react from '@vitejs/plugin-react' // or vue(), sveltekit(), etc.
    import tailwindcss from '@tailwindcss/vite'

    export default defineConfig({
      plugins: [
        react(), // or your framework's plugin
        tailwindcss(),
      ],
    })
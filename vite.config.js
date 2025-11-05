import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})













//  content [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
// ],
//   theme: {
//     extend: {
//       colors: {
//         'twitter-blue': '#1da1f2',
//         'twitter-black': '#14171a',
//         'twitter-dark-gray': '#657786',
//         'twitter-light-gray': '#aab8c2',
//         'twitter-extra-light-gray': '#e1e8ed',
//         'twitter-background': '#15202b',
//       },
//     },
//   },
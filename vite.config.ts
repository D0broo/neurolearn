import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  plugins: [react(), tailwind()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: "icons", test: /node_modules[\\/]lucide-react/ }],
        },
      },
    },
  },
  optimizeDeps: { include: ["pdfjs-dist"] },
});

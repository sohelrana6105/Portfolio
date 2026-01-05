import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react-swc";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],

  server: {
    open: true,
    host: "0.0.0.0", // expose to network
    port: 5173, // optional: keep same port
  },
});

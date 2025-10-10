import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/practice/",  // 👈 must match your Tomcat folder name
  plugins: [react()],
});

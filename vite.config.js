import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// Saat `npm run dev`, /api/ai dijalankan langsung dari api/ai.js
function apiDev() {
  return {
    name: "api-dev",
    configureServer(server) {
      server.middlewares.use("/api/ai", async (req, res) => {
        let raw = "";
        for await (const c of req) raw += c;
        try { req.body = raw ? JSON.parse(raw) : {}; } catch { req.body = {}; }
        res.status = (c) => { res.statusCode = c; return res; };
        res.json = (o) => { res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(o)); };
        try {
          const mod = await server.ssrLoadModule("/api/ai.js");
          await mod.default(req, res);
        } catch (e) {
          console.error(e);
          res.status(500).json({ error: e.message || "Gagal" });
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ""));
  return { plugins: [react(), apiDev()] };
});

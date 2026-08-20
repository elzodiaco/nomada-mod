import "dotenv/config";
import express from "express";
import { createServer } from "http";
import net from "net";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { registerStorageProxy } from "./storageProxy";
import { appRouter } from "../routers";
import { createContext } from "./context";
import * as db from "../db";

function isPortAvailable(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}

async function findAvailablePort(startPort: number = 3000): Promise<number> {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}

async function startServer() {
  const app = express();
  const server = createServer(app);

  // Enable CORS for all routes - reflect the request origin to support credentials
  app.use((req, res, next) => {
    const origin = req.headers.origin;
    if (origin) {
      res.header("Access-Control-Allow-Origin", origin);
    }
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.header(
      "Access-Control-Allow-Headers",
      "Origin, X-Requested-With, Content-Type, Accept, Authorization",
    );
    res.header("Access-Control-Allow-Credentials", "true");

    // Handle preflight requests
    if (req.method === "OPTIONS") {
      res.sendStatus(200);
      return;
    }
    next();
  });

  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  registerStorageProxy(app);
  registerOAuthRoutes(app);

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, timestamp: Date.now() });
  });

  // ── Public REST endpoints for the Netlify website ──────────────────────────
  app.get("/api/public/destinations", async (_req, res) => {
    try { res.json(await db.getAllDestinations()); }
    catch (e) { res.status(500).json({ error: "DB error" }); }
  });

  app.get("/api/public/wifi", async (_req, res) => {
    try { res.json(await db.getAllWifiPoints()); }
    catch (e) { res.status(500).json({ error: "DB error" }); }
  });

  app.get("/api/public/experiences", async (_req, res) => {
    try { res.json(await db.getAllExperiences()); }
    catch (e) { res.status(500).json({ error: "DB error" }); }
  });

  // Admin REST endpoints (protected by password in request body/header)
  const ADMIN_PASS = process.env.ADMIN_PASSWORD || "nomada2026";
  const checkAdmin = (req: express.Request, res: express.Response): boolean => {
    const pwd = req.headers["x-admin-password"] || req.body?.adminPassword;
    if (pwd !== ADMIN_PASS) { res.status(401).json({ error: "Unauthorized" }); return false; }
    return true;
  };

  app.post("/api/admin/destinations", async (req, res) => {
    if (!checkAdmin(req, res)) return;
    try { const id = await db.createDestination(req.body); res.json({ id }); }
    catch (e) { res.status(500).json({ error: "DB error" }); }
  });
  app.put("/api/admin/destinations/:id", async (req, res) => {
    if (!checkAdmin(req, res)) return;
    try { await db.updateDestination(Number(req.params.id), req.body); res.json({ ok: true }); }
    catch (e) { res.status(500).json({ error: "DB error" }); }
  });
  app.delete("/api/admin/destinations/:id", async (req, res) => {
    if (!checkAdmin(req, res)) return;
    try { await db.deleteDestination(Number(req.params.id)); res.json({ ok: true }); }
    catch (e) { res.status(500).json({ error: "DB error" }); }
  });

  app.post("/api/admin/wifi", async (req, res) => {
    if (!checkAdmin(req, res)) return;
    try { const id = await db.createWifiPoint(req.body); res.json({ id }); }
    catch (e) { res.status(500).json({ error: "DB error" }); }
  });
  app.put("/api/admin/wifi/:id", async (req, res) => {
    if (!checkAdmin(req, res)) return;
    try { await db.updateWifiPoint(Number(req.params.id), req.body); res.json({ ok: true }); }
    catch (e) { res.status(500).json({ error: "DB error" }); }
  });
  app.delete("/api/admin/wifi/:id", async (req, res) => {
    if (!checkAdmin(req, res)) return;
    try { await db.deleteWifiPoint(Number(req.params.id)); res.json({ ok: true }); }
    catch (e) { res.status(500).json({ error: "DB error" }); }
  });

  app.post("/api/admin/experiences", async (req, res) => {
    if (!checkAdmin(req, res)) return;
    try { const id = await db.createExperience(req.body); res.json({ id }); }
    catch (e) { res.status(500).json({ error: "DB error" }); }
  });
  app.put("/api/admin/experiences/:id", async (req, res) => {
    if (!checkAdmin(req, res)) return;
    try { await db.updateExperience(Number(req.params.id), req.body); res.json({ ok: true }); }
    catch (e) { res.status(500).json({ error: "DB error" }); }
  });
  app.delete("/api/admin/experiences/:id", async (req, res) => {
    if (!checkAdmin(req, res)) return;
    try { await db.deleteExperience(Number(req.params.id)); res.json({ ok: true }); }
    catch (e) { res.status(500).json({ error: "DB error" }); }
  });

  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    }),
  );

  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);

  if (port !== preferredPort) {
    console.log(`Port ${preferredPort} is busy, using port ${port} instead`);
  }

  server.listen(port, () => {
    console.log(`[api] server listening on port ${port}`);
  });
}

startServer().catch(console.error);

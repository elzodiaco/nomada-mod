import { z } from "zod";
import { COOKIE_NAME } from "../shared/const.js";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import * as db from "./db";
import { storagePut } from "./storage";

// ─── Input schemas ────────────────────────────────────────────────────────────

const destinationInput = z.object({
  name: z.string().min(1).max(255),
  region: z.string().min(1).max(128),
  category: z.string().max(64).default("Cultura"),
  description: z.string().optional(),
  rating: z.string().optional(),
  distance: z.number().int().optional(),
  image: z.string().optional(),
  offlineAvailable: z.boolean().default(true),
  highlights: z.string().optional(), // JSON string
  latitude: z.string().optional(),
  longitude: z.string().optional(),
});

const wifiInput = z.object({
  name: z.string().min(1).max(255),
  venueType: z.string().max(64).default("kiosk"),
  location: z.string().min(1).max(512),
  region: z.string().max(128),
  speed: z.string().max(32).default("20 Mbps"),
  hours: z.string().max(64).default("8:00 - 20:00"),
  status: z.enum(["active", "inactive", "maintenance"]).default("active"),
  provider: z.enum(["Starlink", "HughesNet", "Viasat"]).default("Starlink"),
  freeMinutes: z.number().int().default(30),
  latitude: z.string().optional(),
  longitude: z.string().optional(),
  affiliation: z.string().max(255).default("Red Nómada Afiliado"),
});

const experienceInput = z.object({
  title: z.string().min(1).max(255),
  category: z.string().max(64).default("gastronomia"),
  categoryIcon: z.string().max(64).default("fork.knife"),
  description: z.string().optional(),
  price: z.string().optional(),
  currency: z.string().max(8).default("PEN"),
  duration: z.string().max(64).default("3 horas"),
  location: z.string().min(1).max(512),
  region: z.string().max(128),
  schedule: z.string().max(128).optional(),
  contact: z.string().max(64).optional(),
  image: z.string().optional(),
  tags: z.string().optional(),    // JSON string
  includes: z.string().optional(), // JSON string
});

// ─── Router ───────────────────────────────────────────────────────────────────

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // ── Destinations ────────────────────────────────────────────────────────────
  destinations: router({
    list: publicProcedure.query(() => db.getAllDestinations()),

    create: publicProcedure
      .input(destinationInput)
      .mutation(({ input }) => db.createDestination(input as any)),

    update: publicProcedure
      .input(z.object({ id: z.number(), data: destinationInput.partial() }))
      .mutation(({ input }) => db.updateDestination(input.id, input.data as any)),

    delete: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => db.deleteDestination(input.id)),
  }),

  // ── WiFi Points ─────────────────────────────────────────────────────────────
  wifi: router({
    list: publicProcedure.query(() => db.getAllWifiPoints()),

    create: publicProcedure
      .input(wifiInput)
      .mutation(({ input }) => db.createWifiPoint(input as any)),

    update: publicProcedure
      .input(z.object({ id: z.number(), data: wifiInput.partial() }))
      .mutation(({ input }) => db.updateWifiPoint(input.id, input.data as any)),

    delete: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => db.deleteWifiPoint(input.id)),
  }),

  // ── Experiences ─────────────────────────────────────────────────────────────
  experiences: router({
    list: publicProcedure.query(() => db.getAllExperiences()),

    create: publicProcedure
      .input(experienceInput)
      .mutation(({ input }) => db.createExperience(input as any)),

    update: publicProcedure
      .input(z.object({ id: z.number(), data: experienceInput.partial() }))
      .mutation(({ input }) => db.updateExperience(input.id, input.data as any)),

    delete: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => db.deleteExperience(input.id)),
  }),

  // ── Image Upload ─────────────────────────────────────────────────────────────
  upload: router({
    image: publicProcedure
      .input(z.object({
        base64: z.string(),
        mimeType: z.string().default("image/jpeg"),
        folder: z.string().default("nomada-content"),
      }))
      .mutation(async ({ input }) => {
        const buffer = Buffer.from(input.base64, "base64");
        const ext = input.mimeType.split("/")[1] || "jpg";
        const key = `${input.folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
        const { url } = await storagePut(key, buffer, input.mimeType);
        return { url, key };
      }),
  }),
});

export type AppRouter = typeof appRouter;

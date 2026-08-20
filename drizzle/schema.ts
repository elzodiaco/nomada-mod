import { boolean, decimal, int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ─── Destinations ─────────────────────────────────────────────────────────────

export const destinations = mysqlTable("destinations", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  region: varchar("region", { length: 128 }).notNull(),
  category: varchar("category", { length: 64 }).notNull().default("Cultura"),
  description: text("description"),
  rating: decimal("rating", { precision: 3, scale: 1 }).notNull().default("4.5"),
  distance: int("distance").notNull().default(100),
  image: text("image"),
  offlineAvailable: boolean("offlineAvailable").notNull().default(true),
  highlights: text("highlights"), // JSON array stored as text
  latitude: decimal("latitude", { precision: 10, scale: 7 }),
  longitude: decimal("longitude", { precision: 10, scale: 7 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Destination = typeof destinations.$inferSelect;
export type InsertDestination = typeof destinations.$inferInsert;

// ─── WiFi Points ──────────────────────────────────────────────────────────────

export const wifiPoints = mysqlTable("wifi_points", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  venueType: varchar("venueType", { length: 64 }).notNull().default("kiosk"),
  location: varchar("location", { length: 512 }).notNull(),
  region: varchar("region", { length: 128 }).notNull(),
  speed: varchar("speed", { length: 32 }).notNull().default("20 Mbps"),
  hours: varchar("hours", { length: 64 }).notNull().default("8:00 - 20:00"),
  status: mysqlEnum("status", ["active", "inactive", "maintenance"]).notNull().default("active"),
  provider: mysqlEnum("provider", ["Starlink", "HughesNet", "Viasat"]).notNull().default("Starlink"),
  freeMinutes: int("freeMinutes").notNull().default(30),
  latitude: decimal("latitude", { precision: 10, scale: 7 }),
  longitude: decimal("longitude", { precision: 10, scale: 7 }),
  affiliation: varchar("affiliation", { length: 255 }).notNull().default("Red Nómada Afiliado"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type WifiPoint = typeof wifiPoints.$inferSelect;
export type InsertWifiPoint = typeof wifiPoints.$inferInsert;

// ─── Experiences ──────────────────────────────────────────────────────────────

export const experiences = mysqlTable("experiences", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  category: varchar("category", { length: 64 }).notNull().default("gastronomia"),
  categoryIcon: varchar("categoryIcon", { length: 64 }).notNull().default("fork.knife"),
  description: text("description"),
  price: decimal("price", { precision: 8, scale: 2 }).notNull().default("80.00"),
  currency: varchar("currency", { length: 8 }).notNull().default("PEN"),
  duration: varchar("duration", { length: 64 }).notNull().default("3 horas"),
  location: varchar("location", { length: 512 }).notNull(),
  region: varchar("region", { length: 128 }).notNull(),
  rating: decimal("rating", { precision: 3, scale: 1 }).notNull().default("4.5"),
  reviews: int("reviews").notNull().default(0),
  available: boolean("available").notNull().default(true),
  schedule: varchar("schedule", { length: 128 }),
  contact: varchar("contact", { length: 64 }),
  image: text("image"),
  tags: text("tags"),     // JSON array
  includes: text("includes"), // JSON array
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Experience = typeof experiences.$inferSelect;
export type InsertExperience = typeof experiences.$inferInsert;

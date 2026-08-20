import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users } from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// TODO: add feature queries here as your schema grows.

// ─── Destinations ─────────────────────────────────────────────────────────────

import {
  destinations, InsertDestination,
  wifiPoints, InsertWifiPoint,
  experiences, InsertExperience,
} from "../drizzle/schema";

export async function getAllDestinations() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(destinations).orderBy(destinations.createdAt);
}

export async function createDestination(data: InsertDestination) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(destinations).values(data);
  return result[0].insertId;
}

export async function updateDestination(id: number, data: Partial<InsertDestination>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(destinations).set(data).where(eq(destinations.id, id));
}

export async function deleteDestination(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(destinations).where(eq(destinations.id, id));
}

// ─── WiFi Points ──────────────────────────────────────────────────────────────

export async function getAllWifiPoints() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(wifiPoints).orderBy(wifiPoints.createdAt);
}

export async function createWifiPoint(data: InsertWifiPoint) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(wifiPoints).values(data);
  return result[0].insertId;
}

export async function updateWifiPoint(id: number, data: Partial<InsertWifiPoint>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(wifiPoints).set(data).where(eq(wifiPoints.id, id));
}

export async function deleteWifiPoint(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(wifiPoints).where(eq(wifiPoints.id, id));
}

// ─── Experiences ──────────────────────────────────────────────────────────────

export async function getAllExperiences() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(experiences).orderBy(experiences.createdAt);
}

export async function createExperience(data: InsertExperience) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(experiences).values(data);
  return result[0].insertId;
}

export async function updateExperience(id: number, data: Partial<InsertExperience>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(experiences).set(data).where(eq(experiences.id, id));
}

export async function deleteExperience(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(experiences).where(eq(experiences.id, id));
}

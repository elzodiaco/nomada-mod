import React, { createContext, useContext, useCallback, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { trpc } from "@/lib/trpc";
import { DESTINATIONS, type Destination } from "./destinations-data";
import { EXPERIENCES, type Experience } from "./experiences-data";

// ─── WiFi type (mirrors DB shape) ─────────────────────────────────────────────

export interface WifiPoint {
  id: string;
  name: string;
  venueType: string;
  location: string;
  region: string;
  speed: string;
  hours: string;
  status: "active" | "inactive" | "maintenance";
  provider: "Starlink" | "HughesNet" | "Viasat";
  freeMinutes: number;
  coordinates: { latitude: number; longitude: number };
  affiliation: string;
}

const ADMIN_PASSWORD = "nomada2026";
const ADMIN_KEY = "admin_logged";

// ─── Context type ─────────────────────────────────────────────────────────────

interface AdminContextType {
  isAdmin: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  // Destinations (DB-backed)
  useDestinations: () => {
    data: Destination[];
    isLoading: boolean;
    refetch: () => void;
    add: (d: Omit<Destination, "id">) => Promise<void>;
    update: (id: string, d: Partial<Destination>) => Promise<void>;
    remove: (id: string) => Promise<void>;
  };
  // WiFi (DB-backed)
  useWifi: () => {
    data: WifiPoint[];
    isLoading: boolean;
    refetch: () => void;
    add: (w: Omit<WifiPoint, "id">) => Promise<void>;
    update: (id: string, w: Partial<WifiPoint>) => Promise<void>;
    remove: (id: string) => Promise<void>;
  };
  // Experiences (DB-backed)
  useExperiences: () => {
    data: Experience[];
    isLoading: boolean;
    refetch: () => void;
    add: (e: Omit<Experience, "id">) => Promise<void>;
    update: (id: string, e: Partial<Experience>) => Promise<void>;
    remove: (id: string) => Promise<void>;
  };
}

const AdminContext = createContext<AdminContextType | null>(null);

// ─── Helpers to convert DB rows → app types ───────────────────────────────────

function dbDestToApp(row: any): Destination {
  return {
    id: String(row.id),
    name: row.name,
    region: row.region,
    category: row.category as any,
    description: row.description ?? "",
    rating: parseFloat(row.rating) || 4.5,
    distance: row.distance ?? 100,
    image: row.image ?? "",
    offlineAvailable: row.offlineAvailable ?? true,
    highlights: row.highlights ? JSON.parse(row.highlights) : [],
    coordinates: {
      latitude: parseFloat(row.latitude) || -13.5,
      longitude: parseFloat(row.longitude) || -72.0,
    },
  };
}

function dbWifiToApp(row: any): WifiPoint {
  return {
    id: String(row.id),
    name: row.name,
    venueType: row.venueType,
    location: row.location,
    region: row.region,
    speed: row.speed,
    hours: row.hours,
    status: row.status,
    provider: row.provider,
    freeMinutes: row.freeMinutes,
    affiliation: row.affiliation,
    coordinates: {
      latitude: parseFloat(row.latitude) || -13.5,
      longitude: parseFloat(row.longitude) || -72.0,
    },
  };
}

function dbExpToApp(row: any): Experience {
  return {
    id: String(row.id),
    title: row.title,
    category: row.category,
    categoryIcon: row.categoryIcon ?? "fork.knife",
    description: row.description ?? "",
    price: parseFloat(row.price) || 80,
    currency: row.currency ?? "PEN",
    duration: row.duration,
    location: row.location,
    region: row.region,
    rating: parseFloat(row.rating) || 4.5,
    reviews: row.reviews ?? 0,
    available: row.available ?? true,
    schedule: row.schedule ?? "",
    contact: row.contact ?? "",
    image: row.image ?? "",
    tags: row.tags ? JSON.parse(row.tags) : [],
    includes: row.includes ? JSON.parse(row.includes) : [],
  };
}

// ─── Provider ─────────────────────────────────────────────────────────────────

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false);

  // Restore session on mount
  React.useEffect(() => {
    AsyncStorage.getItem(ADMIN_KEY).then(v => { if (v === "true") setIsAdmin(true); });
  }, []);

  const login = useCallback((password: string) => {
    if (password === ADMIN_PASSWORD) {
      setIsAdmin(true);
      AsyncStorage.setItem(ADMIN_KEY, "true");
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setIsAdmin(false);
    AsyncStorage.removeItem(ADMIN_KEY);
  }, []);

  // ── Destinations hook ──────────────────────────────────────────────────────
  const useDestinations = useCallback(() => {
    const { data: rows, isLoading, refetch } = trpc.destinations.list.useQuery(undefined, {
      staleTime: 30_000,
    });
    const createMut = trpc.destinations.create.useMutation({ onSuccess: () => refetch() });
    const updateMut = trpc.destinations.update.useMutation({ onSuccess: () => refetch() });
    const deleteMut = trpc.destinations.delete.useMutation({ onSuccess: () => refetch() });

    // Merge DB rows with static defaults (DB rows take priority)
    const dbItems = (rows ?? []).map(dbDestToApp);
    const staticIds = new Set(dbItems.map(d => d.id));
    const merged = [...dbItems, ...DESTINATIONS.filter(d => !staticIds.has(d.id))];

    return {
      data: merged,
      isLoading,
      refetch,
      add: async (d: Omit<Destination, "id">) => {
        await createMut.mutateAsync({
          name: d.name,
          region: d.region,
          category: d.category,
          description: d.description,
          rating: String(d.rating),
          distance: d.distance,
          image: d.image,
          offlineAvailable: d.offlineAvailable,
          highlights: JSON.stringify(d.highlights ?? []),
          latitude: String(d.coordinates?.latitude ?? -13.5),
          longitude: String(d.coordinates?.longitude ?? -72.0),
        });
      },
      update: async (id: string, d: Partial<Destination>) => {
        const numId = parseInt(id);
        if (isNaN(numId)) return; // static data, skip
        await updateMut.mutateAsync({
          id: numId,
          data: {
            name: d.name,
            region: d.region,
            category: d.category,
            description: d.description,
            rating: d.rating !== undefined ? String(d.rating) : undefined,
            distance: d.distance,
            image: d.image,
            offlineAvailable: d.offlineAvailable,
          },
        });
      },
      remove: async (id: string) => {
        const numId = parseInt(id);
        if (isNaN(numId)) return;
        await deleteMut.mutateAsync({ id: numId });
      },
    };
  }, []);

  // ── WiFi hook ──────────────────────────────────────────────────────────────
  const useWifi = useCallback(() => {
    const { data: rows, isLoading, refetch } = trpc.wifi.list.useQuery(undefined, {
      staleTime: 30_000,
    });
    const createMut = trpc.wifi.create.useMutation({ onSuccess: () => refetch() });
    const updateMut = trpc.wifi.update.useMutation({ onSuccess: () => refetch() });
    const deleteMut = trpc.wifi.delete.useMutation({ onSuccess: () => refetch() });

    const data = (rows ?? []).map(dbWifiToApp);

    return {
      data,
      isLoading,
      refetch,
      add: async (w: Omit<WifiPoint, "id">) => {
        await createMut.mutateAsync({
          name: w.name,
          venueType: w.venueType,
          location: w.location,
          region: w.region,
          speed: w.speed,
          hours: w.hours,
          status: w.status,
          provider: w.provider,
          freeMinutes: w.freeMinutes,
          affiliation: w.affiliation,
          latitude: String(w.coordinates?.latitude ?? -13.5),
          longitude: String(w.coordinates?.longitude ?? -72.0),
        });
      },
      update: async (id: string, w: Partial<WifiPoint>) => {
        const numId = parseInt(id.replace("w", ""));
        if (isNaN(numId)) return;
        await updateMut.mutateAsync({
          id: numId,
          data: {
            name: w.name,
            location: w.location,
            region: w.region,
            speed: w.speed,
            hours: w.hours,
            provider: w.provider,
            freeMinutes: w.freeMinutes,
            affiliation: w.affiliation,
            status: w.status,
          },
        });
      },
      remove: async (id: string) => {
        const numId = parseInt(id.replace("w", ""));
        if (isNaN(numId)) return;
        await deleteMut.mutateAsync({ id: numId });
      },
    };
  }, []);

  // ── Experiences hook ───────────────────────────────────────────────────────
  const useExperiences = useCallback(() => {
    const { data: rows, isLoading, refetch } = trpc.experiences.list.useQuery(undefined, {
      staleTime: 30_000,
    });
    const createMut = trpc.experiences.create.useMutation({ onSuccess: () => refetch() });
    const updateMut = trpc.experiences.update.useMutation({ onSuccess: () => refetch() });
    const deleteMut = trpc.experiences.delete.useMutation({ onSuccess: () => refetch() });

    const dbItems = (rows ?? []).map(dbExpToApp);
    const staticIds = new Set(dbItems.map(e => e.id));
    const merged = [...dbItems, ...EXPERIENCES.filter(e => !staticIds.has(e.id))];

    return {
      data: merged,
      isLoading,
      refetch,
      add: async (e: Omit<Experience, "id">) => {
        await createMut.mutateAsync({
          title: e.title,
          category: e.category,
          categoryIcon: e.categoryIcon,
          description: e.description,
          price: String(e.price),
          currency: e.currency,
          duration: e.duration,
          location: e.location,
          region: e.region,
          schedule: e.schedule,
          contact: e.contact,
          image: e.image,
          tags: JSON.stringify(e.tags ?? []),
          includes: JSON.stringify(e.includes ?? []),
        });
      },
      update: async (id: string, e: Partial<Experience>) => {
        const numId = parseInt(id.replace("exp-", ""));
        if (isNaN(numId)) return;
        await updateMut.mutateAsync({
          id: numId,
          data: {
            title: e.title,
            category: e.category,
            description: e.description,
            price: e.price !== undefined ? String(e.price) : undefined,
            duration: e.duration,
            location: e.location,
            region: e.region,
            schedule: e.schedule,
            contact: e.contact,
            image: e.image,
          },
        });
      },
      remove: async (id: string) => {
        const numId = parseInt(id.replace("exp-", ""));
        if (isNaN(numId)) return;
        await deleteMut.mutateAsync({ id: numId });
      },
    };
  }, []);

  return (
    <AdminContext.Provider value={{ isAdmin, login, logout, useDestinations, useWifi, useExperiences }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within AdminProvider");
  return ctx;
}

"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { seedData } from "@/data/seed";
import { deleteAllVehicleImages, getVehicleImage, saveVehicleImage } from "@/lib/image-db";
import type { Account, Booking, DemoData, DemoSession, Driver, Payment, Pricing, Vehicle } from "@/types";

const DATA_KEY = "zz-taxi-demo-v2";
const SESSION_KEY = "zz-taxi-session-v2";
type StoreValue = {
  data: DemoData; session: DemoSession | null; ready: boolean;
  signIn(email: string, password: string, remember?: boolean): DemoSession | null; signOut(): void;
  register(account: Account): void; signInRegistered(email: string, password: string): DemoSession | null;
  completeRegistration(account: Account): void;
  addBooking(booking: Booking, payment: Payment): void; updateBooking(id: string, updates: Partial<Booking>): void;
  updateVehicle(vehicle: Vehicle): void; addVehicle(vehicle: Vehicle): void; deleteVehicle(id: string): void;
  updatePricing(pricing: Pricing): void; addDriver(driver: Driver): void; updateDriver(id: string, updates: Partial<Driver>): void;
  updateProfile(account: Account): void; reset(): Promise<void>;
};
const Context = createContext<StoreValue | null>(null);
const copySeed = (): DemoData => structuredClone(seedData);

export function DemoStoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<DemoData>(copySeed);
  const [session, setSession] = useState<DemoSession | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(DATA_KEY);
      const stored = raw ? JSON.parse(raw) as DemoData : copySeed();
      const account = sessionStorage.getItem(SESSION_KEY) ?? localStorage.getItem(SESSION_KEY);
      Promise.all(stored.vehicles.map(async (vehicle) => {
        if (vehicle.image.startsWith("idb:")) return { ...vehicle, image: await getVehicleImage(vehicle.id).then((img) => img ?? "") };
        return vehicle;
      })).then((vehicles) => { setSession(account ? JSON.parse(account) as DemoSession : null); setData({ ...copySeed(), ...stored, vehicles }); setReady(true); });
    } catch { queueMicrotask(() => { setData(copySeed()); setReady(true); }); }
  }, []);

  useEffect(() => {
    if (!ready) return;
    const stored: DemoData = { ...data, vehicles: data.vehicles.map((vehicle) => {
      if (vehicle.image.startsWith("data:image/")) { void saveVehicleImage(vehicle.id, vehicle.image); return { ...vehicle, image: `idb:${vehicle.id}` }; }
      return vehicle;
    }) };
    localStorage.setItem(DATA_KEY, JSON.stringify(stored));
  }, [data, ready]);

  const signIn = useCallback((email: string, password: string, remember = false) => {
    const user = data.customers.find((item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password && item.verified);
    const admin = data.admins.find((item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password);
    const account = user ? { ...user, role: "customer" as const } : admin ? { ...admin, role: "admin" as const } : null;
    if (account) { setSession(account); const serialized = JSON.stringify(account); if (remember) { localStorage.setItem(SESSION_KEY, serialized); sessionStorage.removeItem(SESSION_KEY); } else { sessionStorage.setItem(SESSION_KEY, serialized); localStorage.removeItem(SESSION_KEY); } }
    return account;
  }, [data]);

  const signOut = useCallback(() => { setSession(null); sessionStorage.removeItem(SESSION_KEY); localStorage.removeItem(SESSION_KEY); }, []);
  const register = useCallback((account: Account) => setData((old) => ({ ...old, customers: [...old.customers, account] })), []);
  const signInRegistered = signIn;
  const completeRegistration = useCallback((account: Account) => { const verified = { ...account, verified: true }; const next = { ...verified, role: "customer" as const }; setData((old) => ({ ...old, customers: [...old.customers, verified] })); setSession(next); sessionStorage.setItem(SESSION_KEY, JSON.stringify(next)); }, []);
  const addBooking = useCallback((booking: Booking, payment: Payment) => setData((old) => ({ ...old, bookings: [...old.bookings, booking], payments: [...old.payments, payment], drivers: booking.driverId ? old.drivers.map((driver) => driver.id === booking.driverId ? { ...driver, status: "Assigned" as const } : driver) : old.drivers })), []);
  const updateBooking = useCallback((id: string, updates: Partial<Booking>) => setData((old) => ({ ...old, bookings: old.bookings.map((booking) => booking.id === id ? { ...booking, ...updates } : booking) })), []);
  const updateVehicle = useCallback((vehicle: Vehicle) => setData((old) => ({ ...old, vehicles: old.vehicles.map((item) => item.id === vehicle.id ? vehicle : item) })), []);
  const addVehicle = useCallback((vehicle: Vehicle) => setData((old) => ({ ...old, vehicles: [...old.vehicles, vehicle] })), []);
  const deleteVehicle = useCallback((id: string) => setData((old) => ({ ...old, vehicles: old.vehicles.filter((vehicle) => vehicle.id !== id) })), []);
  const updatePricing = useCallback((pricing: Pricing) => setData((old) => ({ ...old, pricing })), []);
  const addDriver = useCallback((driver: Driver) => setData((old) => ({ ...old, drivers: [...old.drivers, driver] })), []);
  const updateDriver = useCallback((id: string, updates: Partial<Driver>) => setData((old) => ({ ...old, drivers: old.drivers.map((driver) => driver.id === id ? { ...driver, ...updates } : driver) })), []);
  const updateProfile = useCallback((account: Account) => {
    setData((old) => ({ ...old, customers: old.customers.map((item) => item.id === account.id ? { ...item, ...account } : item) }));
    setSession((old) => { if (!old || old.id !== account.id) return old; const next = { ...old, ...account }; const serialized = JSON.stringify(next); if (localStorage.getItem(SESSION_KEY)) localStorage.setItem(SESSION_KEY, serialized); else sessionStorage.setItem(SESSION_KEY, serialized); return next; });
  }, []);
  const reset = useCallback(async () => { localStorage.removeItem(DATA_KEY); localStorage.removeItem(SESSION_KEY); sessionStorage.removeItem(SESSION_KEY); await deleteAllVehicleImages().catch(() => undefined); setData(copySeed()); setSession(null); }, []);
  const value = useMemo(() => ({ data, session, ready, signIn, signOut, register, signInRegistered, completeRegistration, addBooking, updateBooking, updateVehicle, addVehicle, deleteVehicle, updatePricing, addDriver, updateDriver, updateProfile, reset }), [data, session, ready, signIn, signOut, register, signInRegistered, completeRegistration, addBooking, updateBooking, updateVehicle, addVehicle, deleteVehicle, updatePricing, addDriver, updateDriver, updateProfile, reset]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useDemoStore(): StoreValue { const value = useContext(Context); if (!value) throw new Error("useDemoStore must be used inside DemoStoreProvider"); return value; }

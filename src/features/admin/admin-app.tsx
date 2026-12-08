"use client";

import Link from "next/link";
import { DashboardFrame } from "@/components/dashboard-frame";
import { Notice } from "@/components/ui";
import { useDemoStore } from "@/lib/demo-store";
import { AdminOverview } from "@/features/admin/overview";
import { AdminBookings } from "@/features/admin/bookings";
import { FleetManagement } from "@/features/admin/fleet-management";
import { PricingManagement } from "@/features/admin/pricing-management";
import { DriversManagement } from "@/features/admin/drivers-management";
import { CustomersManagement } from "@/features/admin/customers-management";
import { PaymentsManagement } from "@/features/admin/payments-management";
import { Analytics } from "@/features/admin/analytics";
import { AdminSettings } from "@/features/admin/settings";

const sections = ["overview", "bookings", "fleet", "pricing", "drivers", "customers", "payments", "analytics", "settings"];
export default function AdminApp({ section }: { section: string }) {
  const { session } = useDemoStore();
  if (!session || session.role !== "admin") return <section className="auth-wrap"><div className="container"><div className="form-card"><div className="kicker">ZZ administration</div><h1>Sign in to continue.</h1><p>This area is for the administrator of this demonstration.</p><Notice>Demo administrator: <b>admin@zztaxiservice.demo</b> / <b>Admin123!</b></Notice><Link className="btn" href="/sign-in">Sign in to admin</Link></div></div></section>;
  if (!sections.includes(section)) return <DashboardFrame role="admin"><h2>Section not found</h2><Link href="/admin">Return to overview</Link></DashboardFrame>;
  return <DashboardFrame role="admin">{section === "overview" ? <AdminOverview /> : section === "bookings" ? <AdminBookings /> : section === "fleet" ? <FleetManagement /> : section === "pricing" ? <PricingManagement /> : section === "drivers" ? <DriversManagement /> : section === "customers" ? <CustomersManagement /> : section === "payments" ? <PaymentsManagement /> : section === "analytics" ? <Analytics /> : <AdminSettings />}</DashboardFrame>;
}

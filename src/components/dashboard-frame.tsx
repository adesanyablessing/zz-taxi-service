"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { CalendarDays, CarFront, ChartNoAxesCombined, CreditCard, LayoutDashboard, LogOut, Settings, Users, UserRound, WalletCards } from "lucide-react";
import { useDemoStore } from "@/lib/demo-store";

const customerLinks = [["Overview", "/account", LayoutDashboard], ["New booking", "/book", CarFront], ["My journeys", "/account/bookings", CalendarDays], ["Payments", "/account/payments", CreditCard], ["My profile", "/account/profile", UserRound]] as const;
const adminLinks = [["Overview", "/admin", LayoutDashboard], ["Bookings", "/admin/bookings", CalendarDays], ["Fleet management", "/admin/fleet", CarFront], ["Pricing", "/admin/pricing", WalletCards], ["Drivers", "/admin/drivers", Users], ["Customers", "/admin/customers", UserRound], ["Payments", "/admin/payments", CreditCard], ["Analytics", "/admin/analytics", ChartNoAxesCombined], ["Settings", "/admin/settings", Settings]] as const;

export function DashboardFrame({ role, children }: { role: "customer" | "admin"; children: React.ReactNode }) {
  const path = usePathname(); const router = useRouter(); const { session, signOut } = useDemoStore(); const links = role === "admin" ? adminLinks : customerLinks;
  const label = role === "admin" ? "ZZ administration" : "Your account";
  return <div className="dashboard-wrap"><div className="container dashboard-layout"><aside className="dashboard-sidebar"><h2>{label}</h2><nav className="side-nav" aria-label={`${label} navigation`}>{links.map(([name, href, Icon]) => <Link key={href} href={href} aria-current={path === href ? "page" : undefined}><Icon size={16} aria-hidden="true" />{name}</Link>)}<button className="btn btn--quiet btn--small" style={{ justifyContent: "flex-start" }} onClick={() => { signOut(); router.replace("/"); }}><LogOut size={16} aria-hidden="true" />Sign out</button></nav></aside><div className="dashboard-main"><div className="dashboard-heading"><div><div className="kicker">{role === "admin" ? "Business management" : "Your travel space"}</div><h1>Welcome back, {session?.firstName ?? (role === "admin" ? "Admin" : "traveller")}.</h1><p>{role === "admin" ? "Here’s what’s happening with ZZ Taxi Service today." : "Your next journey is just a few steps away. Where would you like to go?"}</p></div><div className="row" style={{ fontSize: 12, color: "var(--slate)" }}><CalendarDays size={15} aria-hidden="true" />{new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", weekday: "short", day: "2-digit", month: "short", year: "numeric" }).format(new Date())}</div></div>{children}</div></div></div>;
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useDemoStore } from "@/lib/demo-store";

const links = [["HOME", "/"], ["ABOUT US", "/about"], ["SERVICES", "/services"], ["OUR FLEET", "/fleet"], ["JOURNEYS", "/journeys"], ["LOCATIONS", "/locations"], ["CONTACT", "/contact"]];

export function SiteHeader() {
  const pathname = usePathname(); const { session, signOut } = useDemoStore(); const [open, setOpen] = useState(false);
  const accountHref = session?.role === "admin" ? "/admin" : "/account";
  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  return <header className="site-header"><div className="container site-nav">
    <Link className="brand" href="/" aria-label="ZZ Taxi Service home"><span className="brand-mark" aria-hidden="true">ZZ</span><span>ZZ Taxi Service</span></Link>
    <nav className="nav-links" aria-label="Main navigation">{links.map(([label, href]) => <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined}>{label}</Link>)}</nav>
    <div className="nav-actions"><Link className="btn btn--secondary btn--small" href={session ? accountHref : "/sign-in"}>{session ? "MY ACCOUNT" : "SIGN IN"}</Link><Link className="btn btn--small" href="/book">BOOK YOUR RIDE</Link>{session && <button className="btn btn--quiet btn--small" onClick={signOut}>SIGN OUT</button>}<button className="icon-btn mobile-toggle" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>{open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}</button></div>
    <AnimatePresence>{open && <motion.nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation" initial={{ opacity: 0, y: -7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -7 }} transition={{ duration: .16 }}>{links.map(([label, href]) => <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}<Link href={session ? accountHref : "/sign-in"} onClick={() => setOpen(false)}>{session ? "MY ACCOUNT" : "SIGN IN"}</Link><Link className="btn" href="/book" onClick={() => setOpen(false)}>BOOK YOUR RIDE</Link>{session && <button className="mobile-nav-signout" type="button" onClick={() => { signOut(); setOpen(false); }}>SIGN OUT</button>}</motion.nav>}</AnimatePresence>
  </div></header>;
}

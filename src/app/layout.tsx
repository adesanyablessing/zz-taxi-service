import type { Metadata } from "next";
import { DemoStoreProvider } from "@/lib/demo-store";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ToastViewport } from "@/components/toast-viewport";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "ZZ Taxi Service — Your Journey. Elevated.", template: "%s · ZZ Taxi Service" },
  description: "Premium electric chauffeur journeys, thoughtfully made. A UK-wide booking demonstration.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-GB"><body><DemoStoreProvider><a className="skip-link" href="#main-content">Skip to main content</a><div className="demo-ribbon">A demonstration experience · No real bookings or payments</div><SiteHeader /><main id="main-content" tabIndex={-1}>{children}</main><SiteFooter /><ToastViewport /></DemoStoreProvider></body></html>;
}

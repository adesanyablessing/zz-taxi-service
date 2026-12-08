import Link from "next/link";
import { ArrowRight, Clock3, Route } from "lucide-react";
import { popularRoutes } from "@/data/seed";
import { formatGBP } from "@/lib/pricing";

export function RouteList({ limit = popularRoutes.length }: { limit?: number }) {
  return <div className="route-list">{popularRoutes.slice(0, limit).map((route) => {
    const indicative = 2500 + route.miles * 220;
    return <div className="route-row" key={`${route.from}-${route.to}`}><div><div className="route-row-main">{route.from} <span style={{ color: "var(--cobalt)" }}>→</span> {route.to}</div><div className="route-meta"><Route size={13} style={{ display: "inline", verticalAlign: "-2px" }} aria-hidden="true" /> ~{route.miles} mi　<Clock3 size={13} style={{ display: "inline", verticalAlign: "-2px" }} aria-hidden="true" /> ~{Math.floor(route.minutes / 60)}h {route.minutes % 60}m · estimate</div></div><div className="route-side"><span className="price">{formatGBP(indicative)}<small> demo</small></span><Link className="btn btn--secondary btn--small" href={`/book?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}`} aria-label={`Book demonstration route ${route.from} to ${route.to}`}>Plan <ArrowRight size={14} aria-hidden="true" /></Link></div></div>;
  })}</div>;
}

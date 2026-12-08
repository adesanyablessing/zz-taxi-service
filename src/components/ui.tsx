import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight, Luggage, Users } from "lucide-react";
import type { Vehicle } from "@/types";
import { formatGBP } from "@/lib/pricing";

const fallbackVehicleImage = "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1100&q=85";

export function Brand({ light = false }: { light?: boolean }) { return <Link className={`brand${light ? " brand--light" : ""}`} href="/"><span className="brand-mark" aria-hidden="true">ZZ</span><span>ZZ Taxi Service</span></Link>; }
export function SectionTitle({ eyebrow, title, description, centered = false }: { eyebrow?: string; title: string; description?: string; centered?: boolean }) { return <div className={`section-head${centered ? " section-head--center" : ""}`}>{eyebrow && <div className="kicker">{eyebrow}</div>}<h2>{title}</h2>{description && <p>{description}</p>}</div>; }
export function VehicleCard({ vehicle, compact = false }: { vehicle: Vehicle; compact?: boolean }) { return <article className="card card--interactive vehicle-card"><Link href={`/fleet/${vehicle.slug}`} aria-label={`View details for ${vehicle.name}`}><Image className="vehicle-photo" src={vehicle.image || fallbackVehicleImage} alt={`${vehicle.name}, ${vehicle.category}`} width={900} height={540} unoptimized /></Link><div className="vehicle-card-content"><div className="kicker">{vehicle.category}</div><h3>{vehicle.name}</h3><div className="meta"><span><Users size={15} aria-hidden="true" />{vehicle.passengers} passengers</span><span><Luggage size={15} aria-hidden="true" />{vehicle.luggage} bags</span></div>{!compact && <div className="meta" style={{ marginTop: 13 }}>{vehicle.features.slice(0, 2).map((feature) => <span className="pill" key={feature}>{feature}</span>)}</div>}<div className="route-row" style={{ marginTop: 14 }}><span className="price">{formatGBP(vehicle.ratePence)} <small>/ estimated mile</small></span><Link aria-label={`Book ${vehicle.name}`} className="btn btn--small" href={`/book?vehicle=${vehicle.id}`}>Choose <ArrowRight size={15} aria-hidden="true" /></Link></div></div></article>; }
export function IconTile({ icon, children }: { icon: ReactNode; children?: ReactNode }) { return <div className="card-icon" aria-hidden="true">{icon}{children}</div>; }
export function PageHero({ title, description, crumb }: { title: string; description: string; crumb?: string }) { return <section className="page-hero"><div className="container"><div className="breadcrumbs"><Link href="/">Home</Link>{crumb ? ` / ${crumb}` : ""}</div><div className="kicker">ZZ Taxi Service</div><h1>{title}</h1><p>{description}</p></div></section>; }
export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) { return <div className="empty-state"><h3>{title}</h3><p>{description}</p>{action}</div>; }
export function Notice({ children, tone = "info" }: { children: ReactNode; tone?: "info" | "success" | "error" }) { return <div className={`notice${tone === "info" ? "" : ` notice--${tone}`}`} role={tone === "error" ? "alert" : undefined}>{children}</div>; }

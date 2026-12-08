"use client";

import { useDemoStore } from "@/lib/demo-store";
import { formatGBP } from "@/lib/pricing";
import { AnalyticsCharts } from "@/features/admin/charts";

export function Analytics() {
  const { data } = useDemoStore(); const paid = data.payments.filter((payment) => payment.status === "Paid").reduce((total, payment) => total + payment.amountPence, 0); const completed = data.bookings.filter((booking) => booking.status === "Completed").length; const cancelled = data.bookings.filter((booking) => booking.status === "Cancelled").length; const conversion = data.bookings.length ? Math.round(data.bookings.filter((booking) => booking.status === "Confirmed" || booking.status === "Completed").length / data.bookings.length * 100) : 0;
  const paidCount = data.payments.filter((payment) => payment.status === "Paid").length; const averagePaid = paidCount ? Math.round(paid / paidCount) : 0;
  return <><div className="kicker">Demonstration performance</div><h2>Analytics</h2><p>Every metric below is calculated from the local sample records.</p><div className="stat-grid"><Metric label="Recorded revenue" value={formatGBP(paid)} /><Metric label="Total bookings" value={String(data.bookings.length)} /><Metric label="Completed journeys" value={String(completed)} /><Metric label="Cancelled journeys" value={String(cancelled)} /><Metric label="Conversion · sample metric" value={`${conversion}%`} /><Metric label="Average paid demo fare" value={formatGBP(averagePaid)} /></div><AnalyticsCharts /></>;
}
function Metric({ label, value }: { label: string; value: string }) { return <div className="stat-card"><span>{label}</span><strong>{value}</strong></div>; }

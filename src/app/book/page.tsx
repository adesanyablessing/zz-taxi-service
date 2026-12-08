import { BookingWizard } from "@/features/booking/booking-wizard";

export default async function BookPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams;
  return <><div className="page-hero"><div className="container"><div className="breadcrumbs">Home / Booking</div><div className="kicker">Plan your journey</div><h1>Book with a little more ease.</h1><p>A few thoughtful details, then you’re on your way. Fares and payments in this demonstration are simulated.</p></div></div><BookingWizard initial={{ from: typeof query.from === "string" ? query.from : "", to: typeof query.to === "string" ? query.to : "", date: typeof query.date === "string" ? query.date : "", time: typeof query.time === "string" ? query.time : "", vehicleId: typeof query.vehicle === "string" ? query.vehicle : undefined }} /></>;
}

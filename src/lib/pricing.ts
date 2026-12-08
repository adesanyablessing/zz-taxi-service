import type { ItineraryLocation, Pricing, Vehicle } from "@/types";

export interface FareBreakdown { miles: number; basePence: number; distancePence: number; airportPence: number; stopPence: number; discountPence: number; totalPence: number; fixedRoute: boolean }

export function calculateFare(input: { from: string; to: string; stops?: number; itinerary?: ItineraryLocation[]; returnJourney?: boolean; vehicle: Vehicle; pricing: Pricing }): FareBreakdown {
  const { from, to, stops = 0, itinerary, returnJourney = false, vehicle, pricing } = input;
  const normalise = (location: string) => location.toLowerCase().replace(/heathrow airport terminal [2-5]/, "heathrow airport").trim();
  const routeFor = (start: string, end: string) => {
    const pickup = normalise(start); const destination = normalise(end);
    return pricing.fixedRoutes.find((item) => item.from.toLowerCase() === pickup && item.to.toLowerCase() === destination)
      ?? pricing.fixedRoutes.find((item) => item.from.toLowerCase() === destination && item.to.toLowerCase() === pickup);
  };
  const points = itinerary?.length ? itinerary.slice().sort((a, b) => a.sequence - b.sequence).map((item) => item.name) : [from, to];
  const directRoute = points.length === 2 ? routeFor(points[0], points[1]) : undefined;
  const fixedPrice = directRoute?.prices[vehicle.id];
  const segmentRoutes = points.slice(1).map((end, index) => {
    const start = points[index]; const route = routeFor(start, end);
    const miles = route?.miles ?? (start.toLowerCase().includes("heathrow") || end.toLowerCase().includes("heathrow") ? 34 : /manchester/i.test(`${start} ${end}`) ? 210 : 55);
    return { miles, airport: /airport/i.test(`${start} ${end}`) };
  });
  const sample = { miles: segmentRoutes.reduce((sum, segment) => sum + segment.miles, 0) || 55 };
  const legs = returnJourney ? 2 : 1;
  const airportSegments = segmentRoutes.filter((segment) => segment.airport).length;
  const airportPerLeg = airportSegments * pricing.airportPence;
  const intermediateStops = itinerary?.length ? Math.max(0, itinerary.length - 2) : stops;
  const stopPence = pricing.stopPence * intermediateStops;
  const basePence = fixedPrice ? 0 : pricing.basePence * legs;
  const distancePence = fixedPrice ? fixedPrice * legs : sample.miles * vehicle.ratePence * legs;
  const airportPence = fixedPrice ? 0 : airportPerLeg * legs;
  const oneWayMinimum = vehicle.minimumFarePence ?? pricing.minimumPence;
  const beforeDiscount = fixedPrice ? fixedPrice * legs : Math.max(oneWayMinimum * legs, basePence + distancePence + airportPence + stopPence);
  const discountPence = returnJourney ? Math.round(beforeDiscount * pricing.returnDiscountPercent / 100) : 0;
  return { miles: sample.miles, basePence, distancePence, airportPence: fixedPrice ? 0 : airportPence, stopPence: fixedPrice ? 0 : stopPence, discountPence, totalPence: Math.max(0, beforeDiscount - discountPence), fixedRoute: Boolean(fixedPrice) };
}

export function formatGBP(pence: number): string { return new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(pence / 100); }
export function formatUKDate(iso: string): string { if (!iso) return ""; return new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Europe/London" }).format(new Date(`${iso}T12:00:00`)); }

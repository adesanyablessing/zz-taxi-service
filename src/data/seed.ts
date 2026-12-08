import type { DemoData } from "@/types";

export const seedData: DemoData = {
  customers: [{ id: "cust-james", firstName: "James", lastName: "Morgan", email: "customer@zztaxiservice.demo", phone: "+44 7700 900123", password: "Demo123!", verified: true }],
  admins: [{ id: "admin-demo", firstName: "Admin", lastName: "User", email: "admin@zztaxiservice.demo", phone: "+44 7700 900000", password: "Admin123!", verified: true }],
  vehicles: [
    { id: "model-3", name: "Tesla Model 3", slug: "tesla-model-3", category: "Executive saloon", description: "A refined electric saloon for seamless city trips and longer journeys.", passengers: 3, luggage: 2, features: ["Quiet electric drive", "Panoramic glass roof", "Complimentary Wi-Fi"], ratePence: 220, available: true, image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1100&q=85" },
    { id: "model-y", name: "Tesla Model Y", slug: "tesla-model-y", category: "Executive SUV", description: "Room to stretch out, with a beautifully calm ride for every passenger.", passengers: 4, luggage: 3, features: ["Spacious cabin", "Panoramic glass roof", "Extra luggage space"], ratePence: 250, available: true, image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1100&q=85" },
    { id: "model-s", name: "Tesla Model S", slug: "tesla-model-s", category: "Luxury saloon", description: "An elevated executive experience with a generous, quiet cabin.", passengers: 3, luggage: 2, features: ["Premium interior", "Rear seat comfort", "Long-range comfort"], ratePence: 280, available: true, image: "https://images.unsplash.com/photo-1536700503339-1e4b06520771?auto=format&fit=crop&w=1100&q=85" },
    { id: "model-x", name: "Tesla Model X", slug: "tesla-model-x", category: "Luxury SUV", description: "A spacious electric SUV made for group travel and special occasions.", passengers: 5, luggage: 4, features: ["Room for five", "Flexible luggage space", "Panoramic views"], ratePence: 320, available: true, image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1100&q=85" },
  ],
  drivers: [
    { id: "driver-alex", name: "Alex Morgan", phone: "+44 7700 900111", status: "Available" },
    { id: "driver-taylor", name: "Taylor James", phone: "+44 7700 900222", status: "Available" },
    { id: "driver-sam", name: "Sam Patel", phone: "+44 7700 900333", status: "On a journey" },
  ],
  bookings: [
    { id: "booking-demo-1", reference: "ZZDEMO01", from: "Heathrow Airport Terminal 5", to: "Mayfair", stops: [], date: "2026-12-06", time: "09:30", type: "One-way", passengers: 2, luggage: 2, flight: "BA 283", vehicleId: "model-y", customer: { id: "cust-james", firstName: "James", lastName: "Morgan", email: "customer@zztaxiservice.demo", phone: "+44 7700 900123" }, driverId: "driver-alex", status: "Confirmed", paymentStatus: "Paid", totalPence: 8150, createdAt: "2026-12-01T11:30:00.000Z" },
    { id: "booking-demo-2", reference: "ZZDEMO02", from: "London", to: "Oxford", stops: [], date: "2026-12-02", time: "08:15", type: "One-way", passengers: 1, luggage: 1, vehicleId: "model-s", customer: { id: "cust-james", firstName: "James", lastName: "Morgan", email: "customer@zztaxiservice.demo", phone: "+44 7700 900123" }, driverId: "driver-sam", status: "Completed", paymentStatus: "Paid", totalPence: 20250, createdAt: "2026-11-30T09:00:00.000Z" },
    { id: "booking-demo-3", reference: "ZZDEMO03", from: "London City Airport", to: "Westminster", stops: ["Canary Wharf"], date: "2026-12-09", time: "17:45", type: "Return", returnDate: "2026-12-09", returnTime: "21:00", passengers: 3, luggage: 2, vehicleId: "model-3", customer: { id: "cust-james", firstName: "James", lastName: "Morgan", email: "customer@zztaxiservice.demo", phone: "+44 7700 900123" }, status: "Pending Payment", paymentStatus: "Pending", totalPence: 11115, createdAt: "2026-12-03T13:20:00.000Z" },
  ],
  payments: [
    { id: "payment-demo-1", reference: "PAYDEMO01", bookingReference: "ZZDEMO01", customerEmail: "customer@zztaxiservice.demo", customerName: "James Morgan", amountPence: 8150, date: "06/12/2026", status: "Paid" },
    { id: "payment-demo-2", reference: "PAYDEMO02", bookingReference: "ZZDEMO02", customerEmail: "customer@zztaxiservice.demo", customerName: "James Morgan", amountPence: 20250, date: "02/12/2026", status: "Paid" },
    { id: "payment-demo-3", reference: "PAYDEMO03", bookingReference: "ZZDEMO03", customerEmail: "customer@zztaxiservice.demo", customerName: "James Morgan", amountPence: 11115, date: "—", status: "Pending" },
  ],
  pricing: {
    basePence: 800, minimumPence: 2500, airportPence: 800, stopPence: 500, returnDiscountPercent: 5,
    fixedRoutes: [
      { from: "Heathrow Airport", to: "Mayfair", miles: 16, prices: {} },
      { from: "Heathrow Airport", to: "Canary Wharf", miles: 23, prices: {} },
      { from: "London City Airport", to: "Westminster", miles: 9, prices: {} },
      { from: "King's Cross", to: "Heathrow Airport", miles: 18, prices: {} },
      { from: "London", to: "Birmingham", miles: 120, prices: {} },
      { from: "London", to: "Oxford", miles: 57, prices: {} },
    ],
  },
};

export const pickupLocations = ["Heathrow Airport", "Heathrow Airport Terminal 2", "Heathrow Airport Terminal 3", "Heathrow Airport Terminal 4", "Heathrow Airport Terminal 5", "London City Airport", "Canary Wharf", "Westminster", "Mayfair", "Soho", "Covent Garden", "King's Cross", "St Pancras International", "Paddington Station", "Victoria Station", "London Bridge", "Kensington", "Chelsea", "Knightsbridge", "Oxford Circus", "Liverpool Street", "Greenwich", "Stratford"];
export const ukDestinations = ["London", "Birmingham", "Manchester", "Liverpool", "Leeds", "Sheffield", "Bristol", "Oxford", "Cambridge", "Nottingham", "Leicester", "Coventry", "Newcastle", "York", "Brighton", "Southampton", "Portsmouth", "Reading", "Windsor", "Bath", "Canterbury", "Bournemouth", "Exeter", "Plymouth", "Norwich", "Derby", "Milton Keynes", "Stoke-on-Trent", "Blackpool", "Chester", "Edinburgh", "Glasgow", "Aberdeen", "Dundee", "Inverness", "Stirling", "Perth", "Cardiff", "Swansea", "Newport", "Wrexham", "Llandudno", "Belfast", "Derry/Londonderry", "Lisburn", "Newry"];

export const services = [
  { title: "Airport transfers", slug: "airport-transfers", description: "A calm, considered start or finish to your flight, with room for your luggage.", icon: "Plane" },
  { title: "Corporate travel", slug: "corporate-travel", description: "Reliable executive journeys that make business travel feel effortless.", icon: "BriefcaseBusiness" },
  { title: "Executive chauffeur", slug: "executive-chauffeur", description: "Private, polished travel for meetings, celebrations and everything in between.", icon: "Sparkles" },
  { title: "Event transportation", slug: "event-transportation", description: "Thoughtful transport for events, venues and special occasions.", icon: "Ticket" },
  { title: "Long-distance journeys", slug: "long-distance", description: "Settle in and enjoy a quiet electric ride between cities across the UK.", icon: "Route" },
  { title: "Hourly chauffeur hire", slug: "hourly-hire", description: "Your chauffeur and vehicle, ready when your schedule needs flexibility.", icon: "Clock3" },
  { title: "Private transfers", slug: "private-transfers", description: "Move across town in comfort, with your time at the centre.", icon: "MapPin" },
  { title: "Sightseeing and private tours", slug: "sightseeing-tours", description: "See more of the places you love with a private itinerary.", icon: "Compass" },
];

export const popularRoutes = [
  { from: "Heathrow Airport", to: "Mayfair", miles: 16, minutes: 50 }, { from: "Heathrow Airport", to: "Canary Wharf", miles: 23, minutes: 65 },
  { from: "London City Airport", to: "Westminster", miles: 9, minutes: 35 }, { from: "King's Cross", to: "Heathrow Airport", miles: 18, minutes: 55 },
  { from: "Paddington", to: "Canary Wharf", miles: 8, minutes: 35 }, { from: "Chelsea", to: "London City Airport", miles: 13, minutes: 45 },
  { from: "London", to: "Birmingham", miles: 120, minutes: 150 }, { from: "London", to: "Oxford", miles: 57, minutes: 90 },
  { from: "London", to: "Manchester", miles: 209, minutes: 240 }, { from: "London", to: "Cambridge", miles: 63, minutes: 100 },
];

export const faqs = [
  ["How do I book?", "Choose your pickup, destination, date and time, then select a vehicle and confirm your demonstration booking."],
  ["Can I book without an account?", "Yes. Guest checkout is available. Keep your booking reference and email to look up your demo booking."],
  ["Which vehicles are available?", "The demonstration fleet starts with four electric vehicle examples. Names and photos can be changed in fleet management. ZZ Taxi Service is not affiliated with Tesla."],
  ["How is my fare calculated?", "The demonstration fare uses a base fare, estimated route distance, vehicle rate and applicable sample surcharges."],
  ["Can I add multiple stops?", "Yes. Add intermediate stops to your journey and the sample fare will update."],
  ["Do you offer airport transfers?", "Airport transfers are represented in this service demonstration."],
  ["Can I book a return journey?", "Yes. Choose return and add the return date and time."],
  ["Can I travel outside London?", "The destination list includes cities across England, Scotland, Wales and Northern Ireland."],
  ["How do I pay?", "Checkout is simulated. No real card details or payments are collected."],
  ["Can I cancel my booking?", "Booking status changes are represented in the demo account and admin tools."],
  ["How do I view my reservations?", "Sign in to the customer demo account, or use guest booking lookup with your reference and email."],
];

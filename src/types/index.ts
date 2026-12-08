export type Role = "customer" | "admin";
export type BookingStatus = "Pending Payment" | "Confirmed" | "Driver Assignment Pending" | "Driver Assigned" | "Driver En Route" | "Arrived" | "In Progress" | "Completed" | "Cancelled" | "Payment Failed" | "Refunded";
export interface Account { id: string; firstName: string; lastName: string; email: string; phone: string; password?: string; verified?: boolean; role?: Role }
export interface Vehicle { id: string; name: string; slug: string; category: string; description: string; passengers: number; luggage: number; features: string[]; ratePence: number; minimumFarePence?: number; available: boolean; image: string }
export interface Driver { id: string; name: string; phone: string; status: "Available" | "Unavailable" | "Assigned" | "On a journey" }
export interface ItineraryLocation { id: string; name: string; address?: string; region?: string; type: "Pickup" | "Stop" | "Destination"; sequence: number }
export interface Pricing { basePence: number; minimumPence: number; airportPence: number; stopPence: number; returnDiscountPercent: number; fixedRoutes: { from: string; to: string; miles: number; prices: Record<string, number> }[] }
export interface Booking { id: string; reference: string; from: string; to: string; stops: string[]; itinerary?: ItineraryLocation[]; date: string; time: string; returnDate?: string; returnTime?: string; type: "One-way" | "Return"; passengers: number; luggage: number; flight?: string; notes?: string; vehicleId: string; customer: Pick<Account,"id"|"firstName"|"lastName"|"email"|"phone">; driverId?: string; status: BookingStatus; paymentStatus: "Paid" | "Pending" | "Failed" | "Refunded"; totalPence: number; createdAt: string }
export interface Payment { id: string; reference: string; bookingReference: string; customerEmail: string; customerName: string; amountPence: number; date: string; status: "Paid" | "Pending" | "Failed" | "Refunded" }
export interface DemoData { customers: Account[]; admins: Account[]; vehicles: Vehicle[]; drivers: Driver[]; bookings: Booking[]; payments: Payment[]; pricing: Pricing }
export interface DemoSession extends Account { role: Role }

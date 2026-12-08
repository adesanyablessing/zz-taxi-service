"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useDemoStore } from "@/lib/demo-store";
import { formatGBP } from "@/lib/pricing";

export function CustomersManagement() {
  const { data } = useDemoStore(); const [query, setQuery] = useState("");
  const customers = useMemo(() => data.customers.filter((customer) => [customer.firstName, customer.lastName, customer.email, customer.phone].join(" ").toLowerCase().includes(query.toLowerCase())), [data.customers, query]);
  return <><div className="between"><div><div className="kicker">Customer records</div><h2>Customers</h2><p>Accounts created in the local demonstration.</p></div></div><div className="field" style={{ maxWidth: 380, marginBottom: 15, position: "relative" }}><label htmlFor="customer-search">Search customers</label><Search size={15} style={{ position: "absolute", left: 10, top: 37, color: "var(--slate)" }} aria-hidden="true" /><input id="customer-search" className="input" style={{ paddingLeft: 34 }} placeholder="Name, email or phone" value={query} onChange={(event) => setQuery(event.target.value)} /></div>{customers.length ? <div className="table-wrap"><table className="data-table"><thead><tr><th>Customer</th><th>Email</th><th>Phone</th><th>Bookings</th><th>Paid demo total</th><th>Verification</th></tr></thead><tbody>{customers.map((customer) => { const bookings = data.bookings.filter((booking) => booking.customer.email.toLowerCase() === customer.email.toLowerCase()); const total = data.payments.filter((payment) => payment.customerEmail.toLowerCase() === customer.email.toLowerCase() && payment.status === "Paid").reduce((sum, payment) => sum + payment.amountPence, 0); return <tr key={customer.id}><td>{customer.firstName} {customer.lastName}</td><td>{customer.email}</td><td>{customer.phone}</td><td>{bookings.length}</td><td>{formatGBP(total)}</td><td><span className={`status status--${customer.verified ? "confirmed" : "pending"}`}>{customer.verified ? "Verified" : "Pending"}</span></td></tr>; })}</tbody></table></div> : <div className="empty-state"><h3>No matching customers</h3><p>Clear the search or register a demo account.</p></div>}</>;
}

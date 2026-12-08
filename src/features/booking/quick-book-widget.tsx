"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { pickupLocations, ukDestinations } from "@/data/seed";
import { LocationCombobox } from "@/components/location-combobox";
import { UKDatePicker, UKTimePicker, londonClock, londonToday } from "@/components/date-time-picker";
import { showToast } from "@/lib/toast";

export function QuickBookWidget() {
  const router = useRouter(); const [from, setFrom] = useState(""); const [to, setTo] = useState(""); const [date, setDate] = useState(""); const [time, setTime] = useState("");
  const today = londonToday;
  return <form className="booking-panel" aria-label="Start booking your journey" onSubmit={(event) => { event.preventDefault(); if (!from.trim()) { showToast("Please enter your pickup location."); document.getElementById("quick-from")?.focus(); return; } if (!to.trim()) { showToast("Please select a destination."); document.getElementById("quick-to")?.focus(); return; } if (!date) { showToast("Please choose your journey date."); document.getElementById("quick-date")?.focus(); return; } if (date < today) { showToast("Choose today or a future journey date."); document.getElementById("quick-date")?.focus(); return; } if (!time) { showToast("Please select a pickup time."); document.getElementById("quick-time")?.focus(); return; } if (date === today && time < londonClock()) { showToast("Choose a pickup time later than the current London time."); document.getElementById("quick-time")?.focus(); return; } const query = new URLSearchParams({ from, to, date, time }); router.push(`/book?${query}`); }}>
    <div className="booking-panel-head"><h2>Start with your journey</h2><span className="tiny muted">UK routes · sample fares</span></div>
    <div className="booking-grid"><LocationCombobox id="quick-from" label="Pickup location" options={pickupLocations} value={from} onChange={setFrom} /><LocationCombobox id="quick-to" label="Destination" options={[...new Set([...pickupLocations, ...ukDestinations])]} value={to} onChange={setTo} /><UKDatePicker id="quick-date" label="Journey date" value={date} onChange={setDate} /><UKTimePicker id="quick-time" label="Pickup time" value={time} minTime={date === today ? londonClock() : undefined} onChange={setTime} /><button className="btn" type="submit">Get a quote <ArrowRight size={16} aria-hidden="true" /></button></div>
    <p className="tiny" style={{ margin: "10px 0 0" }}><MapPin size={13} style={{ display: "inline", verticalAlign: "-2px" }} aria-hidden="true" /> Estimate only. No live navigation data.</p>
  </form>;
}

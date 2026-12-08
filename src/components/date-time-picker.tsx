"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";
import { formatUKDate } from "@/lib/pricing";

export const londonToday = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
export function londonClock() { return new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date()); }
function monthStart(iso: string) { return iso ? new Date(`${iso.slice(0, 7)}-01T12:00:00`) : new Date(`${londonToday.slice(0, 7)}-01T12:00:00`); }
function isoDate(date: Date) { return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`; }

export function UKDatePicker({ id, label, value, min = londonToday, onChange, error }: { id: string; label: string; value: string; min?: string; onChange(value: string): void; error?: string }) {
  const root = useRef<HTMLDivElement>(null); const [open, setOpen] = useState(false); const [month, setMonth] = useState(() => monthStart(value));
  useEffect(() => { if (!open) return; function closeOutside(event: PointerEvent) { if (!root.current?.contains(event.target as Node)) setOpen(false); } function closeEscape(event: KeyboardEvent) { if (event.key === "Escape") { setOpen(false); document.getElementById(id)?.focus(); } } document.addEventListener("pointerdown", closeOutside); document.addEventListener("keydown", closeEscape); return () => { document.removeEventListener("pointerdown", closeOutside); document.removeEventListener("keydown", closeEscape); }; }, [id, open]);
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1, 12).getDay();
  const offset = (firstDay + 6) % 7;
  const days = Array.from({ length: 42 }, (_, index) => new Date(month.getFullYear(), month.getMonth(), index - offset + 1, 12));
  const monthName = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "Europe/London" }).format(month);
  function shiftMonth(amount: number) { setMonth((old) => new Date(old.getFullYear(), old.getMonth() + amount, 1, 12)); }
  return <div className="field date-picker-field" ref={root}><label id={`${id}-label`} htmlFor={id}>{label}</label><button id={id} type="button" className={`date-picker-trigger${error ? " has-error" : ""}`} aria-describedby={error ? `${id}-error` : undefined} aria-haspopup="dialog" aria-expanded={open} aria-labelledby={`${id}-label ${id}-value`} onClick={() => { setMonth(monthStart(value || min)); setOpen((shown) => !shown); }}><span id={`${id}-value`}>{value ? formatUKDate(value) : "Choose a date"}</span><span aria-hidden="true">▦</span></button>{error && <div id={`${id}-error`} className="field-error" role="alert">{error}</div>}{open && <div className="calendar-popover" role="dialog" aria-label={`${label} calendar`}><div className="calendar-heading"><button type="button" className="icon-btn" aria-label="Previous month" onClick={() => shiftMonth(-1)}><ArrowLeft size={16} aria-hidden="true" /></button><strong>{monthName}</strong><button type="button" className="icon-btn" aria-label="Next month" onClick={() => shiftMonth(1)}><ArrowRight size={16} aria-hidden="true" /></button></div><div className="calendar-grid" role="grid" aria-label={monthName}>{["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((day) => <span className="calendar-weekday" key={day} role="columnheader">{day}</span>)}{days.map((day, index) => { const iso = isoDate(day); const outside = day.getMonth() !== month.getMonth(); return <button type="button" role="gridcell" key={`${iso}-${index}`} disabled={iso < min} aria-current={iso === londonToday ? "date" : undefined} aria-selected={value === iso} className={`calendar-day${outside ? " is-outside" : ""}`} onClick={() => { onChange(iso); setOpen(false); }}>{day.getDate()}</button>; })}</div><div className="calendar-footer">Dates use UK format · DD/MM/YYYY</div></div>}</div>;
}

export function UKTimePicker({ id, label, value, minTime, onChange, error }: { id: string; label: string; value: string; minTime?: string; onChange(value: string): void; error?: string }) {
  const times = Array.from({ length: 96 }, (_, index) => `${String(Math.floor(index / 4)).padStart(2, "0")}:${String((index % 4) * 15).padStart(2, "0")}`);
  return <div className="field time-picker-field"><label htmlFor={id}>{label}</label><div className="time-select-wrap"><Clock3 size={18} aria-hidden="true" /><select id={id} aria-invalid={Boolean(error)} value={value} onChange={(event) => onChange(event.target.value)}><option value="">Select a time</option>{times.map((time) => <option key={time} value={time} disabled={Boolean(minTime && time < minTime)}>{time}</option>)}</select></div>{error && <div className="field-error" role="alert">{error}</div>}<div className="field-hint">24-hour time · 15-minute intervals · London local time</div></div>;
}

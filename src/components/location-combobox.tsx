"use client";

import { Check, MapPin, Search } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";

function placeKind(name: string) {
  if (/airport/i.test(name)) return "Airport";
  if (/station|king's cross|paddington|victoria|euston|waterloo/i.test(name)) return "Railway station";
  if (/london|manchester|birmingham|oxford|bristol|edinburgh|glasgow|cardiff|leeds|liverpool|cambridge|brighton|bath|york/i.test(name)) return "City or town";
  return "UK location";
}

export function LocationCombobox({ id, label, value, options, onChange, placeholder = "Search places or enter a UK address", error }: { id?: string; label: string; value: string; options: string[]; onChange(value: string): void; placeholder?: string; error?: string }) {
  const generatedId = useId();
  const inputId = id ?? `location-${generatedId}`;
  const listId = `${inputId}-options`;
  const root = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState(value);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const filtered = useMemo(() => {
    const search = query.trim().toLocaleLowerCase("en-GB");
    const matches = options.filter((place) => !search || place.toLocaleLowerCase("en-GB").includes(search));
    return matches.slice(0, 7);
  }, [options, query]);

  // Keep typed search text local, while reflecting a location chosen by another form control.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setQuery(value); }, [value]);
  useEffect(() => {
    function close(event: PointerEvent) { if (!root.current?.contains(event.target as Node)) setOpen(false); }
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  function choose(place: string) { onChange(place); setQuery(place); setOpen(false); }
  function keyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") { event.preventDefault(); setOpen(true); setActive((index) => Math.min(index + 1, filtered.length)); }
    if (event.key === "ArrowUp") { event.preventDefault(); setOpen(true); setActive((index) => Math.max(index < 0 ? filtered.length : index - 1, 0)); }
    if (event.key === "Escape") setOpen(false);
    if (event.key === "Enter" && open) {
      event.preventDefault();
      if (active >= 0 && active < filtered.length) choose(filtered[active]);
      else if (query.trim() && active === filtered.length) choose(query.trim());
      else if (filtered.length) choose(filtered[0]);
    }
  }

  return <div className={`field location-field${open ? " is-open" : ""}`} ref={root}>
    <label htmlFor={inputId}>{label}</label>
    <div className="location-input-wrap"><Search size={17} aria-hidden="true" /><input id={inputId} role="combobox" aria-autocomplete="list" aria-expanded={open} aria-controls={listId} aria-activedescendant={open && active >= 0 && active < filtered.length ? `${listId}-${active}` : undefined} aria-invalid={Boolean(error)} aria-describedby={error ? `${inputId}-error` : undefined} autoComplete="off" value={query} placeholder={placeholder} onFocus={() => setOpen(true)} onChange={(event) => { setQuery(event.target.value); setActive(-1); setOpen(true); if (!event.target.value) onChange(""); }} onKeyDown={keyDown} /></div>
    {error && <div className="field-error" id={`${inputId}-error`}>{error}</div>}
    {open && <div className="location-options" id={listId} role="listbox" aria-label={`${label} suggestions`}>
      {filtered.length ? filtered.map((place, index) => <button type="button" role="option" aria-selected={place === value} id={`${listId}-${index}`} className={`location-option${index === active ? " is-active" : ""}`} key={place} onMouseEnter={() => setActive(index)} onClick={() => choose(place)}><span className="location-option-icon"><MapPin size={16} aria-hidden="true" /></span><span className="location-option-copy"><strong>{place}</strong><small>{placeKind(place)}</small></span>{place === value && <Check size={16} aria-hidden="true" />}</button>) : <p className="location-empty">No saved places match “{query}”. You can use this as a UK address.</p>}
      {query.trim() && !options.some((place) => place.toLocaleLowerCase("en-GB") === query.trim().toLocaleLowerCase("en-GB")) && <button type="button" role="option" aria-selected="false" className={`location-option location-custom${active === filtered.length ? " is-active" : ""}`} id={`${listId}-${filtered.length}`} onMouseEnter={() => setActive(filtered.length)} onClick={() => choose(query.trim())}><span className="location-option-icon"><MapPin size={16} aria-hidden="true" /></span><span className="location-option-copy"><strong>Use “{query.trim()}”</strong><small>Custom UK address</small></span></button>}
    </div>}
  </div>;
}

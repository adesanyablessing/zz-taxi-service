"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { RotateCcw, ShieldCheck } from "lucide-react";
import { useDemoStore } from "@/lib/demo-store";
import { showToast } from "@/lib/toast";

export function AdminSettings() {
  const { reset } = useDemoStore(); const router = useRouter(); const [confirm, setConfirm] = useState(false);
  return <><div className="kicker">Demonstration controls</div><h2>Settings</h2><div className="grid grid-2"><section className="panel"><div className="benefit-icon"><ShieldCheck size={19} aria-hidden="true" /></div><h3>Demo credentials</h3><p>Customer · customer@zztaxiservice.demo · Demo123!</p><p>Administrator · admin@zztaxiservice.demo · Admin123!</p><p>Verification code · 123456</p><p className="tiny muted">Authentication is simulated in browser storage. Do not use real passwords.</p></section><section className="panel"><div className="benefit-icon"><RotateCcw size={19} aria-hidden="true" /></div><h3>Reset demonstration data</h3><p>Reset clears registrations, bookings, payment records, pricing and fleet edits stored in this browser, including uploaded demonstration images.</p>{!confirm ? <button className="btn btn--secondary" onClick={() => setConfirm(true)}>Reset demo data</button> : <div className="notice notice--error" role="alert"><p>This action clears the local demonstration data and signs you out.</p><div className="actions"><button className="btn btn--coral" onClick={async () => { await reset(); showToast("Demo data reset."); router.replace("/"); }}>Confirm reset</button><button className="btn btn--secondary" onClick={() => setConfirm(false)}>Keep current data</button></div></div>}</section></div><div className="notice" style={{ marginTop: 18 }}>Payments, email verification, fleet availability, dispatch and customer notifications are simulated. This is not production-secure software.</div></>;
}

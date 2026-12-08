"use client";

import { useEffect, useState } from "react";

export function ToastViewport() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    const handler = (event: Event) => { const next = (event as CustomEvent<string>).detail; setMessage(next); window.setTimeout(() => setMessage(""), 3400); };
    window.addEventListener("zz-toast", handler); return () => window.removeEventListener("zz-toast", handler);
  }, []);
  return <div className="toast-region" role="status" aria-live="polite" aria-atomic="true">{message ? <div className="toast">{message}</div> : null}</div>;
}

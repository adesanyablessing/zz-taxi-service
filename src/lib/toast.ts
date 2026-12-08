"use client";

export function showToast(message: string) { window.dispatchEvent(new CustomEvent("zz-toast", { detail: message })); }

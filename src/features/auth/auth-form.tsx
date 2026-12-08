"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { z } from "zod";
import { ArrowRight, Eye, EyeOff, LockKeyhole } from "lucide-react";
import { useDemoStore } from "@/lib/demo-store";
import { Brand, Notice } from "@/components/ui";
import { showToast } from "@/lib/toast";

const ukPhone = /^(?:\+44\s?7\d{3}|07\d{3})[\s()-]?\d{3}[\s()-]?\d{3}$/;
const signupSchema = z.object({ firstName: z.string().trim().min(1, "Enter your first name."), lastName: z.string().trim().min(1, "Enter your last name."), email: z.string().trim().email("Enter a valid email address."), phone: z.string().trim().regex(ukPhone, "Enter a UK mobile number, such as +44 7700 900123."), password: z.string().min(8, "Use at least 8 characters for your password."), confirm: z.string().min(1, "Confirm your password."), terms: z.literal(true, { message: "Accept the terms to create an account." }) }).refine((value) => value.password === value.confirm, { path: ["confirm"], message: "Your passwords do not match." });
type FormKey = "firstName" | "lastName" | "email" | "phone" | "password" | "confirm" | "terms";

export function AuthForm({ mode }: { mode: "signin" | "signup" | "forgot" }) {
  const router = useRouter(); const { data, signIn } = useDemoStore();
  const [error, setError] = useState(""); const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FormKey, string>>>({});
  const [showPassword, setShowPassword] = useState(false); const [showConfirm, setShowConfirm] = useState(false); const [remember, setRemember] = useState(true);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", password: "", confirm: "", terms: false });
  const inputRefs = useRef<Partial<Record<FormKey, HTMLInputElement | null>>>({});
  function field<K extends FormKey>(key: K) { return (event: React.ChangeEvent<HTMLInputElement>) => { const value = (key === "terms" ? event.target.checked : event.target.value) as typeof form[K]; setForm((current) => ({ ...current, [key]: value })); if (fieldErrors[key]) setFieldErrors((current) => ({ ...current, [key]: undefined })); }; }
  function invalid(key: FormKey, text?: string) { return { "aria-invalid": Boolean(text), "aria-describedby": text ? `${key}-error` : undefined }; }
  function fieldError(name: FormKey) { return fieldErrors[name] ? <div id={`${name}-error`} className="field-error" role="alert">{fieldErrors[name]}</div> : null; }

  function submit(event: React.FormEvent) {
    event.preventDefault(); setError(""); setMessage(""); setFieldErrors({});
    if (mode === "signup") {
      const parsed = signupSchema.safeParse(form);
      if (!parsed.success) {
        const nextErrors: Partial<Record<FormKey, string>> = {};
        for (const issue of parsed.error.issues) { const key = issue.path[0] as FormKey; if (!nextErrors[key]) nextErrors[key] = key === "terms" ? "Accept the terms to create an account." : issue.message; }
        setFieldErrors(nextErrors); const first = Object.keys(nextErrors)[0] as FormKey | undefined;
        if (first) { showToast(nextErrors[first] ?? "Review the highlighted fields."); requestAnimationFrame(() => inputRefs.current[first]?.focus()); }
        return;
      }
      if (data.customers.some((customer) => customer.email.toLowerCase() === form.email.trim().toLowerCase())) { const duplicate = "An account already exists for this email address."; setFieldErrors({ email: duplicate }); showToast(duplicate); inputRefs.current.email?.focus(); return; }
      sessionStorage.setItem("zz-pending-registration", JSON.stringify({ id: crypto.randomUUID(), firstName: form.firstName.trim(), lastName: form.lastName.trim(), email: form.email.trim(), phone: form.phone.trim(), password: form.password, verified: false }));
      showToast("Your details are ready. Verify your demo email to continue."); router.push("/verify-email"); return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) { const text = "Enter a valid email address."; setFieldErrors({ email: text }); showToast(text); inputRefs.current.email?.focus(); return; }
    if (mode === "forgot") { setMessage(`If ${form.email} belongs to a demo account, reset instructions would be sent. No email was sent.`); showToast("Demo reset instructions prepared."); return; }
    if (!form.password) { const text = "Enter your password."; setFieldErrors({ password: text }); showToast(text); inputRefs.current.password?.focus(); return; }
    const account = signIn(form.email, form.password, remember);
    if (!account) { const text = "Email or password not recognised. Check the details and try again."; setError(text); showToast(text); return; }
    router.replace(account.role === "admin" ? "/admin" : "/account");
  }

  const title = mode === "signup" ? "Your next journey starts here." : mode === "forgot" ? "Reset your password." : "Welcome back.";
  const description = mode === "signup" ? "Create an account to keep your journeys and preferences together." : mode === "forgot" ? "Password reset is simulated in this demonstration." : "Sign in to manage your journeys and continue where you left off.";
  const passwordStrength = [form.password.length >= 8, /[A-Z]/.test(form.password), /\d/.test(form.password), /[^A-Za-z0-9]/.test(form.password)].filter(Boolean).length;

  return <section className="auth-wrap"><motion.div className="container" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .32 }}>
    <div className="auth-layout"><aside className="auth-visual"><Brand light /><div><h2>Travel with a little more ease.</h2><p>Thoughtful electric chauffeur journeys, designed around your time.</p></div><div className="auth-visual-note">ZZ Taxi Service · Premium UK journeys</div></aside>
      <div className="auth-form-side"><div className="form-card"><div className="benefit-icon"><LockKeyhole size={20} aria-hidden="true" /></div><div className="kicker">{mode === "signup" ? "Create an account" : mode === "forgot" ? "Account help" : "Your ZZ account"}</div><h1>{title}</h1><p>{description}</p>
        {mode === "signin" && <div className="notice" style={{ marginBottom: 18 }}>Demo customer: <b>customer@zztaxiservice.demo</b> / <b>Demo123!</b><br />Demo administrator: <b>admin@zztaxiservice.demo</b> / <b>Admin123!</b></div>}
        {error && <div style={{ marginBottom: 14 }}><Notice tone="error">{error}</Notice></div>}{message && <div style={{ marginBottom: 14 }}><Notice tone="success">{message}</Notice></div>}
        <form className="stack" onSubmit={submit} noValidate>{mode === "signup" && <div className="form-grid"><div className="field"><label htmlFor="first-name">First name</label><input ref={(node) => { inputRefs.current.firstName = node; }} id="first-name" autoComplete="given-name" value={form.firstName} onChange={field("firstName")} {...invalid("firstName", fieldErrors.firstName)} /> {fieldError("firstName")}</div><div className="field"><label htmlFor="last-name">Last name</label><input ref={(node) => { inputRefs.current.lastName = node; }} id="last-name" autoComplete="family-name" value={form.lastName} onChange={field("lastName")} {...invalid("lastName", fieldErrors.lastName)} /> {fieldError("lastName")}</div></div>}
          <div className="field"><label htmlFor="email">Email</label><input ref={(node) => { inputRefs.current.email = node; }} id="email" type="email" autoComplete="email" value={form.email} onChange={field("email")} {...invalid("email", fieldErrors.email)} />{fieldError("email")}</div>
          {mode === "signup" && <div className="field"><label htmlFor="phone">UK mobile number</label><input ref={(node) => { inputRefs.current.phone = node; }} id="phone" type="tel" autoComplete="tel" placeholder="+44 7700 900123" value={form.phone} onChange={field("phone")} {...invalid("phone", fieldErrors.phone)} />{fieldError("phone")}<div className="field-hint">Use a UK mobile number starting with 07 or +44 7.</div></div>}
          {mode !== "forgot" && <div className="field"><label htmlFor="password">Password</label><div className="auth-password"><input ref={(node) => { inputRefs.current.password = node; }} id="password" type={showPassword ? "text" : "password"} autoComplete={mode === "signup" ? "new-password" : "current-password"} value={form.password} onChange={field("password")} {...invalid("password", fieldErrors.password)} /><button className="icon-btn" type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((shown) => !shown)}>{showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}</button></div>{fieldError("password")}{mode === "signup" && <div className="password-strength" aria-live="polite"><div className="password-strength-meter"><span style={{ width: `${passwordStrength * 25}%` }} /></div><span>{!form.password ? "Use 8 or more characters" : passwordStrength < 2 ? "Add a number or capital letter" : passwordStrength < 4 ? "Good — add a number and symbol for stronger protection" : "Strong password"}</span></div>}</div>}
          {mode === "signup" && <><div className="field"><label htmlFor="confirm">Confirm password</label><div className="auth-password"><input ref={(node) => { inputRefs.current.confirm = node; }} id="confirm" type={showConfirm ? "text" : "password"} autoComplete="new-password" value={form.confirm} onChange={field("confirm")} {...invalid("confirm", fieldErrors.confirm)} /><button className="icon-btn" type="button" aria-label={showConfirm ? "Hide confirmation" : "Show confirmation"} onClick={() => setShowConfirm((shown) => !shown)}>{showConfirm ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}</button></div>{fieldError("confirm")}</div><div className="field"><label className="terms-check"><input ref={(node) => { inputRefs.current.terms = node; }} type="checkbox" checked={form.terms} onChange={field("terms")} {...invalid("terms", fieldErrors.terms)} /><span>I accept the demonstration <Link href="/terms">terms</Link>.</span></label>{fieldError("terms")}</div></>}
          {mode === "signin" && <div className="between"><label className="remember-check"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} />Remember me</label><Link href="/forgot-password" className="auth-link">Forgot password?</Link></div>}
          <button type="submit" className="btn btn--wide">{mode === "signup" ? "Create account" : mode === "forgot" ? "Send reset instructions" : "Sign in"}<ArrowRight size={17} aria-hidden="true" /></button>
        </form><p className="auth-switch">{mode === "signup" ? <>Already have an account? <Link href="/sign-in">Sign in</Link></> : mode === "signin" ? <>New to ZZ? <Link href="/sign-up">Create an account</Link></> : <Link href="/sign-in">Back to sign in</Link>}</p>
        {mode === "signin" && <p className="tiny muted" style={{ marginTop: 12 }}>Demonstration authentication uses browser storage and is not production-secure.</p>}
      </div></div>
    </div>
  </motion.div></section>;
}

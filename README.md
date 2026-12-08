# ZZ Taxi Service

Premium electric chauffeur booking and administration demonstration, built with Next.js App Router, React, TypeScript, Tailwind CSS, Lucide, Framer Motion and Recharts.

## Run locally

```powershell
$env:Path = "C:\Users\user\node-v24.21.0-win-x64;$env:Path"
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:3000`.

## Demo accounts

- Customer: `customer@zztaxiservice.demo` / `Demo123!`
- Administrator: `admin@zztaxiservice.demo` / `Admin123!`
- Email verification code: `123456`

All authentication, booking, availability, email and payment actions are simulated in browser storage. No real card data is accepted. Fares and route distances are examples only and require business approval.

## Validation

```powershell
npm.cmd run lint
npx.cmd tsc --noEmit
npm.cmd run build
```

# BanglaBaz — EBI by TMS 8.0

A responsive course landing page and bKash/Nagad manual-payment checkout.

## Run locally
1. Install Node.js 20.19+ (or 22.12+).
2. Open this project folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite (default: http://localhost:3000).

## Production build
- `npm run build`
- `npm run preview`

## Course setup
- Course: EBI by TMS 8.0
- Batches: HSC 2027 and HSC 2028
- Fee: ৳3,500; offer: ৳2,799
- Payment is manual via the bKash/Nagad personal number configured in `src/data/courseData.ts`.
- Orders are stored in the browser's local storage in this starter project; connect a backend before using it for live order management.

# Level 3 — Full-Stack Pizza Delivery App

This repository contains a full-stack Pizza Delivery app (MERN-like) with Razorpay integration.

## Quick start (local)

1. Backend

```powershell
cd "c:\Users\srika\OneDrive\Desktop\srinivas xxx\OIBSIP\Level-3-Pizza-App\backend"
copy .env.example .env
# Edit .env with MONGODB_URI, JWT_SECRET, RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET
npm install
npm run dev
```

2. Seed sample pizzas (after backend is running and `.env` configured):

```powershell
cd "c:\Users\srika\OneDrive\Desktop\srinivas xxx\OIBSIP\Level-3-Pizza-App\backend"
node seed.js
```

3. Frontend

```powershell
cd "c:\Users\srika\OneDrive\Desktop\srinivas xxx\OIBSIP\Level-3-Pizza-App\frontend"
npm install
npm start
```

4. Usage
- Register or login on the frontend.
- Browse `Menu`, add pizzas to cart and `Checkout`.
- For online payments, choose Razorpay and complete the checkout.

## Notes
- Set real Razorpay keys in backend `.env` and frontend `REACT_APP_RAZORPAY_KEY` for client-side convenience.
- Do not commit secrets.
- This scaffold provides core features; admin APIs, email notifications and production hardening are not yet fully implemented.
 - This scaffold provides core features; admin APIs, email notifications and production hardening are partially implemented.

## Deployment

Simple Heroku deployment (backend + static frontend build):

1) Build frontend and copy to a `build/` folder or serve statically via a separate hosting (Vercel/Netlify).

2) Using Heroku (example):

```powershell
heroku create my-pizza-app
git add .
git commit -m "Deploy"
git push heroku main
heroku config:set MONGODB_URI="<your-mongo-uri>" JWT_SECRET="<secret>" RAZORPAY_KEY_ID="<id>" RAZORPAY_KEY_SECRET="<secret>"
heroku open
```

Docker (quick):

Backend image:
```powershell
cd backend
docker build -t pizza-backend .
docker run -e MONGODB_URI="<uri>" -e JWT_SECRET="<secret>" -p 5000:5000 pizza-backend
```

Frontend image:
```powershell
cd frontend
docker build -t pizza-frontend .
docker run -p 80:80 pizza-frontend
```

## Mailer configuration

To enable order confirmation emails, set the following in `backend/.env` or in Heroku config:

- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`

If not set, email sending is skipped and a warning is logged.

## Tests / Smoke checks

Backend has a simple smoke test at `backend/test/smoke.js` which pings `/api/health` and `/api/pizzas`.
Run it with:

```powershell
cd backend
npm run smoke
```

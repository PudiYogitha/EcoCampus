# Echo Campus

A web-based sustainability portal for reporting campus issues, tracking their progress, monitoring sustainability impact, and sharing eco-friendly practices.

## Run locally

```sh
npm install
npm run dev
```

Vite prints the local URL after the development server starts. To create and preview a production build:

```sh
npm run build
npm run preview
```

## Demo behavior

Registration and sign-in use a local demo session; registration asks for a campus role, while the login form accepts any valid email and a password of at least eight characters. Student and Faculty accounts share the reporting experience, and each account only sees reports associated with its email. Reports, saved tips, and submitted eco ideas are stored in the browser's local storage.

The report map opens at the configured Lakireddy Bali Reddy College of Engineering (LBRCE) campus center, lets reporters place or drag a pin, and saves the selected name and coordinates with the report. Opening a saved report shows its map centered on the saved pin. The campus center is configured in `src/config/campus.js`; OpenStreetMap tiles and attribution are used.

## API configuration

Axios is configured in `src/services/api.js`. Copy `.env.example` to `.env.local` and set `VITE_API_BASE_URL` when connecting to the backend. No backend is required for the local demo.

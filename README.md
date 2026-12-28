# EcoCampus
A web-based platform to report, track, and manage campus environmental issues, monitor sustainability progress, and promote eco-friendly practices through interactive dashboards and analytics.

## Admin dashboard

The React admin dashboard is in `frontend/`. It includes the dashboard, complaint
management, analytics, and sustainability suggestions pages.

### Run locally

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite. The admin pages are available at
`/admin/dashboard`, `/admin/issues`, `/admin/analytics`, and
`/admin/suggestions`, and `/admin/workers`.

Without a backend URL, the interface uses clearly labelled sample data and
status changes stay in local mock data. To connect the API, create
`frontend/.env.local` with:

```dotenv
VITE_API_BASE_URL=http://localhost:5000
```

The admin service calls `GET /api/complaints`,
`GET /api/dashboard/stats`, `PUT /api/complaints/:id`, and `GET /api/suggestions`.
API errors are shown in the relevant page rather than replaced with sample
records. The frontend expects complaints and suggestions as JSON arrays; the
complaint display uses `id` (or `_id`), `title`, `description`, `location`,
`category`, `status`, and `reportedAt` (or `createdAt`). Analytics resolution
time also needs `resolvedAt` on resolved complaints. The exact backend response
contract should be confirmed when the API is available.

Analytics are calculated from the loaded complaint records: category and
status distribution, location distribution, monthly submissions over the
rolling last 12 months, top five locations, and average resolution time. The
average uses only resolved complaints with valid `reportedAt`/`createdAt` and
`resolvedAt` timestamps.

The issue details dialog also displays optional submitted images from `image`,
`imageUrl`, or `images`. Image values can be browser-accessible URL strings or
objects with a `url` string; unavailable images show an error in the dialog.

Administrators can assign a worker from the issue details dialog. The frontend
uses an `assignedWorker` object with `name`, `role`, and `contact` fields and
sends it through `PUT /api/complaints/:id`; the backend must accept and return
that assignment for it to persist outside demo mode.

The Workers & updates page groups demo workers by issue category and previews
issue handoffs and worker replies in memory (they reset on refresh). A real
worker directory, assignment delivery, and worker-update inbox require backend
routes; the page reports that these are unavailable when a live API URL is
configured.

# Echo Campus

A web-based campus sustainability platform designed for Lakireddy Bali Reddy College of Engineering (LBRCE). It helps students report environmental and campus issues, track their progress, monitor sustainability activities, and promote eco-friendly practices. It also provides administrators with tools to manage complaints, monitor analytics, and coordinate issue resolution.

## Project Modules

### Student Portal

The student-facing application includes:

- Landing page and responsive navigation.
- Student registration and login with validation.
- Student dashboard displaying report counts and recent reports.
- Issue reporting with category selection, image preview, and validation.
- My Reports with search, status/category filters, and sorting.
- Sustainability tips with category filters and saved tips.
- Campus-based issue location selection using an interactive map.
- Responsive layouts for mobile and desktop.

### Admin Dashboard

The React admin dashboard is available in `frontend/`. It includes:

- Dashboard overview.
- Complaint management.
- Analytics and sustainability statistics.
- Sustainability suggestions.
- Workers and updates management.

## Run Locally

### Student Portal

From the project root:

```sh
npm install
npm run dev
```

Vite prints the local URL after the development server starts.

To create and preview a production build:

```sh
npm run build
npm run preview
```

### Admin Dashboard

Open a separate terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite.

Admin pages are available at:

- `/admin/dashboard`
- `/admin/issues`
- `/admin/analytics`
- `/admin/suggestions`
- `/admin/workers`

## Student Portal – Demo Behavior

Registration and sign-in use a local demo session. Registration asks for a campus role, while the login form accepts any valid email and a password of at least eight characters.

Student and Faculty accounts share the reporting experience, and each account only sees reports associated with its email.

Reports, saved tips, and submitted eco ideas are stored in browser localStorage.

### Campus Location

The report map opens at the configured Lakireddy Bali Reddy College of Engineering (LBRCE) campus center. Reporters can place or drag a map marker, and the selected location name and coordinates are saved with the report.

Opening a saved report displays its map centered on the saved location.

The campus center is configured in `src/config/campus.js`. OpenStreetMap tiles and attribution are used.

## API Configuration

### Student Portal

Axios is configured in `src/services/api.js`.

Copy `.env.example` to `.env.local` and configure:

```dotenv
VITE_API_BASE_URL=http://localhost:5000
```

No backend is required for the local demo.

### Admin Dashboard

Create `frontend/.env.local` with:

```dotenv
VITE_API_BASE_URL=http://localhost:5000
```

The admin service uses the following API endpoints:

- `GET /api/complaints`
- `GET /api/dashboard/stats`
- `PUT /api/complaints/:id`
- `GET /api/suggestions`

The frontend expects complaints and suggestions as JSON arrays.

Complaint records use fields such as `id` (or `_id`), `title`, `description`, `location`, `category`, `status`, and `reportedAt` (or `createdAt`).

Analytics resolution time also requires `resolvedAt` on resolved complaints.

The exact backend response contract should be confirmed when the API is available.

## Admin Dashboard – Features

### Analytics

Analytics are calculated from loaded complaint records and include:

- Category and status distribution.
- Location distribution.
- Monthly submissions over the rolling last 12 months.
- Top five locations.
- Average resolution time.

The average resolution time uses only resolved complaints with valid report and resolution timestamps.

### Complaint Management

The issue details dialog displays optional submitted images from `image`, `imageUrl`, or `images`.

Image values can be browser-accessible URL strings or objects containing a `url` string.

Administrators can assign workers from the issue details dialog. The frontend uses an `assignedWorker` object containing `name`, `role`, and `contact` fields and sends it through the complaint update API.

The backend must accept and return this assignment for it to persist outside demo mode.

### Workers and Updates

The Workers & Updates page groups demo workers by issue category and previews issue handoffs and worker replies in memory.

These demo updates reset on refresh.

A real worker directory, assignment delivery, and worker-update inbox require backend routes. The page reports when these features are unavailable while a live API URL is configured.

## Development Status

- Student-facing frontend implemented.
- Admin dashboard implemented.
- Local demo functionality available.
- Axios configured for API integration.
- Backend integration and database connectivity are subject to the actual backend implementation.


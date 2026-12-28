import { lazy, Suspense, useState } from "react";
import { Leaf } from "lucide-react";
import { Link, Navigate, Outlet, Route, Routes } from "react-router-dom";
import AdminNavbar from "./components/admin/AdminNavbar.jsx";
import AdminSidebar from "./components/admin/AdminSidebar.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import ManageIssues from "./pages/ManageIssues.jsx";
import SustainabilityTips from "./pages/SustainabilityTips.jsx";
import Workers from "./pages/Workers.jsx";

const Analytics = lazy(() => import("./pages/Analytics.jsx"));

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="min-h-screen lg:pl-64">
        <AdminNavbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-forest-900 px-6 text-center text-white">
      <div className="max-w-lg">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
          <Leaf size={32} aria-hidden="true" />
        </div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-200">
          EcoCampus
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          A greener campus starts here.
        </h1>
        <p className="mt-4 leading-7 text-green-100/80">
          Review campus reports, follow sustainability progress, and help your
          community take action.
        </p>
        <Link
          className="mt-8 inline-flex rounded-xl bg-white px-5 py-3 font-semibold text-forest-900 transition hover:bg-green-50"
          to="/admin/dashboard"
        >
          Open admin dashboard
        </Link>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="issues" element={<ManageIssues />} />
        <Route path="workers" element={<Workers />} />
        <Route
          path="analytics"
          element={
            <Suspense
              fallback={
                <div className="rounded-2xl bg-white p-12 text-center text-sm text-slate-500 shadow-card">
                  Loading analytics…
                </div>
              }
            >
              <Analytics />
            </Suspense>
          }
        />
        <Route path="suggestions" element={<SustainabilityTips />} />
      </Route>
      <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
    </Routes>
  );
}

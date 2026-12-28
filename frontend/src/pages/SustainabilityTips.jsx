import { useEffect, useState } from "react";
import {
  Droplets,
  Leaf,
  Lightbulb,
  Recycle,
  Sun,
  Trees,
} from "lucide-react";
import { getSuggestions, isUsingMockData } from "../services/adminService.js";

const tipGroups = [
  { title: "Water Conservation", icon: Droplets, color: "blue" },
  { title: "Electricity Conservation", icon: Lightbulb, color: "amber" },
  { title: "Waste Management", icon: Recycle, color: "green" },
  { title: "Green Space Maintenance", icon: Trees, color: "emerald" },
];
const tipIcons = { droplets: Droplets, leaf: Leaf, lightbulb: Lightbulb, sun: Sun, recycle: Recycle, trees: Trees };
const colorStyles = {
  blue: { icon: "bg-sky-50 text-sky-700", accent: "bg-sky-400" },
  amber: { icon: "bg-amber-50 text-amber-700", accent: "bg-amber-400" },
  green: { icon: "bg-forest-50 text-forest-700", accent: "bg-forest-500" },
  emerald: { icon: "bg-emerald-50 text-emerald-700", accent: "bg-emerald-400" },
};

export default function SustainabilityTips() {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getSuggestions()
      .then((data) => {
        if (active) setSuggestions(data);
      })
      .catch((reason) => {
        if (active) setError(reason.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-forest-700">Small steps, real impact</p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Sustainability tips
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          Practical ideas to help students and staff care for our shared campus.
        </p>
      </div>
      {isUsingMockData && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Demo mode: these suggestions are sample content.
        </div>
      )}
      {error && (
        <div
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          role="alert"
        >
          {error}
        </div>
      )}
      {loading ? (
        <div className="rounded-2xl border border-slate-100 bg-white p-12 text-center text-sm text-slate-500 shadow-card">
          Loading suggestions…
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-slate-100 bg-white p-12 text-center text-sm text-slate-500 shadow-card">
          Suggestions are unavailable until they can be loaded.
        </div>
      ) : suggestions.length === 0 ? (
        <div className="rounded-2xl border border-slate-100 bg-white p-12 text-center text-sm text-slate-500 shadow-card">
          No sustainability suggestions are available yet.
        </div>
      ) : (
        <div className="space-y-8">
          {tipGroups.map((group) => {
            const tips = suggestions.filter(
              (suggestion) => suggestion.category === group.title,
            );
            if (tips.length === 0) return null;
            const GroupIcon = group.icon;
            const colors = colorStyles[group.color];
            return (
              <section key={group.title}>
                <div className="mb-4 flex items-center gap-3">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${colors.icon}`}>
                    <GroupIcon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-semibold text-slate-900">{group.title}</h2>
                    <p className="text-xs text-slate-500">
                      {tips.length} practical {tips.length === 1 ? "suggestion" : "suggestions"}
                    </p>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {tips.map((tip) => {
                    const TipIcon = tipIcons[tip.icon] || group.icon;
                    return (
                      <article
                        className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6"
                        key={tip.id ?? tip._id ?? `${group.title}-${tip.title}`}
                      >
                        <span className={`absolute inset-x-0 top-0 h-1 ${colors.accent}`} />
                        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${colors.icon}`}>
                          <TipIcon size={20} aria-hidden="true" />
                        </span>
                        <h3 className="mt-4 font-semibold text-slate-900">
                          {tip.title || "Sustainability suggestion"}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-slate-500">
                          {tip.description || "Help make our campus more sustainable."}
                        </p>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

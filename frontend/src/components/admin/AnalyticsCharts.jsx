import { Clock3 } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const categories = [
  "Water Wastage",
  "Electricity Wastage",
  "Waste Management",
  "Green Space Maintenance",
];
const statuses = ["Pending", "In Progress", "Resolved"];
const categoryColors = ["#2f855a", "#e9a23b", "#6688d8", "#56a99b"];

function parseDate(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function getAnalyticsData(complaints, now = new Date()) {
  const byCategory = categories.map((name) => ({
    name,
    count: complaints.filter((item) => item.category === name).length,
  }));
  const byStatus = statuses.map((name) => ({
    name,
    count: complaints.filter((item) => item.status === name).length,
  }));

  const locationCounts = new Map();
  complaints.forEach((complaint) => {
    const location =
      typeof complaint.location === "string" && complaint.location.trim()
        ? complaint.location.trim()
        : "Unspecified";
    locationCounts.set(location, (locationCounts.get(location) || 0) + 1);
  });
  const byLocation = [...locationCounts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const firstMonth = new Date(now.getFullYear(), now.getMonth() - 11, 1);
  const monthlySubmissions = Array.from({ length: 12 }, (_, index) => {
    const date = new Date(
      firstMonth.getFullYear(),
      firstMonth.getMonth() + index,
      1,
    );
    return {
      key: `${date.getFullYear()}-${date.getMonth()}`,
      label: new Intl.DateTimeFormat(undefined, {
        month: "short",
        year: "2-digit",
      }).format(date),
      count: 0,
    };
  });
  const monthsByKey = new Map(
    monthlySubmissions.map((month) => [month.key, month]),
  );
  let datedSubmissionCount = 0;
  complaints.forEach((complaint) => {
    const reportedAt = parseDate(complaint.reportedAt ?? complaint.createdAt);
    if (!reportedAt || reportedAt > now) return;
    const key = `${reportedAt.getFullYear()}-${reportedAt.getMonth()}`;
    const month = monthsByKey.get(key);
    if (month) {
      month.count += 1;
      datedSubmissionCount += 1;
    }
  });

  const resolvedIssues = complaints.filter(
    (complaint) => complaint.status === "Resolved",
  ).length;
  const resolutionDays = complaints.flatMap((complaint) => {
    if (complaint.status !== "Resolved") return [];
    const reportedAt = parseDate(complaint.reportedAt ?? complaint.createdAt);
    const resolvedAt = parseDate(complaint.resolvedAt);
    if (!reportedAt || !resolvedAt || resolvedAt < reportedAt) return [];
    return [(resolvedAt.getTime() - reportedAt.getTime()) / 86_400_000];
  });

  return {
    byCategory,
    byStatus,
    byLocation,
    topLocations: byLocation.slice(0, 5),
    monthlySubmissions,
    datedSubmissionCount,
    resolvedIssues,
    resolutionSampleCount: resolutionDays.length,
    averageResolutionDays:
      resolutionDays.length > 0
        ? resolutionDays.reduce((sum, days) => sum + days, 0) /
          resolutionDays.length
        : null,
  };
}

const tooltipStyle = {
  border: "1px solid #e2e8f0",
  borderRadius: "12px",
  boxShadow: "0 8px 24px rgba(15, 23, 42, .08)",
};

export default function AnalyticsCharts({ complaints }) {
  const {
    byCategory,
    byStatus,
    byLocation,
    topLocations,
    monthlySubmissions,
    datedSubmissionCount,
    resolvedIssues,
    resolutionSampleCount,
    averageResolutionDays,
  } = getAnalyticsData(complaints);

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <ChartCard
        description="Share of reported campus issues"
        title="Complaints by category"
      >
        {complaints.length === 0 ? (
          <ChartEmptyState />
        ) : (
          <div className="mt-5 h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={byCategory}
                  dataKey="count"
                  nameKey="name"
                  innerRadius={66}
                  outerRadius={104}
                  paddingAngle={3}
                  stroke="none"
                >
                  {byCategory.map((entry, index) => (
                    <Cell
                      fill={categoryColors[index % categoryColors.length]}
                      key={entry.name}
                    />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
                <Legend
                  align="center"
                  iconType="circle"
                  layout="horizontal"
                  verticalAlign="bottom"
                  wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </ChartCard>

      <ChartCard
        description="Current progress across all reports"
        title="Complaints by status"
      >
        {complaints.length === 0 ? (
          <ChartEmptyState />
        ) : (
          <div className="mt-5 h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={byStatus}
                margin={{ top: 10, right: 12, bottom: 4, left: -18 }}
              >
                <CartesianGrid
                  stroke="#edf2f7"
                  strokeDasharray="4 4"
                  vertical={false}
                />
                <XAxis
                  axisLine={false}
                  dataKey="name"
                  tick={{ fill: "#64748b", fontSize: 12 }}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  tickLine={false}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend
                  iconType="circle"
                  wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
                />
                <Bar
                  dataKey="count"
                  fill="#2f855a"
                  name="Complaints"
                  radius={[7, 7, 0, 0]}
                  maxBarSize={56}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </ChartCard>

      <ChartCard
        description="Number of reports recorded at each campus location"
        title="Issue distribution by campus location"
      >
        {byLocation.length === 0 ? (
          <ChartEmptyState />
        ) : (
          <HorizontalBarChart data={byLocation} seriesName="Issues" />
        )}
      </ChartCard>

      <ChartCard
        description="Reports by submission month, including the current month"
        title="Monthly submissions — last 12 months"
      >
        {datedSubmissionCount === 0 ? (
          <ChartEmptyState message="No dated complaints are available for this period." />
        ) : (
          <div className="mt-5 h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={monthlySubmissions}
                margin={{ top: 10, right: 12, bottom: 24, left: -18 }}
              >
                <CartesianGrid
                  stroke="#edf2f7"
                  strokeDasharray="4 4"
                  vertical={false}
                />
                <XAxis
                  axisLine={false}
                  dataKey="label"
                  interval={0}
                  angle={-35}
                  height={48}
                  textAnchor="end"
                  tick={{ fill: "#64748b", fontSize: 10 }}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  tickLine={false}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend
                  iconType="circle"
                  wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
                />
                <Bar
                  dataKey="count"
                  fill="#6688d8"
                  name="Submissions"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={34}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </ChartCard>

      <ChartCard
        description="Five locations with the highest number of reports"
        title="Top 5 most reported locations"
      >
        {topLocations.length === 0 ? (
          <ChartEmptyState />
        ) : (
          <HorizontalBarChart data={topLocations} seriesName="Reports" />
        )}
      </ChartCard>

      <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card sm:p-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Average resolution time
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Time from report to resolution for completed issues
          </p>
        </div>
        <div className="mt-5 flex min-h-[220px] flex-col items-center justify-center rounded-xl bg-slate-50 p-6 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest-50 text-forest-700">
            <Clock3 size={22} aria-hidden="true" />
          </span>
          <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
            {averageResolutionDays === null
              ? "—"
              : `${averageResolutionDays.toFixed(1)} days`}
          </p>
          <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
            {resolutionSampleCount > 0
              ? `Calculated from ${resolutionSampleCount} resolved ${
                  resolutionSampleCount === 1 ? "issue" : "issues"
                } with both report and resolution timestamps (${resolvedIssues} resolved total).`
              : "Requires a report date and resolvedAt timestamp for resolved issues."}
          </p>
        </div>
      </section>
    </div>
  );
}

function ChartCard({ title, description, children }) {
  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card sm:p-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
      {children}
    </section>
  );
}

function HorizontalBarChart({ data, seriesName }) {
  const chartHeight = Math.max(300, data.length * 40);
  return (
    <div className="mt-5 w-full" style={{ height: chartHeight }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 8, right: 16, bottom: 8, left: 0 }}
        >
          <CartesianGrid
            stroke="#edf2f7"
            strokeDasharray="4 4"
            horizontal={false}
          />
          <XAxis
            allowDecimals={false}
            axisLine={false}
            tick={{ fill: "#94a3b8", fontSize: 12 }}
            tickLine={false}
            type="number"
          />
          <YAxis
            axisLine={false}
            dataKey="name"
            tick={{ fill: "#64748b", fontSize: 11 }}
            tickFormatter={(value) =>
              value.length > 20 ? `${value.slice(0, 18)}…` : value
            }
            tickLine={false}
            type="category"
            width={138}
          />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend
            iconType="circle"
            wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
          />
          <Bar
            dataKey="count"
            fill="#2f855a"
            name={seriesName}
            radius={[0, 7, 7, 0]}
            maxBarSize={28}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function ChartEmptyState({
  message = "No complaint data available to chart yet.",
}) {
  return (
    <div className="mt-5 flex h-[300px] items-center justify-center rounded-xl bg-slate-50 px-6 text-center text-sm text-slate-500">
      {message}
    </div>
  );
}

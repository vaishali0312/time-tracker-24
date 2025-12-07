import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Calendar, Clock, Activity, PieChart as PieChartIcon, BarChart3, ArrowLeft, Briefcase, Dumbbell, BookOpen, Heart, Moon, Utensils, Tv, MoreHorizontal } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import type { Activity as ActivityType } from "@/shared/types";

interface CategorySummary {
  category: string;
  totalMinutes: number;
  count: number;
  percentage: number;
}

const CATEGORY_COLORS: Record<string, string> = {
  Work: "#6470f0",
  Exercise: "#10b981",
  Study: "#8b5cf6",
  Personal: "#d946ef",
  Sleep: "#4e54e4",
  Meals: "#f97316",
  Entertainment: "#0ea5e9",
  Other: "#64748b",
};

const CATEGORY_ICONS: Record<string, any> = {
  Work: Briefcase,
  Exercise: Dumbbell,
  Study: BookOpen,
  Personal: Heart,
  Sleep: Moon,
  Meals: Utensils,
  Entertainment: Tv,
  Other: MoreHorizontal,
};

export default function AnalyticsPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const date = searchParams.get("date") || new Date().toISOString().split("T")[0];

  const [activities, setActivities] = useState<ActivityType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchActivities = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/activities/${date}`);
        if (!response.ok) {
          throw new Error("Failed to fetch activities");
        }
        const data = await response.json();
        setActivities(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setIsLoading(false);
      }
    };

    fetchActivities();
  }, [date]);

  const getCategorySummary = (): CategorySummary[] => {
    const categoryMap = new Map<string, { totalMinutes: number; count: number }>();

    activities.forEach((activity) => {
      const existing = categoryMap.get(activity.category) || { totalMinutes: 0, count: 0 };
      categoryMap.set(activity.category, {
        totalMinutes: existing.totalMinutes + activity.duration_minutes,
        count: existing.count + 1,
      });
    });

    const totalMinutes = activities.reduce((sum, a) => sum + a.duration_minutes, 0);

    return Array.from(categoryMap.entries())
      .map(([category, data]) => ({
        category,
        totalMinutes: data.totalMinutes,
        count: data.count,
        percentage: totalMinutes > 0 ? (data.totalMinutes / totalMinutes) * 100 : 0,
      }))
      .sort((a, b) => b.totalMinutes - a.totalMinutes);
  };

  const formatMinutes = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const formatHours = (minutes: number) => {
    return (minutes / 60).toFixed(1);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={() => navigate("/dashboard")}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-all"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (activities.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center animate-fade-in">
        <div className="text-center max-w-2xl px-6">
          <div className="mb-8 relative">
            <img 
              src="https://mocha-cdn.com/019af7ec-842c-7058-8cb2-aa85d5b800d9/empty-state.png"
              alt="No data illustration"
              className="w-full max-w-md mx-auto rounded-2xl shadow-soft opacity-90 animate-float"
            />
          </div>
          
          <h2 className="text-3xl font-display font-bold text-slate-800 mb-3">
            No Data Available
          </h2>
          
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            No activities tracked for {new Date(date + "T00:00:00").toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}. Start tracking your time to see beautiful insights and analytics!
          </p>
          
          <button
            onClick={() => navigate("/dashboard")}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-ocean-600 text-white font-medium rounded-lg hover:from-primary-700 hover:to-ocean-700 transition-all duration-300 shadow-glow hover:shadow-glow-lg transform hover:scale-105"
          >
            <ArrowLeft className="w-5 h-5" />
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const totalMinutes = activities.reduce((sum, a) => sum + a.duration_minutes, 0);
  const categorySummary = getCategorySummary();

  const pieData = categorySummary.map((item) => ({
    name: item.category,
    value: item.totalMinutes,
    percentage: item.percentage,
  }));

  const barData = activities.map((activity) => ({
    name: activity.name.length > 20 ? activity.name.substring(0, 20) + "..." : activity.name,
    minutes: activity.duration_minutes,
    category: activity.category,
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="animate-slide-up">
          <h1 className="text-4xl font-display font-bold bg-gradient-to-r from-primary-600 via-ocean-600 to-primary-700 bg-clip-text text-transparent mb-2">
            Analytics
          </h1>
          <p className="text-slate-600">
            Insights for {new Date(date + "T00:00:00").toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </div>

        <button
          onClick={() => navigate("/dashboard")}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-md rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 text-slate-700 hover:text-primary-600 animate-slide-up"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card card-hover animate-card-entry" style={{ animationDelay: "0ms" }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center shadow-sm">
              <Clock className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600 font-medium">Total Hours</p>
              <p className="text-3xl font-bold text-slate-800">{formatHours(totalMinutes)}h</p>
            </div>
          </div>
        </div>

        <div className="card card-hover animate-card-entry" style={{ animationDelay: "100ms" }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-ocean-100 to-ocean-200 rounded-xl flex items-center justify-center shadow-sm">
              <Activity className="w-6 h-6 text-ocean-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600 font-medium">Activities</p>
              <p className="text-3xl font-bold text-slate-800">{activities.length}</p>
            </div>
          </div>
        </div>

        <div className="card card-hover animate-card-entry" style={{ animationDelay: "200ms" }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-secondary-100 to-secondary-200 rounded-xl flex items-center justify-center shadow-sm">
              <Calendar className="w-6 h-6 text-secondary-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600 font-medium">Categories</p>
              <p className="text-3xl font-bold text-slate-800">{categorySummary.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card animate-card-entry" style={{ animationDelay: "300ms" }}>
          <h2 className="text-xl font-semibold text-slate-800 mb-6 flex items-center gap-2">
            <PieChartIcon className="w-5 h-5 text-primary-600" />
            Time by Category
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name} (${((entry.percent || 0) * 100).toFixed(1)}%)`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[entry.name] || "#64748b"} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => formatMinutes(value)}
                  contentStyle={{
                    backgroundColor: "rgba(255, 255, 255, 0.95)",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card animate-card-entry" style={{ animationDelay: "400ms" }}>
          <h2 className="text-xl font-semibold text-slate-800 mb-6 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary-600" />
            Activity Durations
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  label={{ value: "Minutes", angle: -90, position: "insideLeft", style: { fill: "#64748b" } }}
                />
                <Tooltip
                  formatter={(value: number) => [`${value} minutes`, "Duration"]}
                  contentStyle={{
                    backgroundColor: "rgba(255, 255, 255, 0.95)",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                  }}
                />
                <Bar dataKey="minutes" radius={[8, 8, 0, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[entry.category] || "#64748b"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card animate-card-entry" style={{ animationDelay: "500ms" }}>
        <h2 className="text-xl font-semibold text-slate-800 mb-6">Category Summary</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categorySummary.map((item) => {
            const Icon = CATEGORY_ICONS[item.category] || MoreHorizontal;
            return (
              <div
                key={item.category}
                className="p-4 rounded-xl border-2 hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
                style={{
                  borderColor: CATEGORY_COLORS[item.category] || "#64748b",
                  backgroundColor: `${CATEGORY_COLORS[item.category] || "#64748b"}10`,
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shadow-sm"
                    style={{ backgroundColor: CATEGORY_COLORS[item.category] || "#64748b" }}
                  >
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="font-semibold text-slate-800">{item.category}</h3>
                </div>
                <p className="text-2xl font-bold text-slate-800 mb-1">{formatMinutes(item.totalMinutes)}</p>
                <p className="text-sm text-slate-600">
                  {item.count} {item.count === 1 ? "activity" : "activities"} • {item.percentage.toFixed(1)}%
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, Clock, AlertCircle, BarChart3, CheckCircle } from "lucide-react";
import { useActivities } from "@/react-app/hooks/useActivities";
import ActivityForm from "@/react-app/components/ActivityForm";
import ActivityItem from "@/react-app/components/ActivityItem";

export default function DashboardPage() {
  const navigate = useNavigate();
  const today = new Date().toISOString().split("T")[0];
  const [selectedDate, setSelectedDate] = useState(today);

  const {
    activities,
    isLoading,
    error,
    totalMinutes,
    remainingMinutes,
    createActivity,
    updateActivity,
    deleteActivity,
  } = useActivities(selectedDate);

  const formatMinutes = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const handleCreateActivity = async (data: {
    name: string;
    category: string;
    duration_minutes: number;
  }) => {
    await createActivity({
      ...data,
      activity_date: selectedDate,
    });
  };

  const handleAnalyse = () => {
    navigate(`/analytics?date=${selectedDate}`);
  };

  const isFullDay = totalMinutes >= 1440;
  const completionPercentage = Math.min((totalMinutes / 1440) * 100, 100);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="animate-slide-up">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent mb-2">
            Dashboard
          </h1>
          <p className="text-slate-600">Track your time and manage your activities</p>
        </div>

        <div className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-md rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 animate-slide-up">
          <Calendar className="w-5 h-5 text-indigo-600" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="outline-none bg-transparent text-slate-800 font-medium cursor-pointer"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/90 backdrop-blur-md rounded-xl shadow-lg border border-slate-200 p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 animate-card-entry" style={{ animationDelay: "0ms" }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-indigo-200 rounded-lg flex items-center justify-center shadow-sm">
              <Clock className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600 font-medium">Total Time</p>
              <p className="text-2xl font-bold text-slate-800">{formatMinutes(totalMinutes)}</p>
            </div>
          </div>
          <div className="mt-3 h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full transition-all duration-500"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur-md rounded-xl shadow-lg border border-slate-200 p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 animate-card-entry" style={{ animationDelay: "100ms" }}>
          <div className="flex items-center gap-3 mb-2">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center shadow-sm transition-all duration-300 ${
              remainingMinutes > 0 
                ? "bg-gradient-to-br from-green-100 to-green-200" 
                : "bg-gradient-to-br from-emerald-100 to-emerald-200"
            }`}>
              {remainingMinutes > 0 ? (
                <Clock className="w-5 h-5 text-green-600" />
              ) : (
                <CheckCircle className="w-5 h-5 text-emerald-600" />
              )}
            </div>
            <div>
              <p className="text-sm text-slate-600 font-medium">
                {remainingMinutes > 0 ? "Remaining" : "Complete"}
              </p>
              <p className="text-2xl font-bold text-slate-800">{formatMinutes(Math.abs(remainingMinutes))}</p>
            </div>
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur-md rounded-xl shadow-lg border border-slate-200 p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 animate-card-entry" style={{ animationDelay: "200ms" }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center shadow-sm">
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600 font-medium">Activities</p>
              <p className="text-2xl font-bold text-slate-800">{activities.length}</p>
            </div>
          </div>
        </div>
      </div>

      {isFullDay && (
        <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-lg shadow-sm animate-fade-in">
          <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5" />
          <div className="flex-1">
            <h3 className="font-semibold text-emerald-900 mb-1">Day Complete!</h3>
            <p className="text-sm text-emerald-800 mb-3">
              You've successfully allocated all 24 hours. Ready to analyze your day?
            </p>
            <button
              onClick={handleAnalyse}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-600 to-green-600 text-white font-medium rounded-lg hover:from-emerald-700 hover:to-green-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
            >
              <BarChart3 className="w-4 h-4" />
              Analyse Day
            </button>
          </div>
        </div>
      )}

      {!isFullDay && totalMinutes > 0 && (
        <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg shadow-sm animate-fade-in">
          <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
          <div className="flex-1">
            <h3 className="font-semibold text-blue-900 mb-1">Keep Going!</h3>
            <p className="text-sm text-blue-800 mb-3">
              {formatMinutes(remainingMinutes)} remaining to complete your day. The Analyse button will activate when you reach 24 hours.
            </p>
            <button
              disabled
              className="inline-flex items-center gap-2 px-4 py-2 bg-slate-300 text-slate-500 font-medium rounded-lg cursor-not-allowed opacity-60"
            >
              <BarChart3 className="w-4 h-4" />
              Analyse Day (Locked)
            </button>
          </div>
        </div>
      )}

      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-slate-200 p-6 animate-card-entry" style={{ animationDelay: "300ms" }}>
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-slate-800 mb-4">
            Activities for {new Date(selectedDate + "T00:00:00").toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </h2>

          <ActivityForm
            remainingMinutes={remainingMinutes}
            onSubmit={handleCreateActivity}
          />
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 animate-fade-in">
            {error}
          </div>
        )}

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
          </div>
        ) : activities.length === 0 ? (
          <div className="text-center py-12 text-slate-500 animate-fade-in">
            No activities tracked for this date. Add your first activity above!
          </div>
        ) : (
          <div className="space-y-3">
            {activities.map((activity, index) => (
              <div
                key={activity.id}
                className="animate-slide-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <ActivityItem
                  activity={activity}
                  remainingMinutes={remainingMinutes}
                  onUpdate={updateActivity}
                  onDelete={deleteActivity}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { useState } from "react";
import { Edit2, Trash2, Save, X, Briefcase, Dumbbell, BookOpen, Heart, Moon, Utensils, Tv, MoreHorizontal } from "lucide-react";
import { ACTIVITY_CATEGORIES } from "@/shared/types";
import type { Activity } from "@/shared/types";

interface ActivityItemProps {
  activity: Activity;
  remainingMinutes: number;
  onUpdate: (id: number, data: { name?: string; category?: string; duration_minutes?: number }) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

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

export default function ActivityItem({
  activity,
  remainingMinutes,
  onUpdate,
  onDelete,
}: ActivityItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(activity.name);
  const [category, setCategory] = useState(activity.category);
  const [duration, setDuration] = useState(activity.duration_minutes.toString());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpdate = async () => {
    setError(null);
    const durationMinutes = parseInt(duration, 10);

    if (isNaN(durationMinutes) || durationMinutes < 1) {
      setError("Duration must be at least 1 minute");
      return;
    }

    const maxAllowed = remainingMinutes + activity.duration_minutes;
    if (durationMinutes > maxAllowed) {
      setError(`Duration cannot exceed ${maxAllowed} minutes`);
      return;
    }

    setIsSubmitting(true);
    try {
      await onUpdate(activity.id, {
        name: name !== activity.name ? name : undefined,
        category: category !== activity.category ? category : undefined,
        duration_minutes: durationMinutes !== activity.duration_minutes ? durationMinutes : undefined,
      });
      setIsEditing(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update activity");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this activity?")) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onDelete(activity.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete activity");
      setIsSubmitting(false);
    }
  };

  const getCategoryStyles = (cat: string) => {
    const styles: Record<string, { bg: string; text: string; border: string }> = {
      Work: { bg: "bg-primary-100", text: "text-primary-700", border: "border-primary-200" },
      Exercise: { bg: "bg-forest-100", text: "text-forest-700", border: "border-forest-200" },
      Study: { bg: "bg-purple-100", text: "text-purple-700", border: "border-purple-200" },
      Personal: { bg: "bg-secondary-100", text: "text-secondary-700", border: "border-secondary-200" },
      Sleep: { bg: "bg-primary-100", text: "text-primary-700", border: "border-primary-200" },
      Meals: { bg: "bg-sunset-100", text: "text-sunset-700", border: "border-sunset-200" },
      Entertainment: { bg: "bg-ocean-100", text: "text-ocean-700", border: "border-ocean-200" },
      Other: { bg: "bg-slate-100", text: "text-slate-700", border: "border-slate-200" },
    };
    return styles[cat] || styles.Other;
  };

  const Icon = CATEGORY_ICONS[activity.category] || MoreHorizontal;
  const styles = getCategoryStyles(activity.category);

  if (isEditing) {
    return (
      <div className="p-4 bg-gradient-to-br from-white to-slate-50 rounded-xl border border-slate-200 shadow-md space-y-3 animate-slide-up">
        {error && (
          <div className="px-3 py-2 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm animate-fade-in">
            {error}
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={200}
            className="input text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input text-sm cursor-pointer"
            >
              {ACTIVITY_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Duration (min)</label>
            <input
              type="number"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              min="1"
              className="input text-sm"
            />
          </div>
        </div>

        <div className="flex gap-2 pt-1">
          <button
            onClick={handleUpdate}
            disabled={isSubmitting}
            className="btn btn-primary text-sm"
          >
            <Save className="w-4 h-4" />
            Save
          </button>
          <button
            onClick={() => setIsEditing(false)}
            disabled={isSubmitting}
            className="btn btn-secondary text-sm"
          >
            <X className="w-4 h-4" />
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="group flex items-center justify-between p-4 bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5">
      <div className="flex-1 flex items-center gap-3">
        <div className={`w-10 h-10 ${styles.bg} rounded-lg flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300`}>
          <Icon className={`w-5 h-5 ${styles.text}`} />
        </div>
        <div>
          <h4 className="font-semibold text-slate-800 group-hover:text-primary-700 transition-colors duration-200">
            {activity.name}
          </h4>
          <div className="flex items-center gap-2 mt-1">
            <span className={`px-2.5 py-1 text-xs font-medium rounded-full border transition-all duration-200 ${styles.bg} ${styles.text} ${styles.border}`}>
              {activity.category}
            </span>
            <span className="text-sm text-slate-600 font-medium">
              {Math.floor(activity.duration_minutes / 60)}h {activity.duration_minutes % 60}m
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button
          onClick={() => setIsEditing(true)}
          className="p-2 rounded-lg text-slate-600 hover:bg-primary-50 hover:text-primary-700 transition-all duration-200 transform hover:scale-110"
          title="Edit activity"
        >
          <Edit2 className="w-4 h-4" />
        </button>
        <button
          onClick={handleDelete}
          disabled={isSubmitting}
          className="p-2 rounded-lg text-red-600 hover:bg-red-50 hover:text-red-700 transition-all duration-200 disabled:opacity-50 transform hover:scale-110"
          title="Delete activity"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

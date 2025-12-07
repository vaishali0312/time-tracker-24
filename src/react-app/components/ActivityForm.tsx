import { useState } from "react";
import { Plus, X, Briefcase, Dumbbell, BookOpen, Heart, Moon, Utensils, Tv, MoreHorizontal } from "lucide-react";
import { ACTIVITY_CATEGORIES } from "@/shared/types";

interface ActivityFormProps {
  remainingMinutes: number;
  onSubmit: (data: {
    name: string;
    category: string;
    duration_minutes: number;
  }) => Promise<void>;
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

export default function ActivityForm({
  remainingMinutes,
  onSubmit,
}: ActivityFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState<string>(ACTIVITY_CATEGORIES[0]);
  const [duration, setDuration] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const durationMinutes = parseInt(duration, 10);

    if (isNaN(durationMinutes) || durationMinutes < 1) {
      setError("Duration must be at least 1 minute");
      return;
    }

    if (durationMinutes > remainingMinutes) {
      setError(`Duration cannot exceed ${remainingMinutes} minutes (remaining time for today)`);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit({
        name,
        category,
        duration_minutes: durationMinutes,
      });
      setName("");
      setCategory(ACTIVITY_CATEGORIES[0]);
      setDuration("");
      setIsOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add activity");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="btn btn-primary w-full shadow-glow"
      >
        <Plus className="w-5 h-5 transition-transform group-hover:rotate-90" />
        Add Activity
      </button>
    );
  }

  const Icon = CATEGORY_ICONS[category] || MoreHorizontal;

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-5 bg-gradient-to-br from-slate-50 to-slate-100/50 rounded-xl border border-slate-200 shadow-sm animate-slide-up">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-ocean-500 rounded-lg flex items-center justify-center shadow-sm">
            <Icon className="w-4 h-4 text-white" />
          </div>
          <h3 className="font-semibold text-slate-800 text-lg">New Activity</h3>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="text-slate-400 hover:text-slate-600 transition-all duration-200 hover:rotate-90 transform"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {error && (
        <div className="px-4 py-2.5 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm animate-fade-in">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Activity Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Morning workout"
          required
          maxLength={200}
          className="input"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Category
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="input cursor-pointer"
        >
          {ACTIVITY_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Duration (minutes)
        </label>
        <input
          type="number"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          placeholder="e.g., 30"
          required
          min="1"
          max={remainingMinutes}
          className="input"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={isSubmitting || remainingMinutes <= 0}
          className="btn btn-primary flex-1 shadow-glow"
        >
          {isSubmitting ? "Adding..." : "Add Activity"}
        </button>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="btn btn-secondary"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

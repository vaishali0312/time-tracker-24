export interface Activity {
  id: number;
  user_id: string;
  activity_date: string;
  name: string;
  category: string;
  duration_minutes: number;
  created_at: string;
  updated_at: string;
}

export interface CreateActivityRequest {
  activity_date: string;
  name: string;
  category: string;
  duration_minutes: number;
}

export interface UpdateActivityRequest {
  name?: string;
  category?: string;
  duration_minutes?: number;
}

export const ACTIVITY_CATEGORIES = [
  "Work",
  "Exercise",
  "Study",
  "Personal",
  "Sleep",
  "Meals",
  "Entertainment",
  "Other",
] as const;

export type ActivityCategory = typeof ACTIVITY_CATEGORIES[number];

import { useState, useEffect, useCallback } from "react";
import type { Activity, CreateActivityRequest, UpdateActivityRequest } from "@/shared/types";

export function useActivities(date: string) {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchActivities = useCallback(async () => {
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
  }, [date]);

  useEffect(() => {
    fetchActivities();
  }, [fetchActivities]);

  const createActivity = async (data: CreateActivityRequest) => {
    const response = await fetch("/api/activities", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Failed to create activity");
    }

    await fetchActivities();
  };

  const updateActivity = async (id: number, data: UpdateActivityRequest) => {
    const response = await fetch(`/api/activities/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Failed to update activity");
    }

    await fetchActivities();
  };

  const deleteActivity = async (id: number) => {
    const response = await fetch(`/api/activities/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete activity");
    }

    await fetchActivities();
  };

  const totalMinutes = activities.reduce(
    (sum, activity) => sum + activity.duration_minutes,
    0
  );

  const remainingMinutes = 1440 - totalMinutes;

  return {
    activities,
    isLoading,
    error,
    totalMinutes,
    remainingMinutes,
    createActivity,
    updateActivity,
    deleteActivity,
    refetch: fetchActivities,
  };
}

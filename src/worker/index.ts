import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import {
  exchangeCodeForSessionToken,
  getOAuthRedirectUrl,
  authMiddleware,
  deleteSession,
  MOCHA_SESSION_TOKEN_COOKIE_NAME,
} from "@getmocha/users-service/backend";
import { getCookie, setCookie } from "hono/cookie";
import type { Activity } from "@/shared/types";

const app = new Hono<{ Bindings: Env }>();

// Obtain redirect URL from the Mocha Users Service
app.get("/api/oauth/google/redirect_url", async (c) => {
  const redirectUrl = await getOAuthRedirectUrl("google", {
    apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
    apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
  });

  return c.json({ redirectUrl }, 200);
});

// Exchange the code for a session token
app.post("/api/sessions", async (c) => {
  const body = await c.req.json();

  if (!body.code) {
    return c.json({ error: "No authorization code provided" }, 400);
  }

  const sessionToken = await exchangeCodeForSessionToken(body.code, {
    apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
    apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
  });

  setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, sessionToken, {
    httpOnly: true,
    path: "/",
    sameSite: "none",
    secure: true,
    maxAge: 60 * 24 * 60 * 60, // 60 days
  });

  return c.json({ success: true }, 200);
});

// Get the current user object for the frontend
app.get("/api/users/me", authMiddleware, async (c) => {
  return c.json(c.get("user"));
});

// Call this from the frontend to log out the user
app.get("/api/logout", async (c) => {
  const sessionToken = getCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME);

  if (typeof sessionToken === "string") {
    await deleteSession(sessionToken, {
      apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
      apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
    });
  }

  setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, "", {
    httpOnly: true,
    path: "/",
    sameSite: "none",
    secure: true,
    maxAge: 0,
  });

  return c.json({ success: true }, 200);
});

// Activity API endpoints
const createActivitySchema = z.object({
  activity_date: z.string(),
  name: z.string().min(1).max(200),
  category: z.string().min(1).max(50),
  duration_minutes: z.number().int().min(1).max(1440),
});

const updateActivitySchema = z.object({
  name: z.string().min(1).max(200).optional(),
  category: z.string().min(1).max(50).optional(),
  duration_minutes: z.number().int().min(1).max(1440).optional(),
});

// Get activities for a specific date
app.get("/api/activities/:date", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  const date = c.req.param("date");

  const { results } = await c.env.DB.prepare(
    "SELECT * FROM activities WHERE user_id = ? AND activity_date = ? ORDER BY created_at DESC"
  )
    .bind(user.id, date)
    .all<Activity>();

  return c.json(results);
});

// Create a new activity
app.post(
  "/api/activities",
  authMiddleware,
  zValidator("json", createActivitySchema),
  async (c) => {
    const user = c.get("user");
    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const body = c.req.valid("json");

    // Check total minutes for the day
    const totalResult = await c.env.DB.prepare(
      "SELECT COALESCE(SUM(duration_minutes), 0) as total_minutes FROM activities WHERE user_id = ? AND activity_date = ?"
    )
      .bind(user.id, body.activity_date)
      .first<{ total_minutes: number }>();

    const total_minutes = totalResult?.total_minutes || 0;

    if (total_minutes + body.duration_minutes > 1440) {
      return c.json(
        {
          error: "Total minutes for this date cannot exceed 1440 (24 hours)",
        },
        400
      );
    }

    const result = await c.env.DB.prepare(
      "INSERT INTO activities (user_id, activity_date, name, category, duration_minutes, updated_at) VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP) RETURNING *"
    )
      .bind(
        user.id,
        body.activity_date,
        body.name,
        body.category,
        body.duration_minutes
      )
      .first<Activity>();

    return c.json(result, 201);
  }
);

// Update an activity
app.put(
  "/api/activities/:id",
  authMiddleware,
  zValidator("json", updateActivitySchema),
  async (c) => {
    const user = c.get("user");
    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const activityId = c.req.param("id");
    const body = c.req.valid("json");

    // Get the existing activity
    const existing = await c.env.DB.prepare(
      "SELECT * FROM activities WHERE id = ? AND user_id = ?"
    )
      .bind(activityId, user.id)
      .first<Activity>();

    if (!existing) {
      return c.json({ error: "Activity not found" }, 404);
    }

    // If duration is being updated, check total minutes
    if (body.duration_minutes !== undefined) {
      const totalResult = await c.env.DB.prepare(
        "SELECT COALESCE(SUM(duration_minutes), 0) as total_minutes FROM activities WHERE user_id = ? AND activity_date = ? AND id != ?"
      )
        .bind(user.id, existing.activity_date, activityId)
        .first<{ total_minutes: number }>();

      const total_minutes = totalResult?.total_minutes || 0;

      if (total_minutes + body.duration_minutes > 1440) {
        return c.json(
          {
            error: "Total minutes for this date cannot exceed 1440 (24 hours)",
          },
          400
        );
      }
    }

    // Build update query
    const updates: string[] = [];
    const values: (string | number)[] = [];

    if (body.name !== undefined) {
      updates.push("name = ?");
      values.push(body.name);
    }
    if (body.category !== undefined) {
      updates.push("category = ?");
      values.push(body.category);
    }
    if (body.duration_minutes !== undefined) {
      updates.push("duration_minutes = ?");
      values.push(body.duration_minutes);
    }

    if (updates.length === 0) {
      return c.json(existing);
    }

    updates.push("updated_at = CURRENT_TIMESTAMP");
    values.push(activityId, user.id);

    const result = await c.env.DB.prepare(
      `UPDATE activities SET ${updates.join(", ")} WHERE id = ? AND user_id = ? RETURNING *`
    )
      .bind(...values)
      .first<Activity>();

    return c.json(result);
  }
);

// Delete an activity
app.delete("/api/activities/:id", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  const activityId = c.req.param("id");

  const existing = await c.env.DB.prepare(
    "SELECT * FROM activities WHERE id = ? AND user_id = ?"
  )
    .bind(activityId, user.id)
    .first<Activity>();

  if (!existing) {
    return c.json({ error: "Activity not found" }, 404);
  }

  await c.env.DB.prepare("DELETE FROM activities WHERE id = ? AND user_id = ?")
    .bind(activityId, user.id)
    .run();

  return c.json({ success: true });
});

export default app;

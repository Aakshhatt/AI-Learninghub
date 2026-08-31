import request from "./api";

// Call once per app load while logged in. Returns the current streak count.
export const pingStreak = async () => {
  const data = await request("/streak/ping", { method: "POST" });
  return data.streakDays;
};

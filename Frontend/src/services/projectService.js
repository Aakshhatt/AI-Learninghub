import request from "./api";

// Submits a GitHub project for AI review. Returns { message, verdict, progress, ... }
export const submitProject = async (payload) => {
  const data = await request("/projects/submit", {
    method: "POST",
    body: payload,
  });
  return data;
};

export const getSubmissions = async () => {
  const data = await request("/projects");
  return data.submissions || [];
};

import request from "./api";

// Returns array of { courseId, title, tags, percent, verified, resourcesCompleted, lastAccessed }
export const getProgress = async () => {
  const data = await request("/progress");
  return data.progress || [];
};

// Upserts SELF-REPORTED progress for a course (e.g. which free resources
// you've checked off). Capped below 100% by the backend — a course can
// only be marked fully complete via verifyCourseProject below.
export const saveProgress = async ({ courseId, title, percent, resourcesCompleted, tags }) => {
  const data = await request("/progress", {
    method: "PUT",
    body: { courseId, title, percent, resourcesCompleted, tags },
  });
  return data.progress || [];
};

// Submits a real project (e.g. a GitHub repo) for a course. The backend
// fetches the repo and has an AI reviewer check it against the course
// before marking it complete. title/description/tags are needed for
// AI-recommended courses, which don't exist in the static catalog the
// backend also checks. Throws with a human-readable message (including the
// AI's reason) if the project doesn't pass.
export const verifyCourseProject = async ({
  courseId,
  githubUrl,
  title,
  description,
  tags,
}) => {
  const data = await request("/progress/verify", {
    method: "POST",
    body: { courseId, githubUrl, title, description, tags },
  });
  return data;
};

import request from "./api";

export const getRoadmapProgress = async () => {
  const data = await request("/roadmap");
  return data;
};

export const selectTrack = async (trackId) => {
  const data = await request("/roadmap/select-track", {
    method: "POST",
    body: { trackId },
  });
  return data;
};

// Persists the full AI-generated track (one of the 3 options from
// suggestAIRoadmapTracks, see aiService.js) the user picked as their roadmap.
export const selectAITrack = async (track) => {
  const data = await request("/roadmap/select-ai-track", {
    method: "POST",
    body: { track },
  });
  return data;
};

// AI verifies the submitted project against the step's assigned project
// before the next step unlocks. Throws with the AI's reason if it doesn't pass.
export const completeStep = async ({
  stepIndex,
  proofLink,
  projectTitle,
  projectDescription,
  skills,
}) => {
  const data = await request("/roadmap/complete-step", {
    method: "POST",
    body: { stepIndex, proofLink, projectTitle, projectDescription, skills },
  });
  return data;
};

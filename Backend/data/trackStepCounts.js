// Mirrors data/careerTracks.js on the frontend, but only what the backend
// needs to validate progression: track ids and how many steps each has.
// The actual step/project content lives in the frontend.

const trackStepCounts = {
  "full-stack": 6,
  "ai-ml": 6,
  "data-science": 6,
  mobile: 6,
  "backend-devops": 6,
};

export default trackStepCounts;

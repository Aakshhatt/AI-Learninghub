const COLOR_PALETTE = [
  "#5b8def", "#a855f7", "#22c55e", "#f59e0b",
  "#ec4899", "#38bdf8", "#f43f5e", "#84cc16",
];

// Converts Profile's skill names into REAL progress data, where
// currentLevel comes only from AI-verified project submissions tagged
// with that skill (max score among verified submissions), never from a
// self-reported dropdown. Skills with no verified submission show 0%.
export function computeVerifiedSkills(profileSkills, submissions = []) {
  if (!Array.isArray(profileSkills)) return [];

  return profileSkills
    .filter((s) => s.name)
    .map((s, index) => {
      const matching = submissions.filter(
        (sub) =>
          sub.verified &&
          sub.skillName &&
          sub.skillName.toLowerCase() === s.name.toLowerCase()
      );

      const currentLevel =
        matching.length > 0 ? Math.max(...matching.map((m) => m.score)) : 0;

      return {
        id: `${s.name.toLowerCase().replace(/\s+/g, "-")}-${index}`,
        name: s.name,
        category: currentLevel > 0 ? "AI Verified" : "Not yet verified",
        icon: "🧠",
        color: COLOR_PALETTE[index % COLOR_PALETTE.length],
        currentLevel,
        targetLevel: 100,
        verifiedCount: matching.length,
      };
    });
}

export default computeVerifiedSkills;

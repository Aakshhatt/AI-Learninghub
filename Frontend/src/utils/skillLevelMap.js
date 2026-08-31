// Maps the level labels used in Profile's skill form to percentages
const LEVEL_TO_PERCENT = {
  Beginner: 20,
  Basic: 40,
  Intermediate: 60,
  Advanced: 80,
  Expert: 95,
};

const COLOR_PALETTE = [
  "#5b8def", "#a855f7", "#22c55e", "#f59e0b",
  "#ec4899", "#38bdf8", "#f43f5e", "#84cc16",
];

// Converts Profile's skill objects ({ name, level, experience })
// into the shape Skills page components expect
// ({ id, name, category, icon, color, currentLevel, targetLevel })
export function mapProfileSkillsToSkillsData(profileSkills) {
  if (!Array.isArray(profileSkills)) return [];

  return profileSkills
    .filter((s) => s.name)
    .map((s, index) => {
      const currentLevel = LEVEL_TO_PERCENT[s.level] ?? 40;
      const targetLevel = Math.min(95, currentLevel + 20);

      return {
        id: `${s.name.toLowerCase().replace(/\s+/g, "-")}-${index}`,
        name: s.name,
        category: "From Profile",
        icon: "🧠",
        color: COLOR_PALETTE[index % COLOR_PALETTE.length],
        currentLevel,
        targetLevel,
      };
    });
}

export default mapProfileSkillsToSkillsData;
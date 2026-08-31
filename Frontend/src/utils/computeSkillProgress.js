// Turns a self-declared profile skill into a REAL progress percentage.
// "Current" only moves when there's actual verified evidence: an
// AI-verified course project (see services/progressService) or a completed
// roadmap step (see services/roadmapService), whose tags/skills genuinely
// relate to the skill name. The self-picked level from the Profile page is
// kept only as the aspirational "target", never as "current" — that was
// the bug (a brand-new "Advanced" skill showing 80% before any practice).

import coursesCatalog from "../data/coursesCatalog";
import { getTrackById } from "../data/careerTracks";

const LEVEL_TO_TARGET = {
  Beginner: 40,
  Basic: 55,
  Intermediate: 70,
  Advanced: 85,
  Expert: 95,
};

const COLOR_PALETTE = [
  "#5b8def", "#a855f7", "#22c55e", "#f59e0b",
  "#ec4899", "#38bdf8", "#f43f5e", "#84cc16",
];

const norm = (s) => (s || "").toLowerCase().trim();

function relatesTo(skillName, tags = []) {
  const s = norm(skillName);
  if (!s) return false;
  return tags.some((tag) => {
    const t = norm(tag);
    return t && (t.includes(s) || s.includes(t));
  });
}

// profileSkills: [{ name, level }] from the Profile page
// courseProgress: array from getProgress() — only entries with verified:true count
// roadmap: result of getRoadmapProgress() — { roadmapTrackId, unlockedStepIndex }
export function computeSkillProgress({ profileSkills = [], courseProgress = [], roadmap = null }) {
  // Every piece of REAL, verified evidence, as groups of tags/skills.
  const evidenceGroups = [];

  courseProgress
    .filter((p) => p.verified)
    .forEach((p) => {
      // Prefer tags stored directly on the progress record (works for both
      // static catalog courses and AI-recommended ones, which have no
      // catalog entry). Fall back to a catalog lookup for older records
      // saved before tags were stored this way.
      if (Array.isArray(p.tags) && p.tags.length > 0) {
        evidenceGroups.push(p.tags);
        return;
      }
      const course = coursesCatalog.find((c) => String(c.id) === String(p.courseId));
      if (course) evidenceGroups.push(course.tags || []);
    });

  if (roadmap?.roadmapTrackId) {
    const track = getTrackById(roadmap.roadmapTrackId);
    const unlocked = roadmap.unlockedStepIndex || 0;
    if (track) {
      track.steps.forEach((step, index) => {
        if (index < unlocked) evidenceGroups.push(step.skills || []);
      });
    }
  }

  return profileSkills
    .filter((s) => s.name)
    .map((s, index) => {
      const verifiedCount = evidenceGroups.filter((tags) => relatesTo(s.name, tags)).length;
      const currentLevel = verifiedCount === 0 ? 0 : Math.min(95, verifiedCount * 25);
      const targetLevel = Math.min(99, Math.max(currentLevel + 5, LEVEL_TO_TARGET[s.level] ?? 55));

      return {
        id: `${s.name.toLowerCase().replace(/\s+/g, "-")}-${index}`,
        name: s.name,
        category: "From Profile",
        icon: "🧠",
        color: COLOR_PALETTE[index % COLOR_PALETTE.length],
        currentLevel,
        targetLevel,
        verifiedCount,
      };
    });
}

export default computeSkillProgress;

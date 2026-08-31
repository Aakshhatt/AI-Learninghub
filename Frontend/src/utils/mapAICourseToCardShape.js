// Adapts an AI-recommended course (from services/aiService.getAIRecommendedCourses)
// into the shape the existing course UI (CourseCard, ContinueLearning,
// CourseProgressPanel) already expects — so AI-generated recommendations can
// use the exact same cards, resource checklist, and AI-verification flow as
// before, instead of needing a separate UI.

const CATEGORY_ICONS = {
  "Frontend": "🎨",
  "Backend": "🛠️",
  "AI/ML": "🤖",
  "Data": "📊",
  "DevOps": "☁️",
  "Mobile": "📱",
};

const LEVEL_LESSONS = {
  Beginner: 8,
  Intermediate: 12,
  Advanced: 16,
};

export function mapAICourseToCardShape(aiCourse) {
  const tags = Array.isArray(aiCourse.tags) ? aiCourse.tags : [];

  // No real resource links exist yet for an AI-generated topic — turn each
  // suggested search query into an actual search link, clearly labeled, so
  // it's still genuinely clickable rather than a dead placeholder.
  const freeResources = (aiCourse.resourceSearchQueries || []).map((query) => ({
    title: query,
    url: `https://www.google.com/search?q=${encodeURIComponent(`${query} free tutorial`)}`,
  }));

  const githubTopicUrl = tags.length
    ? `https://github.com/topics/${encodeURIComponent(
        tags[0].toLowerCase().replace(/\s+/g, "-")
      )}`
    : null;

  return {
    id: aiCourse.id,
    title: aiCourse.title,
    description: aiCourse.description || "",
    category: aiCourse.category || "General",
    level: aiCourse.level || "Beginner",
    tags,
    whyRecommended: aiCourse.whyRecommended || "",
    icon: CATEGORY_ICONS[aiCourse.category] || "🤖",
    duration: "Self-paced",
    lessons: LEVEL_LESSONS[aiCourse.level] || 10,
    freeResources,
    githubTopicUrl,
    aiRecommended: true,
  };
}

export default mapAICourseToCardShape;

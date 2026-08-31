import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getProgress } from "../services/progressService";
import { getSubmissions } from "../services/projectService";
import coursesCatalog from "../data/coursesCatalog";

export function useLearningStats() {
  const { isLoggedIn } = useAuth();

  const [stats, setStats] = useState({
    courses: coursesCatalog.map((c) => ({ ...c, progress: 0 })),
    overallProgress: 0,
    coursesStarted: 0,
    coursesCompleted: 0,
    learningHours: 0,
    achievements: 0,
    newAchievementsThisMonth: 0,
  });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      try {
        const [progress, submissions] = await Promise.all([
          getProgress(),
          getSubmissions(),
        ]);
        if (!isMounted) return;

        const progressMap = {};
        progress.forEach((p) => {
          progressMap[p.courseId] = p;
        });

        const courses = coursesCatalog.map((c) => ({
          ...c,
          progress: progressMap[String(c.id)]?.percent || 0,
          lastAccessed: progressMap[String(c.id)]?.lastAccessed || null,
        }));

        const started = courses.filter((c) => c.progress > 0);
        const completed = courses.filter((c) => c.progress >= 100);

        const overallProgress =
          started.length > 0
            ? Math.round(
                started.reduce((sum, c) => sum + c.progress, 0) /
                  started.length
              )
            : 0;

        const learningHours = courses.reduce((sum, c) => {
          return sum + ((c.durationHours || 0) * c.progress) / 100;
        }, 0);

        // "Achievements" = real AI-verified project submissions. Nothing
        // here is self-declared — every count is an actual verified review.
        const verifiedSubmissions = submissions.filter((s) => s.verified);

        const now = new Date();
        const verifiedThisMonth = verifiedSubmissions.filter((s) => {
          const d = new Date(s.submittedAt);
          return (
            d.getMonth() === now.getMonth() &&
            d.getFullYear() === now.getFullYear()
          );
        });

        const achievements = verifiedSubmissions.length;
        const newAchievementsThisMonth = verifiedThisMonth.length;

        if (isMounted) {
          setStats({
            courses,
            overallProgress,
            coursesStarted: started.length,
            coursesCompleted: completed.length,
            learningHours: Math.round(learningHours),
            achievements,
            newAchievementsThisMonth,
          });
        }
      } catch (error) {
        console.error("Failed to load learning stats:", error);
      } finally {
        if (isMounted) setLoaded(true);
      }
    };

    if (isLoggedIn) {
      load();
    } else {
      setLoaded(true);
    }

    return () => {
      isMounted = false;
    };
  }, [isLoggedIn]);

  return { ...stats, loaded };
}

export default useLearningStats;

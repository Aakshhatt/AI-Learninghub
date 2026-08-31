import React, { useMemo } from "react";

import DashboardLayout from "../layouts/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import { useLearningStats } from "../hooks/useLearningStats";

import WelcomeCard from "../components/dashboard/WelcomeCard";
import ProgressCard from "../components/dashboard/ProgressCard";
import StreakCard from "../components/dashboard/StreakCard";
import RecentAchievements from "../components/dashboard/RecentAchievements";
import ContinueLearning from "../components/dashboard/ContinueLearning";
import AIRecommendation from "../components/dashboard/AIRecommendation";
import LearningHub from "../components/dashboard/LearningHub";
import UpcomingMilestones from "../components/dashboard/UpcomingMilestones";

import RoadmapTimeline from "../components/roadmap/RoadmapTimeline";

const Dashboard = ({ user, onLogout }) => {
  const { streakDays } = useAuth();
  const {
    overallProgress,
    achievements,
    newAchievementsThisMonth,
    courses,
    loaded: statsLoaded,
  } = useLearningStats();

  // Derive a real recommendation from actual progress data instead of a
  // fixed message.
  const recommendationMessage = useMemo(() => {
    if (!statsLoaded) return "Loading your recommendation...";

    const inProgress = courses.filter((c) => c.progress > 0 && c.progress < 100);
    if (inProgress.length > 0) {
      const leastProgressed = [...inProgress].sort((a, b) => a.progress - b.progress)[0];
      return `Keep going on "${leastProgressed.title}" — you're at ${leastProgressed.progress}%.`;
    }

    const completed = courses.filter((c) => c.progress >= 100);
    if (completed.length > 0) {
      const notStarted = courses.find((c) => c.progress === 0);
      if (notStarted) {
        return `Nice work finishing ${completed.length} course${completed.length > 1 ? "s" : ""}! Try "${notStarted.title}" next.`;
      }
      return "You've made great progress across your courses — check the Roadmap for your next project.";
    }

    return "Head to the Learning Hub to start your first course, or set a goal to get a personalized roadmap.";
  }, [courses, statsLoaded]);

  /*
  =====================================================
  DEMO / DEFAULT ROADMAP
  =====================================================

  Abhi backend/AI connect nahi hua hai.

  Isliye testing ke liye roadmap yaha rakha hai.

  Baad me isi jagah API/AI se roadmap aayega.
  =====================================================
  */

  const roadmap = useMemo(
    () => [
      {
        id: "step-1",
        title: "Programming Fundamentals",
        description:
          "Build a strong foundation in programming concepts and problem solving.",
        type: "Foundation",
        duration: "2-3 weeks",
        difficulty: "Beginner",
        prerequisite: "Basic computer knowledge",
        status: "In Progress",

        topics: [
          "Variables",
          "Data Types",
          "Conditions",
          "Loops",
          "Functions",
          "Arrays",
          "Objects",
        ],

        resources: [
          "JavaScript Documentation",
          "Practice Problems",
          "Interactive Coding Exercises",
        ],

        projects: [
          "Calculator",
          "Todo Application",
        ],
      },

      {
        id: "step-2",
        title: "JavaScript",
        description:
          "Learn modern JavaScript and understand how real applications are built.",
        type: "Core Skill",
        duration: "3-4 weeks",
        difficulty: "Intermediate",
        prerequisite: "Programming Fundamentals",
        status: "Not Started",

        topics: [
          "ES6+",
          "DOM",
          "Events",
          "Promises",
          "Async/Await",
          "Fetch API",
          "Modules",
        ],

        resources: [
          "MDN JavaScript",
          "JavaScript Practice",
          "Coding Challenges",
        ],

        projects: [
          "Weather App",
          "Quiz Application",
          "Movie Search App",
        ],
      },

      {
        id: "step-3",
        title: "React.js",
        description:
          "Learn component-based frontend development and build modern web applications.",
        type: "Frontend Development",
        duration: "3-4 weeks",
        difficulty: "Intermediate",
        prerequisite: "JavaScript",
        status: "Not Started",

        topics: [
          "Components",
          "Props",
          "State",
          "Hooks",
          "React Router",
          "Context API",
          "API Integration",
        ],

        resources: [
          "React Documentation",
          "React Practice Projects",
        ],

        projects: [
          "Learning Dashboard",
          "E-commerce UI",
          "AI Learning Platform",
        ],
      },

      {
        id: "step-4",
        title: "Backend Development",
        description:
          "Learn how servers, APIs, authentication and databases work together.",
        type: "Backend",
        duration: "4-5 weeks",
        difficulty: "Intermediate",
        prerequisite: "JavaScript + React",
        status: "Not Started",

        topics: [
          "Node.js",
          "Express.js",
          "REST API",
          "Authentication",
          "Authorization",
          "MongoDB",
          "API Security",
        ],

        resources: [
          "Node.js Documentation",
          "Express Documentation",
          "MongoDB Documentation",
        ],

        projects: [
          "Authentication API",
          "Course Management API",
        ],
      },

      {
        id: "step-5",
        title: "Full Stack Project",
        description:
          "Combine frontend, backend, database and authentication into one production-style project.",
        type: "Project",
        duration: "3-5 weeks",
        difficulty: "Advanced",
        prerequisite: "React + Backend Development",
        status: "Not Started",

        topics: [
          "Frontend",
          "Backend",
          "Database",
          "Authentication",
          "Deployment",
          "Testing",
        ],

        resources: [
          "Project Documentation",
          "GitHub",
          "Deployment Guides",
        ],

        projects: [
          "Build and Deploy a Full Stack Application",
        ],
      },
    ],
    []
  );

  return (
    <DashboardLayout
      user={user}
      onLogout={onLogout}
      title="Dashboard"
    >

      <div className="w-full max-w-6xl mx-auto space-y-6">

        {/* =================================================
            WELCOME
        ================================================= */}

        <WelcomeCard
          name={user?.name}
        />

        {/* =================================================
            QUICK STATS
        ================================================= */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <ProgressCard
            percent={overallProgress}
          />

          <StreakCard
            days={streakDays}
          />

          <RecentAchievements
            count={achievements}
            newThisMonth={newAchievementsThisMonth}
          />

        </div>

        {/* =================================================
            CONTINUE LEARNING
        ================================================= */}

        <ContinueLearning />

        {/* =================================================
            AI RECOMMENDATIONS
        ================================================= */}

        <AIRecommendation message={recommendationMessage} />

        {/* =================================================
            LEARNING HUB
        ================================================= */}

        <LearningHub />

        {/* =================================================
            UPCOMING MILESTONES
        ================================================= */}

        <UpcomingMilestones />

        {/* =================================================
            PERSONALIZED ROADMAP
        ================================================= */}

        <RoadmapTimeline
          roadmap={roadmap}
          title="Your Learning Roadmap"
          description="Follow your personalized learning journey step by step."
        />

      </div>

    </DashboardLayout>
  );
};

export default Dashboard;
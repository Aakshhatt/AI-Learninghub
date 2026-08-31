// =====================================================
// STATIC OPTIONS
// =====================================================

export const interestOptions = [
  "Web Development", "AI / ML", "Data Science", "Cyber Security",
  "Cloud Computing", "DevOps", "App Development", "Data Analytics",
  "UI / UX", "Blockchain",
];

export const skillOptions = [
  "JavaScript", "React", "Node.js", "Express.js", "MongoDB", "Python",
  "C", "C++", "Java", "SQL", "Git", "GitHub", "HTML", "CSS",
  "Tailwind CSS", "Machine Learning", "Deep Learning", "Data Structures",
  "Algorithms", "Docker", "AWS",
];

export const skillLevels = ["Beginner", "Basic", "Intermediate", "Advanced", "Expert"];

// Minimum profile completion (%) required to unlock the AI Assistant,
// Skills page, and Learning Hub — see components/common/ProfileGate.jsx.
export const MIN_PROFILE_COMPLETION = 25;

export const days = [
  "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
];

// =====================================================
// SHARED TAILWIND CLASSES
// =====================================================

export const inputClass = `
  w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl
  text-white placeholder-gray-500 outline-none
  focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30
  transition disabled:opacity-50 disabled:cursor-not-allowed
`;

export const selectClass = `${inputClass} cursor-pointer`;

export const sectionClass = "bg-brand-navy border border-white/10 rounded-2xl p-6 sm:p-8";

export const labelClass = "text-sm text-gray-400 mb-2 block";

export const toggleBtnDisabledClass = "opacity-50 cursor-not-allowed";

// =====================================================
// DEFAULT FORM DATA
// =====================================================

export const createDefaultFormData = (user) => ({
  name: user?.name || "",
  email: user?.email || "",
  phone: "",
  location: "",
  bio: "",
  avatar: "",

  education: {
    degree: "",
    branch: "",
    college: "",
    graduationYear: "",
  },

  career: {
    targetRole: "",
    targetIndustry: "",
    objective: "",
    timeline: "",
  },

  interests: [],
  skills: [],

  experience: {
    level: "",
    internships: "",
    certifications: "",
    workExperience: "",
  },

  projects: [],

  learningPreferences: {
    dailyTime: "",
    learningStyle: "",
    difficulty: "",
    availableDays: [],
  },
});

// =====================================================
// PROFILE COMPLETION CALCULATOR
// =====================================================

export function calculateProfileCompletion(data) {
  const checks = [
    Boolean(data.name),
    Boolean(data.email),
    Boolean(data.phone),
    Boolean(data.location),
    Boolean(data.bio),

    Boolean(data.education?.degree),
    Boolean(data.education?.branch),
    Boolean(data.education?.college),
    Boolean(data.education?.graduationYear),

    Boolean(data.career?.targetRole),
    Boolean(data.career?.targetIndustry),
    Boolean(data.career?.timeline),
    Boolean(data.career?.objective),

    data.interests?.length > 0,
    data.skills?.length > 0,

    Boolean(data.experience?.level),
    Boolean(data.experience?.internships),
    Boolean(data.experience?.certifications),

    data.projects?.length > 0,

    Boolean(data.learningPreferences?.dailyTime),
    Boolean(data.learningPreferences?.learningStyle),
    Boolean(data.learningPreferences?.difficulty),

    data.learningPreferences?.availableDays?.length > 0,
  ];

  const completed = checks.filter(Boolean).length;
  return Math.round((completed / checks.length) * 100);
}
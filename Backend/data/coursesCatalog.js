// Mirrors Frontend/src/data/coursesCatalog.js, but only the fields the
// backend needs to check a submitted project against a course:
// id, title, description, tags. Keep this in sync if courses change.

const coursesCatalog = [
  {
    id: 1,
    title: "Complete JavaScript",
    description:
      "Master JavaScript fundamentals, ES6+, DOM, asynchronous programming and modern JavaScript.",
    tags: ["JavaScript", "Frontend", "ES6"],
  },
  {
    id: 2,
    title: "React.js Mastery",
    description:
      "Build modern React applications using components, hooks, routing and state management.",
    tags: ["React", "Frontend", "Hooks"],
  },
  {
    id: 3,
    title: "Node.js & Express",
    description:
      "Learn backend development with Node.js, Express, REST APIs and authentication.",
    tags: ["Node.js", "Express", "API"],
  },
  {
    id: 4,
    title: "Machine Learning Fundamentals",
    description:
      "Understand supervised learning, unsupervised learning, model evaluation and ML workflows.",
    tags: ["Python", "ML", "AI"],
  },
  {
    id: 5,
    title: "Data Structures & Algorithms",
    description:
      "Master arrays, linked lists, stacks, queues, trees, graphs and algorithmic problem solving.",
    tags: ["DSA", "C++", "Algorithms"],
  },
  {
    id: 6,
    title: "MongoDB for Developers",
    description:
      "Learn MongoDB database design, queries, aggregation and integration with Node.js.",
    tags: ["MongoDB", "Database", "NoSQL"],
  },
];

export default coursesCatalog;

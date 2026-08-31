// Each track represents a career path. Steps are ordered — a user must
// mark the project for step N as complete (with a proof link, e.g. GitHub)
// before step N+1 unlocks. Projects increase in difficulty as you progress.

const careerTracks = [
  {
    id: "full-stack",
    label: "Full Stack Developer",
    matchKeywords: ["full stack", "fullstack", "web developer", "mern", "mean"],
    steps: [
      {
        id: "fs-1",
        title: "Programming & Web Foundations",
        skills: ["HTML", "CSS", "JavaScript Basics"],
        project: {
          title: "Personal Portfolio Website",
          difficulty: "Easy",
          description:
            "Build and deploy a static personal portfolio site using HTML, CSS and vanilla JavaScript.",
          githubTopicUrl: "https://github.com/topics/portfolio-website",
        },
      },
      {
        id: "fs-2",
        title: "Modern JavaScript & DOM",
        skills: ["ES6+", "DOM", "Fetch API", "Async/Await"],
        project: {
          title: "Weather Dashboard (API-driven)",
          difficulty: "Easy",
          description:
            "Build an app that fetches live data from a public API and renders it dynamically.",
          githubTopicUrl: "https://github.com/topics/weather-app",
        },
      },
      {
        id: "fs-3",
        title: "React Fundamentals",
        skills: ["Components", "Props", "State", "Hooks"],
        project: {
          title: "Task Manager App",
          difficulty: "Medium",
          description:
            "Build a React todo/task app with add, edit, delete, filters and local persistence.",
          githubTopicUrl: "https://github.com/topics/task-manager",
        },
      },
      {
        id: "fs-4",
        title: "Backend with Node.js & Express",
        skills: ["REST APIs", "Express", "Authentication"],
        project: {
          title: "REST API with Auth",
          difficulty: "Medium",
          description:
            "Build a REST API with JWT authentication, protected routes and a database.",
          githubTopicUrl: "https://github.com/topics/rest-api",
        },
      },
      {
        id: "fs-5",
        title: "Databases & Full Stack Integration",
        skills: ["MongoDB/SQL", "Data Modeling", "CRUD"],
        project: {
          title: "Full Stack CRUD Application",
          difficulty: "Hard",
          description:
            "Connect a React frontend to your own Express/database backend with full CRUD functionality.",
          githubTopicUrl: "https://github.com/topics/mern-stack",
        },
      },
      {
        id: "fs-6",
        title: "Production-Grade Capstone",
        skills: ["Deployment", "Testing", "Real-world architecture"],
        project: {
          title: "Deployed Full Stack SaaS-style App",
          difficulty: "Expert",
          description:
            "Design, build and deploy a complete full stack application solving a real problem end-to-end.",
          githubTopicUrl: "https://github.com/topics/saas-boilerplate",
        },
      },
    ],
  },
  {
    id: "ai-ml",
    label: "AI / Machine Learning Engineer",
    matchKeywords: ["ai", "machine learning", "ml engineer", "artificial intelligence", "deep learning"],
    steps: [
      {
        id: "ai-1",
        title: "Python & Data Foundations",
        skills: ["Python", "NumPy", "Pandas"],
        project: {
          title: "Data Cleaning & Exploration Project",
          difficulty: "Easy",
          description:
            "Clean and explore a real public dataset with Pandas, producing summary visualizations.",
          githubTopicUrl: "https://github.com/topics/data-cleaning",
        },
      },
      {
        id: "ai-2",
        title: "Statistics & Data Visualization",
        skills: ["Statistics", "Matplotlib/Seaborn"],
        project: {
          title: "Exploratory Data Analysis Report",
          difficulty: "Easy",
          description:
            "Analyze a dataset of your choice and present findings with charts and statistical summaries.",
          githubTopicUrl: "https://github.com/topics/exploratory-data-analysis",
        },
      },
      {
        id: "ai-3",
        title: "Classical Machine Learning",
        skills: ["scikit-learn", "Regression", "Classification"],
        project: {
          title: "Predictive Model (Classification or Regression)",
          difficulty: "Medium",
          description:
            "Train and evaluate a supervised learning model on a real dataset, with proper train/test split.",
          githubTopicUrl: "https://github.com/topics/machine-learning-projects",
        },
      },
      {
        id: "ai-4",
        title: "Deep Learning Fundamentals",
        skills: ["Neural Networks", "TensorFlow/PyTorch"],
        project: {
          title: "Image or Text Classifier",
          difficulty: "Medium",
          description:
            "Build a neural network that classifies images or text using TensorFlow or PyTorch.",
          githubTopicUrl: "https://github.com/topics/deep-learning-tutorial",
        },
      },
      {
        id: "ai-5",
        title: "Model Deployment",
        skills: ["APIs for ML", "Flask/FastAPI", "Model Serving"],
        project: {
          title: "Deployed ML Model with API",
          difficulty: "Hard",
          description:
            "Wrap a trained model in a Flask/FastAPI service and deploy it so it can be called over HTTP.",
          githubTopicUrl: "https://github.com/topics/ml-deployment",
        },
      },
      {
        id: "ai-6",
        title: "Capstone: End-to-End AI Product",
        skills: ["Pipelines", "Evaluation", "Real-world deployment"],
        project: {
          title: "Full AI Application (data → model → product)",
          difficulty: "Expert",
          description:
            "Take a real problem from raw data through a trained model to a usable deployed application.",
          githubTopicUrl: "https://github.com/topics/end-to-end-machine-learning",
        },
      },
    ],
  },
  {
    id: "data-science",
    label: "Data Scientist",
    matchKeywords: ["data scientist", "data science", "data analyst"],
    steps: [
      {
        id: "ds-1",
        title: "SQL & Data Fundamentals",
        skills: ["SQL", "Data types", "Querying"],
        project: {
          title: "SQL Analysis Project",
          difficulty: "Easy",
          description:
            "Write SQL queries to answer real business questions against a public dataset.",
          githubTopicUrl: "https://github.com/topics/sql-project",
        },
      },
      {
        id: "ds-2",
        title: "Python for Data Science",
        skills: ["Pandas", "NumPy", "Data Wrangling"],
        project: {
          title: "Data Wrangling Pipeline",
          difficulty: "Easy",
          description:
            "Build a script that ingests messy raw data and outputs a clean, analysis-ready dataset.",
          githubTopicUrl: "https://github.com/topics/data-wrangling",
        },
      },
      {
        id: "ds-3",
        title: "Data Visualization & Storytelling",
        skills: ["Matplotlib", "Seaborn", "Dashboards"],
        project: {
          title: "Interactive Data Dashboard",
          difficulty: "Medium",
          description:
            "Build an interactive dashboard (e.g. with Plotly/Streamlit) that tells a data-driven story.",
          githubTopicUrl: "https://github.com/topics/data-dashboard",
        },
      },
      {
        id: "ds-4",
        title: "Statistical Modeling",
        skills: ["Hypothesis Testing", "Regression"],
        project: {
          title: "Statistical Analysis Report",
          difficulty: "Medium",
          description:
            "Run a full statistical study on a dataset, including hypothesis testing and interpretation.",
          githubTopicUrl: "https://github.com/topics/statistical-analysis",
        },
      },
      {
        id: "ds-5",
        title: "Machine Learning for Data Science",
        skills: ["scikit-learn", "Model Evaluation"],
        project: {
          title: "End-to-End Predictive Analytics Project",
          difficulty: "Hard",
          description:
            "Combine data cleaning, feature engineering and modeling into a full predictive analytics project.",
          githubTopicUrl: "https://github.com/topics/predictive-analytics",
        },
      },
      {
        id: "ds-6",
        title: "Capstone: Real-World Data Product",
        skills: ["Full pipeline", "Communication", "Business impact"],
        project: {
          title: "Complete Data Science Case Study",
          difficulty: "Expert",
          description:
            "Pick a real-world problem, source data, build a model and present actionable business insights.",
          githubTopicUrl: "https://github.com/topics/data-science-projects",
        },
      },
    ],
  },
  {
    id: "mobile",
    label: "Mobile App Developer",
    matchKeywords: ["mobile", "android", "ios", "react native", "flutter", "app developer"],
    steps: [
      {
        id: "mob-1",
        title: "Mobile UI Fundamentals",
        skills: ["Layouts", "Navigation", "Components"],
        project: {
          title: "Static Multi-Screen App",
          difficulty: "Easy",
          description:
            "Build a mobile app with multiple screens and navigation between them.",
          githubTopicUrl: "https://github.com/topics/react-native-app",
        },
      },
      {
        id: "mob-2",
        title: "State & Data Handling",
        skills: ["State Management", "Local Storage"],
        project: {
          title: "Note-Taking / List App",
          difficulty: "Easy",
          description:
            "Build an app that lets users create, edit, and persist data locally on the device.",
          githubTopicUrl: "https://github.com/topics/notes-app",
        },
      },
      {
        id: "mob-3",
        title: "APIs & Networking",
        skills: ["REST calls", "Async data", "Error handling"],
        project: {
          title: "API-Powered Mobile App",
          difficulty: "Medium",
          description:
            "Build a mobile app that fetches and displays live data from a public API.",
          githubTopicUrl: "https://github.com/topics/mobile-app-api",
        },
      },
      {
        id: "mob-4",
        title: "Device Features & UX",
        skills: ["Camera/Location APIs", "Animations"],
        project: {
          title: "Feature-Rich Utility App",
          difficulty: "Medium",
          description:
            "Build an app that uses a native device feature (camera, location, notifications, etc).",
          githubTopicUrl: "https://github.com/topics/mobile-utility-app",
        },
      },
      {
        id: "mob-5",
        title: "Backend Integration",
        skills: ["Auth", "Cloud storage", "Push notifications"],
        project: {
          title: "Full Backend-Connected App",
          difficulty: "Hard",
          description:
            "Build a mobile app with real user accounts, backend storage and push notifications.",
          githubTopicUrl: "https://github.com/topics/firebase-app",
        },
      },
      {
        id: "mob-6",
        title: "Capstone: Published App",
        skills: ["Polish", "Testing", "Store readiness"],
        project: {
          title: "Store-Ready Mobile Application",
          difficulty: "Expert",
          description:
            "Take a mobile app from idea to a polished, tested, store-submission-ready product.",
          githubTopicUrl: "https://github.com/topics/mobile-app-projects",
        },
      },
    ],
  },
  {
    id: "backend-devops",
    label: "Backend / DevOps Engineer",
    matchKeywords: ["backend", "devops", "cloud engineer", "sre", "infrastructure", "server"],
    steps: [
      {
        id: "be-1",
        title: "Server & API Fundamentals",
        skills: ["Node.js/Express", "HTTP", "REST"],
        project: {
          title: "Basic REST API",
          difficulty: "Easy",
          description:
            "Build a simple CRUD REST API with proper routing and status codes.",
          githubTopicUrl: "https://github.com/topics/rest-api-example",
        },
      },
      {
        id: "be-2",
        title: "Databases",
        skills: ["SQL/NoSQL", "Schema design"],
        project: {
          title: "API with Persistent Database",
          difficulty: "Easy",
          description:
            "Connect your API to a real database with proper schema design and relationships.",
          githubTopicUrl: "https://github.com/topics/database-project",
        },
      },
      {
        id: "be-3",
        title: "Authentication & Security",
        skills: ["JWT", "Password hashing", "Authorization"],
        project: {
          title: "Secure Auth System",
          difficulty: "Medium",
          description:
            "Implement a secure authentication and authorization system from scratch.",
          githubTopicUrl: "https://github.com/topics/jwt-authentication",
        },
      },
      {
        id: "be-4",
        title: "Containerization",
        skills: ["Docker", "Environment config"],
        project: {
          title: "Dockerized Application",
          difficulty: "Medium",
          description:
            "Containerize a full application (API + database) using Docker and docker-compose.",
          githubTopicUrl: "https://github.com/topics/docker-compose",
        },
      },
      {
        id: "be-5",
        title: "CI/CD & Cloud Deployment",
        skills: ["GitHub Actions", "Cloud hosting"],
        project: {
          title: "Automated Deployment Pipeline",
          difficulty: "Hard",
          description:
            "Set up a CI/CD pipeline that automatically tests and deploys your app to the cloud.",
          githubTopicUrl: "https://github.com/topics/ci-cd-pipeline",
        },
      },
      {
        id: "be-6",
        title: "Capstone: Production Infrastructure",
        skills: ["Monitoring", "Scaling", "Reliability"],
        project: {
          title: "Production-Grade Deployed System",
          difficulty: "Expert",
          description:
            "Design and deploy a production-style system with monitoring, logging and basic scaling.",
          githubTopicUrl: "https://github.com/topics/production-ready",
        },
      },
    ],
  },
];

// Picks the best-matching track based on free-text career goal/role from
// the user's profile. Falls back to Full Stack if nothing matches.
export const matchTrackToGoal = (goalText = "") => {
  const text = goalText.toLowerCase();

  for (const track of careerTracks) {
    if (track.matchKeywords.some((keyword) => text.includes(keyword))) {
      return track;
    }
  }

  return careerTracks[0];
};

export const getTrackById = (id) => {
  return careerTracks.find((t) => t.id === id) || null;
};

export default careerTracks;

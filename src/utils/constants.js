const skillGroups = [
  [
    "Frontend Development",
    [
      "React.js",
      "JavaScript",
      "TypeScript",
      "Redux Toolkit",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
    ],
  ],
  [
    "Backend Development",
    [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT",
      "Authentication",
      "Authorization",
    ],
  ],
  [
    "Database & Caching",
    [
      "MongoDB",
      "PostgreSQL",
      "Mongoose",
      "Redis",
    ],
  ],
  [
    "AI Engineering & Integration",
    [
      "Gemini API",
      "LLM API Integration",
      "Prompt Engineering",
      "Streaming Responses",
      "AI Chatbots",
    ],
  ],
  [
    "DevOps & Deployment",
    [
      "Git",
      "GitHub",
      "Docker",
      "AWS S3",
      "Vercel",
    ],
  ],
  [
    "Testing & Engineering",
    [
      "Postman",
      "API Testing",
      "Debugging",
    ],
  ],
];

const projects = [
  
  {
    number: "01 / TEFC– ",
    title: "Fitness & Wellness Platform",
    description:
      "Fitness and wellness platform for workout programs, memberships, personal training, and customer engagement.",
    tags: ["React", "Redux", "REST API", "RBAC"],
    image: "/tefc-preview.jpg",
    liveUrl: "https://tefc.fit/",
    role:
      "Developed responsive React.js interfaces for workout programs, memberships, personal training, and customer engagement. Implemented reusable components, REST API integration, responsive layouts, and interactive forms.",
    features: [
      "Workout program and membership interfaces",
      "Personal training and customer engagement flows",
      "Responsive layouts and interactive forms",
    ],
    architecture:
      "React.js and Redux frontend integrated with REST APIs; role-based access control is part of the application.",
  },
  {
    number: "02 /Indishoppe- E-COMMERCE",
    title: "Full Stack Web Application",
    description:
      "MERN e-commerce platform with customer shopping flows and administration tools.",
    tags: ["MERN", "React", "Axios", "Node.js", "MongoDB", "JWT", "Redis", "Docker"],
    image: "/indishoppe_preview.jpg",
    liveUrl: "https://indishoppe.in/",
    role:
      "Developed full-stack e-commerce workflows including product browsing, cart management, and secure checkout. Built an admin panel for inventory tracking, order processing, and user management.",
    features: [
      "Product browsing, cart management, and secure checkout",
      "Admin inventory and order processing",
      "User management",
    ],
    architecture:
      "React client communicates with Node.js and Express APIs backed by MongoDB; JWT, Redis, and Docker are included in the project stack.",
  },
  {
    number: "03 / Blupen– Education Management Platform",
    title: "Education Management Platform",
    description:
      "Education platform supporting college discovery, course search, placements, reviews, and counselling workflows.",
    tags: ["Express.js", "Node.js", "MongoDB", "JWT", "REST APIs"],
    image: "/blupen-preview.jpg",
    liveUrl: "https://blupen.in/",
    githubUrl: "https://github.com/Devendra-k-yadav/blupen-backend",
    role:
      "Developed secure backend APIs for college discovery, course search, placements, reviews, and counselling workflows. Implemented JWT authentication, RBAC, pagination, filtering, and validation modules.",
    features: [
      "College discovery and course search APIs",
      "Placement, review, and counselling workflows",
      "JWT authentication, RBAC, pagination, filtering, and validation",
    ],
    architecture:
      "Node.js and Express REST APIs backed by MongoDB, with JWT authentication and RBAC.",
  },
  // {
  //   number: "03 / AI PLATFORM",
  //   title: "AI Task Processing Platform",
  //   description:
  //     "A production-oriented task platform with authentication, task management, background processing and status tracking.",
  //   tags: ["React", "Node.js", "MongoDB", "Redis", "Docker"],
  //   liveUrl: "",
  //   githubUrl: "",
  // },
];

const services = [
  [
    "◈",
    "Frontend Development",
    "Responsive, component-driven React interfaces with clean state management and strong UX.",
  ],
  [
    "⌘",
    "Backend Development",
    "Secure Node.js and Express APIs with authentication, validation, RBAC and scalable structure.",
  ],
  [
    "↗",
    "Full Stack Solutions",
    "End-to-end MERN applications connecting polished UI, business logic and persistent data.",
  ],
];

const navigationLinks = [
  "about",
  "skills",
  "experience",
  "projects",
  "contact",
];

const portfolioConstants = { skillGroups, projects, services, navigationLinks };

export default portfolioConstants;

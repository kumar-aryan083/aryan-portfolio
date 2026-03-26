export const resumeData = {
  basics: {
    name: "Kumar Aryan",
    title: "Software Engineer (Backend Focus)",
    subtitle: "Node.js • Prisma • PostgreSQL • TypeScript",
    summary: "",
    location: "Bangalore, India",
    phone: "+91 6204816722",
    email: "karyan.cse@gmail.com",
    links: ["linkedin.com/in/kumar-aryan083", "github.com/kumar-aryan083"],
  },
  experience: [
    {
      company: "RudraX Technologies Limited",
      role: "Software Development Engineer",
      dates: "Oct 2025 – Present",
      location: "Remote",
      bullets: [
        "Backend lead for Pathways Pro, an AI-assisted career navigator platform that converts student profiles into personalised university shortlists and milestone-based application roadmaps integrated with Zoho CRM.",
        "Designed modular backend architecture using Node.js, Express, Prisma ORM, PostgreSQL, and TypeScript with layered service–repository structure.",
        "Built scalable REST API layer with middleware-based role based authorization, validation, logging, error handling, and centralized configuration management.",
        "Designed caching strategy using Redis for session storage and API response caching to support read-heavy recommendation workloads.",
        "Implemented environment-based deployments with Docker and CI/CD configuration for staging and production environments with automated build and rollback pipelines.",
        "Implemented secure REST APIs with JWT authentication, Google OAuth, RBAC, audit logging, and tokenised snapshot access for counsellor-only read-only views.",
        "Collaborated with frontend teams and also contributed UI work using Next.js + Tailwind CSS on Diem Analytics and 56 Capitals project improving responsiveness and usability.",
      ],
    },
    {
      company: "Wayug Infotech Solutions Pvt. Ltd.",
      role: "Full Stack Developer Intern",
      dates: "Jun 2025 – Sep 2025",
      location: "Remote",
      bullets: [
        "Developed Hospital Management System modules (OPD, IPD, Pharmacy, Billing) using React, Tailwind.",
        "Implemented role-based dashboards and responsive designs for patient records, billing, and inventory management.",
      ],
    },
  ],
  projects: [
    {
      title: "Employee Leave Management System",
      stack: "MERN + Docker",
      date: "2025",
      bullets: [
        "Built full-stack leave system with employee/manager workflows and JWT authentication.",
        "Containerized application using Docker reducing setup time by 60%.",
      ],
    },
  ],
  skills: [
    {
      category: "Languages",
      details: "TypeScript, JavaScript, Python, SQL (via Prisma ORM)",
    },
    {
      category: "Backend",
      details: "Node.js, Express.js, Prisma ORM, PostgreSQL, REST API Design",
    },
    {
      category: "Frontend",
      details: "React.js, Next.js, Tailwind CSS, HTML, CSS",
    },
    {
      category: "Infrastructure & Tools",
      details: "Docker, Git, Postman, Swagger, CI/CD Basics",
    },
    {
      category: "Concepts",
      details:
        "Authentication (JWT, OAuth), RBAC, Database Schema Design, Caching (Redis Strategy), Async Processing & Message Queues, System Design Basics",
    },
  ],
  education: [
    {
      institution: "Technocrats Institute of Technology (Excellence)",
      degree: "B.Tech in Computer Science, CGPA: 8.12",
      dates: "2020 – 2024",
      location: "Bhopal, India",
    },
  ],
  achievements: [
    "1500+ Contest Rating on LeetCode",
    "Finalist in Smart India Hackathon 2022",
    "Solved 300+ DSA problems across platforms",
  ],
  extra: [],
};

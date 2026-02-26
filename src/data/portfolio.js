/**
 * portfolio.js — Centralized data for the entire portfolio.
 * Edit this single file to update all content across the site.
 */

// ─── Personal Info ──────────────────────────────────────────
export const personalInfo = {
  name: "MANOHAR SINGH",
  title: "Programmer Analyst Trainee at Cognizant",
  email: "burathimannu@gmail.com",
  phone: "+91 6399121342",
  location: "India",
  resumeLink: "#", // Replace with actual resume link
  socialLinks: {
    github: "https://github.com/", // Replace with your GitHub URL
    linkedin: "https://linkedin.com/in/", // Replace with your LinkedIn URL
    portfolio: "#", // Replace with your portfolio link
    leetcode: "https://leetcode.com/", // Replace with your LeetCode URL
  },
};

// ─── About ──────────────────────────────────────────────────
export const aboutData = {
  tagline: "Coder by passion. Footballer by heart. Engineer by profession.",
  summary: `I write code the way I play football — with strategy, speed, and an obsession for the perfect pass. 
By day, I'm a Programmer Analyst Trainee at Cognizant building enterprise-grade systems. By night, I'm 
hacking away at side projects involving AI, real-time apps, and cloud architecture.

I've represented Uttarakhand in national-level football — twice — and that competitive fire fuels everything 
I build. Whether it's cracking 500+ DSA problems on LeetCode or shipping a full-stack application from 
scratch, I treat every challenge like a match I refuse to lose.

Currently obsessed with: scalable backend systems, generative AI, and building things that actually matter.`,
  highlights: [
    { label: "500+", description: "Problems Solved" },
    { label: "3+", description: "Internships" },
    { label: "8.0", description: "CGPA" },
    { label: "2x", description: "National Football" },
  ],
};

// ─── Education ──────────────────────────────────────────────
export const educationData = [
  {
    institution: "Graphic Era Hill University, Dehradun",
    degree: "B.Tech in Computer Science and Engineering",
    period: "2021 – 2025",
    cgpa: "8.0 / 10.0",
    coursework: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Object-Oriented Programming",
    ],
  },
];

// ─── Experience ─────────────────────────────────────────────
export const experienceData = [
  {
    role: "Programmer Analyst Trainee",
    company: "Cognizant",
    period: "Nov 2025 – Present",
    description: [
      "Working on enterprise-scale applications and modern development practices.",
      "Contributing to full-stack development using Java, React, and cloud-based services.",
    ],
    tags: ["Java", "React", "Cloud"],
  },
  {
    role: "Machine Learning Intern",
    company: "Skillwallet (Google Cloud Generative AI)",
    period: "Sep 2021 – Jul 2025",
    description: [
      "Completed Google Cloud Generative AI program focusing on NLP-driven document processing.",
      "Built GeminiDecode, a multilingual document extraction tool improving data efficiency by 25%.",
    ],
    certLink: "#", // Replace with certification link
    tags: ["Python", "NLP", "Google Cloud", "Machine Learning"],
  },
  {
    role: "Salesforce Developer Intern",
    company: "Skillwallet (Salesforce)",
    period: "Aug 2024 – Sep 2024",
    description: [
      "Completed an 8‑week internship covering Apex, LWC, Process Automation, API Integration.",
      "Built RentEase, a CRM for laptop rentals (improved workflow efficiency by 10%).",
    ],
    githubLink: "#", // Replace with GitHub link
    certLink: "#", // Replace with certification link
    tags: ["Salesforce", "Apex", "LWC", "API Integration"],
  },
];

// ─── Projects ───────────────────────────────────────────────
export const projectsData = [
  {
    title: "Bank Management System (ATM Simulator)",
    techStack: ["Java", "SQL", "OOP"],
    description: [
      "Developed an ATM simulator with account creation, deposit, and withdrawal features.",
      "Used SQL + file handling for secure data storage.",
    ],
    projectLink: "#", // Replace with project link
    githubLink: "#", // Replace with GitHub link
  },
  {
    title: "Real-Time Chatting Application",
    techStack: ["React.js", "Node.js", "Express", "Socket.io", "MongoDB"],
    description: [
      "Built a real-time chat application with web sockets for instant messaging.",
      "Responsive front-end with Styled Components and modern UI.",
    ],
    projectLink: "#", // Replace with project link
    githubLink: "#", // Replace with GitHub link
  },
  {
    title: "Cyberbullying Detection using Multimodal Analysis",
    techStack: ["Python", "Pandas", "Sklearn", "Pytesseract", "Streamlit"],
    description: [
      "Built multimodal ML model using text + images for cyberbullying detection.",
      "Deployed on Streamlit for real-time predictions with high accuracy.",
    ],
    projectLink: "#", // Replace with project link
    githubLink: "#", // Replace with GitHub link
  },
];

// ─── Skills ─────────────────────────────────────────────────
export const skillsData = [
  {
    category: "Languages",
    skills: ["Java", "Python", "C/C++", "JavaScript", "SQL", "Go (Basics)"],
  },
  {
    category: "Web & Frameworks",
    skills: [
      "HTML",
      "CSS",
      "React.js",
      "Node.js",
      "Spring Boot (Basics)",
      "REST APIs",
      "GraphQL APIs",
    ],
  },
  {
    category: "Databases & Tools",
    skills: [
      "MySQL",
      "MongoDB",
      "Git / GitHub",
      "Postman",
      "Eclipse",
      "IntelliJ IDEA",
      "VS Code",
      "Docker (Basics)",
    ],
  },
  {
    category: "Core Competencies",
    skills: [
      "OOP",
      "DSA",
      "Linux / Unix",
      "SDLC",
      "Agile",
      "Debugging",
      "Cloud Fundamentals",
    ],
  },
];

// ─── Achievements ───────────────────────────────────────────
export const achievementsData = [
  {
    text: "Completed Machine Learning A–Z certification (Udemy)",
    link: "#", // Replace with certificate link
    linkLabel: "View Certificate",
  },
  {
    text: "Solved 500+ problems on LeetCode, GFG & Codeforces",
    link: "#", // Replace with LeetCode profile link
    linkLabel: "LeetCode Profile",
  },
  {
    text: "National Football Player — represented Uttarakhand twice, secured 3rd place once",
    link: null,
    linkLabel: null,
  },
];

// ─── Navigation Links ───────────────────────────────────────
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

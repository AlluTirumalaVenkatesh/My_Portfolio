import {
  mobile,
  backend,
  creator,
  web,
  pythonIcon,
  cIcon,
  cppIcon,
  javaIcon,
  javascriptIcon,
  htmlIcon,
  cssIcon,
  bootstrapIcon,
  nodejsIcon,
  mysqlIcon,
  sqliteIcon,
  gitIcon,
  portfolioCover,
  gradeCalculatorCover,
  libraryCover,
} from "../assets";

export const profile = {
  name: "Allu Tirumala Venkatesh",
  firstName: "Allu",
  lastName: "Tirumala Venkatesh",
  tagline: "Computer Science Student | Aspiring Software Engineer",
  email: "allutirumalavenkatesh12@gmail.com",
  location: "Kattamuru, Peddapuram, Andhra Pradesh",
  github: "https://github.com/AlluTirumalaVenkatesh",
  githubHandle: "github.com/AlluTirumalaVenkatesh",
  summary:
    "Motivated Final year B.Tech Computer Science and Engineering student at Srinivasa Institute of Engineering and Technology (SIET) with a solid foundation in programming, web development, database management, and Data Structures and Algorithms (DSA). Experienced in developing full-stack web applications using Python, JavaScript, HTML5, CSS3, and SQL. Proficient with Git version control and Object-Oriented Programming (OOP) principles. Actively seeking a software engineering internship to apply technical skills, contribute to real-world projects, and grow within a collaborative development team.",
};

export const navLinks = [
  { id: "about", title: "About" },
  { id: "education", title: "Education" },
  { id: "skills", title: "Skills" },
  { id: "projects", title: "Projects" },
  { id: "achievements", title: "Achievements" },
  { id: "contact", title: "Contact" },
];

const services = [
  { title: "Web Developer", icon: web },
  { title: "Responsive Web Design", icon: mobile },
  { title: "Backend & REST APIs", icon: backend },
  { title: "Python & DSA", icon: creator },
];

// 3D skill balls (kept to 12 to stay within browser WebGL-context limits)
const technologies = [
  { name: "Python", icon: pythonIcon },
  { name: "Java", icon: javaIcon },
  { name: "C++", icon: cppIcon },
  { name: "C", icon: cIcon },
  { name: "JavaScript", icon: javascriptIcon },
  { name: "HTML 5", icon: htmlIcon },
  { name: "CSS 3", icon: cssIcon },
  { name: "Bootstrap", icon: bootstrapIcon },
  { name: "Node JS", icon: nodejsIcon },
  { name: "MySQL", icon: mysqlIcon },
  { name: "SQLite", icon: sqliteIcon },
  { name: "Git", icon: gitIcon },
];

// Full "Skills and Proficiencies" list from the resume
const skillCategories = [
  {
    label: "Languages",
    items: ["Python", "C", "C++", "Java", "JavaScript"],
  },
  {
    label: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Responsive Web Design"],
  },
  {
    label: "Backend & APIs",
    items: ["Node.js", "REST API Design", "Express.js (Basics)"],
  },
  {
    label: "Databases",
    items: ["MySQL", "SQLite", "SQL", "Database Management (DBMS)"],
  },
  {
    label: "CS Fundamentals",
    items: [
      "Data Structures and Algorithms (DSA)",
      "Object-Oriented Programming (OOP)",
      "Operating Systems",
      "Computer Networks",
      "DBMS",
    ],
  },
  {
    label: "Developer Tools",
    items: [
      "VS Code",
      "Git",
      "GitHub",
      "Google Colab",
      "Jupyter Notebook",
      "Postman",
    ],
  },
  {
    label: "Soft Skills",
    items: [
      "Problem Solving",
      "Teamwork",
      "Communication",
      "Time Management",
      "Quick Learner",
    ],
  },
];

// Education timeline
const education = [
  {
    title: "B.Tech in Computer Science and Engineering (CSE)",
    institution: "Srinivasa Institute of Engineering and Technology (SIET), Peddapuram, Andhra Pradesh",
    icon: "🎓",
    iconBg: "#0188E3",
    date: "Sept 2023 – 2027 (Expected)",
    points: [
      "Relevant Coursework: Data Structures and Algorithms, Database Management Systems, Object-Oriented Programming, Operating Systems, Computer Networks, Web Technologies.",
    ],
  },
  {
    title: "Intermediate – MPC (Mathematics, Physics, Chemistry)",
    institution: "Aditya Junior College, Andhra Pradesh",
    icon: "📘",
    iconBg: "#915eff",
    date: "",
    points: ["Completed Intermediate with Mathematics, Physics and Chemistry."],
  },
];

const certifications = [
  {
    issuer: "Coursera / University of Michigan",
    title: "Python for Everybody Specialization",
    detail: "Python Programming, Data Structures, Web Scraping",
  },
  {
    issuer: "freeCodeCamp",
    title: "Responsive Web Design Certification",
    detail: "",
  },
  {
    issuer: "freeCodeCamp",
    title: "JavaScript Algorithms and Data Structures Certification",
    detail: "",
  },
  {
    issuer: "LinkedIn Learning",
    title: "Git and GitHub Essentials",
    detail: "Version Control, Branching, Pull Requests",
  },
  {
    issuer: "NPTEL (IIT)",
    title: "The Joy of Computing Using Python",
    detail: "Programming Logic, Problem Solving",
  },
];

const achievements = [
  {
    platform: "LeetCode",
    description:
      "Solved 50+ Data Structures and Algorithms problems covering arrays, strings, recursion, and searching techniques.",
  },
  {
    platform: "HackerRank",
    description:
      "Completed problem sets in Python and C, demonstrating proficiency in core programming concepts.",
  },
  {
    platform: "GeeksforGeeks",
    description:
      "Regularly practises DSA problems to build strong algorithmic problem-solving and competitive programming skills.",
  },
];

const projects = [
  {
    name: "Personal Portfolio Website",
    description:
      "Designed and developed a fully responsive personal portfolio website to showcase projects, technical skills, and contact information. Implemented mobile-first layout, smooth scrolling, and CSS animations to enhance user experience across all devices. Deployed static site using GitHub Pages, ensuring accessibility and fast load performance.",
    tags: [
      { name: "HTML5", color: "blue-text-gradient" },
      { name: "CSS3", color: "green-text-gradient" },
      { name: "JavaScript", color: "pink-text-gradient" },
    ],
    image: portfolioCover,
    source_code_link: profile.github,
  },
  {
    name: "Student Grade Calculator",
    description:
      "Built a command-line interface (CLI) application in Python to calculate GPA, subject grades, and academic standing from student input data. Applied Python file handling (File I/O) for persistent storage of student records across multiple sessions. Implemented input validation and error handling to ensure data accuracy and application stability.",
    tags: [
      { name: "Python", color: "blue-text-gradient" },
      { name: "FileIO", color: "green-text-gradient" },
      { name: "CLI", color: "pink-text-gradient" },
    ],
    image: gradeCalculatorCover,
    source_code_link: profile.github,
  },
  {
    name: "Library Management System",
    description:
      "Developed a database-driven library management system supporting book issue, return tracking, and member management using Python and SQLite. Implemented complete CRUD (Create, Read, Update, Delete) operations with a menu-driven command-line interface. Designed normalized database schema in SQLite to efficiently manage books and member records.",
    tags: [
      { name: "Python", color: "blue-text-gradient" },
      { name: "SQLite", color: "green-text-gradient" },
      { name: "CRUD", color: "pink-text-gradient" },
    ],
    image: libraryCover,
    source_code_link: profile.github,
  },
];

// Testimonials are not part of this resume and the section is not rendered.
const testimonials = [];

export {
  services,
  technologies,
  skillCategories,
  education,
  certifications,
  achievements,
  testimonials,
  projects,
};

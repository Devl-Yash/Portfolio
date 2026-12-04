// ==============================================================================
// PORTFOLIO DATA FILE
// 
// EASY TO CUSTOMIZE:
// Just edit the text below! You don't need to touch any React or HTML code.
// Whenever you want to change your name, projects, skills, or links, do it here.
// ==============================================================================

import jsCertimg from './certificateImage/JS.png';
import pythonCertimg from './certificateImage/python.png';
import promptCerting from './certificateImage/prompt_engineering.png'


export const portfolioData = {
  // 1. Personal Information
  personal: {
    name: "Parmar Yash",
    badge: "🎓 3rd Year BSc IT (Software Development)",
    title: "Aspiring Software Developer & MERN Stack Learner",
    bio: "I am a 3rd-year student with a strong foundation in core programming languages like C, Java, and Python. Currently passionate about full-stack web development and actively learning the MERN stack (MongoDB, Express, React, Node.js). Seeking an internship or junior developer role to apply my skills to real-world software projects.",
    email: "parmaryash1202@gmail.com",
    location: "Ahmedabad, Gujarat, India",
    github: "https://github.com/Devl-Yash",
    linkedin: "https://linkedin.com/in/yash-parmar12",
    resumeUrl: "/Yash_Parmar_Resume.pdf", // Place resume.pdf in the 'public' folder
  },

  // 2. About Me Information
  about: {
    paragraphs: [
      "I am currently in my 3rd year pursuing a Bachelor of Science in Information Technology (BSc IT) with a specialization in Software Development.",
      "While I have zero commercial industry experience yet, I treat my academic and personal projects with professional discipline. I have developed a strong command over programming fundamentals, object-oriented concepts, and problem-solving through C, Java, Python, and JavaScript/TypeScript.",
      "Right now, my main technical focus is mastering the MERN Stack. I enjoy building responsive, functional web applications from front-end user interfaces to back-end APIs. Additionally, I have practical experience with design tools like Adobe Photoshop and productivity software like MS Office."
    ],
    highlights: [
      { label: "Current Status", value: "3rd Year Student (BSc IT)" },
      { label: "Focus Area", value: "Full Stack Web Development (MERN)" },
      { label: "Goal", value: "Software Development Internship / Fresher Role" },
      { label: "Soft Skills", value: "Fast Learner, Problem Solver, Team Player" },
      { label: "Location", value: "Ahmedabad, Gujarat, India" }
    ]
  },

  // 3. Technical Skills Categorized
  skills: [
    {
      category: "Web Development & MERN",
      icon: "🌐",
      items: [
        "React.js (Learning)",
        "Node.js",
        "Express.js",
        "MongoDB (Basics)",
        "JavaScript (ES6+)",
        "HTML5",
        "CSS3",
        "RESTful APIs"
      ]
    },
    {
      category: "Programming Languages",
      icon: "💻",
      items: [
        "C Language",
        "Java",
        "Python",
        "TypeScript",
        "JavaScript"
      ]
    },
    {
      category: "Tools & Software",
      icon: "🛠️",
      items: [
        "Git & GitHub",
        "VS Code",
        "Adobe Photoshop",
        "MS Office (Excel, Word, PPT)",
        "Postman (API Testing)"
      ]
    },
    {
      category: "Core Fundamentals",
      icon: "📚",
      items: [
        "Data Structures",
        "Object-Oriented Programming (OOP)",
        "Database Management (DBMS / SQL)",
        "Software Development Life Cycle"
      ]
    }
  ],

  // 4. Projects (Add, edit, or remove project objects here)
  projects: [
    {
      id: 1,
      title: "Amazon Clone",
      type: "Full Stack / Django",
      description: "A responsive full-stack project of amazon website. Vendor can esily add a product. User simply add a product to Cart.",
      technologies: ["Django","Python","HTML5 / CSS3"],
      githubUrl: "https://github.com/Devl-Yash/amazon-clone",
      demoUrl: "https://amazon-clone-zdvk.onrender.com/" // Leave empty ("") if you don't have a live demo yet
    },
    {
      id: 2,
      title: "Fit_Matrix",
      type: "Full Stack / Django",
      description: "Fit Matrix is a personalized health and nutrition web application featuring user authentication and profile tracking for BMI, BMR, and fitness goals. It uses the Gemini API to generate tailored diet plans based on user metrics and objectives. Its standout feature lets users upload a food image so the API can analyze it and return real-world nutritional values.",
      technologies: ["JavaScript", "HTML5 / CSS3", "Fetch API", "Django", "Python"],
      githubUrl: "https://github.com/Devl-Yash/Fit_Matrix",
      demoUrl: "https://fit-matrix.onrender.com/"
    },

  ],

  // 5. Certifications (Add, edit, or remove certificates here)
  certificates: [
    {
      id: 1,
      title: "Web Development Basics (HTML, CSS & JavaScript)",
      issuer: "SCALER Topics",
      year: "Aug 2026",
      image : jsCertimg
    },
    {
      id: 2,
      title: "Programming Fundamentals (Python)",
      issuer: "DataCamp",
      year: "2026",
      image : pythonCertimg
    },
    {
      id: 3,
      title: "Prompt Engineering",
      issuer: "DataCamp",
      year: "2026",
      image : promptCerting
    }
  ],

  // 6. Education Timeline
  education: [
    {
      id: 1,
      isCurrent: true,
      degree: "Bachelor of Science in Information Technology (BSc IT)",
      specialization: "Software Development",
      institution: "Gujarat University / Center For Professional Courses",
      year: "2024 - Present (Currently in 3rd Year)",
      subjects: "Data Structures & Algorithms, Object-Oriented Programming, Database Systems (DBMS), Web Technologies, Software Engineering."
    },
  ]
};

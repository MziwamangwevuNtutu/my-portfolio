import movieLibraryImg from "../assets/Movie-Library.png"
import TodoImg from "../assets/Todo.png"
import LMSImage from "../assets/Loan Management System.png"

export const portfolioData = {
  personal: {
    name: "Mziwamangwevu Ntutu",
    title: "Full Stack Engineer",
    bio: "Passionate about building scalable web applications and exploring new technologies. My journey in software development is driven by curiosity and a love for clean, efficient code. Whether I'm building a Spring Boot REST API or crafting a responsive React.js interface, I bring the same level of dedication and attention to detail.",
    email: "mzi.ntutu@gmail.com",
    socials: [
      { name: "GitHub", href: "https://github.com/MziwamangwevuNtutu", type: "github" },
      { name: "LinkedIn", href: "https://www.linkedin.com/in/mziwamangwevu-ntutu-568863232/", type: "linkedin" },
      { name: "Email", href: "mailto:mzi.ntutu@gmail.com", type: "email" },
    ]
  },
  skills: [
    "React", "TypeScript", "Node.js", "Tailwind CSS",
    "Java", "Spring Boot", "REST APIs",
    "PostgreSQL", "MySQL", "Docker", "Render", "Vercel", "Neon", "Python"
  ],
  projects: [
    {
      id: 1,
      title: "Movie Library Dashboard",
      description: "A dynamic dashboard for managing and exploring a movie library, built with React for the frontend and Java with Spring Boot for the backend.",
      tags: ["React", "Java", "MySQL"],
      image: movieLibraryImg,
      link: "https://teal-gingersnap-06b461.netlify.app/",
      repo: "https://github.com/MziwamangwevuNtutu/movie-library",
      repoBackend: "https://github.com/MziwamangwevuNtutu/Movie-Library-Backend"
    },
    {
      id: 2,
      title: "To-do List Application",
      description: "A simple and efficient to-do list application built with React for the frontend and Java with Spring Boot for the backend.",
      tags: ["React", "Java", "MySQL"],
      image: TodoImg,
      link: "https://extraordinary-salmiakki-8a77d6.netlify.app/",
      repo: "https://github.com/MziwamangwevuNtutu/todo-frontend",
      repoBackend: "https://github.com/MziwamangwevuNtutu/ToDoList-Backend"
    },
    {
      id: 3,
      title: "Loan Management System",
      description: "A comprehensive system for managing loan applications and tracking repayment schedules.",
      tags: ["React", "MySQL"],
      image: LMSImage,
      link: "https://demo.com",
      repo: "https://github.com/MziwamangwevuNtutu/Loan-Management-System--4-",
      repoBackend: ""
    },
    {
      id: 4,
      title: "Telecom Weather Dashboard",
      description: "Full-stack weather & network-conditions dashboard. A Spring Boot REST API backed by serverless PostgreSQL (Neon), containerized with a multi-stage Docker build and deployed to Render's free tier. The JVM was tuned (capped heap + Serial GC) to fit a 512 MB container, and HikariCP keep-alive + UptimeRobot were configured to defeat serverless cold-starts — producing an always-on, zero-cost deployment.",
      tags: ["React", "Java", "Spring Boot", "PostgreSQL", "Docker", "Render", "Vercel", "Neon"],
      image: "https://placehold.co/600x400/4F46E5/FFFFFF?text=Telecom+Weather+Dashboard",
      link: "https://weather-dashboard-pi-plum.vercel.app/",
      repo: "https://github.com/MziwamangwevuNtutu/weather-dashboard",
      repoBackend: "https://github.com/MziwamangwevuNtutu/WeatherApp_Backend",
      api: "https://weatherapp-backend-1t5g.onrender.com/actuator/health",
    },
  ]
};
import type { Header, Education, Experience, Reference, CvSkillCategory, CvProject } from "../types";

export const HEADER: Header = {
  name: "MUHAMMAD RACHMAN",
  role: "Fullstack Web Developer",
  location: "Samarinda, East Kalimantan, Indonesia",
  phone: "085646831030",
  email: "bluekraken9999@gmail.com",
};

export const ABOUT: string = `Fullstack Web Developer with hands-on experience in building modern, responsive web applications using React, Next.js, Node.js, and TypeScript. Proficient in front-end development with React and Next.js, back-end development with Node.js and Express.js, database management with PostgreSQL and Prisma ORM, and cloud deployment with Vercel, DigitalOcean, dan Railway. Experienced in REST API integration, state management with Zustand, Ui/UX design, and unit/integration testing with Jest. Passionate about clean code, modular architecture, and delivering high-quality user experiences.`;

export const CV_SKILLS: CvSkillCategory[] = [
  {
    category: "Frontend",
    items: [
      "Next.js",
      "React.js",
      "React Native",
      "HTML5",
      "CSS3",
      "CSS Animation",
      "Tailwind CSS",
      "Responsive Design",
      "React Query",
      "React Hook Form",
      "Zod",
      "Zustand",
      "Recharts",
      "Framer Motion",
      "Shadcn UI",
      "Hero UI",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "Prisma ORM",
      "RESTful API",
      "JWT Authentication",
      "OAuth",
      "Rate Limiting",
      "API Integration",
      "WebSocket",
      "Microservices",
      "OOP",
    ],
  },
  {
    category: "Database & Cloud",
    items: [
      "PostgreSQL",
      "MySQL",
      "Supabase",
      "Vercel",
      "Gcp",
      "DigitalOcean",
      "VPS",
      "Linux",
      "Nginx",
      "PM2",
      "CI/CD",
      "Deployment",
      "System Monitoring",
      "Uptime Monitoring",
    ],
  },
  {
    category: "Languages & Tools",
    items: [
      "JavaScript",
      "TypeScript",
      "Git",
      "GitHub",
      "VS Code",
      "Swagger",
      "OpenAPI",
      "Postman",
      "ESLint",
      "Jest",
      "Agile Scrum",
      "AI Code Agents",
      "Debugging",
      "Clean Code",
      "Problem Solving",
    ],
  },
];

export const SKILLS: string = `HTML, CSS, JavaScript, React, Next.js, Tailwind CSS,
GitHub, REST API, Responsive Design`;

export const EDUCATION_LIST: Education[] = [
  {
    school: "Harisenin Bootcamp",
    location: "Jakarta, Indonesia (Remote)",
    major: "Fullstack Web Development",
    date: "Feb 2026 – Aug 2026",
  },
  {
    school: "Purwadhika Bootcamp",
    location: "Central Surabaya, Genteng, Indonesia",
    major: "Fullstack Web Development",
    date: "Feb 2024 – Aug 2024",
  },
  {
    school: "SMK Pesantren",
    location: "Sungai Pinang, Kota Samarinda, Indonesia",
    major: "Tehnik Jaringan dan Informatika",
    date: "2019 – 2022",
  },
];

export const EXPERIENCES_2: Experience[] = [
  {
    company: "Pak Suriyono Fish Farming",
    role: "Fish Farming Worker",
    period: "Jan 2023 – Feb 2024",
    location: "Kediri, Kalilanang, Indonesia",
    duration: "1 Year 1 Month",
    salary: "Rp500.000/month",
    category: "Fish Farming",
    achievements: [
      "Monitored fish health during multiple daily shifts to ensure optimal conditions",
      "Handled fish feeding schedules and maintained optimal feeding routines",
      "Served customers and sorted fish by size for order fulfillment",
      "Maintained high attention to detail and consistent routine execution, demonstrating operational discipline transferable to system monitoring and developer workflows",
    ],
  },
];

export const CV_PROJECTS: CvProject[] = [
  {
    title: "Rohman Shop",
    description:
      "Modern ecommerce web application with product catalog, search functionality, shopping cart, checkout flow, and order/product management API using JSON data.",
    techStack: ["Next.js", "Express.js", "Node.js", "JSON Data", "TypeScript", "Tailwind CSS", "Framer Motion"],
    demoUrl: "https://rohman-shop.vercel.app/",
    githubUrl: "https://github.com/RohmanNext/rohman-shop",
  },
  {
    title: "Flicks Movie",
    description:
      "Fullstack movie browsing platform with user authentication, subscription plans, wishlist, and admin dashboard. Includes OAuth login, payment integration, and role based access control.",
    techStack: ["Next.js", "Express.js", "Prisma", "PostgreSQL", "TypeScript", "Zustand", "Tailwind CSS", "JWT", "Nodemailer"],
    demoUrl: "https://flicks-movie.vercel.app/",
    githubUrl: "https://github.com/RohmanNext/flicks-movie",
  },
  {
    title: "Sleep Penginapan",
    description:
      "Hotel booking and management system with accommodation reservations, coupon management, reporting, and multiple role dashboard. Features search, filtering, and payment integration.",
    techStack: ["Next.js", "Express.js", "Prisma", "PostgreSQL", "TypeScript", "Zustand", "Tailwind CSS"],
    demoUrl: "https://sleep-penginapan.vercel.app/",
    githubUrl: "https://github.com/RohmanNext/sleep-penginapan",
  },
  {
    title: "Evently CMS",
    description:
      "Event management platform with dynamic CMS content, analytics dashboard using Umami API, event exploration with search and filtering, and responsive design.",
    techStack: ["Next.js", "Contentful CMS", "TypeScript", "Tailwind CSS", "Recharts", "React Hook Form", "Zod"],
    demoUrl: "https://evently-cms.vercel.app",
    githubUrl: "https://github.com/RohmanNext/EventlyCms",
  },
];

export const REFERENCES: Reference[] = [
  { label: "Portfolio", url: "https://rohman-profile.vercel.app" },
  { label: "GitHub", url: "https://github.com/RohmanNext" },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/muhammad-rachman-12a556423",
  },
];

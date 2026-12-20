import { Skill, Project, Experience } from "../types";

export const SKILLS: { category: string; items: Skill[] }[] = [
  {
    category: "Frontend",
    items: [
      { name: "Next.js", icon: "N", experience: "2+ Yr" },
      { name: "React (Vite)", icon: "R", experience: "1+ Yr" },
      { name: "JavaScript", icon: "JS", experience: "2+ Yr" },
      { name: "TypeScript", icon: "TS", experience: "1+ Yr" },
      { name: "Tailwind CSS", icon: "T", experience: "2+ Yr" },
      { name: "Hero UI", icon: "H", experience: "1+ Yr" },
      { name: "Shadcn UI", icon: "S", experience: "1+ Yr" },
      { name: "Zustand", icon: "Z", experience: "1+ Yr" },
      { name: "Framer Motion", icon: "FM", experience: "Beginner" },
      { name: "Jest", icon: "J", experience: "1+ Yr" },
      { name: "CSS", icon: "3", experience: "4+ Yr" },
      { name: "CSS Animation", icon: "3", experience: "1+ Yr" },
      { name: "HTML", icon: "5", experience: "4+ Yr" },
    ],
  },
  {
    category: "Backend, Database & Cloud",
    items: [
      { name: "Node.js", icon: "JS", experience: "4+ Yr" },
      { name: "Express", icon: "ex", experience: "1+ Yr" },
      { name: "Prisma", icon: "P", experience: "1+ Yr" },
      { name: "RESTful API", icon: "API", experience: "1+ Yr" },
      { name: "Microservices", icon: "Mc", experience: "Beginner" },
      { name: "Supabase", icon: "S", experience: "1+ Yr" },
      { name: "PostgreSQL", icon: "P", experience: "1+ Yr" },
      { name: "DigitalOcean", icon: "D", experience: "1+ Yr" },
      { name: "Vercel", icon: "V", experience: "2+ Yr" },
      { name: "Nginx", icon: "Ng", experience: "1+ Yr" },
      { name: "PM2", icon: "P2", experience: "1+ Yr" },
    ],
  },
  {
    category: "UI & Tools",
    items: [
      { name: "GitHub", icon: "G", experience: "1+ Yr" },
      { name: "VS Code IDE", icon: "</>", experience: "4+ Yr" },
      { name: "Agile Scrum", icon: "AS", experience: "1+ Yr" },
      { name: "Antigravity IDE", icon: "AG", experience: "1+ Yr" },
      { name: "Google AI Studio", icon: "AI", experience: "1+ Yr" },
      { name: "Figma AI", icon: "Fg", experience: "1+ Yr" },
      { name: "Gemini AI", icon: "Gm", experience: "1+ Yr" },
      { name: "ChatGPT AI", icon: "GPT", experience: "1+ Yr" },
      { name: "Hermes", icon: "Hm", experience: "1+ Yr" },
      { name: "UpNote", icon: "UN", experience: "1+ Yr" },
      { name: "OpenCode", icon: "OC", experience: "1+ Yr" },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    title: "Flicks Movie",
    description:
      "A high-fidelity Flicks Movie featuring movie browsing, trailers, and a responsive user interface.",
    image: "/images/movie-next.webp",
    tags: ["Testing Project", "Next.js", "Express.js"],
    githubUrl: "https://github.com/RohmanNext/flicks-movie",
    demoUrl: "https://flicks-movie.vercel.app/",
    testLogin: {
      user: {
        email: "user@user.com",
        password: "user123",
      },
      admin: {
        email: "admin@admin.com",
        password: "admin123",
      },
      superadmin: {
        email: "superadmin@superadmin.com",
        password: "superadmin123",
      },
    },
    features: {
      fe: [
        {
          title: "OAuth (google, jwt)",
          items: [
            "Login (email, password)",
            "Register (email, password, role)",
          ],
        },
        {
          title: "Password",
          items: ["Forgot Password", "Reset password"],
        },
        {
          title: "Navbar",
          items: [
            "Rilis Baru",
            "Daftar Saya (save film)",
            "Dasboard (profile, kelola film, saldo, keluar)",
            "Subscribe (plan essential, plan professional, plan ultimate)",
            "Search (input search, mini list film)",
            "Profile",
          ],
        },
        {
          title: "Hoc",
          items: ["Admin (superadmin, admin)", "Auth (redirect ke login)"],
        },
        "Sonner (alert)",
        "Carousel",
        "Footer",
      ],
      be: [
        {
          title: "Database",
          items: ["Prisma", "PostgreSQL"],
        },
        {
          title: "Controller",
          items: ["Movie", "Auth", "Wishlist", "Profile", "Payment"],
        },
        {
          title: "Middleware",
          items: [
            "Rate Limit (register, login, forgot password)",
            "Auth (verify token)",
          ],
        },
        {
          title: "Helpers",
          items: [
            "Jwt (create token)",
            "Multer (uploader)",
            "Email (ResetPass.hbs, VerifyEmail.hsb)",
            "Crypto  (hash password, compare password, generate crypto token)",
          ],
        },
      ],
      allLib: [
        {
          title: "Frontend",
          items: [
            "Next.js",
            "Formik",
            "Yup",
            "Axios",
            "React",
            "Zustand",
            "React Icon",
            "TailwindCss",
            "Sonner",
          ],
        },
        {
          title: "Backend",
          items: [
            "Express",
            "Multer",
            "Prisma",
            "PostgreSQL",
            "Jwt",
            "Crypto",
            "Uuid",
            "Nodemailer",
          ],
        },
        {
          title: "Development",
          items: [
            "TypeScript",
            "ESLint",
            "Turbo",
            "Json-Server",
            "Express Rate Limit",
          ],
        },
      ],
    },
  },
  {
    title: "Sleep Penginapan",
    description:
      "A hotel booking and management system for accommodation reservations with modern features.",
    image: "/images/sleep-penginapan.webp",
    tags: ["Testing Project", "Next.js", "Express.js"],
    githubUrl: "https://github.com/RohmanNext/sleep-penginapan",
    demoUrl: "https://sleep-penginapan.vercel.app/",
    testLogin: {
      user: {
        email: "user@user.com",
        password: "user123",
      },
      admin: {
        email: "admin@admin.com",
        password: "admin123",
      },
      superadmin: {
        email: "superadmin@superadmin.com",
        password: "superadmin123",
      },
    },
    features: {
      fe: [
        {
          title: "OAuth (google, jwt)",
          items: [
            "Login (email, password)",
            "Register (email, password, role)",
          ],
        },
        {
          title: "Password",
          items: ["Forgot Password", "Reset password"],
        },
        {
          title: "Navbar",
          items: [
            "Home (hero, sponsosor, stay cupon, top countries, trend provinsi, kenapa pilih app ini, faq)",
            "Penginapan (hero, others)",
            "Cupon (global cupon, spesipic cupon)",
            "Report",
          ],
        },
        {
          title: "Hoc",
          items: [
            "WithAdmin (superadmin, admin)",
            "WithAuth (redirect ke login)",
            "WithAll (semua user bisa lihat tapi harus login dulu)",
          ],
        },
        {
          title: "Dashboard",
          items: [
            "Profile",
            "Save Penginapan",
            "Kelola Penginapan",
            "Kelola Kupon",
            "Saldo",
            "Keluar",
          ],
        },
        "Sonner (alert)",
        "Carousel",
        "Footer",
      ],
      be: [
        {
          title: "Database",
          items: ["Prisma", "PostgreSQL"],
        },
        {
          title: "Controller",
          items: ["Movie", "Auth", "Wishlist", "Profile", "Payment"],
        },
        {
          title: "Middleware",
          items: [
            "Rate Limit (register, login, forgot password)",
            "Auth (verify token)",
          ],
        },
        {
          title: "Helpers",
          items: [
            "Jwt (create token)",
            "Multer (uploader)",
            "Email (Report.hbs, ResetPass.hbs, VerifyEmail.hsb)",
            "Crypto (hash password, compare password, generate crypto token)",
          ],
        },
      ],
      allLib: [
        {
          title: "Frontend",
          items: [
            "Next.js",
            "Formik",
            "Yup",
            "React",
            "Zustand",
            "Axios",
            "TailwindCss",
            "Lucide React",
            "Cookie",
            "Sonner",
          ],
        },
        {
          title: "Backend",
          items: [
            "Express",
            "Prisma",
            "PostgreSQL",
            "Jwt",
            "Crypto",
            "Nodemailer",
            "Multer",
          ],
        },
        {
          title: "Development",
          items: [
            "TypeScript",
            "ESLint",
            "Turbo",
            "Json-Server",
            "Express Rate Limit",
          ],
        },
      ],
    },
  },
  {
    title: "Evently Cms",
    description:
      "A comprehensive event management system with a powerful CMS for organizing and tracking events.",
    image: "/images/evently-cms.webp",
    tags: ["Testing Project", "Next.js"],
    githubUrl: "https://github.com/RohmanNext/EventlyCms",
    demoUrl: "https://evently-cms.vercel.app",
    features: {
      fe: [
        {
          title: "Navbar",
          items: [
            "Overview (hero, sponsors, all event, pagination)",
            "Explore (Hero, others)",
            "Insight (umami api)",
            "Contact",
          ],
        },
        {
          title: "Explore Menu",
          items: [
            "Search",
            "Filtering Data (Category, Location)",
            "Result Dari Search",
            "Carousel",
            "Pagination",
            "Explore Detail",
          ],
        },
        {
          title: "Insights Menu",
          items: [
            "Visitors",
            "Visit",
            "Page Views",
            "Visual Grafik (24 Jam, 7 Hari, 30 Hari)",
          ],
        },
        {
          title: "Overview",
          items: ["Search", "Sponsors", "All Event", "Carousel", "Pagination"],
        },
        "Skeleton section",
        "Carousel",
        "Footer",
      ],
      be: [],
      allLib: [
        {
          title: "Frontend",
          items: [
            "Next.js",
            "@heroui/react",
            "Framer Motion",
            "React Icons",
            "Radix Ui",
            "TailwindCss",
            "Contentful (CMS)",
            "React Hook Form",
            "Zod",
            "Recharts",
            "ApexCharts",
            "React Markdown",
          ],
        },
        {
          title: "Development",
          items: ["TypeScript", "ESLint", "Resend"],
        },
      ],
    },
  },
  {
    title: "To Do",
    description:
      "A simple and modern ToDo List app for managing daily tasks with a clean Ui and smooth user experience.",
    image: "/images/todo-app.webp",
    tags: ["Testing Project", "React.js"],
    githubUrl: "https://github.com/RohmanNext/ToDo",
    demoUrl: "https://rohman-to-do.vercel.app/",
    features: {
      fe: [
        "User -> Product Designer",
        "Level Task (Low, Medium, High)",
        "Tanggal -> Mulai Task (Terlambat, Masih Proses)",
        "Tanggal Hari Ini",
        "ToDo Harian (Belum Selesai, Selesai)",
        "Hapus ToDo",
      ],
      be: [],
      allLib: [
        {
          title: "Frontend",
          items: ["React.js", "Vite", "TailwindCss 4", "React Icons", "Motion"],
        },
        {
          title: "Development",
          items: ["TypeScript"],
        },
      ],
    },
  },
  {
    title: "Rohman Shop",
    description:
      "A modern e-commerce web application with product catalog, cart management, and a clean storefront UI.",
    image: "/images/rohman-shop.webp",
    tags: ["Testing Project", "Next.js", "Express.js"],
    githubUrl: "https://github.com/RohmanNext/rohman-shop",
    demoUrl: "https://rohman-shop.vercel.app/",
    disableCode: true,
    testLogin: {
      user: {
        email: "user@user.com",
        password: "user123",
      },
      admin: {
        email: "admin@admin.com",
        password: "admin123",
      },
    },
    features: {
      fe: [
        "Product Catalog",
        "Search",
        "Cart",
        "Checkout Flow",
        "Responsive Storefront UI",
      ],
      be: [
        "Express API",
        "Order Management",
        "Product Management",
        "JSON Data",
      ],
      allLib: [
        {
          title: "Frontend",
          items: ["Next.js", "React", "Tailwind CSS", "Motion", "Lucide React"],
        },
        {
          title: "Backend",
          items: ["Express", "Node.js", "JSON Data"],
        },
        {
          title: "Development",
          items: ["TypeScript"],
        },
      ],
    },
  },
  {
    title: "RobinCreator",
    description:
      "A multi-chain Web3 token launch and management platform supporting 18 EVM networks with real-time wallet detection.",
    image: "/images/robin-creator.webp",
    tags: ["Real Project", "Next.js", "Express.js"],
    githubUrl: "https://github.com/RohmanNext/robin-creator",
    demoUrl: "https://robincreator.xyz",
    disableCode: true,
    features: {
      fe: [
        "18 EVM Networks Support",
        "EIP-6963 Wallet Detection",
        "Build Token",
        "Fair Launch",
        "Your Token",
      ],
      be: [
        "Express",
        "Prisma",
        "Supabase PostgreSQL",
        "Solidity Compiler",
        "Etherscan Verification",
      ],
      allLib: [
        {
          title: "Frontend",
          items: ["Next.js", "React", "Tailwind CSS", "Viem", "Motion"],
        },
        {
          title: "Backend",
          items: ["Express", "Prisma", "PostgreSQL", "Solc", "OpenZeppelin"],
        },
        {
          title: "Development",
          items: ["TypeScript", "ESLint"],
        },
      ],
    },
  },
  {
    title: "Profile",
    description:
      "A minimalist glassmorphism portfolio website showcasing projects, skills, experience, and interactive CV export.",
    image: "/images/rohman-profile.webp",
    tags: ["Testing Project", "Next.js"],
    githubUrl: "https://github.com/RohmanNext/profile",
    demoUrl: "https://rohman-profile.vercel.app/",
    features: {
      fe: [
        "Glassmorphism UI",
        "Theme Switcher",
        "Interactive CV",
        "PDF Export",
        "DOCX Export",
        "Responsive Section Navigation",
      ],
      be: ["Contact API Route (Resend)"],
      allLib: [
        {
          title: "Frontend",
          items: [
            "Next.js",
            "React",
            "Tailwind CSS",
            "Hero UI",
            "Zustand",
            "Motion",
          ],
        },
        {
          title: "Backend",
          items: ["Resend", "Zod"],
        },
        {
          title: "Development",
          items: ["TypeScript", "ESLint"],
        },
      ],
    },
  },
  {
    title: "Triton Token",
    description:
      "A Web3 token ecosystem platform featuring tokenomics overview, staking, and decentralized governance.",
    image: "/images/triton-token.webp",
    tags: ["Real Project", "Next.js"],
    githubUrl: "https://github.com/RohmanNext/triton-token",
    demoUrl: "https://triton-orbit.vercel.app/",
    disableCode: true,
    features: {
      fe: [
        "Tokenomics Overview",
        "Roadmap Overview",
        "Web3 Wallet Connection",
        "Responsive Modern UI",
      ],
      be: ["Smart Contract Integration", "API Sync", "Token Data Sync"],
      allLib: [
        {
          title: "Frontend",
          items: ["Next.js", "React", "Tailwind CSS", "Viem", "Motion"],
        },
        {
          title: "Development",
          items: ["TypeScript", "ESLint"],
        },
      ],
    },
  },
];

export const EXPERIENCES: Experience[] = [
  {
    company: "Harisenin Bootcamp",
    role: "Fullstack Developer Bootcamp",
    period: "Feb 2026 - Aug 2026",
    location: "Jakarta, Indonesia (Remote)",
    duration: "6 months",
    salary: " ",
    category: "Fullstack Developer Bootcamp",
    achievements: [
      "Menyelesaikan kurikulum fullstack developer dengan fokus pada JavaScript dan TypeScript",
      "Membangun aplikasi web responsive dan integrasi API menggunakan React dan Node.js",
    ],
  },
  {
    company: "Purwadhika Bootcamp",
    role: "Fullstack Developer Bootcamp",
    period: "Feb 2024 - Aug 2024",
    location: "Central Surabaya, Genteng, Indonesia",
    duration: "6 months",
    salary: " ",
    category: "Fullstack Developer Bootcamp",
    achievements: [
      "Menyelesaikan tugas harian dengan tanggung jawab",
      "Aktif berkolaborasi dalam tim",
      "Lingkungan belajar sangat nyaman dan mendukung perkembangan",
      "Mendapat pengalaman belajar dan wawasan budaya yang menarik",
      "Alasan lain: Tidak mendapatkan job connector karena sakit parah (pembengkakan dan gangguan saraf rahang)",
    ],
  },
  {
    company: "Pak Suriyono Fish Farming",
    role: "Fish Farming",
    period: "Jan 16, 2023 - Feb 26, 2024",
    location: "Kediri, Kalilanang, Indonesia",
    duration: "1 Years 1 Month",
    salary: "Rp500.000 / month",
    category: "Fish Farming",
    achievements: [
      "Mengecek kondisi ikan pagi, siang, sore, dan malam",
      "Tidak ada hari libur kecuali keadaan tertentu",
      "Memberi makan ikan pagi, siang, dan sore",
      "Melayani pembeli dan menyortir ikan berdasarkan ukuran saat ada pesanan",
    ],
  },
];

export const AWARDS = [
  {
    title: "Harisenin Bootcamp Graduation Certificate",
    description:
      "Graduation award as proof of completing the Fullstack Developer program.",
    image: "/images/harisenin-cert.webp",
    link: "https://drive.google.com/drive/folders/your-cert-folder",
  },
  {
    title: "Purwadhika Bootcamp Graduation Certificate",
    description:
      "Graduation award as proof of completing the learning program.",
    image: "/images/purwadhika-cert.webp",
    link: "https://drive.google.com/drive/folders/your-cert-folder",
  },
];

export const DOCUMENTATION = [
  {
    category: "Methods Fullstack",
    links: [
      {
        title: "Modul Methods fullstack",
        url: "https://getupnote.com/share/notes/yfLE2hupecUMjw0gN8MYDDLfbjy1/019d469b-7c67-733a-b993-0708ef9516cf",
      },
    ],
  },
  {
    category: "Js basic",
    links: [
      {
        title: "Modul 1",
        url: "https://getupnote.com/share/notes/yfLE2hupecUMjw0gN8MYDDLfbjy1/019d469a-8011-77d9-91cd-bcfd813940bc",
      },
    ],
  },
  {
    category: "Frontend",
    links: [
      {
        title: "Modul 2",
        url: "https://getupnote.com/share/notes/yfLE2hupecUMjw0gN8MYDDLfbjy1/019d4698-fac9-72f9-a67f-be412fd71d33",
      },
      {
        title: "Modul 2.1",
        url: "https://getupnote.com/share/notes/yfLE2hupecUMjw0gN8MYDDLfbjy1/019d4699-b158-778d-b7d5-bf4057699182",
      },
    ],
  },
  {
    category: "Backend",
    links: [
      {
        title: "Modul 3",
        url: "https://getupnote.com/share/notes/yfLE2hupecUMjw0gN8MYDDLfbjy1/019d4698-6f54-7117-a2ab-056cbcdd57ec",
      },
    ],
  },
];

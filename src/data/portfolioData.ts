export const personalInfo = {
  name: "VARUN RAMESH JANGALE",
  title: "Frontend Engineer · React.js · Angular · AI-Integrated Web Applications",
  description:
    "Frontend Engineer with 3+ years of production experience building scalable, high-performance web applications using React.js and Angular 14. Delivered user-specific access permission systems, payment gateways, real-time systems, Google Maps, data-heavy reporting for 1 lakh+ users, and a Gemini-LLM-powered conversational chatbot. Actively upskilling in system design and full-stack engineering.",
  email: "varunrameshjangale93@gmail.com",
  phone: "+91-7349793037 / +91-7996456993",
  location: "Belgaum, Karnataka",
  github: "https://github.com/Varun1206Tom",
  linkedin: "https://www.linkedin.com/in/varunjangale1203/",
  resumeUrl: "/Resume_Varun_R_Jangale.pdf"
};

export const skills = [
  { name: "React.js", icon: "react", proficiency: 92, projects: 15, certification: null },
  { name: "Angular 14", icon: "angular", proficiency: 86, projects: 6, certification: null },
  { name: "JavaScript (ES6+)", icon: "code2", proficiency: 90, projects: 20, certification: null },
  { name: "TypeScript", icon: "typescript", proficiency: 84, projects: 9, certification: null },
  { name: "HTML5", icon: "html", proficiency: 95, projects: 25, certification: null },
  { name: "CSS3 / SCSS", icon: "css", proficiency: 93, projects: 25, certification: null },
  { name: "Material UI", icon: "material", proficiency: 86, projects: 6, certification: null },
  { name: "CoreUI", icon: "coreui", proficiency: 82, projects: 3, certification: null },
  { name: "Bootstrap", icon: "bootstrap", proficiency: 86, projects: 8, certification: null },
  { name: "NGX Bootstrap", icon: "ngx", proficiency: 76, projects: 4, certification: null },
  { name: "Node.js / Express.js", icon: "node", proficiency: 72, projects: 5, certification: null },
  { name: "REST APIs", icon: "api", proficiency: 86, projects: 25, certification: null },
  { name: "MongoDB", icon: "mongodb", proficiency: 74, projects: 4, certification: null },
  { name: "Socket.IO", icon: "socket", proficiency: 82, projects: 3, certification: null },
  { name: "Google Maps API", icon: "maps", proficiency: 78, projects: 3, certification: null },
  { name: "Payment Integrations (Razorpay, CCAvenue, Cashfree)", icon: "payment", proficiency: 80, projects: 3, certification: null },
  { name: "Webhook reliability & order fallback", icon: "webhook", proficiency: 80, projects: 2, certification: null },
  { name: "Gemini LLM / AI Integration", icon: "ai", proficiency: 72, projects: 2, certification: null },
  { name: "Prompt engineering", icon: "prompt", proficiency: 70, projects: 2, certification: null },
  { name: "Git", icon: "github", proficiency: 88, projects: 20, certification: null },
  { name: "Figma", icon: "figma", proficiency: 72, projects: 10, certification: null },
  { name: "Postman", icon: "postman", proficiency: 82, projects: 25, certification: null }
];

export const projects = [
  {
    title: "AI Job Application Agent",
    description:
      "Built an automated job-application agent that reads job posts from Gmail (IMAP), parses them with Gemini, and scores each one against my profile using LLM skill-fit plus rule-based checks for experience and location. It drafts a tailored email and sends it via SMTP, with a review queue for borderline matches, a daily send cap, duplicate protection, a dry-run mode, and MongoDB Atlas tracking. Runs on a daily schedule.",
    technologies: ["Node.js", "TypeScript", "Gemini API", "Prompt engineering", "MongoDB Atlas", "Nodemailer", "IMAP", "REST APIs"],
    githubUrl: "https://github.com/Varun1206Tom/job-agent",
    demoUrl: "#"
  },
  {
    title: "AI Chatbot Integration — Xpanse Admin Panel",
    description:
      "Architected and integrated a Gemini-LLM-powered conversational chatbot into the Xpanse admin panel with 20+ function-calling tools, multi-step API orchestration, and graceful error/fallback handling for production reliability.",
    technologies: ["Gemini LLM", "React.js", "REST APIs", "Function-calling", "Prompt engineering"],
    githubUrl: "https://github.com/Varun1206Tom",
    demoUrl: "#"
  },
  {
    title: "Xpanse Admin Panel",
    description:
      "Built a fully responsive admin panel using React.js, CoreUI, and SCSS covering menu management, order tracking, reports, coupons, product and catalog management, and user administration. Added user-specific, component-level permissions: admins grant each user view, add, edit or delete access, or hide a component entirely. Includes a multi-outlet reporting suite with background job queuing, a polling download manager and Excel exports, and search optimized for 1 lakh+ users with debounce and server-side pagination.",
    technologies: ["React.js", "Redux", "CoreUI", "SCSS", "Chart.js", "REST APIs", "Google Maps API", "Html5", "CSS3"],
    githubUrl: "https://github.com/Varun1206Tom",
    demoUrl: "#"
  },
  {
    title: "LuvSweet Admin Dashboard",
    description:
      "Built a React admin dashboard for the LuvSweet brand with coupon management (Excel upload, user allocation with search, paginated allocation modals) and product management with quick create, duplicate and tabbed edit flows.",
    technologies: ["React.js", "REST APIs", "Html5", "CSS3", "Responsive Design"],
    githubUrl: "https://github.com/Varun1206Tom",
    demoUrl: "#"
  },
  {
    title: "XP StockFlow",
    description:
      "Built a responsive multi-tab logistics dashboard with real-time search, filtering and dynamic sorting for logistics staff. Live on Google Play and the App Store via WebView.",
    technologies: ["React.js", "Tailwind CSS", "REST APIs", "WebView", "Responsive Design"],
    githubUrl: "https://github.com/Varun1206Tom",
    demoUrl: "#"
  },
  {
    title: "Xpanse Cafe Website",
    description: "Developed a fully responsive café website using React.js and SCSS, with reusable components and intuitive UI/UX. Integrated CC Avenue for payments, Google Maps API for location, and Socket.IO for real-time order status updates.",
    technologies: ["React.js", "SCSS", "Html5", "CSS3", "Material UI", "Redux", "CC Avenue", "Google Maps API", "Socket.IO", "Razor Pay"],
    // githubUrl: "https://github.com/Varun1206Tom",
    demoUrl: "https://xpansecafe.com/"
  },
  {
    title: "Xpanse Investor SPA",
    description: "Built a mobile-first franchise inquiry platform with responsive form submission.",
    technologies: ["React.js", "SCSS", "Responsive Design"],
    githubUrl: "https://github.com/Varun1206Tom",
    demoUrl: "#"
  },
  {
    title: "3D House Portfolio",
    description:
      "Building a 3D house-walkthrough portfolio where each room represents a section of my resume, using 3D scenes and scroll and motion animations.",
    technologies: ["React.js", "Vite", "Three.js / React Three Fiber", "GSAP", "Framer Motion", "Tailwind CSS"],
    githubUrl: "https://github.com/Varun1206Tom",
    demoUrl: "#"
  },
  {
    title: "Hirva Website Clone",
    description:
      "Developed a responsive clone of the Hirva website, replicating its UI, layout, and user experience. Implemented interactive elements, smooth navigation, and modern design principles using core frontend technologies.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "Responsive Design",
      "UI/UX Design",
      "Git",
      "GitHub"
    ],
    // githubUrl: "#",
    demoUrl: "https://www.hirvaenergy.com/"
  },
  {
    title: "Koku Landing Page",
    description: "Developed a modern and conversion-focused landing page with structured layouts and strong visual hierarchy. Designed responsive sections and optimized UI for better user engagement across devices.",
    technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "Bootstrap", "Responsive Design", "UI/UX"],
    // githubUrl: "#",
    demoUrl: "https://kokudrink.com/"
  },
  {
    title: "Namaste Chai SPA",
    description: "Built a dynamic Single Page Application with seamless navigation and content updates without page reloads. Focused on efficient DOM manipulation and smooth transitions to enhance performance and user experience.",
    technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "Bootstrap", "SPA Architecture"],
    // githubUrl: "#",
    demoUrl: "https://namastechai.in/"
  },
  {
    title: "LuvSweet Website",
    description: "Developed an interactive and visually engaging website with a focus on branding and user-friendly design. Integrated animations and responsive layouts to improve overall user interaction.",
    technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "Bootstrap", "Animations", "Responsive Design"],
    // githubUrl: "#",
    demoUrl: "https://luvsweet.co/"
  },
  {
    title: "Team24 Website",
    description: "Designed a scalable multi-section website with reusable components and modular structure. Emphasized maintainable code practices and organized layout design for better scalability.",
    technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "Bootstrap", "Reusable Components", "Responsive Design"],
    githubUrl: "https://github.com/Varun1206Tom",
    demoUrl: "#"
  },
  {
    title: "BexCart Website, Admin Panel & Vendor Panel",
    description: "Handled order reliability logic with webhook fallback mechanism. Built vendor-specific modules to manage product listings, inventory, and sales with real-time API integration for synchronized dashboards.",
    technologies: ["Angular 14", "Firebase", "REST APIs", "Html5", "CSS3", "Webhook Integration", "Bootstrap"],
    githubUrl: "https://github.com/Varun1206Tom",
    demoUrl: "#"
  },
  {
    title: "Inventory & Sales Management System",
    description:
      "Built a full-stack Inventory & Sales Management System with cart workflows, order processing, inventory tracking, and analytics dashboards. Owned frontend, backend, and database integration.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    githubUrl: "https://github.com/Varun1206Tom/inventory-sales-system",
    demoUrl: "#"
  },
  {
    title: "ZupZap Admin & Client Panel",
    description: "Built mobile-responsive React.js admin and client panels using Material UI, implementing core features like order management, vendor onboarding, and delivery tracking with consistent, user-friendly interface.",
    technologies: ["React.js", "Material UI", "Html5", "CSS3", "REST APIs", "Responsive Design"],
    githubUrl: "https://github.com/Varun1206Tom",
    demoUrl: "#"
  },
  {
    title: "BEX Attendance Admin Panel",
    description: "Created an Angular 14-based admin panel with NGX Bootstrap for managing employee attendance. Integrated real-time attendance logging with role-based access control and reporting dashboards.",
    technologies: ["Angular 14", "NGX Bootstrap", "REST APIs", "Html5", "CSS3"],
    githubUrl: "https://github.com/Varun1206Tom",
    demoUrl: "#"
  },
  {
    title: "Netflix Clone",
    description:
      "Built a Netflix-inspired Angular 14 application to demonstrate component architecture, responsive layouts, and reusable UI design patterns.",
    technologies: [
      "Angular 14",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Responsive Design"
    ],
    githubUrl: "https://github.com/Varun1206Tom/Netflix-Clone-Angular14",
    demoUrl: "#"
  },

];

export const certifications = [
  {
    title: "Getting Started with Flutter Development",
    issuer: "Coursera",
    year: "2023",
    skills: ["Flutter", "Dart", "Mobile App Development", "Package and Software Management", "Flutter (Software)", "Cloud Development", "Network Security", "Development Environment", "Google Cloud Platform", "Cross Platform Development", "User Interface (UI)", "Mobile Development"],
    url: "/flutter.pdf"
  },
  {
    title: "Neural Networks and Deep Learning",
    issuer: "Coursera",
    year: "2023",
    skills: ["Deep Learning", "Linear Algebra", "Recurrent Neural Networks (RNNs)", "Convolutional Neural Networks (CNN)", "Applied Machine Learning", "Supervised Learning", "Calculus", "Python (Programming Language)", "Artificial Neural Networks"],
    url: "/neural2.pdf"
  },
  {
    title: "Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization",
    issuer: "Coursera",
    year: "2023",
    skills: ["Machine Learning Methods", "TensorFlow", "Deep Learning", "Artificial Neural Networks", "Performance Tuning", "Model Evaluation", "Verification and Validation (V&V)", "Data Preprocessing"],
    url: "/hyper.pdf"
  },
  {
    title: "Flutter Development (in progress)",
    issuer: "Udemy",
    year: "In Progress",
    skills: ["Flutter", "Dart", "Mobile Development"],
    url: "#"
  }
];

export const experience = [
  {
    title: "Frontend Developer",
    company: "Bex Technologies Pvt Ltd",
    location: "Panaji, Goa",
    period: "Dec 2023 - Present",
    achievements: [
      "Built and shipped the Xpanse React.js admin panel managing vendors, admin users, products, procurements and more, with user-specific, component-level permissions: admins grant each user view, add, edit or delete access, or hide a component entirely",
      "Optimized search and reports for 1 lakh+ users with debounce and server-side pagination, cutting unnecessary API calls and UI lag on data-heavy screens",
      "Built a multi-outlet reporting suite (Orders, Product Sales, Coupons, Add-on Sales, Logistics Pickup, Subscription Consumption) with background job queuing, a polling download manager and backend-generated Excel exports",
      "Built coupon management for the LuvSweet and Xpanse admin panels: Excel upload, user allocation with search, paginated allocation modals and a multi-step allocate form",
      "Built product and catalog management: quick create, duplicate and tabbed edit flows, a Live Product Builder with mobile and desktop preview, and a menu catalog grouped by parent categories",
      "Built outlet dashboards with Chart.js health-score charts and stock alerts, and the Stock Flow mobile web app for logistics staff, live on Google Play and the App Store via WebView",
      "Designed and integrated a Gemini-LLM-powered chatbot into the Xpanse admin panel with 20+ function-calling tools, multi-step API orchestration and graceful AI error handling",
      "Integrated Razorpay, CCAvenue and Cashfree payment gateways into a customer-facing café ordering platform",
      "Implemented Socket.IO for real-time menu product updates and order status",
      "Implemented a webhook fallback mechanism ensuring 99%+ order creation reliability during payment gateway timeouts",
      "Integrated Google Maps API for delivery location features and converted 8+ Figma designs into pixel-perfect, responsive production UI components"
    ]
  },
  {
    title: "Web Developer Intern",
    company: "InnoWaysIT",
    location: "Belgaum, Karnataka",
    period: "Nov 2021 - Jan 2022",
    achievements: [
      "Created responsive and reusable screens using React.js, gaining hands-on experience with components, props, and state management",
      "Strengthened understanding of React by learning core concepts, best coding practices, and project structuring",
      "Contributed to real-world development tasks within the team, applying modern UI practices"
    ]
  }
];

export const education = [
  {
    degree: "Master of Computer Applications",
    institution: "KLE's Dr M.S Sheshgiri College of Engineering & Technology",
    location: "Belgaum, Karnataka",
    year: "Aug 2023",
    gpa: "8.22 CGPA",
    distinction: ""
  },
  {
    degree: "Bachelor of Computer Applications",
    institution: "Jain College Of BBA, BCA And BCOM",
    location: "Belgaum, Karnataka",
    year: "Oct 2021",
    gpa: "6.65 CGPA",
    distinction: ""
  }
];

export const blogs = [];
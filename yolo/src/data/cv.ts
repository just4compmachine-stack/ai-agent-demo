export const profile = {
  name: "Yahia Zakaria",
  title: "Technical Lead",
  tagline: "Software Engineering · Agile Development · Backend Solutions",
  location: "Cairo, Egypt",
  email: "yzicus@gmail.com",
  phone: "+20 100 604 8505",
  summary:
    "Technical Lead with extensive experience in software engineering and development. I lead backend and frontend teams, spearhead delivery of innovative applications, and leverage ASP.NET, Microsoft Azure, and modern architectures to create user-friendly solutions while mentoring teams to foster growth and collaboration.",
};

export const strengths = [
  {
    title: "Leadership",
    description:
      "Driven to mentor junior developers and implement best practices across teams.",
  },
  {
    title: "Agile Software Development",
    description:
      "Proficient in Agile methodologies and effective problem solving at scale.",
  },
];

export const achievements = [
  {
    metric: "30%",
    label: "Team Productivity Boost",
    detail: "Improved processes and workflows across engineering teams.",
  },
  {
    metric: "40%",
    label: "Deployment Time Reduction",
    detail: "Accelerated releases using cloud-native solutions.",
  },
  {
    metric: "15",
    label: "Developers Mentored",
    detail: "90% retention rate over three years of mentorship.",
  },
  {
    metric: "10+",
    label: "Projects Delivered",
    detail: "Contributing to 20% revenue growth for the organization.",
  },
];

export const experience = [
  {
    role: "Technical Lead",
    company: "ELARABY Group",
    period: "Oct 2021 — Present",
    description:
      "Leading industrial and commercial corporation delivering enterprise applications at scale.",
    highlights: [
      "Leading backend and frontend teams to deliver multiple applications across business units.",
      "Guiding adoption of messaging queues, gRPC, and microservices architectures.",
      "Driving technical decisions on Azure cloud infrastructure and CI/CD pipelines.",
    ],
    current: true,
  },
  {
    role: "Team Leader",
    company: "bedab",
    period: "Oct 2015 — Oct 2021",
    description:
      "Software house building products on the proprietary Sawa platform.",
    highlights: [
      "Led teams developing CRM, POS, and LMS products end-to-end.",
      "Established engineering standards and delivery practices across squads.",
      "Managed cross-functional collaboration between product and engineering.",
    ],
  },
  {
    role: "Web Developer · QA · DevOps",
    company: "Wasalny",
    period: "Feb 2013 — Oct 2015",
    description:
      "Product company providing real-time traffic information services.",
    highlights: [
      "Wore multiple hats across development, quality assurance, and DevOps.",
      "Enhanced and scaled a traffic intelligence application for production.",
    ],
  },
  {
    role: "Web Developer",
    company: "SocialFruits",
    period: "Oct 2011 — Feb 2013",
    description: "Startup focused on social media campaign applications.",
    highlights: [
      "Built social media applications for NGO and Etisalat campaigns.",
      "Delivered engaging digital experiences under tight launch timelines.",
    ],
  },
  {
    role: "Web Developer",
    company: "ATech",
    period: "Oct 2008 — Oct 2011",
    description: "Web application development company serving diverse clients.",
    highlights: [
      "Built customer web applications using DNN and WordPress CMS platforms.",
      "Foundation of full-stack development career spanning 17+ years.",
    ],
  },
];

export const education = {
  degree: "Bachelor's in Physics & Computer Science",
  institution: "Ain Shams University",
  year: "2008",
};

export const skillCategories = [
  {
    name: "Architecture & Cloud",
    skills: [
      "Microservices",
      "CQRS",
      "gRPC",
      "Microsoft Azure",
      "Azure DevOps",
      "CI/CD",
      "Docker",
      "Azure Container Apps",
      "Azure Service Bus",
      "Azure Redis Cache",
      "Messaging Queue",
    ],
  },
  {
    name: "Backend & Data",
    skills: [
      ".NET",
      ".NET Core",
      "ASP.NET",
      "Microsoft SQL Server",
      "PostgreSQL",
      "MongoDB",
      "NoSQL",
      "LINQ",
      "SignalR",
      "PHP",
    ],
  },
  {
    name: "Frontend & Tools",
    skills: [
      "JavaScript",
      "jQuery",
      "HTML",
      "CSS",
      "Xamarin",
      "WordPress",
      "CMS",
      "Git",
      "Postman",
      "Fiddler",
      "New Relic",
    ],
  },
  {
    name: "Methodologies",
    skills: ["Agile", "Scrum", "CRM", "LMS", "DevOps", "Google Maps"],
  },
];

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Professional" },
];

export const portfolioItems = [
  {
    title: "Enterprise Platform Suite",
    category: "Coming Soon",
    description:
      "Full-stack enterprise applications built for industrial-scale operations.",
    status: "upcoming" as const,
  },
  {
    title: "Microservices Architecture",
    category: "Coming Soon",
    description:
      "Cloud-native backend systems with gRPC, message queues, and Azure.",
    status: "upcoming" as const,
  },
  {
    title: "Product Engineering",
    category: "Coming Soon",
    description:
      "CRM, POS, and LMS platforms delivered across multiple product lines.",
    status: "upcoming" as const,
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#journey", label: "Journey" },
  { href: "#skills", label: "Skills" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#contact", label: "Contact" },
];

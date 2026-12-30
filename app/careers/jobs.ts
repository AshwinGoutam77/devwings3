export interface Job {
  title: string;
  description: string;
  stream: string;
  experience: string;
  location: string;
  skills: string[];
}

export const JOBS: Job[] = [
  {
    title: "Senior Full-Stack Developer",
    description: "React and Node.js. Owns features from design to release.",
    stream: "Product Engineering",
    experience: "4+ Years",
    location: "Jaipur / Remote",
    skills: ["React", "Node.js", "APIs"],
  },
  {
    title: "UI/UX Designer",
    description: "Flows, prototypes and design systems.",
    stream: "Digital Experience",
    experience: "3+ Years",
    location: "Remote",
    skills: ["UI/UX", "Prototyping", "Design systems"],
  },
  {
    title: "SEO Lead",
    description: "Technical search, content direction and measurement.",
    stream: "SEO & Growth",
    experience: "4+ Years",
    location: "Remote / Hybrid",
    skills: ["Technical SEO", "Analytics", "Content strategy"],
  },
  {
    title: "AI and Automation Specialist",
    description: "Workflows, agents and testing them properly.",
    stream: "AI Engineering",
    experience: "3+ Years",
    location: "Remote",
    skills: ["AI integrations", "Workflow automation", "APIs"],
  },
  {
    title: "Content Strategist",
    description: "Technology and B2B writing that a busy person finishes.",
    stream: "Content & Growth",
    experience: "3+ Years",
    location: "Jaipur / Remote",
    skills: ["B2B content", "Research", "Content strategy"],
  },
  {
    title: "Project Delivery Manager",
    description: "Keeps promises realistic and visible.",
    stream: "Operations",
    experience: "5+ Years",
    location: "Remote / Hybrid",
    skills: ["Delivery", "Stakeholders", "Planning"],
  },
];

export const mockJobs = [
  {
    id: "1",
    role: "Frontend",
    title: "Senior React Developer",
    company: "Google",
    location: "Bangalore",
    salary: 1800000,
    experience: "5+ yrs",
    skills: ["React", "TypeScript", "Tailwind CSS", "Redux"],
    description: "Join our core team to build next-generation web applications using React and modern frontend tools. We are looking for an expert in performance optimization and UI accessibility.",
    postedAt: "2 days ago",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
  },
  {
    id: "2",
    role: "Backend",
    title: "Backend Engineer (Node.js)",
    company: "Infosys",
    location: "Pune",
    salary: 800000,
    experience: "2-4 yrs",
    skills: ["Node.js", "Express", "MongoDB", "AWS"],
    description: "We are seeking a backend engineer to design, build, and maintain high-performance scalable REST APIs and microservices. Experience with AWS is a plus.",
    postedAt: "1 day ago",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg"
  },
  {
    id: "3",
    role: "Fullstack",
    title: "Full Stack Developer",
    company: "TechNova Startups",
    location: "Mumbai",
    salary: 1200000,
    experience: "3-5 yrs",
    skills: ["React", "Node.js", "PostgreSQL", "Docker"],
    description: "Exciting opportunity at a fast-growing startup! You will be responsible for both frontend and backend development, working closely with the design team.",
    postedAt: "3 days ago",
    logoUrl: "https://ui-avatars.com/api/?name=TechNova&background=0D8ABC&color=fff"
  },
  {
    id: "4",
    role: "Designer",
    title: "UI/UX Designer",
    company: "CreativeTim",
    location: "Remote",
    salary: 600000,
    experience: "1-3 yrs",
    skills: ["Figma", "Adobe XD", "Prototyping", "Wireframing"],
    description: "Looking for a creative UI/UX designer to craft beautiful, user-centric interfaces. Proficiency in Figma and knowledge of human-computer interaction principles required.",
    postedAt: "5 hours ago",
    logoUrl: "https://ui-avatars.com/api/?name=Creative&background=FF5722&color=fff"
  },
  {
    id: "5",
    role: "Frontend",
    title: "Frontend Web Developer",
    company: "Amazon",
    location: "Bangalore",
    salary: 1500000,
    experience: "3-5 yrs",
    skills: ["JavaScript", "React", "CSS3", "HTML5"],
    description: "Work on Amazon's high-traffic e-commerce platform. Strong understanding of core web technologies and performance optimization is needed.",
    postedAt: "1 week ago",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
  },
  {
    id: "6",
    role: "Backend",
    title: "Python Developer",
    company: "TCS",
    location: "Mumbai",
    salary: 700000,
    experience: "1-3 yrs",
    skills: ["Python", "Django", "SQL", "Git"],
    description: "Develop new features and maintain existing Python applications. Strong problem-solving skills and experience with Django preferred.",
    postedAt: "4 days ago",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg"
  },
  {
    id: "7",
    role: "Fullstack",
    title: "Software Engineer III",
    company: "Microsoft",
    location: "Remote",
    salary: 1900000,
    experience: "5+ yrs",
    skills: ["C#", ".NET", "React", "Azure"],
    description: "Build robust enterprise applications using .NET and React. Azure cloud experience is highly desirable.",
    postedAt: "2 days ago",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
  },
  {
    id: "8",
    role: "Designer",
    title: "Product Designer",
    company: "FinTech Pro",
    location: "Pune",
    salary: 1100000,
    experience: "4-6 yrs",
    skills: ["UI/UX", "User Research", "Figma", "Sketch"],
    description: "Drive the design of our cutting-edge financial products. End-to-end product design experience required.",
    postedAt: "6 days ago",
    logoUrl: "https://ui-avatars.com/api/?name=FinTech&background=4CAF50&color=fff"
  },
  {
    id: "9",
    role: "Frontend",
    title: "Junior React Developer",
    company: "WebMakers",
    location: "Remote",
    salary: 400000,
    experience: "0-2 yrs",
    skills: ["React", "JavaScript", "HTML/CSS", "Tailwind CSS"],
    description: "Great starting role for a highly motivated junior developer. Build and maintain modern web apps using React and Tailwind.",
    postedAt: "1 day ago",
    logoUrl: "https://ui-avatars.com/api/?name=WebMakers&background=9C27B0&color=fff"
  },
  {
    id: "10",
    role: "Backend",
    title: "Java Developer",
    company: "Wipro",
    location: "Bangalore",
    salary: 950000,
    experience: "3-5 yrs",
    skills: ["Java", "Spring Boot", "Microservices", "MySQL"],
    description: "Looking for an experienced Java developer to architect and develop scalable microservices.",
    postedAt: "1 week ago",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg"
  }
];

// Generating additional 40 jobs programmatically to fulfill the 50+ requirement
const roles = ["Frontend", "Backend", "Fullstack", "Designer"];
const locations = ["Mumbai", "Bangalore", "Remote", "Pune"];
const companies = ["Google", "Infosys", "StartHub", "CloudNet", "Techify", "DataWorks"];
const skillsPool = {
  Frontend: ["React", "Vue", "Angular", "Tailwind styling", "TypeScript", "JavaScript", "CSS"],
  Backend: ["Node.js", "Python", "Java", "Go", "AWS", "MongoDB", "PostgreSQL"],
  Fullstack: ["React", "Node.js", "GraphQL", "AWS", "TypeScript", "Docker"],
  Designer: ["Figma", "Sketch", "Adobe XD", "Prototyping", "UI/UX"]
};

for (let i = 11; i <= 50; i++) {
  const role = roles[Math.floor(Math.random() * roles.length)];
  const location = locations[Math.floor(Math.random() * locations.length)];
  const company = companies[Math.floor(Math.random() * companies.length)];
  const skills = skillsPool[role].sort(() => 0.5 - Math.random()).slice(0, 4);
  const salary = Math.floor(Math.random() * 18 + 3) * 100000; // 3L to 20L
  
  let experience = "0-2 yrs";
  if (salary > 800000 && salary <= 1300000) experience = "3-5 yrs";
  else if (salary > 1300000) experience = "5+ yrs";

  const getJobTitle = (role, exp, i) => {
    if (role === "Frontend") return exp === "5+ yrs" ? "Senior UI Engineer" : "Frontend Developer";
    if (role === "Backend") return exp === "5+ yrs" ? "Senior Systems Engineer" : "Backend Software Engineer";
    if (role === "Fullstack") return exp === "5+ yrs" ? "Lead Full Stack Engineer" : "Fullstack Web Developer";
    return exp === "5+ yrs" ? "Senior UX Designer" : "Visual Designer";
  };

  mockJobs.push({
    id: i.toString(),
    role: role,
    title: getJobTitle(role, experience, i),
    company: company,
    location: location,
    salary: salary,
    experience: experience,
    skills: skills,
    description: `We are looking for a highly skilled ${role} professional to join ${company}. You will be responsible for building cutting-edge solutions. Requirement: ${experience} of experience.`,
    postedAt: `${Math.floor(Math.random() * 10) + 1} days ago`,
    logoUrl: `https://ui-avatars.com/api/?name=${company.substring(0,2)}&background=random&color=fff`
  });
}

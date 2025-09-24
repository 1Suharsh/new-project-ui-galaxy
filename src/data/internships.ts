export interface Internship {
  id: number;
  title: string;
  sector: string;
  location: string;
  description: string;
  requiredSkills: string[];
  educationLevel: string[];
  duration: string;
  stipend: string;
}

export const mockInternships: Internship[] = [
  {
    id: 1,
    title: "Software Development Intern",
    sector: "IT",
    location: "Bengaluru",
    description: "Work on cutting-edge software projects using modern technologies like React, Node.js, and cloud platforms. Gain hands-on experience in full-stack development.",
    requiredSkills: ["Coding", "Problem Solving"],
    educationLevel: ["Undergraduate", "Postgraduate"],
    duration: "6 months",
    stipend: "₹15,000/month"
  },
  {
    id: 2,
    title: "Digital Marketing Intern",
    sector: "Marketing",
    location: "Delhi",
    description: "Learn digital marketing strategies including SEO, social media marketing, and content creation. Work with real campaigns and analyze performance metrics.",
    requiredSkills: ["Marketing", "Communication"],
    educationLevel: ["Undergraduate", "Diploma"],
    duration: "3 months",
    stipend: "₹10,000/month"
  },
  {
    id: 3,
    title: "Teaching Assistant",
    sector: "Education",
    location: "Lucknow",
    description: "Assist teachers in classroom activities, help students with their studies, and gain valuable experience in the education sector.",
    requiredSkills: ["Communication", "Teamwork"],
    educationLevel: ["Undergraduate", "Postgraduate"],
    duration: "4 months",
    stipend: "₹8,000/month"
  },
  {
    id: 4,
    title: "Data Entry Intern",
    sector: "Government",
    location: "Ranchi",
    description: "Support government departments with data management, record keeping, and administrative tasks. Learn about public sector operations.",
    requiredSkills: ["Communication", "Problem Solving"],
    educationLevel: ["12th pass", "Diploma", "Undergraduate"],
    duration: "6 months",
    stipend: "₹7,000/month"
  },
  {
    id: 5,
    title: "Social Media Intern",
    sector: "NGO",
    location: "Mumbai",
    description: "Manage social media accounts for non-profit organizations, create engaging content, and help spread awareness about social causes.",
    requiredSkills: ["Marketing", "Communication", "Writing"],
    educationLevel: ["Undergraduate", "Diploma"],
    duration: "3 months",
    stipend: "₹9,000/month"
  },
  {
    id: 6,
    title: "Agri-Tech Field Intern",
    sector: "Agriculture",
    location: "Patna",
    description: "Work with agricultural technology solutions, assist farmers with modern farming techniques, and collect field data for research purposes.",
    requiredSkills: ["Problem Solving", "Communication"],
    educationLevel: ["Diploma", "Undergraduate"],
    duration: "5 months",
    stipend: "₹12,000/month"
  },
  {
    id: 7,
    title: "Healthcare Support Intern",
    sector: "Healthcare",
    location: "Jaipur",
    description: "Support healthcare professionals in hospitals and clinics, assist with patient care, and learn about healthcare administration.",
    requiredSkills: ["Communication", "Teamwork"],
    educationLevel: ["Undergraduate", "Diploma"],
    duration: "4 months",
    stipend: "₹11,000/month"
  },
  {
    id: 8,
    title: "Finance Assistant",
    sector: "Finance",
    location: "Pune",
    description: "Assist with financial analysis, bookkeeping, and reporting. Gain exposure to financial planning and investment strategies.",
    requiredSkills: ["Data Analysis", "Problem Solving"],
    educationLevel: ["Undergraduate", "Postgraduate"],
    duration: "6 months",
    stipend: "₹14,000/month"
  },
  {
    id: 9,
    title: "Content Writing Intern",
    sector: "Media",
    location: "Kolkata",
    description: "Create engaging content for various platforms including websites, blogs, and social media. Develop your writing and research skills.",
    requiredSkills: ["Writing", "Communication", "Research"],
    educationLevel: ["Undergraduate", "Diploma"],
    duration: "3 months",
    stipend: "₹8,000/month"
  },
  {
    id: 10,
    title: "Web Development Intern",
    sector: "IT",
    location: "Hyderabad",
    description: "Build responsive websites and web applications using HTML, CSS, JavaScript, and modern frameworks. Work on real client projects.",
    requiredSkills: ["Coding", "Problem Solving"],
    educationLevel: ["Undergraduate", "Diploma"],
    duration: "4 months",
    stipend: "₹13,000/month"
  },
  {
    id: 11,
    title: "Cybersecurity Intern",
    sector: "IT",
    location: "Noida",
    description: "Learn about cybersecurity threats, vulnerability assessment, and security protocols. Assist in protecting digital assets and infrastructure.",
    requiredSkills: ["Coding", "Problem Solving"],
    educationLevel: ["Undergraduate", "Postgraduate"],
    duration: "6 months",
    stipend: "₹16,000/month"
  },
  {
    id: 12,
    title: "HR Support Intern",
    sector: "HR",
    location: "Chennai",
    description: "Assist HR department with recruitment, employee engagement, and administrative tasks. Learn about human resource management.",
    requiredSkills: ["Communication", "Teamwork"],
    educationLevel: ["Undergraduate", "Postgraduate"],
    duration: "4 months",
    stipend: "₹10,000/month"
  },
  {
    id: 13,
    title: "Rural Development Intern",
    sector: "Social Work",
    location: "Bhopal",
    description: "Work on rural development projects, community outreach programs, and help implement government schemes in rural areas.",
    requiredSkills: ["Communication", "Teamwork", "Problem Solving"],
    educationLevel: ["Undergraduate", "Postgraduate"],
    duration: "5 months",
    stipend: "₹9,000/month"
  },
  {
    id: 14,
    title: "Graphic Design Intern",
    sector: "Creative",
    location: "Chandigarh",
    description: "Create visual content for brands, work on design projects using industry-standard software, and build your creative portfolio.",
    requiredSkills: ["Communication", "Problem Solving"],
    educationLevel: ["Diploma", "Undergraduate"],
    duration: "3 months",
    stipend: "₹10,000/month"
  },
  {
    id: 15,
    title: "Legal Research Intern",
    sector: "Law",
    location: "Delhi",
    description: "Conduct legal research, assist lawyers with case preparation, and learn about various aspects of law and legal procedures.",
    requiredSkills: ["Research", "Communication", "Writing"],
    educationLevel: ["Undergraduate", "Postgraduate"],
    duration: "4 months",
    stipend: "₹12,000/month"
  },
  {
    id: 16,
    title: "Civil Engineering Intern",
    sector: "Infrastructure",
    location: "Surat",
    description: "Work on construction projects, assist with site supervision, and learn about civil engineering practices and project management.",
    requiredSkills: ["Problem Solving", "Teamwork"],
    educationLevel: ["Undergraduate", "Diploma"],
    duration: "6 months",
    stipend: "₹13,000/month"
  },
  {
    id: 17,
    title: "Business Analysis Intern",
    sector: "Consulting",
    location: "Gurugram",
    description: "Analyze business processes, help identify improvement opportunities, and assist in developing solutions for client organizations.",
    requiredSkills: ["Data Analysis", "Problem Solving", "Communication"],
    educationLevel: ["Undergraduate", "Postgraduate"],
    duration: "5 months",
    stipend: "₹15,000/month"
  },
  {
    id: 18,
    title: "E-Governance Support Intern",
    sector: "Government",
    location: "Bhubaneswar",
    description: "Support digital governance initiatives, assist with citizen services, and help implement technology solutions in government departments.",
    requiredSkills: ["Communication", "Problem Solving"],
    educationLevel: ["Undergraduate", "Diploma"],
    duration: "4 months",
    stipend: "₹11,000/month"
  },
  {
    id: 19,
    title: "Event Management Intern",
    sector: "Hospitality",
    location: "Goa",
    description: "Plan and coordinate events, manage logistics, and gain experience in the hospitality and event management industry.",
    requiredSkills: ["Communication", "Teamwork", "Problem Solving"],
    educationLevel: ["Undergraduate", "Diploma"],
    duration: "3 months",
    stipend: "₹10,000/month"
  },
  {
    id: 20,
    title: "AI/ML Intern",
    sector: "IT",
    location: "Bengaluru",
    description: "Work on artificial intelligence and machine learning projects, learn about data science, and help develop AI-powered solutions.",
    requiredSkills: ["Coding", "Data Analysis", "Problem Solving"],
    educationLevel: ["Undergraduate", "Postgraduate"],
    duration: "6 months",
    stipend: "₹18,000/month"
  },
  {
    id: 21,
    title: "Renewable Energy Intern",
    sector: "Environment",
    location: "Ahmedabad",
    description: "Work on renewable energy projects, learn about sustainable technologies, and contribute to environmental conservation efforts.",
    requiredSkills: ["Problem Solving", "Teamwork"],
    educationLevel: ["Undergraduate", "Postgraduate"],
    duration: "5 months",
    stipend: "₹14,000/month"
  },
  {
    id: 22,
    title: "Journalism Intern",
    sector: "Media",
    location: "Lucknow",
    description: "Work with news organizations, report on local events, conduct interviews, and learn about journalistic ethics and practices.",
    requiredSkills: ["Communication", "Writing", "Research"],
    educationLevel: ["Undergraduate", "Postgraduate"],
    duration: "4 months",
    stipend: "₹9,000/month"
  },
  {
    id: 23,
    title: "Mobile App Development Intern",
    sector: "IT",
    location: "Hyderabad",
    description: "Develop mobile applications for iOS and Android platforms, learn about mobile UI/UX design, and work on real app projects.",
    requiredSkills: ["Coding", "Problem Solving"],
    educationLevel: ["Undergraduate", "Diploma"],
    duration: "5 months",
    stipend: "₹14,000/month"
  },
  {
    id: 24,
    title: "Sales & Outreach Intern",
    sector: "Marketing",
    location: "Indore",
    description: "Assist with sales activities, customer outreach, and business development. Learn about sales strategies and customer relationship management.",
    requiredSkills: ["Communication", "Marketing"],
    educationLevel: ["Undergraduate", "Diploma"],
    duration: "3 months",
    stipend: "₹8,000/month"
  }
];
// All portfolio copy lives here so sections stay presentational and new items are easy to add.

export const profile = {
  name: "Chinmay Jindal",
  title: "Data Analyst | AI & Machine Learning Enthusiast | Full-Stack Developer",
  tagline: "Transforming Data into Insights. Building Intelligent Solutions.",
  statement: "Driven by Data. Inspired by AI. Focused on Innovation.",
  intro:
    "An aspiring technology enthusiast passionate about data, artificial intelligence, development, and innovation. I enjoy exploring emerging technologies, solving challenging problems, and building meaningful solutions.",
  email: "chinmayjindal2020@gmail.com",
  linkedin: "https://www.linkedin.com/in/chinmay-jindal-789a19376/",
  github: "https://github.com/chinmayjindal2007",
  instagram: "https://www.instagram.com/jindal.chinmay/",
  instagramHandle: "@jindal.chinmay",
  // Set to the CV file's URL once it is provided; until then the button stays disabled.
  cvUrl: null as string | null,
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;

export const aboutParagraphs = [
  "I am an aspiring Data Analyst, AI/ML enthusiast, and Full-Stack Developer passionate about technology, innovation, and problem-solving.",
  "I love exploring new technologies, learning new skills, and turning creative ideas into practical solutions.",
  "Beyond technology, I am passionate about Cricket, Kabaddi, and Model United Nations (MUN), with experience in 25+ MUN conferences, continuously developing my leadership, communication, and debating skills.",
  "My career ambition is to build innovative, technology-driven solutions by combining Data Analytics, Artificial Intelligence, and Full-Stack Development.",
  "I am driven by curiosity, creativity, and determination, always excited to explore new opportunities and challenge myself.",
];

export const education = [
  {
    institution: "Thapar Institute of Engineering & Technology",
    programme: "B.Tech in Computer Engineering",
    period: "Expected 2029",
    details: ["Current Year: 2nd Year", "Expected Graduation: 2029"],
    stat: { value: "8.67", label: "Current CGPA" },
  },
  {
    institution: "LK International School, Bawana",
    programme: "Classes 11th & 12th",
    period: "Passed 2025",
    details: ["Passing Year: 2025"],
    stat: null,
  },
  {
    institution: "Hindu Vidyapeeth, Sonipat",
    programme: "Up to Class 10",
    period: "Schooling",
    details: ["Education: Up to Class 10"],
    stat: null,
  },
];

export const experience = {
  position: "Aspiring Data Analyst | AI/ML Enthusiast | Full-Stack Developer",
  organization: "Independent Learning & Academic Projects",
  duration: "Ongoing",
  description:
    "Currently building my technical knowledge and practical experience through academic assignments, self-learning, and personal projects.",
  areas: [
    {
      key: "data",
      title: "Data Analytics",
      points: [
        "Exploring data analysis and visualization.",
        "Extracting meaningful insights from data.",
      ],
    },
    {
      key: "ai",
      title: "AI & Machine Learning",
      points: ["Learning intelligent technologies.", "Exploring real-world AI applications."],
    },
    {
      key: "web",
      title: "Full-Stack Development",
      points: ["Developing programming and web development skills."],
    },
    {
      key: "problem",
      title: "Problem Solving",
      points: ["Applying logical and analytical thinking to technical challenges."],
    },
  ],
  objective:
    "To transform my technical knowledge into practical experience by building innovative projects and continuously exploring emerging technologies.",
};

export const projects = [
  {
    name: "INTAL",
    subtitle: "Integer Arithmetic Library",
    overview:
      "Developed INTAL, a large-number arithmetic project designed to perform exact calculations on extremely large integers without overflow using digit-by-digit algorithms.",
    features: [
      "Large integer creation, initialization, and comparison",
      "Addition",
      "Subtraction",
      "Multiplication",
      "Division with remainder",
      "Factorial",
      "Fibonacci",
      "Power",
      "GCD",
      "Binomial Coefficient",
    ],
    tech: ["C++", "HTML5", "CSS3"],
    focus: "Algorithm Development, Mathematical Computation, and Problem-Solving.",
    // Set to the repository URL once it is public; until then the button shows "Coming Soon".
    githubUrl: null as string | null,
  },
];

export const upcomingProjectAreas = ["Data Analytics", "AI / ML", "Full-Stack"];

export const counters = [
  { value: 25, suffix: "+", label: "MUN Conferences" },
  { value: 8, suffix: "+", label: "MUN Recognitions" },
  { value: 5, suffix: "+", label: "Literary Honours" },
  { value: 6, suffix: "", label: "Course Certificates" },
  { value: 3, suffix: "", label: "Bootcamp Certificates" },
  { value: 10, suffix: "+", label: "College Societies & Event Teams" },
];

export const achievements = [
  {
    key: "mun",
    title: "Model United Nations (MUN)",
    points: [
      "Participated in 25+ MUN conferences.",
      "Received 8+ recognitions.",
      "Awards include Special Mention and High Commendation.",
      "Experience in diplomacy, international relations, research, public speaking, negotiation, and leadership.",
    ],
  },
  {
    key: "literary",
    title: "Literary & Creative Achievements",
    points: [
      "Multi-award-winning poet.",
      "Received 5+ honours at state and zonal-level literary competitions.",
      "Recognized for creativity, literary expression, and writing skills.",
    ],
  },
  {
    key: "academic",
    title: "Academic Achievements",
    points: [
      "Multiple honours in school-level and district-level Olympiads.",
      "Demonstrated academic curiosity, analytical thinking, and competitive learning.",
    ],
  },
  {
    key: "certs",
    title: "Certifications & Technical Learning",
    points: [
      "6 course completion certificates across various learning domains.",
      "3 additional certificates from bootcamp programmes.",
      "Continuous technical learning and skill development.",
    ],
  },
  {
    key: "sports",
    title: "Sports & Athletics",
    points: [
      "Participated in inter-school athletic events.",
      "Developed discipline, perseverance, teamwork, and competitive spirit.",
    ],
  },
  {
    key: "leadership",
    title: "Leadership & Extracurricular Involvement",
    points: [
      "Active involvement in 10+ college societies, festivals, and event-organising teams.",
      "Contributed as a General Member and Core Team Member.",
      "Experience in leadership, event management, coordination, teamwork, and organizational responsibilities.",
    ],
  },
];

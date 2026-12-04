/* Khushi Mittal – portfolio content. Edit ONLY this file to update the site and resume.
   Empty "" values show as a "to be added" note on the site and are left out of the resume. */
const DATA = {
  name: "Khushi Mittal",
  title: "MCA Student · Aspiring Software Developer",
  headline: "Building intelligent solutions through technology, innovation and software development.",
  intro: "I am a Master of Computer Application student with a foundation in programming, web technologies, database concepts and problem-solving.",
  objective: "Seeking an entry-level opportunity where I can strengthen my software development skills, gain hands-on industry exposure and grow into a capable technology professional.",
  summary: "Motivated Master of Computer Application student with a foundation in programming, web technologies, database concepts and problem-solving. Eager to apply technical knowledge to practical projects, learn new tools and technologies, and contribute to a collaborative organization.",
  location: "Neemuch 458441, Madhya Pradesh, India",
  email: "mittalkhushi774@gmail.com",
  phone: "+91 9009737317",
  linkedin: "https://www.linkedin.com/in/khushi-mittal-69396b2b0",
  github: "",          // e.g. "https://github.com/your-username"
  photo: "",           // e.g. "assets/images/profile.jpg"
  formEndpoint: "",    // e.g. "https://formspree.io/f/xxxxxxx" (see README)
  primary: ["C", "C++", "Java", "Python", "HTML", "CSS", "JavaScript", "MySQL"],
  languages: ["English", "Hindi", "Marwadi"],

  about: [
    ["Background", "I completed a Bachelor of Computer Application at Banasthali Vidyapith and am now pursuing a Master of Computer Application at Bharati Vidyapeeth, IMED, Pune."],
    ["Technical interests", "Programming, web technologies, database concepts and artificial intelligence."],
    ["Software development", "I have worked on a machine learning system, a student support chatbot and an educational website for Data Structures and Algorithms."],
    ["Problem solving", "My projects start from a clear need: identifying unsafe websites, helping students check their understanding and making DSA easier to follow."],
    ["Career goals", "To apply my knowledge to practical projects, learn new tools and technologies and contribute to a collaborative organization."]
  ],

  // Oldest first. Fill "score" with CGPA or percentage; "note" with any other academic detail.
  education: [
    { degree: "Secondary (Class X)", school: "Carmel Convent Senior Secondary School", board: "CBSE", years: "", passing: "2021", score: "", note: "" },
    { degree: "Senior Secondary (Class XII)", school: "Carmel Convent Senior Secondary School", board: "CBSE", years: "", passing: "2023", score: "", note: "" },
    { degree: "Bachelor of Computer Application (BCA)", school: "Banasthali Vidyapith, Jaipur", board: "", years: "2023 – 2026", passing: "2026", score: "", note: "" },
    { degree: "Master of Computer Application (MCA)", school: "Bharati Vidyapeeth, IMED, Pune", board: "", years: "2026 – Present", passing: "Pursuing", score: "", note: "" }
  ],

  /* Coursework: add semesters from your syllabus documents, for example:
     { name:"Semester 1", subjects:[ { name:"", desc:"", units:[{title:"Unit 1", topics:["",""]}],
       languages:[], technologies:[], practical:"", concepts:[] } ] }                              */
  coursework: [
    { program: "Bachelor of Computer Application (BCA)", semesters: [] },
    { program: "Master of Computer Application (MCA)", semesters: [] }
  ],

  skills: [
    ["Programming languages", ["C", "C++", "Java", "Python"]],
    ["Frontend development", ["HTML", "CSS", "JavaScript"]],
    ["Database management", ["MySQL"]],
    ["Artificial intelligence", ["Machine Learning (project work)"]],
    ["AI tools", ["ChatGPT", "Google Gemini", "Microsoft Copilot"]],
    ["Office tools", ["MS Word", "MS Excel", "PowerPoint"]]
  ],

  projects: [
    { name: "PhishGuard", sub: "Smart Phishing Website Detection System", featured: true,
      overview: "A Python-based machine learning system that classifies website URLs as phishing or legitimate.",
      problem: "Some websites are potentially unsafe, and users need help identifying them before trusting them.",
      solution: "Use URL-based patterns and classification to flag potentially unsafe websites and support safer browsing decisions.",
      tech: ["Python", "Machine Learning"],
      features: ["Classifies URLs as phishing or legitimate", "Analyses URL-based patterns", "Supports safer browsing decisions"],
      contribution: "Developed the machine learning system in Python.",
      screenshots: [], github: "", demo: "" },
    { name: "StudyMate", sub: "Student Support Chatbot",
      overview: "A chatbot designed to support students in their studies and help them assess their own understanding.",
      problem: "Students need a way to review what they have learned and check their understanding.",
      solution: "A conversational interface for engaging with study-related content.",
      tech: ["HTML", "CSS", "JavaScript"],
      stack: [["Frontend", ["HTML", "CSS", "JavaScript"]]], features: ["Conversational study support", "Self-assessment of understanding", "Review of learned content"],
      contribution: "Developed the chatbot.", screenshots: [], github: "", demo: "" },
    { name: "DSA in Motion", sub: "Educational Website",
      overview: "An educational website that helps students learn Data Structures and Algorithms through interactive animations.",
      problem: "Core Data Structures and Algorithms topics can be hard to understand from text alone.",
      solution: "Present DSA concepts visually, using engaging interactive animations.",
      tech: ["HTML", "CSS", "JavaScript", "Java", "Spring Boot", "MySQL"],
      stack: [["Frontend", ["HTML", "CSS", "JavaScript"]], ["Backend", ["Java", "Spring Boot"]], ["Database", ["MySQL"]]], features: ["Interactive animations", "Visual explanation of DSA concepts", "Built for student learning"],
      contribution: "Developed the educational website.", screenshots: [], github: "", demo: "" }
  ],

  // { org:"", role:"", duration:"", type:"Internship" or "Training", points:[], tech:[], learning:"" }
  experience: [],

  certifications: [
    { name: "Getting Started with Artificial Intelligence", org: "IBM SkillsBuild", date: "21 February 2026",
      id: "9c742db4-3a33-474e-8dcd-618914a14442",
      note: "Gained foundational knowledge of AI concepts, applications and real-world use cases.",
      img: "assets/certs/ibm-ai.jpg", pdf: "assets/certs/ibm-ai.pdf",
      verify: "https://www.credly.com/badges/9c742db4-3a33-474e-8dcd-618914a14442" },
    { name: "Certification in English for Conversation (Elementary)", org: "Banasthali Vidyapith", date: "2 February 2025",
      id: "", note: "Developed foundational English conversational and communication skills. Passed in First Division.",
      img: "assets/certs/english-conversation.jpg", pdf: "", verify: "" }
  ],

  achievements: {
    "Academic achievements": ["First Division, Certification in English for Conversation (Elementary), Banasthali Vidyapith, 2025"],
    "Technical achievements": [],
    "Competitions and hackathons": ["Runner-up, Laser Echo (technical event)"],
    "Additional qualifications and activities": ["Played ball badminton at district level", "Actively participated in college Tech Fest and workshops", "Participated in group activities and presentations"]
  },

  interests: [
    ["Software development", "Turning ideas into working applications."],
    ["Web technologies", "HTML, CSS and JavaScript."],
    ["Artificial intelligence", "AI concepts, tools and machine learning."],
    ["Database technologies", "Database concepts and MySQL."],
    ["Educational technology", "Tools that help students learn, such as StudyMate and DSA in Motion."],
    ["Problem solving", "Understanding a need and working towards a solution."]
  ]
};

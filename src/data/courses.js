export const courses = [
  {
    id: 1,
    title: "Complete Web Development Bootcamp",
    instructor: "Sarah Johnson",
    category: "Web Development",
    description: "Master HTML, CSS, JavaScript, React, Node.js, and more in this comprehensive bootcamp.",
    fullDescription: "This comprehensive bootcamp will take you from beginner to advanced web developer. You'll learn front-end technologies including HTML5, CSS3, JavaScript ES6+, and React, as well as back-end development with Node.js, Express, and MongoDB. Build real-world projects and deploy them to production.",
    thumbnail: "🌐",
    lessons: [
      { id: 1, title: "Introduction to HTML & CSS", duration: "45 min" },
      { id: 2, title: "JavaScript Fundamentals", duration: "60 min" },
      { id: 3, title: "DOM Manipulation", duration: "50 min" },
      { id: 4, title: "Async JavaScript & APIs", duration: "55 min" },
      { id: 5, title: "React Basics", duration: "70 min" },
      { id: 6, title: "React Hooks & State", duration: "65 min" },
      { id: 7, title: "Node.js & Express", duration: "75 min" },
      { id: 8, title: "MongoDB & Databases", duration: "60 min" },
      { id: 9, title: "Authentication & Security", duration: "80 min" },
      { id: 10, title: "Deployment & DevOps", duration: "50 min" }
    ],
    instructorBio: "Sarah Johnson is a senior full-stack developer with 10+ years of experience building web applications for Fortune 500 companies. She's passionate about teaching and has helped thousands of students launch their tech careers.",
    previewVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },

  {
    id: 2,
    title: "Python for Data Science",
    instructor: "Dr. Michael Chen",
    category: "Data Science",
    description: "Learn Python programming and data analysis with pandas, NumPy, and matplotlib.",
    fullDescription: "Dive into the world of data science with Python. This course covers Python fundamentals, data manipulation with pandas, numerical computing with NumPy, data visualization with matplotlib and seaborn, and an introduction to machine learning.",
    thumbnail: "🐍",
    lessons: [
      { id: 1, title: "Python Basics", duration: "40 min" },
      { id: 2, title: "Data Structures", duration: "55 min" },
      { id: 3, title: "NumPy Arrays", duration: "50 min" },
      { id: 4, title: "Pandas DataFrames", duration: "65 min" },
      { id: 5, title: "Data Cleaning", duration: "60 min" },
      { id: 6, title: "Data Visualization", duration: "70 min" },
      { id: 7, title: "Statistical Analysis", duration: "55 min" },
      { id: 8, title: "Machine Learning Intro", duration: "75 min" }
    ],
    instructorBio: "Dr. Michael Chen holds a Ph.D. in Computer Science and has published research on machine learning. He currently works as a Data Science Lead at a major tech company.",
    previewVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },

  {
    id: 3,
    title: "UI/UX Design Masterclass",
    instructor: "Emma Williams",
    category: "Design",
    description: "Create stunning user interfaces and amazing user experiences.",
    fullDescription: "Learn the art and science of UI/UX design. This includes design thinking, user research, wireframing, prototyping with Figma, color theory, typography, and more.",
    thumbnail: "🎨",
    lessons: [
      { id: 1, title: "Design Thinking Basics", duration: "35 min" },
      { id: 2, title: "User Research Methods", duration: "50 min" },
      { id: 3, title: "Wireframing Techniques", duration: "45 min" },
      { id: 4, title: "Figma Fundamentals", duration: "60 min" },
      { id: 5, title: "Color Theory", duration: "40 min" },
      { id: 6, title: "Typography Principles", duration: "45 min" },
      { id: 7, title: "Interaction Design", duration: "55 min" },
      { id: 8, title: "Usability Testing", duration: "50 min" }
    ],
    instructorBio: "Emma Williams is a UX Director with experience designing products for startups and enterprise companies.",
    previewVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },

  {
    id: 4,
    title: "Mobile App Development with React Native",
    instructor: "James Rodriguez",
    category: "Mobile Development",
    description: "Build cross-platform mobile apps for iOS and Android.",
    fullDescription: "Master mobile app development using React Native. Learn navigation, state management, APIs, animations, and publishing apps.",
    thumbnail: "📱",
    lessons: [
      { id: 1, title: "React Native Setup", duration: "30 min" },
      { id: 2, title: "Core Components", duration: "50 min" },
      { id: 3, title: "Styling & Layout", duration: "45 min" },
      { id: 4, title: "Navigation", duration: "60 min" },
      { id: 5, title: "State Management", duration: "55 min" },
      { id: 6, title: "API Integration", duration: "50 min" },
      { id: 7, title: "Native Modules", duration: "65 min" },
      { id: 8, title: "Publishing Apps", duration: "40 min" }
    ],
    instructorBio: "James Rodriguez is a mobile development expert with multiple apps reaching millions of downloads.",
    previewVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },

  {
    id: 5,
    title: "Digital Marketing Fundamentals",
    instructor: "Lisa Anderson",
    category: "Marketing",
    description: "Master SEO, social media marketing, content marketing, and analytics.",
    fullDescription: "Learn SEO, email marketing, analytics, content creation, social media strategy, and more.",
    thumbnail: "📊",
    lessons: [
      { id: 1, title: "Digital Marketing Overview", duration: "35 min" },
      { id: 2, title: "SEO Fundamentals", duration: "55 min" },
      { id: 3, title: "Content Marketing", duration: "50 min" },
      { id: 4, title: "Social Media Strategy", duration: "60 min" },
      { id: 5, title: "Email Marketing", duration: "45 min" },
      { id: 6, title: "Google Analytics", duration: "65 min" },
      { id: 7, title: "Paid Advertising", duration: "70 min" }
    ],
    instructorBio: "Lisa Anderson is a digital marketing consultant with 8 years of industry experience.",
    previewVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },

  {
    id: 6,
    title: "Cloud Computing with AWS",
    instructor: "David Kim",
    category: "Cloud & DevOps",
    description: "Learn AWS services, cloud architecture, and DevOps.",
    fullDescription: "Master EC2, S3, Lambda, RDS, IAM, VPC, CloudFormation, and AWS security.",
    thumbnail: "☁️",
    lessons: [
      { id: 1, title: "AWS Basics", duration: "40 min" },
      { id: 2, title: "EC2 & Compute Services", duration: "60 min" },
      { id: 3, title: "S3 & Storage", duration: "45 min" },
      { id: 4, title: "Databases on AWS", duration: "55 min" },
      { id: 5, title: "Serverless with Lambda", duration: "65 min" },
      { id: 6, title: "CloudFormation", duration: "50 min" },
      { id: 7, title: "CI/CD Pipelines", duration: "70 min" },
      { id: 8, title: "Security Best Practices", duration: "60 min" }
    ],
    instructorBio: "David Kim is an AWS Solutions Architect with multiple certifications.",
    previewVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },

  /*  
  ==================================================
     BELOW ARE THE 11 NEW TECH COURSES YOU REQUESTED
  ==================================================
  */

  {
    id: 7,
    title: "Node.js & Express API Development",
    instructor: "Kevin Brooks",
    category: "Backend Development",
    description: "Build powerful REST APIs using Node.js, Express, and MongoDB.",
    fullDescription: "Learn backend development with Node.js and Express. Build scalable APIs, integrate databases, handle authentication, and deploy to cloud platforms.",
    thumbnail: "🟩",
    lessons: [
      { id: 1, title: "Node.js Basics", duration: "45 min" },
      { id: 2, title: "Express Routing", duration: "55 min" },
      { id: 3, title: "Middleware", duration: "50 min" },
      { id: 4, title: "MongoDB Integration", duration: "60 min" },
      { id: 5, title: "Authentication", duration: "70 min" },
      { id: 6, title: "API Security", duration: "65 min" },
      { id: 7, title: "Deployment", duration: "50 min" }
    ],
    instructorBio: "Kevin Brooks is a backend engineer specializing in scalable API development.",
    previewVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },

  {
    id: 8,
    title: "React Advanced Course",
    instructor: "Alicia Gomez",
    category: "Frontend Development",
    description: "Level up your React skills with advanced patterns and performance optimization.",
    fullDescription: "Deep dive into React performance optimization, Redux Toolkit, custom hooks, context, HOCs, and real-world architecture.",
    thumbnail: "⚛️",
    lessons: [
      { id: 1, title: "Advanced Hooks", duration: "60 min" },
      { id: 2, title: "State Management", duration: "70 min" },
      { id: 3, title: "Performance Optimization", duration: "65 min" },
      { id: 4, title: "React Architecture", duration: "50 min" }
    ],
    instructorBio: "Alicia Gomez is a senior frontend developer and React specialist.",
    previewVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },

  {
    id: 9,
    title: "Cybersecurity & Ethical Hacking",
    instructor: "Edward Black",
    category: "Cybersecurity",
    description: "Learn hacking techniques, penetration testing, and system security.",
    fullDescription: "Study Kali Linux, penetration testing tools, cybersecurity frameworks, risk analysis, and vulnerability assessment.",
    thumbnail: "🛡️",
    lessons: [
      { id: 1, title: "Kali Linux Basics", duration: "50 min" },
      { id: 2, title: "Network Attacks", duration: "60 min" },
      { id: 3, title: "Web App Hacking", duration: "70 min" },
      { id: 4, title: "System Security", duration: "65 min" }
    ],
    instructorBio: "Edward Black is a cybersecurity expert with 12 years of experience in ethical hacking.",
    previewVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },

  {
    id: 10,
    title: "Machine Learning & AI Mastery",
    instructor: "Dr. Samantha Hughes",
    category: "Artificial Intelligence",
    description: "Master machine learning algorithms and build predictive models.",
    fullDescription: "Learn regression, classification, neural networks, supervised/unsupervised learning, and model deployment.",
    thumbnail: "🤖",
    lessons: [
      { id: 1, title: "ML Basics", duration: "45 min" },
      { id: 2, title: "Regression Models", duration: "55 min" },
      { id: 3, title: "Classification Algorithms", duration: "70 min" },
      { id: 4, title: "Neural Networks", duration: "75 min" }
    ],
    instructorBio: "Dr. Hughes is an AI researcher with multiple published academic papers.",
    previewVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },

  {
    id: 11,
    title: "SQL & Database Management",
    instructor: "Victor Stone",
    category: "Database",
    description: "Learn SQL, relational databases, and data modeling.",
    fullDescription: "Master SQL queries, joins, indexing, stored procedures, database design, and optimization.",
    thumbnail: "🗄️",
    lessons: [
      { id: 1, title: "SQL Basics", duration: "35 min" },
      { id: 2, title: "Joins & Queries", duration: "60 min" },
      { id: 3, title: "Database Design", duration: "45 min" },
      { id: 4, title: "Optimization", duration: "55 min" }
    ],
    instructorBio: "Victor Stone is a senior database engineer focusing on relational systems.",
    previewVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },

  {
    id: 12,
    title: "Full-Stack MERN Masterclass",
    instructor: "Maria Lopez",
    category: "Fullstack Development",
    description: "Master MongoDB, Express, React, and Node.js.",
    fullDescription: "Build full-stack applications with MERN stack using scalable architecture and deployment best practices.",
    thumbnail: "💻",
    lessons: [
      { id: 1, title: "MERN Overview", duration: "40 min" },
      { id: 2, title: "Express + MongoDB", duration: "60 min" },
      { id: 3, title: "React Frontend", duration: "70 min" },
      { id: 4, title: "Full Deployment", duration: "50 min" }
    ],
    instructorBio: "Maria Lopez is a full-stack engineer specializing in modern JavaScript ecosystems.",
    previewVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },

  {
    id: 13,
    title: "Flutter Mobile Development",
    instructor: "Samuel Adedeji",
    category: "Mobile Development",
    description: "Build beautiful cross-platform apps with Flutter.",
    fullDescription: "Learn Dart, Flutter widgets, animations, APIs, routing, and app store publishing.",
    thumbnail: "📲",
    lessons: [
      { id: 1, title: "Dart Basics", duration: "50 min" },
      { id: 2, title: "Flutter Widgets", duration: "60 min" },
      { id: 3, title: "Navigation", duration: "55 min" },
      { id: 4, title: "Publishing", duration: "45 min" }
    ],
    instructorBio: "Samuel is a professional Flutter developer with 4+ years of app-building experience.",
    previewVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },

  {
    id: 14,
    title: "Blockchain & Web3 Development",
    instructor: "Dr. Adewale Banjo",
    category: "Blockchain",
    description: "Learn smart contracts, Ethereum, and decentralized apps.",
    fullDescription: "Build smart contracts using Solidity, interact with the Ethereum blockchain, and deploy full dApps.",
    thumbnail: "⛓️",
    lessons: [
      { id: 1, title: "Blockchain Basics", duration: "50 min" },
      { id: 2, title: "Solidity Smart Contracts", duration: "70 min" },
      { id: 3, title: "Ethereum Development", duration: "60 min" },
      { id: 4, title: "Building dApps", duration: "75 min" }
    ],
    instructorBio: "Dr. Banjo is a blockchain researcher and Ethereum developer.",
    previewVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },

  {
    id: 15,
    title: "Data Analysis with Excel & Power BI",
    instructor: "Chioma Eze",
    category: "Data Analysis",
    description: "Master data analysis using Excel, Power Query, and Power BI.",
    fullDescription: "Learn charts, pivot tables, DAX formulas, dashboards, and business reporting.",
    thumbnail: "📉",
    lessons: [
      { id: 1, title: "Excel Foundations", duration: "45 min" },
      { id: 2, title: "Power Query", duration: "55 min" },
      { id: 3, title: "Power BI Dashboards", duration: "70 min" },
      { id: 4, title: "Business Reporting", duration: "60 min" }
    ],
    instructorBio: "Chioma is a data analyst with 7+ years of experience in business intelligence.",
    previewVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },

  {
    id: 16,
    title: "SEO & Content Creation Mastery",
    instructor: "Daniel Scott",
    category: "Marketing",
    description: "Boost website traffic and rank on Google.",
    fullDescription: "Learn keyword research, on-page SEO, backlinks, social media optimization, and content writing.",
    thumbnail: "🔍",
    lessons: [
      { id: 1, title: "SEO Basics", duration: "45 min" },
      { id: 2, title: "Keyword Research", duration: "65 min" },
      { id: 3, title: "Technical SEO", duration: "70 min" },
      { id: 4, title: "Content Writing", duration: "60 min" }
    ],
    instructorBio: "Daniel is an SEO strategist who has ranked hundreds of websites.",
    previewVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },

  {
    id: 17,
    title: "DevOps & CI/CD Masterclass",
    instructor: "Riley Thompson",
    category: "DevOps",
    description: "Learn Docker, Kubernetes, CI/CD pipelines, and automation.",
    fullDescription: "Master DevOps pipelines, cloud automation, CI/CD flows, containers, and monitoring systems.",
    thumbnail: "🚀",
    lessons: [
      { id: 1, title: "DevOps Basics", duration: "50 min" },
      { id: 2, title: "Docker Containers", duration: "60 min" },
      { id: 3, title: "Kubernetes Deployment", duration: "75 min" },
      { id: 4, title: "CI/CD Pipelines", duration: "70 min" }
    ],
    instructorBio: "Riley is a DevOps engineer who designs scalable, automated systems.",
    previewVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  }
];

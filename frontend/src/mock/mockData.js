// Mock data for Hexon E-Learning Platform

export const courses = [
  {
    id: 1,
    title: "Advanced React Development",
    category: "Programming",
    instructor: "Sarah Chen",
    duration: "8 weeks",
    lessons: 5,
    students: 1234,
    rating: 4.8,
    price: 99,
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop",
    description: "Master advanced React concepts including hooks, context, performance optimization, and modern patterns.",
    skills: ["React Hooks", "Context API", "Performance", "Testing"],
    progress: 65,
    enrolled: true,
    difficulty: "Advanced",
    lessonList: [
      { id: 1, title: "Advanced Hooks Patterns", duration: "45min", completed: true },
      { id: 2, title: "Context & State Management", duration: "38min", completed: true },
      { id: 3, title: "Performance Optimization", duration: "52min", completed: false },
      { id: 4, title: "Testing Strategies", duration: "41min", completed: false },
      { id: 5, title: "Production Deployment", duration: "35min", completed: false }
    ]
  },
  {
    id: 2,
    title: "Digital Marketing Mastery",
    category: "Marketing",
    instructor: "Marcus Rodriguez",
    duration: "6 weeks",
    lessons: 4,
    students: 856,
    rating: 4.7,
    price: 79,
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop",
    description: "Complete digital marketing strategy covering SEO, social media, content marketing, and analytics.",
    skills: ["SEO", "Social Media", "Content Strategy", "Analytics"],
    progress: 0,
    enrolled: false,
    difficulty: "Intermediate",
    lessonList: [
      { id: 1, title: "SEO Fundamentals", duration: "42min", completed: false },
      { id: 2, title: "Social Media Strategy", duration: "38min", completed: false },
      { id: 3, title: "Content Marketing", duration: "45min", completed: false },
      { id: 4, title: "Analytics & Reporting", duration: "35min", completed: false }
    ]
  },
  {
    id: 3,
    title: "Data Science with Python",
    category: "Data Science",
    instructor: "Dr. Emily Watson",
    duration: "10 weeks",
    lessons: 5,
    students: 2156,
    rating: 4.9,
    price: 129,
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
    description: "Learn data analysis, machine learning, and visualization using Python, pandas, and scikit-learn.",
    skills: ["Python", "Pandas", "Machine Learning", "Data Visualization"],
    progress: 25,
    enrolled: true,
    difficulty: "Advanced",
    lessonList: [
      { id: 1, title: "Python for Data Analysis", duration: "55min", completed: true },
      { id: 2, title: "Data Cleaning & Preprocessing", duration: "48min", completed: false },
      { id: 3, title: "Machine Learning Basics", duration: "62min", completed: false },
      { id: 4, title: "Advanced ML Algorithms", duration: "58min", completed: false },
      { id: 5, title: "Data Visualization", duration: "45min", completed: false }
    ]
  },
  {
    id: 4,
    title: "Strategic Business Management",
    category: "Business",
    instructor: "Robert Kim",
    duration: "7 weeks",
    lessons: 4,
    students: 945,
    rating: 4.6,
    price: 89,
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop",
    description: "Develop strategic thinking, leadership skills, and business acumen for modern organizations.",
    skills: ["Strategy", "Leadership", "Analytics", "Operations"],
    progress: 0,
    enrolled: false,
    difficulty: "Intermediate",
    lessonList: [
      { id: 1, title: "Strategic Planning", duration: "50min", completed: false },
      { id: 2, title: "Leadership & Management", duration: "45min", completed: false },
      { id: 3, title: "Business Analytics", duration: "42min", completed: false },
      { id: 4, title: "Operations Management", duration: "48min", completed: false }
    ]
  }
];

export const categories = [
  { id: 1, name: "Programming", icon: "Code", count: 156, color: "#50207A" },
  { id: 2, name: "Marketing", icon: "TrendingUp", count: 89, color: "#838CE5" },
  { id: 3, name: "Business", icon: "Briefcase", count: 124, color: "#D6B9FC" },
  { id: 4, name: "Data Science", icon: "Database", count: 78, color: "#50207A" }
];

export const testimonials = [
  {
    id: 1,
    name: "Alex Johnson",
    role: "Software Developer",
    company: "TechCorp",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    content: "Hexon's adaptive assessments helped me identify my weak areas and focus on what matters most. The learning path was perfectly tailored to my needs.",
    rating: 5
  },
  {
    id: 2,
    name: "Maria Santos",
    role: "Marketing Manager",
    company: "GrowthLab",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b9c4?w=100&h=100&fit=crop&crop=face",
    content: "The courses are incredibly well-structured and the instructors are top-notch. I've applied what I learned immediately in my work with great results.",
    rating: 5
  },
  {
    id: 3,
    name: "David Chen",
    role: "Data Analyst",
    company: "DataFlow Inc",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    content: "The adaptive learning system is brilliant. It challenges you just enough to keep you engaged while building confidence with each completed module.",
    rating: 5
  }
];

export const assessmentQuestions = [
  {
    id: 1,
    courseId: 1,
    question: "What is the primary benefit of using React hooks over class components?",
    options: [
      "Better performance",
      "Simpler state management and logic reuse",
      "Smaller bundle size",
      "Better SEO"
    ],
    correctAnswer: 1,
    difficulty: "medium",
    explanation: "React hooks provide a more straightforward way to manage state and share logic between components without the complexity of class components."
  },
  {
    id: 2,
    courseId: 1,
    question: "Which hook would you use to perform side effects in functional components?",
    options: [
      "useState",
      "useContext",
      "useEffect",
      "useCallback"
    ],
    correctAnswer: 2,
    difficulty: "easy",
    explanation: "useEffect is the hook specifically designed to handle side effects like API calls, subscriptions, or manual DOM manipulation."
  },
  {
    id: 3,
    courseId: 1,
    question: "How can you optimize a React component to prevent unnecessary re-renders?",
    options: [
      "Use React.memo or useMemo",
      "Use inline functions",
      "Use class components",
      "Use global state"
    ],
    correctAnswer: 0,
    difficulty: "hard",
    explanation: "React.memo and useMemo help prevent unnecessary re-renders by memoizing components and expensive calculations."
  }
];

export const userProgress = {
  totalCourses: 12,
  completedCourses: 3,
  inProgressCourses: 2,
  totalHours: 145,
  certificates: 3,
  achievements: [
    { id: 1, title: "First Course Complete", icon: "Award", date: "2024-01-15" },
    { id: 2, title: "Programming Expert", icon: "Code", date: "2024-02-20" },
    { id: 3, title: "Quick Learner", icon: "Zap", date: "2024-03-10" }
  ],
  weeklyProgress: [
    { week: "Week 1", hours: 8 },
    { week: "Week 2", hours: 12 },
    { week: "Week 3", hours: 6 },
    { week: "Week 4", hours: 15 }
  ]
};

export const instructorStats = {
  totalStudents: 3456,
  totalCourses: 8,
  avgRating: 4.8,
  totalRevenue: 45670,
  monthlyEarnings: [
    { month: "Jan", earnings: 3200 },
    { month: "Feb", earnings: 4100 },
    { month: "Mar", earnings: 3800 },
    { month: "Apr", earnings: 4500 },
    { month: "May", earnings: 5200 },
    { month: "Jun", earnings: 4800 }
  ]
};
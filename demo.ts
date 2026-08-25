export const CATEGORIES = [
  "Programming",
  "Digital Marketing",
  "Graphic Design",
  "Video Editing",
  "Public Speaking",
  "Languages",
  "Music",
  "Photography",
  "Business",
  "AI & Data Science",
] as const;

export type Category = (typeof CATEGORIES)[number];
export type Level = "Beginner" | "Intermediate" | "Advanced";

export type Student = {
  id: string;
  name: string;
  avatar: string;
  college: string;
  department: string;
  year: string;
  bio: string;
  teach: { skill: string; category: Category; level: Level }[];
  learn: { skill: string; category: Category; level: Level }[];
  rating: number;
  reviews: number;
  trust: number;
  points: number;
  verified: boolean;
  badges: string[];
  exchanges: number;
  compatibility: number;
  availability: string;
};

const av = (seed: string) => `https://api.dicebear.com/9.x/notionists/svg?seed=${seed}&backgroundType=gradientLinear`;

export const currentUser: Student = {
  id: "u0",
  name: "Aarav Mehta",
  avatar: av("Aarav"),
  college: "Sunrise Institute of Technology",
  department: "Computer Science",
  year: "3rd Year",
  bio: "Frontend tinkerer who trades code for creativity. Learning design, teaching React.",
  teach: [
    { skill: "React & JavaScript", category: "Programming", level: "Advanced" },
    { skill: "Python Basics", category: "Programming", level: "Intermediate" },
  ],
  learn: [
    { skill: "Graphic Design", category: "Graphic Design", level: "Beginner" },
    { skill: "Public Speaking", category: "Public Speaking", level: "Beginner" },
  ],
  rating: 4.8,
  reviews: 26,
  trust: 92,
  points: 2450,
  verified: true,
  badges: ["Beginner", "Mentor", "Campus Star"],
  exchanges: 14,
  compatibility: 100,
  availability: "Evenings, Weekends",
};

export const students: Student[] = [
  {
    id: "u1",
    name: "Neha Kulkarni",
    avatar: av("Neha"),
    college: "Sunrise Institute of Technology",
    department: "Design",
    year: "3rd Year",
    bio: "Brand designer with a soft spot for typography. Will swap logos for logic.",
    teach: [{ skill: "Graphic Design", category: "Graphic Design", level: "Advanced" }],
    learn: [{ skill: "React & JavaScript", category: "Programming", level: "Beginner" }],
    rating: 4.9,
    reviews: 41,
    trust: 96,
    points: 3120,
    verified: true,
    badges: ["Expert", "Mentor"],
    exchanges: 22,
    compatibility: 92,
    availability: "Evenings",
  },
  {
    id: "u2",
    name: "Rohan Iyer",
    avatar: av("Rohan"),
    college: "Sunrise Institute of Technology",
    department: "Mass Communication",
    year: "2nd Year",
    bio: "Debate club captain. I coach stage confidence, I want to build my own site.",
    teach: [{ skill: "Public Speaking", category: "Public Speaking", level: "Advanced" }],
    learn: [{ skill: "Python Basics", category: "Programming", level: "Beginner" }],
    rating: 4.7,
    reviews: 19,
    trust: 88,
    points: 1980,
    verified: true,
    badges: ["Mentor"],
    exchanges: 11,
    compatibility: 88,
    availability: "Weekends",
  },
  {
    id: "u3",
    name: "Ishita Verma",
    avatar: av("Ishita"),
    college: "Riverbank University",
    department: "AI & Data Science",
    year: "4th Year",
    bio: "Model wrangler. Teaching ML foundations, learning motion graphics.",
    teach: [{ skill: "Machine Learning", category: "AI & Data Science", level: "Advanced" }],
    learn: [{ skill: "Video Editing", category: "Video Editing", level: "Intermediate" }],
    rating: 5,
    reviews: 33,
    trust: 97,
    points: 4210,
    verified: true,
    badges: ["Expert", "Campus Star"],
    exchanges: 28,
    compatibility: 85,
    availability: "Mornings",
  },
  {
    id: "u4",
    name: "Kabir Sethi",
    avatar: av("Kabir"),
    college: "Riverbank University",
    department: "Film & Media",
    year: "2nd Year",
    bio: "Cuts reels at 2am. Trading edits for growth marketing know-how.",
    teach: [{ skill: "Video Editing", category: "Video Editing", level: "Advanced" }],
    learn: [{ skill: "Digital Marketing", category: "Digital Marketing", level: "Beginner" }],
    rating: 4.6,
    reviews: 15,
    trust: 84,
    points: 1520,
    verified: false,
    badges: ["Beginner"],
    exchanges: 7,
    compatibility: 81,
    availability: "Late evenings",
  },
  {
    id: "u5",
    name: "Meera Raghavan",
    avatar: av("Meera"),
    college: "Sunrise Institute of Technology",
    department: "Commerce",
    year: "3rd Year",
    bio: "Ran two campus campaigns. Teaching marketing funnels, learning guitar.",
    teach: [{ skill: "Digital Marketing", category: "Digital Marketing", level: "Intermediate" }],
    learn: [{ skill: "Guitar", category: "Music", level: "Beginner" }],
    rating: 4.8,
    reviews: 22,
    trust: 90,
    points: 2260,
    verified: true,
    badges: ["Mentor"],
    exchanges: 13,
    compatibility: 78,
    availability: "Afternoons",
  },
  {
    id: "u6",
    name: "Aditya Nair",
    avatar: av("Aditya"),
    college: "Greenfield College",
    department: "Music",
    year: "1st Year",
    bio: "Fingerstyle guitarist. Want to shoot better photos of my gigs.",
    teach: [{ skill: "Guitar", category: "Music", level: "Advanced" }],
    learn: [{ skill: "Photography", category: "Photography", level: "Beginner" }],
    rating: 4.5,
    reviews: 9,
    trust: 79,
    points: 940,
    verified: false,
    badges: ["Beginner"],
    exchanges: 4,
    compatibility: 74,
    availability: "Weekends",
  },
  {
    id: "u7",
    name: "Zoya Ahmed",
    avatar: av("Zoya"),
    college: "Greenfield College",
    department: "Fine Arts",
    year: "3rd Year",
    bio: "Street photographer. Teaching composition, learning Spanish for travel.",
    teach: [{ skill: "Photography", category: "Photography", level: "Advanced" }],
    learn: [{ skill: "Spanish", category: "Languages", level: "Beginner" }],
    rating: 4.9,
    reviews: 28,
    trust: 93,
    points: 2870,
    verified: true,
    badges: ["Expert"],
    exchanges: 18,
    compatibility: 71,
    availability: "Evenings",
  },
  {
    id: "u8",
    name: "Diego Fernandes",
    avatar: av("Diego"),
    college: "Riverbank University",
    department: "Languages",
    year: "2nd Year",
    bio: "Native Spanish speaker. Curious about startup pitching.",
    teach: [{ skill: "Spanish", category: "Languages", level: "Advanced" }],
    learn: [{ skill: "Startup Pitching", category: "Business", level: "Intermediate" }],
    rating: 4.7,
    reviews: 17,
    trust: 87,
    points: 1740,
    verified: true,
    badges: ["Mentor"],
    exchanges: 9,
    compatibility: 69,
    availability: "Flexible",
  },
  {
    id: "u9",
    name: "Sanya Kapoor",
    avatar: av("Sanya"),
    college: "Sunrise Institute of Technology",
    department: "Business Administration",
    year: "4th Year",
    bio: "Two-time hackathon pitch winner. Teaching business models, learning data viz.",
    teach: [{ skill: "Startup Pitching", category: "Business", level: "Advanced" }],
    learn: [{ skill: "Machine Learning", category: "AI & Data Science", level: "Beginner" }],
    rating: 4.9,
    reviews: 31,
    trust: 95,
    points: 3540,
    verified: true,
    badges: ["Expert", "Campus Star"],
    exchanges: 24,
    compatibility: 66,
    availability: "Evenings",
  },
];

export type SkillListing = {
  id: string;
  skill: string;
  category: Category;
  level: Level;
  studentId: string;
  wants: string;
  sessions: number;
};

export const skillListings: SkillListing[] = [
  { id: "s1", skill: "Graphic Design", category: "Graphic Design", level: "Advanced", studentId: "u1", wants: "React & JavaScript", sessions: 34 },
  { id: "s2", skill: "Public Speaking", category: "Public Speaking", level: "Advanced", studentId: "u2", wants: "Python Basics", sessions: 21 },
  { id: "s3", skill: "Machine Learning", category: "AI & Data Science", level: "Advanced", studentId: "u3", wants: "Video Editing", sessions: 46 },
  { id: "s4", skill: "Video Editing", category: "Video Editing", level: "Advanced", studentId: "u4", wants: "Digital Marketing", sessions: 18 },
  { id: "s5", skill: "Digital Marketing", category: "Digital Marketing", level: "Intermediate", studentId: "u5", wants: "Guitar", sessions: 25 },
  { id: "s6", skill: "Guitar", category: "Music", level: "Advanced", studentId: "u6", wants: "Photography", sessions: 12 },
  { id: "s7", skill: "Photography", category: "Photography", level: "Advanced", studentId: "u7", wants: "Spanish", sessions: 29 },
  { id: "s8", skill: "Spanish", category: "Languages", level: "Advanced", studentId: "u8", wants: "Startup Pitching", sessions: 22 },
  { id: "s9", skill: "Startup Pitching", category: "Business", level: "Advanced", studentId: "u9", wants: "Machine Learning", sessions: 31 },
  { id: "s10", skill: "React & JavaScript", category: "Programming", level: "Advanced", studentId: "u0", wants: "Graphic Design", sessions: 27 },
];

export type ExchangeStage = "Request" | "Accept" | "Schedule" | "Learn" | "Complete";
export const EXCHANGE_STAGES: ExchangeStage[] = ["Request", "Accept", "Schedule", "Learn", "Complete"];

export type Exchange = {
  id: string;
  partnerId: string;
  youLearn: string;
  youTeach: string;
  stage: ExchangeStage;
  incoming?: boolean;
  next?: string;
};

export const exchanges: Exchange[] = [
  { id: "e1", partnerId: "u1", youLearn: "Graphic Design", youTeach: "React & JavaScript", stage: "Learn", next: "Session 4 · Thu 7:00 PM" },
  { id: "e2", partnerId: "u2", youLearn: "Public Speaking", youTeach: "Python Basics", stage: "Schedule", next: "Pick a slot" },
  { id: "e3", partnerId: "u3", youLearn: "Machine Learning", youTeach: "React & JavaScript", stage: "Accept", incoming: true },
  { id: "e4", partnerId: "u5", youLearn: "Digital Marketing", youTeach: "React & JavaScript", stage: "Request" },
  { id: "e5", partnerId: "u7", youLearn: "Photography", youTeach: "Python Basics", stage: "Complete" },
];

export type Session = {
  id: string;
  partnerId: string;
  skill: string;
  date: string;
  time: string;
  role: "Learning" | "Teaching";
};

export const sessions: Session[] = [
  { id: "se1", partnerId: "u1", skill: "Graphic Design", date: "Thu, 14 Aug", time: "7:00 PM", role: "Learning" },
  { id: "se2", partnerId: "u2", skill: "Python Basics", date: "Fri, 15 Aug", time: "6:30 PM", role: "Teaching" },
  { id: "se3", partnerId: "u3", skill: "Machine Learning", date: "Sat, 16 Aug", time: "10:00 AM", role: "Learning" },
  { id: "se4", partnerId: "u5", skill: "React & JavaScript", date: "Sun, 17 Aug", time: "5:00 PM", role: "Teaching" },
];

export type Conversation = {
  id: string;
  partnerId: string;
  last: string;
  time: string;
  unread: number;
  messages: { from: "me" | "them"; text: string; time: string; attachment?: string }[];
};

export const conversations: Conversation[] = [
  {
    id: "c1",
    partnerId: "u1",
    last: "Sent you the moodboard file 🎨",
    time: "2m",
    unread: 2,
    messages: [
      { from: "them", text: "Ready for session 4 tomorrow?", time: "9:02 AM" },
      { from: "me", text: "Yes! I finished the grid exercise.", time: "9:05 AM" },
      { from: "them", text: "Sent you the moodboard file 🎨", time: "9:06 AM", attachment: "moodboard-v2.pdf" },
    ],
  },
  {
    id: "c2",
    partnerId: "u2",
    last: "Can we do Friday 6:30 instead?",
    time: "1h",
    unread: 1,
    messages: [
      { from: "them", text: "Can we do Friday 6:30 instead?", time: "8:10 AM" },
    ],
  },
  {
    id: "c3",
    partnerId: "u3",
    last: "Session link: skillbarter.live/ml-101",
    time: "Yesterday",
    unread: 0,
    messages: [{ from: "them", text: "Session link: skillbarter.live/ml-101", time: "Yesterday" }],
  },
  {
    id: "c4",
    partnerId: "u7",
    last: "Thanks for the Python crash course!",
    time: "2d",
    unread: 0,
    messages: [{ from: "them", text: "Thanks for the Python crash course!", time: "Mon" }],
  },
];

export const notifications = [
  { id: "n1", type: "Match alert", title: "92% match with Neha Kulkarni", body: "She teaches Graphic Design and wants React.", time: "5m", icon: "sparkles" },
  { id: "n2", type: "Session reminder", title: "Graphic Design session at 7:00 PM", body: "With Neha Kulkarni · Thu 14 Aug", time: "1h", icon: "calendar" },
  { id: "n3", type: "New request", title: "Ishita Verma wants to exchange", body: "Machine Learning for React & JavaScript", time: "3h", icon: "repeat" },
  { id: "n4", type: "Achievement unlock", title: "Campus Star badge unlocked", body: "You crossed 2,400 Skill Points.", time: "1d", icon: "award" },
  { id: "n5", type: "Message", title: "Rohan Iyer sent a message", body: "Can we do Friday 6:30 instead?", time: "1d", icon: "message" },
];

export const reviews = [
  { id: "r1", fromId: "u1", rating: 5, text: "Aarav explains React hooks like a human, not a doc page. Patient and prepared." },
  { id: "r2", fromId: "u5", rating: 5, text: "Super structured sessions. Left with a working project each time." },
  { id: "r3", fromId: "u7", rating: 4, text: "Great teacher, would love slightly longer sessions." },
];

export const leaderboard = [
  { id: "u3", points: 4210 },
  { id: "u9", points: 3540 },
  { id: "u1", points: 3120 },
  { id: "u7", points: 2870 },
  { id: "u0", points: 2450 },
  { id: "u5", points: 2260 },
  { id: "u2", points: 1980 },
  { id: "u8", points: 1740 },
  { id: "u4", points: 1520 },
  { id: "u6", points: 940 },
];

export const badgeTiers = [
  { name: "Beginner", need: 250, earned: true, icon: "sprout" },
  { name: "Mentor", need: 1500, earned: true, icon: "users" },
  { name: "Expert", need: 3000, earned: false, icon: "brain" },
  { name: "Campus Star", need: 2400, earned: true, icon: "star" },
];

export const streak = {
  current: 12,
  longest: 21,
  week: [true, true, true, false, true, true, true],
  weekLabels: ["M", "T", "W", "T", "F", "S", "S"],
};

export const skillProgress = [
  { skill: "Graphic Design", level: "Beginner" as Level, percent: 38, role: "Learning" },
  { skill: "Public Speaking", level: "Beginner" as Level, percent: 22, role: "Learning" },
  { skill: "React & JavaScript", level: "Advanced" as Level, percent: 86, role: "Teaching" },
  { skill: "Python Basics", level: "Intermediate" as Level, percent: 61, role: "Teaching" },
];

export const communities = [
  { id: "cm1", college: "Sunrise Institute of Technology", members: 1284, departments: ["Computer Science", "Design", "Commerce"], topics: ["Campus hackathon squad", "Design crits every Friday"] },
  { id: "cm2", college: "Riverbank University", members: 962, departments: ["AI & Data Science", "Film & Media", "Languages"], topics: ["ML paper reading club", "Short film collab"] },
  { id: "cm3", college: "Greenfield College", members: 731, departments: ["Music", "Fine Arts"], topics: ["Open mic night", "Photo walk Sundays"] },
];

export const teams = [
  { id: "t1", name: "Neon Nomads", hackathon: "CampusHack 5.0 · 24 Aug", leaderId: "u9", memberIds: ["u9", "u1"], need: ["React & JavaScript", "Machine Learning"], slots: 4 },
  { id: "t2", name: "Data Dryads", hackathon: "AI Sprint · 30 Aug", leaderId: "u3", memberIds: ["u3", "u8"], need: ["Digital Marketing", "Graphic Design"], slots: 5 },
  { id: "t3", name: "Frame Rate", hackathon: "Media Jam · 6 Sep", leaderId: "u4", memberIds: ["u4"], need: ["Video Editing", "Public Speaking"], slots: 3 },
];

export const internships = [
  { id: "i1", company: "Lumen Labs", role: "Frontend Intern", skills: ["React & JavaScript", "Graphic Design"], location: "Remote", duration: "3 months", apply: "Portfolio + 1 project review" },
  { id: "i2", company: "Northwind Analytics", role: "Data Science Intern", skills: ["Machine Learning", "Python Basics"], location: "Bengaluru", duration: "6 months", apply: "Assessment + interview" },
  { id: "i3", company: "Studio Kite", role: "Motion Design Intern", skills: ["Video Editing", "Graphic Design"], location: "Hybrid · Pune", duration: "4 months", apply: "Showreel required" },
  { id: "i4", company: "Bloom Growth", role: "Marketing Intern", skills: ["Digital Marketing", "Public Speaking"], location: "Remote", duration: "2 months", apply: "Campaign case study" },
];

export const events = [
  { id: "ev1", kind: "Hackathon", title: "CampusHack 5.0", when: "24 Aug · 9:00 AM", place: "Sunrise Main Auditorium" },
  { id: "ev2", kind: "Workshop", title: "Design Systems in a Day", when: "18 Aug · 4:00 PM", place: "Design Lab 2" },
  { id: "ev3", kind: "Seminar", title: "Careers in AI & Data Science", when: "21 Aug · 11:00 AM", place: "Riverbank Hall B" },
  { id: "ev4", kind: "Skill session", title: "Stage Confidence Bootcamp", when: "19 Aug · 6:00 PM", place: "Open Air Theatre" },
  { id: "ev5", kind: "College event", title: "Campus Culture Fest", when: "28 Aug · All day", place: "Greenfield Grounds" },
];

export const discussions = [
  { id: "d1", category: "Programming", title: "Best way to learn React in 3 weeks?", authorId: "u1", replies: 24, views: 312 },
  { id: "d2", category: "AI & Data Science", title: "Share your favourite free ML datasets", authorId: "u3", replies: 18, views: 274 },
  { id: "d3", category: "Graphic Design", title: "Critique my college fest poster", authorId: "u4", replies: 31, views: 402 },
  { id: "d4", category: "Public Speaking", title: "How do you beat stage nerves?", authorId: "u2", replies: 12, views: 188 },
  { id: "d5", category: "Business", title: "Pitch deck template swap thread", authorId: "u9", replies: 9, views: 145 },
];

export const adminStats = [
  { label: "Total Users", value: "12,480" },
  { label: "Active Users", value: "4,932" },
  { label: "Completed Exchanges", value: "8,214" },
  { label: "Skills Listed", value: "3,067" },
  { label: "Verified Skills", value: "1,842" },
  { label: "Reports", value: "17" },
];

export const reports = [
  { id: "rp1", subject: "Fake certificate upload", against: "student_8821", severity: "High", status: "Open" },
  { id: "rp2", subject: "No-show for 3 sessions", against: "student_4410", severity: "Medium", status: "Reviewing" },
  { id: "rp3", subject: "Spam in discussion forum", against: "student_1207", severity: "Low", status: "Resolved" },
];

export const getStudent = (id: string): Student =>
  id === "u0" ? currentUser : (students.find((s) => s.id === id) ?? students[0]!);

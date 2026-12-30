export const PHONE = "9039540063";
export const PHONE_DISPLAY = "+91 90395 40063";
export const WHATSAPP = `https://wa.me/91${PHONE}`;
export const ADDRESS = "Tulsi Tower, Geeta Bhawan, Indore, MP";

export const roles = [
  "AI Engineer",
  "Full-Stack Developer",
  "Data Scientist",
  "GenAI Builder",
  "Python Pro",
];

export const techStack = [
  "Python", "TensorFlow", "PyTorch", "LangChain", "OpenAI APIs", "React", "Next.js",
  "Node.js", "MongoDB", "SQL", "Pandas", "Docker", "Git & GitHub", "Java", "DSA", "AWS",
];

/** Logos in the "top companies" section. Add a transparent PNG or SVG to /public/companies and list it here. */
export const companies = [
  { name: "Google", logo: "/companies/on-white/google.png", width: 131, height: 46 },
  { name: "Microsoft", logo: "/companies/on-white/microsoft.png", width: 156, height: 39 },
  { name: "Amazon", logo: "/companies/on-white/amazon.png", width: 197, height: 64 },
  { name: "IBM", logo: "/companies/on-white/ibm.png", width: 99, height: 44 },
  { name: "Netflix", logo: "/companies/on-white/netflix.png", width: 170, height: 49 },
  { name: "TCS", logo: "/companies/on-white/tcs.png", width: 153, height: 44 },
  { name: "Infosys", logo: "/companies/on-white/infosys.png", width: 111, height: 45 },
  { name: "Deloitte", logo: "/companies/on-white/deloitte.png", width: 168, height: 35 },
  { name: "Cognizant", logo: "/companies/on-white/cognizant.png", width: 168, height: 35 },
  { name: "Capgemini", logo: "/companies/on-white/capgemini.png", width: 171, height: 42 },
  { name: "Goldman Sachs", logo: "/companies/on-white/goldman-sachs.png", width: 186, height: 79 },
  { name: "PayPal", logo: "/companies/on-white/paypal.png", width: 182, height: 49 },
  { name: "Flipkart", logo: "/companies/on-white/flipkart.png", width: 151, height: 44 },
  { name: "Swiggy", logo: "/companies/on-white/swiggy.png", width: 201, height: 62 },
  { name: "Zomato", logo: "/companies/on-white/zomato.png", width: 180, height: 41 },
];

export type Course = {
  /** Set when the course has its own page in lib/courses.ts. */
  slug?: string;
  title: string;
  tag: string;
  duration: string;
  mode: string;
  level: string;
  points: string[];
  hot?: boolean;
};

export const courseTracks: Record<string, { label: string; blurb: string; courses: Course[] }> = {
  students: {
    label: "College Students",
    blurb: "Get industry-ready before your final year ends.",
    courses: [
      {
        slug: "ai-machine-learning",
        title: "AI & Machine Learning Career Track",
        tag: "Flagship",
        duration: "6 months",
        mode: "Offline + Live",
        level: "Beginner → Advanced",
        points: ["Python, Maths for ML, Deep Learning", "12+ real AI projects", "Placement prep & mock interviews"],
        hot: true,
      },
      {
        title: "Full-Stack Web Development (MERN + Next.js)",
        tag: "Bestseller",
        duration: "5 months",
        mode: "Offline + Live",
        level: "Beginner friendly",
        points: ["HTML → React → Next.js → Node", "Deploy 6 live products", "AI-assisted coding workflow"],
      },
      {
        title: "DSA & Problem Solving with Java / C++",
        tag: "Interview Ready",
        duration: "4 months",
        mode: "Offline + Live",
        level: "Intermediate",
        points: ["400+ curated problems", "Weekly contests & leaderboards", "Product-company interview patterns"],
      },
    ],
  },
  professionals: {
    label: "Working Professionals",
    blurb: "Upskill on weekends. Switch to an AI-first role.",
    courses: [
      {
        slug: "generative-ai",
        title: "Generative AI & LLM Engineering",
        tag: "New 2027",
        duration: "3 months",
        mode: "Weekend Live",
        level: "Coders & non-coders",
        points: ["Prompting, RAG, AI agents", "Build & ship your own AI app", "LangChain, vector DBs, APIs"],
        hot: true,
      },
      {
        slug: "data-science",
        title: "Data Science & Analytics",
        tag: "Career Switch",
        duration: "5 months",
        mode: "Weekend Live",
        level: "Beginner → Advanced",
        points: ["Python, SQL, Power BI", "Statistics & ML models", "Capstone on real datasets"],
      },
      {
        title: "AI for Business & Productivity",
        tag: "No-code",
        duration: "6 weeks",
        mode: "Weekend Offline",
        level: "Anyone",
        points: ["Automate work with AI tools", "AI for marketing, ops & sales", "Certificate of completion"],
      },
    ],
  },
  school: {
    label: "School Kids (Class 6–12)",
    blurb: "Start early. Think like a creator, not a consumer.",
    courses: [
      {
        slug: "python-ai-basics",
        title: "Young Coders: Python & AI Basics",
        tag: "Ages 11–17",
        duration: "3 months",
        mode: "Offline at centre",
        level: "No experience needed",
        points: ["Logic, Python & fun games", "Build a mini chatbot", "Parent progress reports"],
        hot: true,
      },
      {
        title: "Robotics & AI Explorers",
        tag: "Hands-on",
        duration: "2 months",
        mode: "Offline at centre",
        level: "Class 6–10",
        points: ["Sensors, Arduino & logic", "AI vision mini-projects", "Showcase day for parents"],
      },
      {
        title: "Olympiad & Competitive Coding",
        tag: "Advanced",
        duration: "4 months",
        mode: "Offline + Live",
        level: "Class 9–12",
        points: ["C++ & algorithms", "Contest practice", "Strong foundation for CS degrees"],
      },
    ],
  },
};

export const features = [
  { icon: "🧠", title: "AI-first curriculum", text: "Every course teaches you to code with AI copilots, not against them - the way modern teams actually work.", big: true },
  { icon: "🏫", title: "Learn from anywhere", text: "Join live online from anywhere in the world, or learn face-to-face in our lab." },
  { icon: "🧑‍🏫", title: "1:1 doubt support", text: "Stuck at 11 PM? Mentors and TAs resolve doubts within hours, not days." },
  { icon: "🚀", title: "Build, don't just watch", text: "Ship real projects to a public portfolio that recruiters can open and click." },
  { icon: "🎯", title: "Placement cell", text: "Resume reviews, mock interviews, referrals and hiring drives until you get placed.", big: true },
  { icon: "🪙", title: "Easy EMIs", text: "Affordable fees with no-cost EMI options and scholarships for merit students." },
];

export const journey = [
  { step: "01", title: "Free masterclass & counselling", text: "Talk to a mentor, attend a free masterclass and pick the right track for your goal." },
  { step: "02", title: "Master the foundations", text: "Programming, logic and maths - taught slowly, clearly and with lots of practice." },
  { step: "03", title: "Build with AI", text: "Hands-on projects every week using real tools: APIs, models, databases and cloud." },
  { step: "04", title: "Capstone & portfolio", text: "Ship a capstone product, publish it on GitHub and present it on demo day." },
  { step: "05", title: "Get hired", text: "Mock interviews, resume polishing and referrals through our placement cell." },
];

export type Mentor = {
  name: string;
  role: string;
  /** Short highlight shown in the pill, e.g. "14+ yrs in IT". */
  exp: string;
  /** One or two short sentences. */
  bio: string;
  /** Full image URL, or a file in /public such as "/mentors/name.jpg". Initials show while empty. */
  photo?: string;
  linkedin: string;
  hue: number;
};

export const mentors: Mentor[] = [
  { name: "Mahendra Patel", role: "Azure Solution Architect & AI Mentor", exp: "14+ yrs in IT",
    bio: "Microsoft Certified Trainer who designs secure, scalable cloud and AI solutions for enterprises. Teaches Azure, Generative AI, AI agents and Copilot.",
    photo: "/mentors/mahendra-patel.jpg", linkedin: "https://www.linkedin.com/in/mahendra-patel-a93b3168", hue: 18 },
  { name: "Shazia Umar", role: "Data Science & Analytics Mentor", exp: "9+ yrs in teaching",
    bio: "Faculty lecturer at IET, DAVV, and a former machine learning engineer. Makes Python, Power BI and Tableau easy to learn and use.",
    photo: "https://i.ibb.co/1GLQNWKT/trainer-sazia.png", linkedin: "https://www.linkedin.com/in/shazia-umar-2b0037251/", hue: 280 },
  { name: "Swapnil Purohit", role: "Data Science Instructor", exp: "Certified in Data Science",
    bio: "An engineer who turns raw data into clear business insights. Teaches Python, SQL, Excel and Power BI through real-world datasets.",
    photo: "/mentors/swapnil-purohit.jpg", linkedin: "https://www.linkedin.com/in/swapnil-purohit/", hue: 230 },
  { name: "Alankar Kharbadikar", role: "Machine Learning Engineer & Mentor", exp: "5 yrs in ML",
    bio: "Builds computer vision and language models for real business problems. Teaches deep learning, Transformers and Python backends.",
    photo: "/mentors/alankar-kharbadikar.jpg", linkedin: "https://www.linkedin.com/in/alankar-kharbadikar/", hue: 160 },
];

export const testimonials = [
  { name: "Aditya Patel", course: "AI & ML Career Track", role: "Now: ML Engineer", text: "I came in knowing only basic C. Six months later I was deploying my own computer-vision model. The mentors never let me give up." },
  { name: "Sneha Rathore", course: "Full-Stack Development", role: "Now: Frontend Developer", text: "The projects were real, not copy-paste tutorials. My portfolio did the talking in every interview I gave." },
  { name: "Vikas Choudhary", course: "Generative AI & LLMs", role: "Switched from Sales to AI", text: "Weekend batches fit my job perfectly. I built a RAG chatbot for my own company and got promoted into the tech team." },
  { name: "Riya Agrawal", course: "Data Science & Analytics", role: "Now: Data Analyst", text: "SQL and Power BI felt scary before AICodeX. The way they break things down step by step is honestly unmatched." },
  { name: "Mohit Soni", course: "DSA with Java", role: "Now: Software Engineer", text: "The weekly contests and mock interviews gave me the confidence I was missing. I cracked my first product-company offer." },
  { name: "Anjali Tiwari", course: "Full-Stack Development", role: "Now: Freelance Developer", text: "Learning to code with AI tools changed everything. I deliver client websites in half the time now." },
  { name: "Mrs. Kavita Joshi", course: "Parent - Young Coders", role: "Mother of a Class 8 student", text: "My son built a chatbot and a game in three months. He now spends screen time creating, not just scrolling." },
  { name: "Harsh Malviya", course: "AI & ML Career Track", role: "Now: AI Intern → Full-time", text: "Doubt support at night, a lab to sit in during the day - the environment pushes you to grow every single week." },
];

export const faqs = [
  { q: "I have no coding background. Can I join?", a: "Absolutely. Most of our learners start from zero. Every track begins with foundations, and mentors move at a pace where nobody is left behind." },
  { q: "Are classes offline or online?", a: "Both. Join live online from anywhere in the world, or attend the same session at our centre. Every class is also recorded so you can revise anytime." },
  { q: "Do you provide placement support?", a: "Yes. Our placement cell runs resume reviews, mock interviews, portfolio reviews and referral drives, and keeps supporting you until you land a role." },
  { q: "What are the fees? Is EMI available?", a: `Fees depend on the track and duration. No-cost EMI and merit scholarships are available. Call or WhatsApp us on ${PHONE_DISPLAY} for the current fee structure.` },
  { q: "Will I get a certificate?", a: "Yes. You receive an AICodeX Academy certificate on completion, plus a public project portfolio that matters even more to recruiters." },
  { q: "Can I attend a masterclass before enrolling?", a: "Yes! Book a free masterclass and a counselling session - no payment, no pressure." },
];

/* ---------- Certification ---------- */

/**
 * Featured certificate shown in the big panel. Set `image` to a file in
 * /public (e.g. "/certificates/nsdc.webp") to show a real scanned
 * certificate; leave it empty to show the built-in AICodeX certificate.
 * Only list accreditations AICodeX actually holds.
 */
export const featuredCertificate: {
  kicker: string;
  title: string;
  text: string;
  points: string[];
  image?: string;
  imageAlt?: string;
} = {
  kicker: "Your certificate",
  title: "AICodeX Certificate of Completion",
  text: "Every learner who completes a track earns a verifiable AICodeX certificate, backed by a public portfolio of the projects they built.",
  points: [
    "Unique certificate ID on every certificate",
    "Lists the projects you shipped, not just hours attended",
    "Ready to add to LinkedIn and your resume",
  ],
};

/**
 * Sample certificates from other organisations, shown after ours in the slider.
 * They are issued by those organisations, so keep the wording clear about that.
 */
export const externalCertificates = [
  {
    issuer: "IBM",
    title: "IBM Skills Network certificate",
    text: "Finish an IBM Skills Network course and add an IBM certificate to your profile.",
    points: ["Issued by IBM", "For completing the course with a passing grade", "Supports our Data Science and AI tracks"],
    image: "/certificates/ibm-sample.webp", width: 1200, height: 795,
  },
  {
    issuer: "Microsoft",
    title: "Power BI Data Analyst Associate",
    text: "Learn Power BI with us, then take Microsoft's own PL-300 exam to earn this certification.",
    points: ["Issued by Microsoft", "Exam PL-300, Associate level", "Supports our Data Science & Analytics track"],
    image: "/certificates/microsoft-sample.webp", width: 1200, height: 793,
  },
  {
    issuer: "Google",
    title: "Google course certificate",
    text: "Complete a Google course on Coursera and show employers what you learned.",
    points: ["Issued by Google through Coursera", "Covers data models and pipelines", "Supports our Data Science & Analytics track"],
    image: "/certificates/google-sample.webp", width: 1200, height: 921,
  },
];

export type CertPrep = {
  provider: string;
  /** Short text inside the hexagon badge; defaults to provider. */
  badge?: string;
  name: string;
  code?: string;
  track: string;
  color: string;
};

/** Industry exams our tracks prepare learners for. Keep in step with the syllabus. */
export const certPrep: CertPrep[] = [
  { provider: "AWS", name: "Certified Cloud Practitioner", code: "CLF-C02", track: "Full-Stack & Cloud", color: "#ff9900" },
  { provider: "AWS", name: "Certified AI Practitioner", code: "AIF-C01", track: "Generative AI & LLMs", color: "#ff9900" },
  { provider: "Microsoft", badge: "MS", name: "Azure AI Fundamentals", code: "AI-901", track: "AI & Machine Learning", color: "#0078d4" },
  { provider: "IBM", name: "Data Science Professional Certificate", track: "Data Science", color: "#1f70c1" },
];

/* ---------- Projects ---------- */

export type ProjectIcon = "chat" | "chart" | "store" | "trophy" | "leaf" | "users" | "resume";

export const projects: { title: string; text: string; icon: ProjectIcon; track: string }[] = [
  { title: "PDF chatbot with RAG", text: "Ask questions of any PDF using embeddings, a vector store and an LLM", icon: "chat", track: "Generative AI" },
  { title: "IPL match analysis", text: "Using ball-by-ball data to uncover player form, venues and winning strategies", icon: "trophy", track: "Data Science" },
  { title: "Retail sales analysis", text: "SQL and Python analytics to find what drives sales growth and retention", icon: "store", track: "Data Analytics" },
  { title: "Crop disease detection", text: "A CNN that spots plant disease from a leaf photo, deployed as a web app", icon: "leaf", track: "Deep Learning" },
  { title: "Stock trend forecaster", text: "Time-series models that predict price trends and explain their confidence", icon: "chart", track: "Machine Learning" },
  { title: "Customer churn predictor", text: "Classify which customers are likely to leave and why, with a live dashboard", icon: "users", track: "Machine Learning" },
  { title: "AI resume screener", text: "A full-stack app that ranks resumes against a job description using LLMs", icon: "resume", track: "Full-Stack + AI" },
];

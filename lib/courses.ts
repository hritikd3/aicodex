/**
 * Content for the individual course pages at /courses/<slug>.
 * Edit text, weeks, topics and projects here; the page layout updates itself.
 * Title, duration, mode and level come from `courseTracks` in lib/data.ts,
 * matched by slug, so they only need changing in one place.
 */
export type CourseSlug = "ai-machine-learning" | "generative-ai" | "data-science" | "python-ai-basics";

export type Module = {
  title: string;
  /** Very short label for the snapshot near the top of the page. */
  short: string;
  weeks: number;
  topics: string[];
  /** What the learner makes in this module. */
  build: string;
};

export type CoursePage = {
  slug: CourseSlug;
  /** Short name used in menus and links. */
  name: string;
  headline: [plain: string, highlight: string];
  lead: string;
  metaDescription: string;
  outcomes: { title: string; text: string }[];
  audience: string[];
  needs: string;
  projects: { title: string; text: string; skills: string }[];
  tools: string[];
  /** Names must match `mentors` in lib/data.ts. Leave empty to hide the section. */
  mentors: string[];
  modules: Module[];
  faqs: { q: string; a: string }[];
};

export const coursePages: CoursePage[] = [
  {
    slug: "ai-machine-learning",
    name: "AI & Machine Learning",
    headline: ["Train models that", "solve real problems."],
    lead: "Start with Python and finish by deploying your own deep learning app. You learn the maths when you need it, and use it the same week.",
    metaDescription: "Learn AI and Machine Learning from Python basics to deployed deep learning apps. Live mentors, real projects and placement support, online or at our centre.",
    outcomes: [
      { title: "Prepare messy data", text: "Clean, explore and shape raw data until a model can learn from it." },
      { title: "Choose the right model", text: "Compare regression, trees, boosting and neural networks, and explain your choice." },
      { title: "Build with deep learning", text: "Train image and text models in TensorFlow and PyTorch." },
      { title: "Put it online", text: "Wrap a model in an API, deploy it and share a link anyone can open." },
    ],
    audience: ["College students aiming for AI and ML roles", "Developers moving into machine learning", "Graduates who want a portfolio, not only a degree"],
    needs: "No coding experience needed. School-level maths is enough to begin.",
    projects: [
      { title: "Crop disease detector", text: "Spot plant disease from a photo of a leaf, then deploy it as a web app.", skills: "CNN, transfer learning" },
      { title: "Customer churn predictor", text: "Find which customers may leave, and show the reasons on a dashboard.", skills: "Classification, explainability" },
      { title: "Stock trend forecaster", text: "Model a price series and show honestly how confident the forecast is.", skills: "Time series, evaluation" },
    ],
    tools: ["Python", "NumPy", "Pandas", "Scikit-learn", "TensorFlow", "PyTorch", "OpenCV", "Hugging Face", "FastAPI", "Docker", "Git & GitHub"],
    mentors: ["Alankar Kharbadikar", "Mahendra Patel"],
    modules: [
      { title: "Python for AI", short: "Python", weeks: 3, topics: ["Variables, loops and functions", "Lists, dictionaries and files", "Object-oriented basics", "Git, GitHub and notebooks"], build: "A command-line expense tracker" },
      { title: "Data handling and visualisation", short: "Data handling", weeks: 3, topics: ["NumPy arrays", "Pandas for cleaning and joining data", "Charts with Matplotlib and Seaborn", "Exploratory data analysis"], build: "An analysis report on a public dataset" },
      { title: "Maths and statistics for ML", short: "Maths for ML", weeks: 3, topics: ["Vectors and matrices", "Probability and distributions", "Gradients and optimisation", "Hypothesis testing"], build: "Linear regression written from scratch" },
      { title: "Supervised learning", short: "Supervised ML", weeks: 3, topics: ["Linear and logistic regression", "Decision trees and random forests", "Gradient boosting", "Cross-validation and metrics"], build: "Customer churn predictor" },
      { title: "Unsupervised learning and forecasting", short: "Clustering", weeks: 3, topics: ["Clustering and segmentation", "Dimensionality reduction with PCA", "Time-series forecasting", "Feature engineering"], build: "Stock trend forecaster" },
      { title: "Deep learning and computer vision", short: "Deep learning", weeks: 3, topics: ["Neural networks and backpropagation", "CNNs for images", "Transfer learning", "Object detection basics"], build: "Crop disease detector" },
      { title: "NLP and Transformers", short: "NLP", weeks: 3, topics: ["Text cleaning and embeddings", "Attention and Transformers", "Fine-tuning a pre-trained model", "Working with LLM APIs"], build: "A text classifier for customer reviews" },
      { title: "Deployment, capstone and interviews", short: "Capstone", weeks: 3, topics: ["APIs with FastAPI", "Docker and cloud deployment", "Monitoring a live model", "Resume review and mock interviews"], build: "Your own capstone, presented on demo day" },
    ],
    faqs: [
      { q: "Do I need to be good at maths?", a: "You need school-level maths and some patience. We teach the linear algebra, probability and calculus you need inside the course, with code beside every idea." },
      { q: "Will I learn Generative AI in this course too?", a: "You will learn how Transformers work and how to use LLM APIs. If you want to go deep into RAG and AI agents, take the Generative AI course after this one." },
      { q: "What laptop do I need?", a: "A regular laptop with 8 GB RAM is enough. Heavy model training can run on free cloud notebooks." },
    ],
  },
  {
    slug: "generative-ai",
    name: "Generative AI & LLMs",
    headline: ["Go from using AI", "to building with it."],
    lead: "Build chatbots that answer from your own documents and agents that finish real tasks. Weekend live classes, made for people with full-time jobs.",
    metaDescription: "Learn Generative AI and LLM engineering: prompting, RAG, vector databases and AI agents. Weekend live classes for coders and non-coders.",
    outcomes: [
      { title: "Prompt with a method", text: "Write, test and improve prompts so the output is reliable, not lucky." },
      { title: "Ground AI in your data", text: "Build RAG systems that answer from your documents and show the source." },
      { title: "Create AI agents", text: "Give a model tools, memory and limits so it can complete multi-step work." },
      { title: "Ship it safely", text: "Check quality, cost and security before real users arrive." },
    ],
    audience: ["Working professionals who want an AI-first role", "Developers adding LLM features to products", "Founders and managers building internal tools"],
    needs: "Non-coders are welcome. The first module teaches the Python you will need.",
    projects: [
      { title: "PDF chatbot with RAG", text: "Ask questions of any PDF and get answers with page references.", skills: "Embeddings, vector search" },
      { title: "AI resume screener", text: "Rank resumes against a job description and explain each score.", skills: "Structured output, evaluation" },
      { title: "Research agent", text: "An agent that searches, reads and writes a short brief with its sources.", skills: "Tool use, agent workflows" },
    ],
    tools: ["Python", "OpenAI APIs", "Azure OpenAI", "LangChain", "LangGraph", "Hugging Face", "ChromaDB", "FastAPI", "Streamlit", "Copilot Studio", "GitHub"],
    mentors: ["Mahendra Patel", "Alankar Kharbadikar"],
    modules: [
      { title: "Python and API essentials", short: "Python & APIs", weeks: 2, topics: ["Python basics for AI work", "Calling APIs and reading JSON", "Keys, environments and Git", "Coding with an AI assistant"], build: "Your first script that talks to an LLM" },
      { title: "How LLMs work, and how to prompt them", short: "LLMs & prompting", weeks: 2, topics: ["Tokens, context and temperature", "Few-shot and step-by-step prompting", "Structured output", "Testing prompts against examples"], build: "AI resume screener" },
      { title: "Embeddings and RAG", short: "RAG", weeks: 2, topics: ["Embeddings and similarity search", "Splitting documents well", "Vector databases", "Citations and reducing wrong answers"], build: "PDF chatbot with RAG" },
      { title: "AI agents and tool use", short: "AI agents", weeks: 2, topics: ["Function calling", "Planning, memory and state", "Multi-step workflows with LangGraph", "Human approval and limits"], build: "Research agent" },
      { title: "Quality, safety and fine-tuning", short: "Quality & safety", weeks: 2, topics: ["Evaluating answers", "Prompt injection and data privacy", "Controlling cost and speed", "When to fine-tune, and when not to"], build: "A test suite for your own chatbot" },
      { title: "Deploy your AI product", short: "Launch", weeks: 2, topics: ["Backend with FastAPI", "A simple interface with Streamlit", "Cloud deployment and monitoring", "Presenting your product"], build: "Your own AI app, live on the internet" },
    ],
    faqs: [
      { q: "I am not a programmer. Can I really follow this?", a: "Yes. The first two weeks cover the Python you need, and you will code with an AI assistant throughout. Expect to practise a few hours between weekend classes." },
      { q: "Do I have to pay for AI tools?", a: "Most practice can be done on free tiers and open models. Some projects may use a paid API, and we show you how to set a small spending limit first." },
      { q: "AI changes every month. Will this become outdated?", a: "Tools change, but prompting, retrieval, evaluation and agent design carry over. We teach the ideas first and keep the tools current." },
    ],
  },
  {
    slug: "data-science",
    name: "Data Science & Analytics",
    headline: ["Turn raw data into", "decisions people trust."],
    lead: "Learn Python, SQL, Power BI and machine learning on real datasets, and learn to explain what you found. Weekend live classes for career switchers.",
    metaDescription: "Learn Data Science and Analytics with Python, SQL, Power BI, statistics and machine learning. Weekend live classes and real datasets.",
    outcomes: [
      { title: "Ask data the right question", text: "Turn a vague business problem into something you can measure." },
      { title: "Query and clean anything", text: "Use SQL, Excel and Pandas to pull data together and fix it." },
      { title: "Tell the story visually", text: "Build Power BI dashboards a manager can read in one minute." },
      { title: "Predict what comes next", text: "Apply statistics and machine learning, and know when not to." },
    ],
    audience: ["Working professionals switching to a data role", "Analysts who want to move beyond Excel", "Graduates from any stream who enjoy numbers"],
    needs: "No coding background needed. Basic Excel helps, but we start from the beginning.",
    projects: [
      { title: "Retail sales analysis", text: "Find what drives sales and repeat customers with SQL and Python.", skills: "SQL, Pandas" },
      { title: "IPL match analysis", text: "Use ball-by-ball data to study form, venues and winning strategies.", skills: "EDA, visualisation" },
      { title: "Executive dashboard", text: "A Power BI report with filters, drill-downs and clear headline numbers.", skills: "Power BI, DAX" },
    ],
    tools: ["Excel", "SQL", "Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Power BI", "Tableau", "Scikit-learn", "GitHub"],
    mentors: ["Shazia Umar", "Swapnil Purohit"],
    modules: [
      { title: "Data foundations with Excel", short: "Excel", weeks: 2, topics: ["How analysts think", "Formulas, lookups and pivot tables", "Cleaning messy sheets", "Charts that make a point"], build: "A monthly sales tracker" },
      { title: "SQL for analysis", short: "SQL", weeks: 3, topics: ["Select, filter and group", "Joins and subqueries", "Window functions", "Interview-style SQL problems"], build: "Retail sales analysis in SQL" },
      { title: "Python and Pandas", short: "Python", weeks: 4, topics: ["Python fundamentals", "Pandas for cleaning and joining", "Matplotlib and Seaborn", "Exploratory data analysis"], build: "IPL match analysis" },
      { title: "Statistics for decisions", short: "Statistics", weeks: 3, topics: ["Averages, spread and distributions", "Sampling and confidence", "Hypothesis and A/B testing", "Correlation versus causation"], build: "An A/B test report with a recommendation" },
      { title: "Power BI and storytelling", short: "Power BI", weeks: 3, topics: ["Data modelling and Power Query", "DAX measures", "Dashboard design", "Presenting to non-technical people"], build: "Executive dashboard" },
      { title: "Machine learning essentials", short: "ML models", weeks: 3, topics: ["Regression and classification", "Trees and random forests", "Clustering customers", "Checking whether a model is any good"], build: "Customer segmentation model" },
      { title: "Capstone and career prep", short: "Capstone", weeks: 2, topics: ["End-to-end capstone on a real dataset", "GitHub and portfolio", "Resume review", "Case studies and mock interviews"], build: "Your capstone, presented on demo day" },
    ],
    faqs: [
      { q: "What is the difference between this and the AI & ML course?", a: "This course is about finding answers in data and explaining them, with an introduction to machine learning. The AI & ML course goes much deeper into building and deploying models." },
      { q: "I come from a non-technical background. Is that a problem?", a: "No. We begin with Excel and SQL, which feel familiar quickly, before moving to Python. Knowledge from your current field is often an advantage in data roles." },
      { q: "Can I manage this with a full-time job?", a: "Classes are live on weekends and recorded. Plan for a few hours of practice during the week." },
    ],
  },
  {
    slug: "python-ai-basics",
    name: "Python & AI Basics",
    headline: ["Their first code.", "Their own chatbot."],
    lead: "A friendly start to programming for Classes 6 to 12. Students learn logic by making games, then discover how AI works by building with it.",
    metaDescription: "Python and AI basics for school students in Classes 6 to 12. Learn coding through games, build a mini chatbot and get parent progress reports.",
    outcomes: [
      { title: "Think in steps", text: "Break a big problem into small ones, a habit that helps in every subject." },
      { title: "Write real Python", text: "Type real code from the start, in the language professionals use." },
      { title: "Understand AI", text: "See how machines learn from examples, and why they sometimes get it wrong." },
      { title: "Use AI responsibly", text: "Protect personal information, check facts and do their own thinking." },
    ],
    audience: ["Students aged 11 to 17", "Complete beginners who are curious about computers", "Kids who love games and want to make their own"],
    needs: "No experience needed. If your child can type and use a browser, they are ready.",
    projects: [
      { title: "Number guessing game", text: "The first complete game: score, levels and a play-again button.", skills: "Loops, conditions" },
      { title: "Space catcher", text: "A moving, clickable game with graphics that friends can play.", skills: "Functions, events" },
      { title: "My mini chatbot", text: "A chatbot with its own name, personality and favourite topics.", skills: "Text, logic, AI ideas" },
    ],
    tools: ["Python", "Thonny", "Turtle graphics", "Pygame Zero", "Teachable Machine", "Scratch"],
    mentors: [],
    modules: [
      { title: "Hello, code!", short: "Hello, code", weeks: 2, topics: ["How computers follow instructions", "Scratch to Python", "Printing, input and variables", "Finding and fixing mistakes"], build: "A program that chats back your name" },
      { title: "Logic and decisions", short: "Logic", weeks: 2, topics: ["If, else and comparisons", "Loops", "Random numbers", "Keeping score"], build: "Number guessing game" },
      { title: "Drawing with Python", short: "Drawing", weeks: 2, topics: ["Turtle graphics", "Shapes, patterns and colour", "Writing your own functions", "Lists"], build: "A digital art gallery" },
      { title: "Make a real game", short: "Game making", weeks: 2, topics: ["Characters and movement", "Keyboard and mouse control", "Collisions and lives", "Testing with friends"], build: "Space catcher" },
      { title: "How AI learns", short: "How AI learns", weeks: 2, topics: ["What AI is and is not", "Teaching a computer with examples", "Why AI makes mistakes", "Staying safe and honest with AI"], build: "An image recogniser you train yourself" },
      { title: "Chatbot and showcase", short: "Chatbot", weeks: 2, topics: ["Planning a conversation", "Understanding what the user types", "Adding personality", "Presenting your work"], build: "My mini chatbot, shown to parents" },
    ],
    faqs: [
      { q: "Which class or age is this for?", a: "It is made for students aged 11 to 17, in Classes 6 to 12. We can help you choose the right starting point during the free masterclass." },
      { q: "How will I know my child is making progress?", a: "Parents receive progress reports, and students show their finished chatbot at the end of the course." },
      { q: "Will this affect school studies?", a: "The projects are small and paced for school students. Talk to us during the masterclass about exam weeks, and we will help you plan." },
    ],
  },
];

export const getCoursePage = (slug: CourseSlug) => coursePages.find((c) => c.slug === slug)!;

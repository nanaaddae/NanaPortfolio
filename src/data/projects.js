export const projects = [
  {
    id: 1,
    title: "SwiftTicket",
    subtitle: "AI-Powered Project Management",
    category: "ai",
    description: "Production-ready project management application that helps teams track tickets, manage projects, and leverage AI for intelligent task automation.",
    tech: [
      "Django", "React", "PostgreSQL", "Python",
      "Django REST Framework", "JWT", "Llama 3 AI",
      "WebSocket", "Real-time"
    ],
    features: [
      "AI-powered ticket classification & assignment",
      "Real-time dashboard & activity tracking",
      "Role-based access (Admin/PM/Developer)",
      "Smart developer assignment by expertise",
      "Full CRUD operations with audit logging"
    ],
    github: "https://github.com/nanaaddae/AI-Powered-Project-Management-System",
    image: `${import.meta.env.BASE_URL}images/projects/SwiftTicket-2.png`,
    achievement: "Reduced ticket triage time by 60% with AI classification"
  },
  {
    id: 2,
    title: "Real-Time Chat App",
    subtitle: "Spring Boot & React Chat Application",
    category: "real-time",
    description: "Full-stack real-time chat application with WebSocket communication, JWT authentication, and modern dark-themed UI. Features instant messaging, user presence, and secure communication channels.",
    tech: [
      "Spring Boot", "Java 17", "React", "WebSocket",
      "JWT", "PostgreSQL", "Hibernate", "STOMP",
      "Spring Security", "SockJS"
    ],
    features: [
      "Real-time messaging with WebSocket",
      "JWT authentication & authorization",
      "Modern dark-themed responsive UI",
      "User presence indicators",
      "Message history & persistence"
    ],
    github: "https://github.com/nanaaddae/real-time-chat",
    image: `${import.meta.env.BASE_URL}images/projects/RealTimeChat-1.png`,
    demo: "https://real-time-chat-1-0fqx.onrender.com/",
    achievement: "Built real-time communication with <50ms latency"
  },
  
  {
    id: 3,
    title: "ComplianceAI",
    subtitle: "AI-Powered Policy & Compliance Checker",
    category: "ai",
    description: "Full-stack RAG application that lets employees query internal policy documents in plain English. Answers are sourced strictly from uploaded PDFs — no hallucination, no guessing.",
    tech: [
      "FastAPI", "React", "PostgreSQL", "Python",
      "ChromaDB", "LangChain", "LLaMA 3", "Groq",
      "sentence-transformers", "JWT"
    ],
    features: [
      "RAG pipeline: PDF → chunks → embeddings → ChromaDB",
      "Role-based access (Employee / Officer / Executive / Admin)",
      "Natural language policy queries with sourced answers",
      "Audit logging of every query for compliance tracking",
      "Document management for compliance officers"
    ],
    github: "https://github.com/nanaaddae/Compliance-AI", // update with real URL
    demo: "https://compliance-ai-chi.vercel.app/",
    image: `${import.meta.env.BASE_URL}images/projects/ComplianceAI.png`,
    achievement: "Eliminates policy guesswork with source-grounded AI answers"
  },
  {
    id: 4,
    title: "AI Support Desk",
    subtitle: "Customer Support Ticketing with AI",
    category: "ai",
    description: "Full-stack support ticketing system where AI helps agents classify tickets, summarize conversations, and suggest grounded responses using semantic search over a knowledge base.",
    tech: [
      "Spring Boot", "Java 17", "React", "PostgreSQL",
      "pgvector", "Groq", "LLaMA 3", "Cohere",
      "Flyway", "TailwindCSS"
    ],
    features: [
      "AI ticket classification with auto-applied category & priority",
      "Semantic knowledge base search via pgvector + Cohere embeddings",
      "AI response suggestions grounded in knowledge base articles",
      "4-tier RBAC (Customer / Agent / Team Lead / Admin)",
      "Full audit logging with action filtering"
    ],
    github: "https://github.com/nanaaddae/ai-support-desk", // update with real URL
    demo: "https://ai-powered-support-desk.vercel.app/", // TODO: update or remove if not deployed
    image: `${import.meta.env.BASE_URL}images/projects/NexusDesk.png`,
    achievement: "AI suggestions grounded in real docs — zero hallucination responses"
  }
];
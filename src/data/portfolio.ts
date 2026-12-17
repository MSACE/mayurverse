export interface Project {
  id: string;
  title: string;
  category: string;
  summary: string;
  status: string;
  tags: string[];
  problem: string;
  approach: string[];
  outcome: string;
  source?: string;
  demo?: string;
}
export interface PortfolioData {
  name: string | null;
  headline: string | null;
  introduction: string | null;
  location: string | null;
  opportunities: string | null;
  resume: { url: string; label: string } | null;
  skills: { category: string; items: string[] }[];
  experience: {
    role: string;
    organization: string;
    dates: string;
    highlights: string[];
  }[];
  education: {
    qualification: string;
    institution: string;
    dates: string;
    details?: string;
    url?: string;
  }[];
  contacts: { label: string; url: string }[];
  projects: Project[];
}
export const portfolio: PortfolioData = {
  name: "Mayur Saini",
  headline: "Java & Python Developer · Backend & Distributed Systems",
  introduction:
    "I’m a B.Tech Computer Science candidate at Birla Institute of Technology, Mesra, building backend systems, real-time voice experiences and data pipelines. My internship work spans REST microservices, database optimization, authentication and automated testing. I also work on requirements, discuss technical decisions with stakeholders and present demos.",
  location: null,
  opportunities:
    "Software Engineering and Backend Development internships, with a focus on Java/Spring Boot and Python/FastAPI; also interested in Applied AI and Voice AI development. Seeking graduate software engineering opportunities aligned with my expected May 2027 graduation.",
  resume: {
    url: "/Mayur_Saini_Resume.pdf",
    label: "View resume (PDF)",
  },
  skills: [
    {
      category: "Languages & frontend",
      items: [
        "Java 8 / 17 / 21",
        "Python",
        "SQL",
        "JavaScript",
        "HTML5 / CSS3",
        "React",
        "Vite",
      ],
    },
    {
      category: "Backend & APIs",
      items: [
        "Spring Boot",
        "FastAPI",
        "REST APIs",
        "Microservices",
        "WebSockets / STOMP",
        "Spring Data JPA",
        "Hibernate",
      ],
    },
    {
      category: "Data & messaging",
      items: [
        "PostgreSQL",
        "MySQL",
        "PostGIS",
        "Redis",
        "RabbitMQ",
        "Asynchronous event queues",
      ],
    },
    {
      category: "AI, voice & telecom",
      items: [
        "Whisper STT",
        "Neural TTS",
        "LLM token streaming",
        "Voice activity detection",
        "Web Audio API",
      ],
    },
    {
      category: "DevOps & testing",
      items: [
        "Docker",
        "Git / GitHub",
        "Linux",
        "Maven",
        "JUnit 5",
        "Mockito",
        "Postman",
      ],
    },
    {
      category: "Business & collaboration",
      items: [
        "Requirement analysis",
        "Stakeholder communication",
        "Technical demos",
        "Cross-functional collaboration",
        "Problem solving",
      ],
    },
  ],
  experience: [
    {
      role: "Java Developer Intern (Trainee)",
      organization: "Aurionpro Solutions Ltd. · Jaipur, Rajasthan",
      dates: "11 May 2026 – 6 July 2026",
      highlights: [
        "Worked in Java technologies on the Jan Aadhaar Project at the Department of Information Technology & Communication, Jaipur, an Aurionpro client.",
        "Developed Java 21 and Spring Boot REST microservices for state data center applications.",
        "Built PostgreSQL data-access layers with Spring Data JPA and Hibernate; optimized SQL queries and indexes.",
        "Integrated government REST services with request validation and centralized exception handling.",
        "Implemented JWT authentication and role-based access control with Spring Security.",
        "Improved API performance and developed automated tests with JUnit 5 and Mockito.",
      ],
    },
  ],
  education: [
    {
      qualification: "B.Tech in Computer Science and Engineering",
      institution: "Birla Institute of Technology, Mesra",
      dates: "Expected May 2027",
      details:
        "CGPA: 8.00/10.00. Coursework: DSA, OOP, DBMS, Operating Systems, Computer Networks and Distributed Systems.",
    },
    {
      qualification: "Class XII (ISC) & Class X (ICSE)",
      institution: "Children’s Academy · Jaipur, Rajasthan",
      dates: "Class XII: 2023 · Class X: 2021",
      details:
        "Class XII (ISC): 87.8%, completed in 2023. Class X (ICSE): 88.18%, completed in 2021.",
    },
    {
      qualification: "IBM AI Developer Professional Certificate",
      institution: "IBM · Coursera",
      dates: "18 June 2025",
      details:
        "Ten-course professional certificate covering software engineering, Python, Flask, web development and generative AI.",
      url: "https://coursera.org/verify/professional-cert/U0TA53V143FS",
    },
    {
      qualification: "Machine Learning Specialization",
      institution: "DeepLearning.AI · In collaboration with Stanford Online",
      dates: "14 May 2026",
      details:
        "Three courses: supervised learning; advanced learning algorithms; unsupervised learning, recommenders and reinforcement learning.",
      url: "https://learn.deeplearning.ai/certificates/ae5774a1-bfdd-4ca7-b5a8-f4be04433756",
    },
  ],
  contacts: [
    {
      label: "Email Mayur",
      url: "mailto:mayurace007@gmail.com",
    },
    {
      label: "GitHub · MSACE",
      url: "https://github.com/MSACE",
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/mayur-saini007/",
    },
  ],
  projects: [
    {
      id: "voiflow",
      title: "VoiFlow",
      category: "Voice AI & telecom",
      status: "",
      summary:
        "A real-time conversational voice assistant and IVR engine with streaming speech, spoken intents and keypad input.",
      tags: ["Python", "FastAPI", "WebSockets", "Whisper STT", "React", "Vite"],
      problem:
        "Make voice interactions responsive without waiting for an entire generated response.",
      approach: [
        "Stream 16 kHz PCM audio bidirectionally over WebSockets.",
        "Parse LLM output at sentence boundaries and send completed clauses to neural text-to-speech.",
        "Capture audio with AudioWorklet and use energy-based voice activity detection; support DTMF and spoken intents.",
      ],
      outcome:
        "Streaming voice conversations with speech recognition, sentence-level audio responses and keypad input.",
      source: "https://github.com/MSACE/VoiFlow",
    },
    {
      id: "fluxsentry",
      title: "FluxSentry",
      category: "Observability & anomaly detection",
      status: "",
      summary:
        "A real-time telemetry engine combining statistical and machine-learning detectors with a live observability dashboard.",
      tags: [
        "Python",
        "FastAPI",
        "WebSockets",
        "DuckDB",
        "scikit-learn",
        "Prometheus",
      ],
      problem:
        "Identify sudden spikes and gradual changes in streaming metrics while retaining incident history.",
      approach: [
        "Ingest simulated service telemetry or public market streams into bounded sliding windows.",
        "Combine MAD Z-score, IQR, EWMA and Isolation Forest signals through weighted voting.",
        "Persist incident records in DuckDB and stream updates to a Canvas dashboard.",
      ],
      outcome:
        "Four complementary detection methods, configurable thresholds and incident history in one observability workflow.",
      source: "https://github.com/MSACE/fluxsentry",
    },
    {
      id: "mayuronos",
      title: "MayuronOS",
      category: "Generative AI & adaptive learning",
      status: "",
      summary:
        "An AI-powered learning application exploring generated interfaces, an AI study partner and a 3D knowledge graph.",
      tags: [
        "Next.js",
        "React",
        "TypeScript",
        "Vercel AI SDK",
        "Supabase",
        "Three.js",
      ],
      problem:
        "Adapt learning experiences to the learner’s progress and interaction patterns.",
      approach: [
        "Generate interactive learning components such as quizzes and flashcards with an AI SDK.",
        "Use behavioral signals to inform interface adaptation and a simulated study partner.",
        "Combine Supabase data storage with a Three.js knowledge-graph interface.",
      ],
      outcome:
        "An exploration of adaptive learning through generative interfaces, a study companion and a visual knowledge graph.",
      source: "https://github.com/MSACE/MayuronOS",
    },
    {
      id: "hookbox",
      title: "HookBox",
      category: "Developer tools & backend systems",
      status: "",
      summary:
        "A self-hosted webhook capture, payload inspection and replay studio for testing local integrations.",
      tags: [
        "Java 21",
        "Spring Boot",
        "PostgreSQL",
        "Spring Data JPA",
        "WebClient",
        "JUnit 5",
      ],
      problem:
        "Inspect and replay third-party webhook events when developing local services.",
      approach: [
        "Capture source-specific webhook payloads and preserve raw headers, including signature headers.",
        "Store events and delivery details with Spring Data JPA and PostgreSQL or H2.",
        "Replay captured payloads with Spring WebClient and inspect events in an embedded studio.",
      ],
      outcome:
        "A single workspace for capturing webhook events, inspecting payloads and replaying requests to local services.",
      source: "https://github.com/MSACE/hookbox",
    },
    {
      id: "resquegrid",
      title: "ResqueGrid",
      category: "Geospatial & distributed systems",
      status: "",
      summary:
        "An emergency-response backend for incident tracking, rescue-unit matching and real-time dispatch updates.",
      tags: [
        "Java 21",
        "Spring Boot",
        "PostGIS",
        "RabbitMQ",
        "Redis",
        "WebSockets",
      ],
      problem:
        "Coordinate incidents and nearby rescue units while handling asynchronous workloads.",
      approach: [
        "Use Java virtual threads and RabbitMQ for asynchronous processing.",
        "Expose REST APIs and WebSocket/STOMP channels for location tracking, incident transitions and alerts.",
        "Combine geospatial queries with caching for rescue-unit matching.",
      ],
      outcome:
        "Geospatial rescue-unit matching with live incident updates and asynchronous dispatch workflows.",
      source: "https://github.com/MSACE/resquegrid",
    },
    {
      id: "carvio",
      title: "CarVio",
      category: "Geospatial mobility",
      status: "",
      summary:
        "A carpooling platform for commute coordination, route matching and real-time communication.",
      tags: [
        "Java 21",
        "Spring Boot",
        "PostGIS",
        "Redis",
        "TypeScript",
        "React",
      ],
      problem: "Connect riders and drivers along compatible travel corridors.",
      approach: [
        "Match routes through PostGIS spatial queries.",
        "Combine JWT-based access control with live messaging.",
        "Package services with Docker and Docker Compose.",
      ],
      outcome:
        "Route-based carpool matching with secure access and real-time communication.",
      source: "https://github.com/MSACE/CarVio",
      demo: "https://car-vio.vercel.app/",
    },
    {
      id: "telecom",
      title: "Telecom Analytics Pipeline",
      category: "Data engineering",
      status: "",
      summary:
        "A scheduled ETL project that turns generated telecom call records into analytics and charts.",
      tags: [
        "Python",
        "Kestra",
        "PostgreSQL",
        "Docker",
        "Pandas",
        "Matplotlib",
      ],
      problem: "Automate a repeatable workflow for telecom customer analytics.",
      approach: [
        "Orchestrate customer ingestion and synthetic call-record generation with Kestra.",
        "Process data in Python and store analytical data in PostgreSQL.",
        "Produce revenue, call-type, customer and hourly-volume charts.",
      ],
      outcome:
        "Scheduled processing of synthetic call records into revenue, call-type, customer and hourly-volume charts.",
      source: "https://github.com/MSACE/-telecom-analytics-pipeline",
    },
  ],
};
export function publicLink(url: string): string | undefined {
  try {
    const parsed = new URL(url);
    return ["https:", "http:", "mailto:"].includes(parsed.protocol)
      ? url
      : undefined;
  } catch {
    return url.startsWith("/") && !url.startsWith("//") ? url : undefined;
  }
}

window.PORTFOLIO = {
  name: "Nishtha Shah",
  nickname: "Nishtha",
  role: "Software Engineer · 2x Google intern",
  tagline: "I make complex systems feel delightfully simple — with thoughtful software, cloud tech, and a robust AI.",
  location: "Pune, India",
  photos: { main: "./images/me.jpeg", second: "./images/me2.jpeg" },
  links: {
    email: "shah.nishtha031105@gmail.com",
    github: "https://github.com/Nishtha031105",
    linkedin: "https://www.linkedin.com/in/nishtha-s-a421742a2/",
    codeforces: "https://codeforces.com/profile/nishtha0507",
    leetcode: "https://leetcode.com/u/Nishtha031105/"
  },

  // Q&A on the Hello page. Add as many as you like.
  slam: [
    ["Name", "Nishtha Shah"],
    ["Studying", "B.Tech Computer Engineering, Cummins College of Engineering for Women (2023–27)"],
    ["CGPA", "8.9 / 10"],
    ["Based in", "Pune, India"],
    ["Currently", "Software Engineering Intern at Google"],
    ["Codeforces", "Specialist · rated 1500"],
    ["Loves", "Big ideas, tricky problems, and making technology feel effortless"],
    ["Life motto", "Ship it, then make it faster."]
  ],

  // Newest first. Copy a block to add a job.
  experience: [
    {
      company: "Google", title: "Software Engineering Intern", when: "Jun 2026 – Aug 2026",
      points: [
        "Built a monitoring and telemetry pipeline for Google SecOps, giving customers direct visibility into critical compliance data from the Google Cloud console. Customer-configured, automated violation alerts cut incident response time to under 10 minutes, mainly for CMEK customers.",
        "Developed an LLM-based agent for root-cause analysis and incident triage of customer violations by studying 1,000+ historical cases — improving triage efficiency and accuracy by 20%."
      ],
      tags: ["Google Cloud", "LLM agents", "Telemetry"]
    },
    {
      company: "Google", title: "Associate Software Developer (STEP) Intern", when: "Jun 2025 – Aug 2025",
      points: [
        "Developed an automated bug-reporting and tracking workflow for Google's datacenter fleet by integrating issue trackers — no more duplicate reports, 80% less manual effort.",
        "Designed a real-time issue-visibility dashboard for engineers and technicians, reducing resolution time by 50%."
      ],
      tags: ["Automation", "Dashboards", "Datacenters"]
    }
  ],

  // Copy a block to add a project. `color` is the sticky-note colour.
  projects: [
    {
      name: "NER & Text Analytics Suite", emoji: "🧠", color: "#ffd6e7",
      blurb: "End-to-end NLP web app combining spaCy and BERT to pull 6 entity types out of text — up to 91.5% F1 on benchmarks.",
      points: [
        "Sentiment analysis and contextual categorisation auto-group related entities.",
        "Analytics dashboard with interactive charts of entity frequency and distribution."
      ],
      stack: ["Python", "spaCy", "BERT", "React.js", "Data Viz"],
      link: "https://github.com/Nishtha031105/ner-ml-project"
    },
    {
      name: "PDF Toolkit", emoji: "📄", color: "#d7ecff",
      blurb: "All-in-one PDF web app replacing a pile of third-party tools with 7+ operations.",
      points: [
        "Merge, split, compress, watermark, image↔PDF and format conversion.",
        "Scalable REST APIs (Flask/FastAPI) and a React UI with multi-file upload and live progress."
      ],
      stack: ["Python", "Flask", "FastAPI", "React.js", "PyPDF2", "Pillow"],
      link: "https://github.com/Nishtha031105/pdf-toolkit"
    },
    {
      name: "NearTask", emoji: "📍", color: "#fff3a8",
      blurb: "Full-stack marketplace that matches people with tasks near them.",
      points: [
        "Location-based matching and a normalised relational schema.",
        "Spring Boot + JPA/Hibernate REST APIs with a React front end."
      ],
      stack: ["Java", "Spring Boot", "MySQL", "Hibernate", "React.js"],
      link: "https://github.com/Nishtha031105/NearTask"
    }
  ],

  skills: {
    "Languages": ["Java", "Python", "Go", "C", "Kotlin", "JavaScript", "TypeScript", "SQL"],
    "Full stack": ["HTML", "CSS", "Angular", "React.js", "Spring Boot", "FastAPI", "Node.js", "REST APIs", "gRPC"],
    "Databases": ["MongoDB", "MySQL", "Spanner"],
    "AI / ML": ["Scikit-Learn", "PyTorch", "NLP", "spaCy", "BERT"],
    "Core CS & tools": ["DSA", "OOP", "DBMS", "System Design", "Git", "Linux", "Distributed Systems"]
  },

  achievements: [
    { icon: "🥈", title: "Buffer 5.0 — 2nd place", text: "Inter-college DSA project competition." },
    { icon: "⚔️", title: "Codeforces Specialist", text: "Peak rating 1500 in competitive programming." },
    { icon: "🎓", title: "Society of Women Engineers", text: "Student Representative." }
  ]
};

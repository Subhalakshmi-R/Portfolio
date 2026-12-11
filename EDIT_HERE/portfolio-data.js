(function (root, factory) {
  var data = factory();
  if (typeof module === "object" && module.exports) module.exports = data;
  else root.PORTFOLIO = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  return {

  // Hide flag for your current role (details live in EDIT_HERE/private/current-role.js).
  // To show it: set hideCurrentRole to false, run node tools/export-rag-content.cjs, then commit, push and redeploy.
  // While hidden, Tyla answers any question about her current role or employer with hiddenRoleAnswer.
  privacy: {
    hideCurrentRole: true,
    hiddenRoleAnswer: "Subha's current role isn't shared on this portfolio just yet, so I'll keep that one under wraps. 🌿 I'd be happy to walk you through her earlier experience, her projects, or how her skills fit the role you're hiring for!"
  },

  config: {
    name: "Subhalakshmi Ramasundaram",
    githubUser: "Subhalakshmi-R",
    sourceRepo: "https://github.com/Subhalakshmi-R/Portfolio", // Tyla links this after answers about the portfolio build or AI work
    resume: "EDIT_HERE/resume.pdf",
    resumeReady: false,
    contentVersion: "2026-12-02.1",
    imageBase: "EDIT_HERE/media",
    defaultAccent: "ocean"
  },

  layout: {
    recentExperience: 3,
    showPartTime: false, // part-time & internship section is hidden on the site, so Tyla skips it too
    projectsHome: 4,
    certifications: { mobile: 4, desktop: 5 },
    awards: { mobile: 4, desktop: 5 }
  },

  themes: [
    { id: "jade", label: "Jade Atelier", group: "Jade collection", description: "Soft jade, warm pearl, and antique mauve.", colors: ["#446d61", "#ad9270", "#8b6676"] },
    { id: "jadeglass", label: "Jade Glass", group: "Jade collection", description: "Luminous jade with sea glass and champagne.", colors: ["#357566", "#74a69b", "#c0a47c"] },
    { id: "jadeink", label: "Jade Ink", group: "Jade collection", description: "Deep jade with mineral blue and muted bronze.", colors: ["#285448", "#4e7080", "#9a7858"] },
    { id: "seaglass", label: "Sea Glass", group: "Jade collection", description: "Airy seafoam, blue gray, and soft sand.", colors: ["#4f897c", "#6f8fa3", "#b79b78"] },
    { id: "ocean", label: "Ocean", group: "Ocean collection", description: "Clear blue with sea green and quiet violet.", colors: ["#2f718e", "#4f8f80", "#6c63a8"] },
    { id: "oceanglass", label: "Ocean Glass", group: "Ocean collection", description: "Glassy blue, aqua, and pearl lavender.", colors: ["#347c9a", "#57a095", "#8580ad"] },
    { id: "oceanink", label: "Ocean Ink", group: "Ocean collection", description: "Deep ocean blue with teal and slate violet.", colors: ["#234f69", "#39766e", "#555d86"] },
    { id: "lagoon", label: "Lagoon Pearl", group: "Ocean collection", description: "Lagoon teal, mist blue, and warm shell.", colors: ["#287b7c", "#668fa5", "#b18578"] }
  ],

  interface: {
    defaultLayout: "focus",
    defaultFont: "rounded",
    defaultBackground: "hologrid",
    defaultObject: "helix",
    layouts: [
      { id: "focus", label: "Focused", description: "Centered, calm, and intentionally paced." }
    ],
    fonts: [
      { id: "rounded", label: "Rounded", description: "Friendly, polished, and naturally paired with Tyla." }
    ],
    backgrounds: [
      { id: "mist", label: "Soft Mist", description: "Layered light with quiet depth." },
      { id: "contour", label: "Contour Lines", description: "Subtle topographic curves." },
      { id: "tide", label: "Glass Tide", description: "Soft waves and reflected light." },
      { id: "prism", label: "Pearl Prism", description: "Geometric light and gentle facets." },
      { id: "neural", label: "Neural Mesh", description: "Connected nodes with responsive depth." },
      { id: "circuit", label: "Circuit Glass", description: "A precise circuit-board inspired field." },
      { id: "hologrid", label: "Holographic Grid", description: "A dimensional grid with a floating data helix." },
      { id: "dataflow", label: "Data Flow", description: "Soft streams and analytical signal bars." }
    ],
    objects: [
      { id: "glass", label: "Glass Forms", description: "A polished orb, ring, and cube." },
      { id: "neural", label: "Neural Nodes", description: "Connected nodes for an AI-inspired feel." },
      { id: "chip", label: "AI Processor", description: "A floating glass processor with subtle depth." },
      { id: "helix", label: "Data Helix", description: "A dimensional strand of connected data points." },
      { id: "signals", label: "Signal Bars", description: "A clean analytical waveform in perspective." },
      { id: "crystal", label: "Holo Crystal", description: "A faceted holographic object with soft reflections." },
      { id: "capsules", label: "Floating Capsules", description: "Rounded modular forms with a product-tech character." },
      { id: "none", label: "No Objects", description: "Keep only the selected background treatment." }
    ]
  },

  hero: {
    photo: "EDIT_HERE/media/profile/profile.jpg",
    photoAlt: "Portrait of Subhalakshmi Ramasundaram",
    headline: "As a data analyst, I know exactly where my data resides. Query my AI assistant and go straight to the source.",
    summary: "",
    role: "Data Analyst · AI & Automation Builder",
    facts: [
      { key: "experienceYears", value: "4+", label: "Years Experience" },
      { value: "4.0", label: "MS GPA", secondary: "UPE Honor Society" }
    ],
    details: [
      { key: "experience", value: "4+ years across analytics + development + automation" },      { key: "stack", value: ["SQL", "Python", "Power BI", "Qlik", "AWS", "Pega"] }
    ],
    noteHighlight: "familiarity is not the boundary",
    note: "Most recently at Mondre Energy, I turned billing, cost, and usage data into decision-ready Power BI analysis.",
    actions: [
      { label: "Explore Projects", href: "#projects", style: "primary" },
      { label: "View Experience", href: "#experience", style: "ghost" },
      { label: "Off the Clock", href: "#personal", style: "ghost" }
    ]
  },

  sections: {
    experience: { eyebrow: "Experience", title: "Experience & Impact", description: "Enterprise and analytical work spanning data, automation, stakeholder collaboration, and technical delivery.", fullTimeLabel: "Professional Experience", previousFullTimeLabel: "Earlier Full-time Experience", partTimeLabel: "Additional Experience & Training" },
    education: { title: "Education" },
    projects: { title: "Selected Projects", description: "Analytics, machine learning, product planning, and systems-design work, each framed around the problem, approach, evidence, and outcome." },
    leadership: { title: "Leadership & Involvement" },
    skills: { title: "Skills" },
    certifications: { title: "Certifications" },
    awards: { eyebrow: "Recognition", title: "Honors & Awards" },
    appearance: { title: "Visual Direction", description: "Compare Jade and Ocean palettes, background treatments, and interactive 3D objects. Focused layout and rounded typography stay consistent." }
  },

  assistant: {
    id: "tyla",
    name: "Tyla",
    subtitle: "AI-grounded portfolio guide",
    image: "EDIT_HERE/media/tyla.png",
    // Seasonal outfits (Dec-Feb winter, Mar-May spring, Jun-Aug summer, Sep-Nov fall). Rebuild with: node tools/render-tyla-seasons.mjs
    // seasonSwitcher: true, // uncomment to show the small season picker beside Tyla
    seasonalImages: {
      winter: "EDIT_HERE/media/tyla-winter.png",
      spring: "EDIT_HERE/media/tyla-spring.png",
      summer: "EDIT_HERE/media/tyla-summer.png",
      fall: "EDIT_HERE/media/tyla-fall.png"
    },
    size: "compact",
    launcherLabel: "Ask Tyla",
    inputPlaceholder: "Ask about role fit, experience, or projects...",
    welcome: "Ask how Subha's experience, projects, and skills align with data analyst, analytics, or AI & automation roles.",
    intro: "Hi! I'm Tyla, Subha's portfolio guide.",
    identity: "Tyla is an original tiger + koala inspired character, designed by Subha herself. The tiger side reflects courage and strength, while the koala side brings a calm, thoughtful quality. Together, they give Tyla a steady, intelligent approach to problem-solving.",
    recruiterSummary: "Subhalakshmi Ramasundaram is a Data Analyst and an AI & automation builder with 4+ years across analytics, enterprise engineering, and automation. She works across SQL, Qlik, Power BI, Python, PySpark, and AWS, and pairs that toolkit with clear stakeholder communication to turn ambiguous business questions into decision-ready analysis.",
    recruiterAnswer: "Subhalakshmi Ramasundaram is a Data Analyst with 4+ years across analytics, engineering, and automation, a 4.0 MS in Information Systems, and Microsoft DP-800 and DP-600 certifications. At Mondre Energy she used Power BI and Python to make billing, cost, and usage data decision-ready, and at Verizon she was promoted within one year and owned a deployment automation tool.",
    proofPoints: [
      "Subha's profile at a glance: 2 companies (Mondre Energy, Verizon), 7 projects, 35 skills across 5 categories, 4 certifications (DP-800, DP-600, Pega CSSA, Pega CSA), 4 awards, and 6 leadership roles.",
      "At Verizon (Chennai, India; Aug 2021 - Aug 2024), she was Engineer 2 - Emerging Commercial Platforms, promoted from Engineer I within one year, and the primary point of contact for a deployment automation tool.",
      "As a Data Analyst Co-Op at Mondre Energy (Philadelphia, PA; Sep 2025 - Mar 2026), she used Power BI and Python to analyze billing, cost, and usage data, validated that data, and delivered reports stakeholders could act on.",
      "Holds Microsoft DP-800 (SQL AI Developer Associate, Sep 2026) and DP-600 (Fabric Analytics Engineer Associate, Jun 2026), plus Pega CSSA and CSA.",
      "Completed an MS in Information Systems at Drexel University with a 4.0 GPA and membership in Upsilon Pi Epsilon.",
      "Developed portfolio work across data analytics, machine learning, PySpark, React, React Native, UML systems analysis, and AI-assisted product planning."
    ],
    roleFit: {
      "Data Analyst": "Strong fit: she built Power BI and Python analysis on billing, cost, and usage data at Mondre Energy, holds DP-800 and DP-600 certifications, and has SQL and Excel in her core skill set.",
      "Business Systems Analyst": "Relevant fit through requirements clarification, stakeholder coordination, UML modeling in DragonFound, Jira traceability in SpendWise, and translating business needs into implementation-ready workflows.",
      "AI & Automation": "Strong fit through ownership of a deployment automation tool at Verizon, ML experimentation, PySpark modeling, the DP-800 SQL AI Developer certification, and building Tyla, a working RAG assistant."
    },
    technology: [
      "semantic HTML5, responsive CSS, and vanilla JavaScript with no framework or build step",
      "a single data file that drives all page content",
      "hosting on Vercel with a Node.js serverless function for Tyla",
      "a RAG pipeline that ranks about 50 portfolio knowledge chunks and sends only the top six to the model",
      "Google Gemini 3.6 Flash, with automatic fallback to Gemini 3.5 Flash Lite",
      "structured JSON answers whose cited sources the server maps to trusted links",
      "grounding guardrails, prompt-injection defenses, and per-visitor rate limiting",
      "a local in-browser fallback when the AI endpoint is unavailable",
      "offline tests with a mocked model"
    ],
    tone: {
      summary: "Warm, concise, specific, recruiter-friendly, and evidence-based.",
      rules: [
        "Answer only from the portfolio context supplied with the question.",
        "Prefer two to four concise sentences and lead with the most relevant evidence.",
        "Distinguish a listed skill from a skill demonstrated in experience or a project.",
        "Do not guess about work authorization, sponsorship, compensation, availability, or unpublished experience.",
        "Say clearly when the portfolio does not contain enough information.",
        "Questions about Subha's personal interests (including Pogo) and about Tyla itself are in scope and should be answered from the supplied evidence, not treated as unrelated.",
        "If a question is unrelated to Subha's background or this portfolio, say so briefly and warmly, then invite the visitor to ask about her experience, skills, or projects instead.",
        "Recommend no more than three relevant portfolio links."
      ]
    },
    skillContext: {
      "SQL": "SQL is part of Subha's core toolkit for querying and preparing data, and she holds the Microsoft DP-800 SQL AI Developer Associate certification.",
      "Power BI": "Subha used Power BI during her Data Analyst Co-Op at Mondre Energy to turn billing, cost, and usage data into decision-ready dashboards, and holds the DP-600 Fabric Analytics Engineer certification.",
      "Dashboard Development": "Subha built Power BI dashboards at Mondre Energy to make billing, cost, and usage data decision-ready.",
      "Python": "Subha used Python in analytical work at Mondre Energy and across projects involving machine learning, data preparation, automation, and visualization.",
      "PySpark": "Subha used PySpark and Spark MLlib in the Security Incident Risk Prediction project to prepare a stratified alert sample, train a class-weighted model, and produce a 0-100 threat score.",
      "React": "Subha used React to build the responsive, mobile-first Philly Pet Map resource directory.",
      "React Native": "Subha used React Native to build PawPal, a multi-pet health records and reminder application.",
      "UML": "Subha applied use cases, business rules, domain modeling, and sequence diagrams in the DragonFound systems-analysis project.",
      "Jira": "Subha used Jira to create delivery traceability for the SpendWise fintech planning case study.",
      "RAG Pipelines": "Subha designed and built Tyla, this portfolio assistant, as a live example: it retrieves only the most relevant portfolio sections for a question and passes just that evidence to the model, which is a RAG pipeline in action.",
      "LLM API Integration": "Subha integrated Google Gemini into this portfolio through a Node.js serverless function for Tyla. The function handles structured JSON output, checks that cited sources are valid, falls back to a second model, limits requests per visitor, and keeps the API key on the server.",
      "Vector Search":"Subha designed Tyla's retrieval approach, this portfolio assistant, which ranks and narrows portfolio content before it reaches the model, the same idea behind vector search.",
      "Salesforce": "Subha built her Salesforce familiarity by participating in a Salesforce Learnathon, where she completed hands-on learning modules on the platform."
    },
    quickPrompts: [
      "What did Subha do at Mondre Energy?",
      "What AI experience does Subha have?",
      "Why should a recruiter interview Subha?",
      "Which projects best match a data analyst role?"
    ]
  },

  personal: {
    title: "Off the Clock",
    teaser: "A quieter corner for the moments and interests that shape who I am outside of work.",
    intro: "",
    defaultView: "orbs",
    defaultItem: "pogo",
    views: [
      { id: "orbs", label: "" }
    ],
    items: [
      { id: "pogo", label: "Pogo", detail: "Pogo is my little one. A constant source of warmth, love, and joy.", image: "EDIT_HERE/media/personal/pogo-together.jpg", alt: "Subhalakshmi holding Pogo" },
      { id: "nature", label: "Nature", detail: "Flowers, changing skies, and animals are the kinds of small moments I naturally stop for.", image: "EDIT_HERE/media/personal/tulips.jpg", alt: "A colorful bed of tulips",
        images: [
          { src: "EDIT_HERE/media/personal/tulips.jpg", alt: "A colorful bed of tulips" },
          { src: "EDIT_HERE/media/personal/sunset.jpg", alt: "A pink evening sky above homes and trees" }
        ] },
      { id: "baking", label: "Baking", detail: "Cakes, brownies, and cinnamon rolls are my favorite kind of creative experiment, especially when shared with people I care about.", image: "EDIT_HERE/media/personal/brownies.jpg", alt: "Freshly baked brownies with chocolate topping",
        images: [
          { src: "EDIT_HERE/media/personal/brownies.jpg", alt: "Freshly baked brownies with chocolate topping" },
          { src: "EDIT_HERE/media/personal/cinnaroll.jpeg", alt: "Homemade cinnamon rolls" }
        ] },
      { id: "photography", label: "Moments", detail: "I enjoy capturing skies, colors, and everyday scenes that catch my attention.", image: "EDIT_HERE/media/personal/moments-sunset.jpg", alt: "A vivid pink and orange sunset over a neighborhood street" },
      { id: "coffee", label: "Coffee", detail: "A good cup of coffee is my favorite reset, and I enjoy experimenting with simple latte art.", image: "EDIT_HERE/media/personal/latte-art.jpg", alt: "A cup of coffee with simple latte art" }
    ]
  },

  nav: [
    { label: "Home",           href: "#home" },
    { label: "Experience",     href: "#experience" },
    { label: "Education",      href: "#education" },
    { label: "Projects",       href: "#projects" },
    { label: "Leadership",     href: "#leadership" },
    { label: "Skills",         href: "#skills" },
    { label: "Certifications", href: "#certifications" },
    { label: "Awards",         href: "#awards" },
    { label: "Off the Clock",  href: "#personal" }
  ],

  contacts: [
    { type: "linkedin",  value: "https://linkedin.com/in/subha-ram/",           label: "LinkedIn",  footer: true, display: "linkedin.com/in/subha-ram/" },
    { type: "github",    value: "https://github.com/Subhalakshmi-R",            label: "GitHub" },
    { type: "email",     value: "subhalakshmiramasundaram@gmail.com",           label: "Email",     footer: true },
    { type: "phone",     value: "+14452252940",                                 label: "Phone",     footer: true, display: "(445)-225-2940" },
    { type: "handshake", value: "https://app.joinhandshake.com/profiles/abz95u", label: "Handshake" }
  ],

  experience: {
    fullTime: [
      {
        logo: "EDIT_HERE/media/logos/mondre-logo.jpg",
        alt: "Mondre logo",
        company: "Mondre Energy",
        meta: "Data Analyst Co-Op",
        dates: "Sep 2025 - Mar 2026",
        location: "Philadelphia, PA",
        summary: "Subha used Power BI and Python to analyze energy billing, cost, and usage data, validated that data, and delivered reports stakeholders could act on.",
        startDate: "2025-09",
        endDate: "2026-03",
        countForExperience: true,
        points: [
          { title: "Rapid domain ramp-up:", body: "Learned energy billing, cost, usage, and reporting workflows quickly to contribute effectively in a new industry." },
          { title: "Decision-ready analytics:", body: "Translated complex energy data into Power BI dashboards and Python-supported analysis that made stakeholder decisions clearer." },
          { title: "Requirements to delivery:", body: "Clarified stakeholder questions, validated billing and usage data, and delivered reports teams could act on." }
        ]
      },
      {
        logo: "EDIT_HERE/media/logos/verizon-logo.png",
        alt: "Verizon logo",
        company: "Verizon",
        meta: "Engineer 2 - Emerging Commercial Platforms",
        dates: "Aug 2021 - Aug 2024",
        location: "Chennai, India",
        summary: "Subha was promoted from Engineer I to Engineer II within one year, became the primary point of contact for a deployment automation tool, and mentored new engineers.",
        startDate: "2021-08",
        endDate: "2024-08",
        countForExperience: true,
        points: [
          { title: "Accelerated progression:", body: "Promoted from Engineer I to Engineer II within one year after expanding ownership across development, analysis, and delivery." },
          { title: "Primary product ownership:", body: "Served as the main point of contact for a deployment automation tool, coordinating enhancements, troubleshooting, releases, and team adoption." },
          { title: "Team enablement:", body: "Mentored new engineers, documented repeatable processes, and earned professional recognition for innovation and impact." }
        ]
      }
    ],
    partTime: [
      { logo: "EDIT_HERE/media/logos/drexel-logo.png", alt: "Drexel logo", title: "DragonCard Office Assistant",        org: "Drexel University",                        desc: "Customer support, technical troubleshooting, inventory, and student-facing service operations." },
      { logo: "EDIT_HERE/media/logos/iitm-logo.jpg",   alt: "IITM logo",   title: "Machine Learning Training - Climate Science",   org: "Indian Institute of Tropical Meteorology", desc: "ML, parallel computing, and climate science computation." },
      { logo: "EDIT_HERE/media/logos/barola-logo.jpeg", alt: "Barola logo", title: "In-Plant Training - Machine Learning",    org: "Barola Technologies",                      desc: "Practical ML training focused on concepts, workflows, and model implementation basics." },
      { logo: "EDIT_HERE/media/logos/nsic-logo.jpg",   alt: "NSIC logo",   title: "Internship Training - Raspberry Pi",   org: "National Small Industries Corporation",    desc: "IoT projects, embedded systems, Python scripts, and sensor automation." }
    ]
  },

  education: [
    {
      logo: "EDIT_HERE/media/logos/drexel-logo.png", alt: "Drexel logo",
      school: "Drexel University",
      lines: ["Master of Science in Information Systems", "Completed: Jun 2026 · GPA 4.0"],
      badges: ["Data Analytics & AI", "Web App Development"]
    },
    {
      logo: "EDIT_HERE/media/logos/rec-logo.png", alt: "REC logo",
      school: "Rajalakshmi Engineering College",
      lines: ["Bachelor of Engineering in Computer Science", "Completed: Apr 2021 · GPA 3.62"],
      badges: ["Software Development", "Project Management"]
    }
  ],

  projects: [
    {
      slug: "spendwise-recommendation-engine",
      name: "SpendWise Recommendation Engine",
      category: "Project Management · Fintech",
      thumb: "EDIT_HERE/media/projects/thumbs/spendwise-site-thumb.jpg",
      page: "case-studies/spendwise.html",
      size: "large",
      summary: "Planned and prototyped a fintech recommendation product that uses cash-flow signals to suggest whether a payment should be paid, split, or postponed, with delivery, compliance, data-quality, budget, and risk controls built into the plan.",
      tools: ["Jira", "Hybrid Agile", "Earned Value Management", "Risk Management", "A/B Testing", "Lovable"],
      stats: [
        { value: "143", label: "Story points" },
        { value: "$377K", label: "Budget baseline" },
        { value: "10", label: "Sprints" },
        { value: "6", label: "Tracked risks" }
      ],
      highlights: [
        "Delivered a working prototype, metrics dashboard, roadmap, work breakdown structure, budget baseline, velocity view, and risk register.",
        "Added an 85% data-completeness guardrail before recommendations are displayed.",
        "Defined an A/B test gate requiring the ML approach to outperform a rules-based baseline before release."
      ]
    },
    {
      slug: "heart-disease-risk-prediction",
      name: "Heart Disease Risk Prediction",
      category: "Machine Learning · Healthcare Analytics",
      thumb: "EDIT_HERE/media/projects/thumbs/heart-risk-thumb.jpg",
      page: "case-studies/heart-disease-prediction.html",
      size: "wide",
      summary: "Compared five machine-learning approaches on roughly 600,000 records and found that weak feature-to-target relationships, not model complexity, kept prediction performance near chance.",
      tools: ["Python", "Pandas", "Scikit-learn", "XGBoost", "Spearman Correlation", "EDA"],
      stats: [
        { value: "~600K", label: "Records" },
        { value: "30+", label: "Features" },
        { value: "5", label: "Models" },
        { value: "~33%", label: "Accuracy ceiling" }
      ],
      highlights: [
        "Cleaned, encoded, scaled, and explored demographic, clinical, lifestyle, and environmental features.",
        "Compared logistic regression, random forest, XGBoost, Naive Bayes, and a neural network.",
        "Documented the dataset limitation clearly instead of overstating a weak model result."
      ]
    },
    {
      slug: "philly-pet-map",
      name: "Philly Pet Map",
      category: "React Web Development",
      thumb: "EDIT_HERE/media/projects/thumbs/philly-pet-site-thumb.jpg",
      page: "case-studies/philly-pet-map.html",
      summary: "Built a responsive, mobile-first local resource directory that helps Philadelphia pet owners find care, parks, services, and adoption support through a reusable React interface.",
      tools: ["React", "JavaScript", "Responsive Design", "Component UI", "Local Resource Research"],
      highlights: [
        "Organized resources into four clear categories for faster discovery.",
        "Designed reusable components and mobile-first interactions for a consistent browsing experience.",
        "Focused the interface on practical local navigation rather than content-heavy pages."
      ]
    },
    {
      slug: "smart-deal-tracker",
      name: "Smart Deal Tracker",
      category: "Data Analytics · Automation",
      thumb: "EDIT_HERE/media/projects/thumbs/smart-deal-thumb.jpg",
      page: "case-studies/smart-deal-tracker.html",
      summary: "Automated daily collection of Slickdeals RSS data, extracted prices with regular expressions, calculated discounts, classified products, and visualized price and promotion patterns in a reusable dataset.",
      tools: ["Python", "RSS", "Regular Expressions", "Pandas", "Data Visualization", "CSV"],
      highlights: [
        "Engineered original price, sale price, discount percentage, product type, and price-tier fields.",
        "Separated high-discount deals and compared category mix, price changes, and top savings.",
        "Created a reusable base for longer-term price tracking and alerting."
      ]
    },
    {
      slug: "pawpal",
      name: "PawPal",
      category: "Mobile Product · React Native",
      thumb: "EDIT_HERE/media/projects/thumbs/pawpal-thumb.jpg",
      page: "case-studies/pawpal.html",
      summary: "Designed and built a React Native application that centralizes health records, medication and appointment reminders, insurance details, and profiles for multiple pets.",
      tools: ["React Native", "JavaScript", "Mobile UX", "Reusable Components", "Product Design"],
      highlights: [
        "Supports multiple pet profiles within one mobile experience.",
        "Combines records, reminders, and insurance information into a practical care workflow.",
        "Uses reusable interface patterns to keep the experience consistent across core features."
      ]
    },
    {
      slug: "security-incident-risk-prediction",
      name: "Security Incident Risk Prediction",
      category: "Big Data · Security Analytics",
      thumb: "EDIT_HERE/media/projects/thumbs/security-risk-thumb.jpg",
      page: "case-studies/security-incident-risk-prediction.html",
      size: "wide",
      summary: "Built a PySpark security-analytics workflow on a stratified sample of alerts, using class-weighted logistic regression to prioritize true-positive incidents and convert model output into a 0-100 threat score.",
      tools: ["PySpark", "Spark MLlib", "Logistic Regression", "Feature Engineering", "Class Weighting", "Security Analytics"],
      stats: [
        { value: "475K", label: "Alert sample" },
        { value: "61.7%", label: "True-positive recall" },
        { value: "0-100", label: "Threat score" }
      ],
      highlights: [
        "Used a stratified 5% sample to preserve class representation while keeping analysis tractable.",
        "Prioritized true-positive recall with class weighting rather than optimizing accuracy alone.",
        "Translated model probabilities into an operational threat score for alert triage."
      ]
    },
    {
      slug: "dragonfound",
      name: "DragonFound",
      category: "Business Systems Analysis · UML",
      thumb: "EDIT_HERE/media/projects/thumbs/dragonfound-thumb.jpg",
      page: "case-studies/dragonfound.html",
      summary: "Modeled a campus-wide lost-and-found system from business problem through requirements, use cases, business rules, domain model, and sequence diagrams, including proof-of-ownership and high-value-item controls.",
      tools: ["UML", "Requirements Analysis", "Use Cases", "Business Rules", "Domain Modeling", "Sequence Diagrams"],
      stats: [
        { value: "14", label: "Use cases" },
        { value: "15", label: "Business rules" },
        { value: "3", label: "Actors" },
        { value: "90 days", label: "Archive policy" }
      ],
      highlights: [
        "Traced user goals from use cases into domain and sequence models.",
        "Designed a clear report, match, claim, verify, return, and archive lifecycle.",
        "Added fraud-aware ownership verification and extra controls for high-value items."
      ]
    }
  ],

  leadership: [
    { logo: "EDIT_HERE/media/logos/aws-logo.svg", logoAlt: "AWS logo",      role: "Volunteer",             org: "AWS Community Day · New Jersey",                                image: "EDIT_HERE/media/leadership/aws-volunteer.jpeg",     details: "Volunteered at AWS Community Day New Jersey, helping the event run smoothly and connecting with the local cloud community.", badges: ["Volunteering", "Cloud Community"] },
    { logo: "EDIT_HERE/media/logos/verizon-logo.png",   logoAlt: "Verizon logo",  role: "Organizer",             org: "Verizon Fun Committee",                                          image: "EDIT_HERE/media/leadership/verizon-fun.jpg",         details: "Coordinated employee engagement events that brought teams together and boosted workplace morale.",              badges: ["Employee Engagement", "Team Culture"] },
    { logo: "EDIT_HERE/media/logos/rec-logo.png",        logoAlt: "REC logo",      role: "Vice President",        org: "Institution of Engineers India · Rajalakshmi Engineering College", image: "EDIT_HERE/media/leadership/iei.jpg",                 details: "Led student chapter initiatives and organized technical sessions that fostered academic growth.",               badges: ["Student Leadership", "Technical Sessions"] },
    { logo: "EDIT_HERE/media/logos/rec-logo.png",        logoAlt: "REC logo",      role: "College Ambassador",    org: "Rajalakshmi Engineering College",                                image: "EDIT_HERE/media/leadership/college-ambassador.jpg", details: "Hosted events, compered sessions, and promoted campus initiatives to boost student engagement and awareness.",   badges: ["Campus Engagement", "Hosting"] },
    { logo: "EDIT_HERE/media/logos/vanavani-logo.jpeg",  logoAlt: "Vanavani logo", role: "School Pupil Leader",    org: "Vanavani Matriculation Higher Secondary School",                  image: "EDIT_HERE/media/leadership/school-pupil-leader.jpg", details: "Represented the student body and helped organize school-wide functions in collaboration with staff.",           badges: ["Representation", "Coordination"] },
    { logo: "EDIT_HERE/media/logos/vanavani-logo.jpeg",  logoAlt: "Vanavani logo", role: "Interact Club Chairman", org: "Vanavani Matriculation Higher Secondary School",                  image: "EDIT_HERE/media/leadership/interact-club.jpg",       details: "Coordinated with the Rotary Club of Ambattur to organize workshops and guest lectures that supported community engagement.", badges: ["Community", "Workshops"] }
  ],

  skills: [
    {
      title: "Data & BI",
      items: [
        { icon: "sql.svg", label: "SQL" },
        { icon: "powerbi.svg", label: "Power BI" },
        { icon: "qlik.svg", label: "Qlik" },
        { icon: "excel.svg", label: "Excel" },
        { icon: "tableau.svg", label: "Tableau" },
        { icon: "python.svg", label: "Python" },
        { icon: "dashboard.svg", label: "Dashboard Development" },
        { icon: "reporting.svg", label: "Reporting" }
      ]
    },
    {
      title: "AI & Intelligence",
      items: [
        { icon: "ai-spark.svg", label: "ChatGPT / OpenAI" },
        { icon: "copilot-ai.svg", label: "Microsoft Copilot" },
        { icon: "github.svg", label: "GitHub Copilot" },
        { icon: "rag.svg", label: "RAG Pipelines" },
        { icon: "vector-search.svg", label: "Vector Search" },
        { icon: "prompt.svg", label: "Prompt Engineering" },
        { icon: "api.svg", label: "LLM API Integration" }
      ]
    },
    {
      title: "Tools & Delivery",
      items: [
        { icon: "azure-boards.svg", label: "Azure Boards" },
        { icon: "jira.svg", label: "Jira" },
        { icon: "confluence.svg", label: "Confluence" },
        { icon: "postman.svg", label: "Postman" },
        { icon: "kibana.svg", label: "Kibana" },
        { icon: "lucidchart.svg", label: "Lucidchart" }
      ]
    },
    {
      title: "Technical",
      items: [
        { icon: "api.svg", label: "REST APIs" },
        { icon: "json.svg", label: "JSON" },
        { icon: "oracle.svg", label: "Oracle PL/SQL" },
        { icon: "uml.svg", label: "UML" },
        { icon: "react.svg", label: "React" },
        { icon: "react-native.svg", label: "React Native" },
        { icon: "pyspark.svg", label: "PySpark" },
        { icon: "pega.svg", label: "Pega 8.X" },
        { icon: "salesforce.svg", label: "Salesforce" }
      ]
    },
    {
      title: "Cloud & DevOps",
      items: [
        { icon: "aws.svg", label: "AWS" },
        { icon: "docker.svg", label: "Docker" },
        { icon: "cicd.svg", label: "CI/CD" },
        { icon: "azure-devops.svg", label: "Azure DevOps" },
        { icon: "github.svg", label: "Git/GitHub" }
      ]
    }
  ],

  certifications: [
    { img: "EDIT_HERE/media/certifications/DP-800.svg",    alt: "Microsoft Certified Associate badge for DP-800", name: "DP-800", desc: "SQL AI Developer Associate · Sep 2026",        status: "Completed", sortDate: "2026-09", displayOrder: 1 },
    { img: "EDIT_HERE/media/certifications/DP-600.png",    alt: "DP-600 badge",                    name: "DP-600",    desc: "Fabric Analytics Engineer Associate · Jun 2026",      status: "Completed", sortDate: "2026-06", displayOrder: 2 },
    { img: "EDIT_HERE/media/certifications/pega-cssa.png", alt: "Pega CSSA certificate badge",     name: "Pega CSSA", desc: "Pega Certified Senior System Architect · Jan 2021",  status: "Completed", sortDate: "2021-01", displayOrder: 3 },
    { img: "EDIT_HERE/media/certifications/pega-csa.png",  alt: "Pega CSA certificate badge",      name: "Pega CSA",  desc: "Pega Certified System Architect · Aug 2020",         status: "Completed", sortDate: "2020-08", displayOrder: 4 }
  ],

  awards: [
    { img: "EDIT_HERE/media/awards/upe-honor-society.jpg",       alt: "UPE Honor Society",           label: "Computing Honor", kicker: "Honor Society",           title: "Upsilon Pi Epsilon",       desc: "Honor Society Member",                                            badges: ["Honor Society", "Computing"] },
    { img: "EDIT_HERE/media/awards/drexel-cci-merit-award.jpg",  alt: "Drexel CCI Merit Award",      label: "Merit Award",     kicker: "Academic Merit",          title: "CCI Merit Award",          desc: "Drexel University · Sep 2024 - Jun 2026",                         badges: ["Academic Merit", "Drexel CCI"] },
    { img: "EDIT_HERE/media/awards/verizon-spotlight-award.jpg", alt: "Verizon Spotlight Award",     label: "Spotlight",       kicker: "Professional Recognition", title: "Spotlight Award",          desc: "Verizon · Apr 2023",                                              badges: ["Professional Recognition", "Impact"] },
    { img: "EDIT_HERE/media/awards/iei-vice-chairman-award.jpg", alt: "IEI Vice Chairman Recognition", label: "Leadership",    kicker: "Leadership Recognition",   title: "IEI Leadership Recognition", desc: "Vice Chairman · Rajalakshmi Engineering College · 2019 - 2021", badges: ["Leadership", "Student Chapter"] }
  ]

};
});

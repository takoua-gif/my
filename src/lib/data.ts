export const projectPhases = [
  { id: 1, emoji: "🧭", name: "Direction & Framing", description: "Define the problem space and set project direction" },
  { id: 2, emoji: "🔍", name: "Research & Discovery", description: "Gather insights and understand your users" },
  { id: 3, emoji: "💡", name: "Ideation", description: "Generate creative solutions and ideas" },
  { id: 4, emoji: "✅", name: "Validation & Testing", description: "Test assumptions and validate concepts" },
  { id: 5, emoji: "🚀", name: "Execution", description: "Deliver and implement solutions, plan sprints" },
  { id: 6, emoji: "📊", name: "Analytics", description: "Measure impact and track performance" },
  { id: 7, emoji: "📈", name: "Scaling", description: "Grow and scale successful solutions" },
];

export const processPhases = [
  { id: 8, emoji: "👥", name: "Team Development", description: "Build and grow high-performing teams" },
  { id: 9, emoji: "🤝", name: "Stakeholder Management", description: "Align and manage stakeholder expectations" },
  { id: 10, emoji: "🔁", name: "Learning & Iteration", description: "Reflect, learn, and continuously improve" },
  { id: 11, emoji: "📢", name: "Communication", description: "Share progress and insights effectively" },
];

// Combine them for legacy compatibility if anything breaks
export const phases = [...projectPhases, ...processPhases];

export const categories = [
  { name: "Research Tools", description: "Execute empirical market analysis and behavioral research to uncover structural pain points and competitive voids.", color: "from-blue-500 to-cyan-400", dot: "bg-purple-500" },
  { name: "Ideation Tools", description: "Facilitate cross-functional innovation to systematically engineer viable, high-impact technical solutions.", color: "from-purple-500 to-pink-400", dot: "bg-blue-500" },
  { name: "Validation Tools", description: "Mitigate execution risk by rigorously testing strategic assumptions through empirical user feedback and data.", color: "from-green-500 to-emerald-400", dot: "bg-emerald-500" },
  { name: "Planning Tools", description: "Architect robust roadmaps, establish KPIs, and construct actionable frameworks for predictable delivery.", color: "from-orange-500 to-yellow-400", dot: "bg-orange-500" },
  { name: "Team & Collaboration", description: "Optimize operational topologies, ensure stakeholder alignment, and enforce resilient communication protocols.", color: "from-pink-500 to-rose-400", dot: "bg-pink-500" },
  { name: "Analytics & Insights", description: "Deploy advanced telemetry to quantify performance, track objective key results, and drive scalable growth.", color: "from-indigo-500 to-blue-400", dot: "bg-indigo-500" },
];

export type ToolType = "Framework" | "Method" | "Technique" | "Activity" | "Template";

export type Tool = {
  name: string;
  description: string;
  category: string;
  phase: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  type: ToolType;
  whatItIs: string;
  whenToUse: string[];
  howToUse: string[];
  whyItMatters: string;
  tools: string[];
  proTip: string;
  imageUrl?: string;
};

export const tools: Tool[] = [
  {
    name: "User Interviews",
    description: "One-on-one conversations to understand user needs, behaviors, and pain points.",
    category: "Research Tools",
    phase: "Research & Discovery",
    level: "Beginner",
    type: "Method",
    whatItIs: "User interviews are structured or semi-structured conversations with real or potential users. They help you gather qualitative insights about user needs, motivations, frustrations, and workflows.",
    whenToUse: [
      "At the start of a project to understand the problem space",
      "When validating early assumptions about user needs",
      "Before designing new features or products",
      "When quantitative data doesn't explain the 'why'"
    ],
    howToUse: [
      "Define your research objectives and key questions",
      "Recruit 5-8 participants that match your target audience",
      "Prepare an interview guide with open-ended questions",
      "Conduct interviews (30-60 min each), recording with consent",
      "Synthesize findings into themes and actionable insights"
    ],
    whyItMatters: "User interviews provide deep, nuanced understanding of real user problems. They reveal context, emotions, and workarounds that surveys and analytics cannot capture.",
    tools: ["Zoom", "Notion", "Dovetail", "Otter.ai"],
    proTip: "Ask 'why' five times to get to the root of user behaviors. Avoid leading questions and let silence do the work — users often share the most valuable insights when given space to think."
  },
  {
    name: "Surveys",
    description: "Collect quantitative and qualitative data from a large audience efficiently.",
    category: "Research Tools",
    phase: "Research & Discovery",
    level: "Beginner",
    type: "Method",
    whatItIs: "Surveys are structured questionnaires distributed to a large audience to collect both quantitative and qualitative data about user preferences, behaviors, and satisfaction.",
    whenToUse: [
      "When you need data from a large sample size",
      "To validate hypotheses with quantitative evidence",
      "For measuring user satisfaction or NPS scores",
      "When budget or time limits prevent individual interviews"
    ],
    howToUse: [
      "Define clear research objectives",
      "Design concise questions (mix of closed and open-ended)",
      "Choose your distribution channel and target audience",
      "Collect responses (aim for statistically significant sample)",
      "Analyze data and visualize key findings"
    ],
    whyItMatters: "Surveys let you gather insights from hundreds or thousands of users quickly. They provide the quantitative backbone for decisions that interviews alone can't support.",
    tools: ["Typeform", "Google Forms", "SurveyMonkey"],
    proTip: "Keep surveys under 5 minutes. Front-load the most important questions — completion rates drop after the first 3 questions."
  },
  {
    name: "Personas",
    description: "Create fictional user profiles that represent your key audience segments.",
    category: "Research Tools",
    phase: "Research & Discovery",
    level: "Intermediate",
    type: "Framework",
    whatItIs: "Personas are fictional but research-based representations of your key user segments. They capture demographics, goals, pain points, and behavioral patterns to guide design and product decisions.",
    whenToUse: [
      "After completing initial user research",
      "When aligning the team on who you're building for",
      "To guide feature prioritization decisions",
      "When onboarding new team members to the project"
    ],
    howToUse: [
      "Gather data from interviews, surveys, and analytics",
      "Identify patterns and cluster users into segments",
      "Create 3-5 persona profiles with names and backstories",
      "Include goals, frustrations, and key behaviors",
      "Share with the team and reference in design decisions"
    ],
    whyItMatters: "Personas keep teams focused on real user needs instead of building for abstract audiences. They make empathy tangible and prevent feature creep driven by edge cases.",
    tools: ["Figma", "Miro", "Notion", "UXPressia"],
    proTip: "Base personas on real research data, not assumptions. Update them as you learn more. A persona that doesn't evolve becomes fiction."
  },
  {
    name: "Competitive Analysis",
    description: "Analyze competitors to identify opportunities and differentiation strategies.",
    category: "Research Tools",
    phase: "Research & Discovery",
    level: "Intermediate",
    type: "Framework",
    whatItIs: "Competitive analysis is a systematic evaluation of your competitors' products, strategies, strengths, and weaknesses. It helps you understand the market landscape and find opportunities for differentiation.",
    whenToUse: [
      "Before entering a new market or launching a product",
      "When defining your unique value proposition",
      "During strategic planning and roadmapping",
      "When users compare you to alternatives"
    ],
    howToUse: [
      "Identify 5-10 direct and indirect competitors",
      "Define evaluation criteria (features, pricing, UX, etc.)",
      "Analyze each competitor systematically",
      "Map strengths, weaknesses, and gaps",
      "Identify opportunities for differentiation"
    ],
    whyItMatters: "Understanding the competitive landscape prevents you from building something that already exists. It reveals gaps in the market and helps you position your product effectively.",
    tools: ["Notion", "Google Sheets", "Crayon", "SimilarWeb"],
    proTip: "Don't just look at features — study competitor reviews and complaints. Their users' pain points are your biggest opportunity."
  },
  {
    name: "Brainstorming",
    description: "Generate a large quantity of ideas through collaborative group sessions.",
    category: "Ideation Tools",
    phase: "Ideation",
    level: "Beginner",
    type: "Activity",
    whatItIs: "Brainstorming is a collaborative ideation technique where groups generate a large volume of ideas in a short time. The focus is on quantity over quality, deferring judgment to encourage creative thinking.",
    whenToUse: [
      "When exploring solutions to a defined problem",
      "At the start of a design sprint or creative project",
      "When the team is stuck and needs fresh perspectives",
      "After research reveals clear user problems to solve"
    ],
    howToUse: [
      "Define the challenge or 'How Might We' question",
      "Set a timer (10-15 minutes per round)",
      "Generate ideas individually first (silent brainstorming)",
      "Share and build on each other's ideas",
      "Cluster, vote, and select top ideas to develop further"
    ],
    whyItMatters: "Brainstorming unlocks collective creativity and surfaces ideas no single person would generate alone. It builds team ownership of solutions.",
    tools: ["Miro", "FigJam", "Post-it Notes", "Stormboard"],
    proTip: "Start with silent individual ideation before group sharing. This prevents groupthink and ensures introverts contribute equally."
  },
  {
    name: "How Might We",
    description: "Reframe problems as opportunities using 'How Might We' questions.",
    category: "Ideation Tools",
    phase: "Ideation",
    level: "Beginner",
    type: "Technique",
    whatItIs: "How Might We (HMW) is a reframing technique that converts problem statements into opportunity questions. It opens up the solution space by focusing on possibilities rather than constraints.",
    whenToUse: [
      "After identifying user pain points from research",
      "Before brainstorming sessions to frame the challenge",
      "When the team feels stuck on a problem",
      "To break big problems into smaller, actionable pieces"
    ],
    howToUse: [
      "Review your research insights and pain points",
      "Rewrite each pain point as a 'How Might We...' question",
      "Ensure questions are broad enough for creativity, specific enough to be useful",
      "Vote on the most promising HMW questions",
      "Use selected questions to drive brainstorming sessions"
    ],
    whyItMatters: "HMW questions transform negative observations into positive design challenges. They give teams permission to think creatively about solutions.",
    tools: ["Miro", "Sticky Notes", "Notion"],
    proTip: "If your HMW is too broad ('How might we fix everything?'), narrow it. If too narrow ('How might we add a button?'), broaden it. The sweet spot drives real creativity."
  },
  {
    name: "Mind Mapping",
    description: "Visually organize ideas and explore connections between concepts.",
    category: "Ideation Tools",
    phase: "Ideation",
    level: "Beginner",
    type: "Technique",
    whatItIs: "Mind mapping is a visual thinking technique that starts with a central concept and branches outward to explore related ideas, sub-topics, and connections in a non-linear format.",
    whenToUse: [
      "When exploring a new topic or problem space",
      "To organize complex information visually",
      "During brainstorming to connect related ideas",
      "For planning presentations or documents"
    ],
    howToUse: [
      "Place the central topic or question in the middle",
      "Add main branches for key themes or categories",
      "Expand each branch with sub-topics and details",
      "Draw connections between related branches",
      "Use colors and icons to highlight priorities"
    ],
    whyItMatters: "Mind maps mirror how the brain naturally processes information — through associations and connections. They reveal relationships between ideas that linear notes miss.",
    tools: ["Miro", "MindMeister", "XMind", "Whimsical"],
    proTip: "Don't overthink structure at the start. Let the map grow organically, then reorganize. The best insights come from unexpected connections between branches."
  },
  {
    name: "MVP (Minimum Viable Product)",
    description: "Build the simplest version of your product to test core assumptions.",
    category: "Validation Tools",
    phase: "Validation & Testing",
    level: "Advanced",
    type: "Framework",
    whatItIs: "An MVP is the simplest version of a product that delivers enough value to early adopters while validating your core business assumptions. It's about learning, not perfection.",
    whenToUse: [
      "When you have a validated problem but unproven solution",
      "Before investing significant development resources",
      "To test product-market fit with real users",
      "When you need to learn fast with minimal investment"
    ],
    howToUse: [
      "Identify your riskiest assumption about the product",
      "Define the minimum feature set to test that assumption",
      "Build only what's necessary — no extras",
      "Launch to a small group of early adopters",
      "Measure key metrics and gather qualitative feedback",
      "Iterate based on what you learned"
    ],
    whyItMatters: "An MVP prevents teams from spending months building features nobody wants. It forces focus on what truly matters and accelerates learning through real-world feedback.",
    tools: ["Figma", "Webflow", "Bubble", "Firebase"],
    proTip: "Your MVP should make you slightly uncomfortable — if it doesn't, you've built too much. Ship early, learn fast, and iterate."
  },
  {
    name: "User Testing",
    description: "Observe real users interacting with your product to identify usability issues.",
    category: "Validation Tools",
    phase: "Validation & Testing",
    level: "Intermediate",
    type: "Method",
    whatItIs: "User testing involves observing real users as they attempt to complete tasks with your product or prototype. It reveals usability issues, confusion points, and opportunities for improvement.",
    whenToUse: [
      "Before launching a new feature or product",
      "After creating a prototype or MVP",
      "When usability metrics indicate problems",
      "At regular intervals during product development"
    ],
    howToUse: [
      "Define specific tasks for users to complete",
      "Recruit 5-7 participants matching your target audience",
      "Set up the testing environment and recording tools",
      "Observe without guiding — let users struggle naturally",
      "Document issues, patterns, and severity levels",
      "Prioritize fixes based on impact and frequency"
    ],
    whyItMatters: "User testing reveals the gap between how you think your product works and how users actually experience it. Five users typically uncover 85% of usability issues.",
    tools: ["Maze", "UserTesting", "Lookback", "Loom"],
    proTip: "Resist the urge to help users when they struggle. Their confusion points are exactly what you need to find. Say 'think aloud' to understand their mental model."
  },
  {
    name: "A/B Testing",
    description: "Compare two versions to determine which performs better with real users.",
    category: "Validation Tools",
    phase: "Validation & Testing",
    level: "Intermediate",
    type: "Method",
    whatItIs: "A/B testing (split testing) compares two versions of a page, feature, or experience by randomly showing each to different user groups and measuring which performs better against a defined metric.",
    whenToUse: [
      "When deciding between two design approaches",
      "To optimize conversion rates or engagement",
      "When stakeholders disagree on the best approach",
      "Before rolling out major UX changes"
    ],
    howToUse: [
      "Define a clear hypothesis and success metric",
      "Create two variants (A = control, B = variation)",
      "Determine required sample size for statistical significance",
      "Run the test until you reach significance",
      "Analyze results and implement the winner"
    ],
    whyItMatters: "A/B testing removes opinion from the equation and lets user behavior decide. It provides quantitative evidence for design decisions and continuously improves key metrics.",
    tools: ["Optimizely", "Google Optimize", "VWO", "LaunchDarkly"],
    proTip: "Test one variable at a time. Run tests long enough for statistical significance — stopping early leads to false positives."
  },
  {
    name: "Roadmapping",
    description: "Create a visual plan that aligns team efforts with strategic goals.",
    category: "Planning Tools",
    phase: "Direction & Framing",
    level: "Intermediate",
    type: "Framework",
    whatItIs: "A roadmap is a strategic visual plan that communicates the direction, priorities, and progress of a product or project over time. It aligns teams and stakeholders around shared goals.",
    whenToUse: [
      "When planning the next quarter or year",
      "To communicate priorities to stakeholders",
      "When aligning multiple teams on shared goals",
      "During strategic planning sessions"
    ],
    howToUse: [
      "Define strategic themes and objectives",
      "Prioritize initiatives based on impact and effort",
      "Organize work into time horizons (Now, Next, Later)",
      "Share with stakeholders and gather feedback",
      "Review and update regularly (monthly or quarterly)"
    ],
    whyItMatters: "A roadmap turns strategy into action. It helps teams say 'no' to distractions, keeps stakeholders aligned, and provides a north star for daily decisions.",
    tools: ["Productboard", "Jira", "Linear", "Notion"],
    proTip: "Use 'Now, Next, Later' instead of exact dates. This communicates priority without creating false commitments."
  },
  {
    name: "Sprint Planning",
    description: "Plan focused work cycles to deliver incremental value consistently.",
    category: "Planning Tools",
    phase: "Execution",
    level: "Intermediate",
    type: "Activity",
    whatItIs: "Sprint planning is a collaborative session where the team selects work from the backlog for the upcoming sprint (typically 1-2 weeks). It ensures everyone understands what will be delivered and how.",
    whenToUse: [
      "At the beginning of each sprint cycle",
      "When the team needs clear short-term goals",
      "To break down large initiatives into deliverable chunks",
      "When balancing multiple priorities"
    ],
    howToUse: [
      "Review the sprint goal and team capacity",
      "Select items from the prioritized backlog",
      "Break stories into tasks and estimate effort",
      "Confirm the sprint commitment as a team",
      "Document the sprint plan and share it"
    ],
    whyItMatters: "Sprint planning creates rhythm and predictability. It transforms overwhelming backlogs into manageable chunks and gives teams a clear finish line to sprint toward.",
    tools: ["Jira", "Linear", "Trello", "Asana"],
    proTip: "Leave 20% capacity buffer for unexpected work. Over-committing leads to burnout and erodes trust in your delivery estimates."
  },
  {
    name: "OKRs",
    description: "Set ambitious objectives with measurable key results to drive focus.",
    category: "Planning Tools",
    phase: "Direction & Framing",
    level: "Advanced",
    type: "Framework",
    whatItIs: "OKRs (Objectives and Key Results) is a goal-setting framework where ambitious, qualitative Objectives are paired with specific, measurable Key Results that track progress toward achieving them.",
    whenToUse: [
      "During quarterly or annual planning",
      "When teams need clear, measurable goals",
      "To align individual work with company strategy",
      "When current goal-setting feels vague or unmotivating"
    ],
    howToUse: [
      "Set 3-5 ambitious Objectives (qualitative, inspiring)",
      "Define 2-4 measurable Key Results per Objective",
      "Ensure Key Results are specific, time-bound, and verifiable",
      "Review progress weekly, score quarterly",
      "Learn from results and set new OKRs"
    ],
    whyItMatters: "OKRs align entire organizations around what matters most. They create transparency, encourage ambitious thinking, and provide clear measures of success.",
    tools: ["Lattice", "Weekdone", "Notion", "Google Sheets"],
    proTip: "Aim for 70% completion on stretch OKRs. If you're hitting 100% every quarter, your objectives aren't ambitious enough."
  },
  {
    name: "Retrospectives",
    description: "Reflect on what worked, what didn't, and how to improve as a team.",
    category: "Team & Collaboration",
    phase: "Learning & Iteration",
    level: "Beginner",
    type: "Activity",
    whatItIs: "Retrospectives are regular team meetings where members reflect on recent work to identify what went well, what didn't, and what to improve. They drive continuous improvement in team processes.",
    whenToUse: [
      "At the end of each sprint or milestone",
      "After a major project launch or release",
      "When team dynamics feel off or productivity drops",
      "Regularly as part of agile practice"
    ],
    howToUse: [
      "Set the stage and establish psychological safety",
      "Gather data: What went well? What didn't? What puzzles us?",
      "Generate insights: Why did things happen this way?",
      "Decide what to do: Pick 1-3 actionable improvements",
      "Close: Commit to changes and follow through"
    ],
    whyItMatters: "Retrospectives create a feedback loop for continuous improvement. Teams that regularly reflect and adapt outperform those that don't.",
    tools: ["Miro", "FunRetro", "Retrium", "Notion"],
    proTip: "Rotate formats to keep retros fresh. Assign an owner for each action item — without ownership, improvements die in the meeting notes."
  },
  {
    name: "Communication Plan",
    description: "Structure how, when, and what information is shared with stakeholders.",
    category: "Team & Collaboration",
    phase: "Communication",
    level: "Beginner",
    type: "Template",
    whatItIs: "A Communication Plan outlines the communication needs of the project: who needs what information, when they need it, and how it will be delivered. It prevents misalignment.",
    whenToUse: [
      "At the beginning of a complex project",
      "When dealing with multiple stakeholder groups",
      "If information silos are holding back the team",
      "To establish a unified reporting rhythm"
    ],
    howToUse: [
      "Identify all target audiences and stakeholders",
      "Determine their information needs and expectations",
      "Define communication channels (meetings, reports, Slack)",
      "Establish a frequency/schedule for updates",
      "Assign owners for each communication stream"
    ],
    whyItMatters: "Poor communication is a top reason projects fail. A solid plan ensures everyone stays in the loop seamlessly, automatically building trust and reducing ad-hoc requests.",
    tools: ["Notion", "Confluence", "Asana", "Miro"],
    proTip: "Don't over-communicate. Tailor the depth of information to the audience—executives need high-level summaries, while teams need tactical details."
  },
  {
    name: "Growth Loops",
    description: "Design self-reinforcing mechanisms to sustainably scale your product.",
    category: "Analytics & Insights",
    phase: "Scaling",
    level: "Advanced",
    type: "Framework",
    whatItIs: "Growth Loops are closed systems where the inputs lead to outputs, which then act as inputs again, driving exponential and sustainable growth rather than linear funnels.",
    whenToUse: [
      "When moving from product-market fit to the scaling phase",
      "To optimize user acquisition or retention",
      "If paid acquisition channels are becoming too expensive",
      "When building viral or network-effect features"
    ],
    howToUse: [
      "Identify your core product value proposition",
      "Map how a new user interacts with this value",
      "Design a mechanism where their interaction inherently brings more users or value",
      "Measure the conversion rates at each step of the loop",
      "Optimize the bottlenecks to increase the loop's velocity"
    ],
    whyItMatters: "Traditional marketing funnels require constant top-down feeding. Growth loops turn your existing users into your best acquisition and retention engine, leading to compounding scaling.",
    tools: ["Amplitude", "Mixpanel", "Miro", "Figma"],
    proTip: "Focus on micro-loops first. A small, highly effective referral link often scales better than a complex gamification engine."
  },
  {
    name: "Team Canvas",
    description: "Align your team on goals, roles, values, and ways of working together.",
    category: "Team & Collaboration",
    phase: "Team Development",
    level: "Beginner",
    type: "Template",
    whatItIs: "The Team Canvas is a visual framework that helps teams align on their purpose, roles, goals, values, and working agreements. It creates a shared understanding that prevents future conflicts.",
    whenToUse: [
      "When forming a new team or project group",
      "At the start of a major project or initiative",
      "When team dynamics need a reset",
      "During team offsites or kick-off meetings"
    ],
    howToUse: [
      "Gather the team for a 60-90 minute workshop",
      "Fill in each section collaboratively: People, Goals, Values, Rules, Activities",
      "Discuss and resolve any disagreements openly",
      "Document the completed canvas visibly",
      "Review and update quarterly"
    ],
    whyItMatters: "The Team Canvas surfaces unspoken expectations before they become conflicts. It gives teams a shared reference point for decision-making and accountability.",
    tools: ["Miro", "Figma", "Notion", "Physical Whiteboard"],
    proTip: "Don't rush through it. The conversations that happen while filling in the canvas are more valuable than the final document."
  },
  {
    name: "Stakeholder Mapping",
    description: "Identify and prioritize stakeholders based on influence and interest.",
    category: "Team & Collaboration",
    phase: "Stakeholder Management",
    level: "Intermediate",
    type: "Framework",
    whatItIs: "Stakeholder mapping is a visual exercise that identifies all people affected by or influencing your project, then plots them based on their level of interest and power to help you manage relationships strategically.",
    whenToUse: [
      "At the start of any significant project",
      "When navigating organizational politics",
      "Before major presentations or decision points",
      "When stakeholder expectations seem misaligned"
    ],
    howToUse: [
      "List all people and groups who affect or are affected by the project",
      "Plot them on a Power/Interest matrix (2x2 grid)",
      "Define engagement strategy for each quadrant",
      "Plan communication frequency and channels",
      "Review and update as the project evolves"
    ],
    whyItMatters: "Stakeholder mapping prevents surprise blockers and builds political capital. Projects rarely fail for technical reasons — they fail because key stakeholders weren't managed well.",
    tools: ["Miro", "Notion", "Lucidchart", "Mural"],
    proTip: "Map stakeholders' emotions, not just their titles. Someone with low formal power but strong informal influence can make or break your project."
  },
  {
    name: "KPI Dashboard",
    description: "Track key performance indicators in a centralized, real-time dashboard.",
    category: "Analytics & Insights",
    phase: "Analytics",
    level: "Intermediate",
    type: "Template",
    whatItIs: "A KPI Dashboard is a centralized visual display of your most important performance metrics. It provides real-time visibility into how your product, team, or business is performing against defined goals.",
    whenToUse: [
      "When you need ongoing visibility into performance",
      "During regular team reviews and stand-ups",
      "For stakeholder reporting and transparency",
      "When making data-driven decisions"
    ],
    howToUse: [
      "Identify 5-8 key metrics that matter most",
      "Choose visualization types for each metric",
      "Set up data connections and refresh schedules",
      "Design the dashboard for clarity and scanability",
      "Review and iterate on metrics quarterly"
    ],
    whyItMatters: "What gets measured gets managed. KPI dashboards create accountability, surface problems early, and keep teams focused on outcomes rather than outputs.",
    tools: ["Mixpanel", "Amplitude", "Looker", "Tableau"],
    proTip: "Less is more. A dashboard with 5 critical metrics beats one with 50 vanity metrics. If a metric doesn't drive a decision, remove it."
  },
  {
    name: "Journey Mapping",
    description: "Visualize the complete user experience across all touchpoints.",
    category: "Research Tools",
    phase: "Research & Discovery",
    level: "Intermediate",
    type: "Framework",
    whatItIs: "Journey mapping is a visual representation of the complete experience a user has with your product or service over time. It captures actions, emotions, pain points, and opportunities across every touchpoint.",
    whenToUse: [
      "After gathering user research data",
      "When redesigning an existing experience",
      "To identify gaps between channels or touchpoints",
      "When aligning cross-functional teams on the user experience"
    ],
    howToUse: [
      "Define the persona and scenario to map",
      "Identify all stages of the user journey",
      "Map actions, thoughts, and emotions at each stage",
      "Identify pain points and moments of delight",
      "Highlight opportunities for improvement"
    ],
    whyItMatters: "Journey maps reveal the full picture of user experience, including the gaps between touchpoints. They shift focus from individual features to the holistic experience.",
    tools: ["Miro", "Figma", "Smaply", "UXPressia"],
    proTip: "Map the emotional journey, not just the functional one. The biggest opportunities hide in moments of frustration between steps."
  },
  {
    name: "Design Sprint",
    description: "Solve big problems and test ideas in just five days.",
    category: "Ideation Tools",
    phase: "Ideation",
    level: "Advanced",
    type: "Framework",
    whatItIs: "A Design Sprint is a five-day structured process for solving big problems and testing new ideas. Developed at Google Ventures, it compresses months of work into a single week through mapping, sketching, deciding, prototyping, and testing.",
    whenToUse: [
      "When facing a complex, high-stakes problem",
      "Before investing significant resources in development",
      "When the team is stuck or moving too slowly",
      "To align cross-functional teams around a solution"
    ],
    howToUse: [
      "Monday: Map the problem and pick a focus area",
      "Tuesday: Sketch competing solutions individually",
      "Wednesday: Decide on the best solution to prototype",
      "Thursday: Build a realistic prototype",
      "Friday: Test the prototype with 5 real users"
    ],
    whyItMatters: "Design Sprints de-risk big ideas before costly development. They create alignment, break analysis paralysis, and deliver validated learning in just one week.",
    tools: ["Figma", "Miro", "InVision", "Maze"],
    proTip: "The Decider (usually a senior stakeholder) must be present all week. Without decision-making authority in the room, sprints stall."
  },
  {
    name: "Lean Canvas",
    description: "A one-page business model that captures your key assumptions.",
    category: "Planning Tools",
    phase: "Direction & Framing",
    level: "Intermediate",
    type: "Framework",
    whatItIs: "The Lean Canvas is a one-page business plan template adapted from the Business Model Canvas. It helps entrepreneurs and product teams document their business model assumptions quickly and iterate on them.",
    whenToUse: [
      "At the very start of a new venture or product",
      "When you need to communicate your business model quickly",
      "To identify and prioritize the riskiest assumptions",
      "During pitch preparation or stakeholder alignment"
    ],
    howToUse: [
      "Fill in Problem: Top 3 problems you're solving",
      "Customer Segments: Who has these problems?",
      "Unique Value Proposition: Why are you different?",
      "Solution: Top 3 features addressing the problems",
      "Revenue Streams and Cost Structure",
      "Key Metrics and Unfair Advantage"
    ],
    whyItMatters: "The Lean Canvas forces clarity on the most critical business assumptions. It's a living document that evolves as you learn, keeping the team focused on what matters most.",
    tools: ["Notion", "Miro", "Leanstack", "Canvanizer"],
    proTip: "Fill it out in under 20 minutes — don't overthink it. The goal is to capture assumptions, not perfect answers. Revisit monthly as you validate or invalidate each box."
  },
  {
    name: "Feedback Grid",
    description: "Organize feedback into actionable categories for clear next steps.",
    category: "Validation Tools",
    phase: "Learning & Iteration",
    level: "Beginner",
    type: "Template",
    whatItIs: "A Feedback Grid is a simple four-quadrant tool that organizes feedback into categories: Things that worked, Things to change, Questions to answer, and New ideas. It transforms unstructured feedback into actionable insights.",
    whenToUse: [
      "After user testing sessions",
      "Following a presentation or demo",
      "At the end of workshops or sprints",
      "When processing large amounts of feedback"
    ],
    howToUse: [
      "Draw a 2x2 grid with four quadrants",
      "Label: Liked, Wished, Questions, Ideas",
      "Collect feedback on sticky notes in each quadrant",
      "Group similar items and identify patterns",
      "Prioritize actionable items for the next iteration"
    ],
    whyItMatters: "The Feedback Grid prevents feedback from becoming overwhelming or getting lost. It creates a clear structure for turning opinions into actions.",
    tools: ["Miro", "FigJam", "Sticky Notes", "Notion"],
    proTip: "Use the grid in real-time during feedback sessions. It helps participants organize their thoughts and gives you pre-sorted insights to work with."
  },
  {
    name: "SWOT Analysis",
    description: "Evaluate Strengths, Weaknesses, Opportunities, and Threats to inform strategy.",
    category: "Planning Tools",
    phase: "Direction & Framing",
    level: "Beginner",
    type: "Framework",
    whatItIs: "SWOT Analysis is a strategic planning framework that evaluates internal Strengths and Weaknesses, and external Opportunities and Threats. It provides a structured overview of a project's or organization's strategic position.",
    whenToUse: [
      "At the beginning of a new project to assess the landscape",
      "During strategic planning or annual reviews",
      "When evaluating a new market entry or product idea",
      "Before making major resource allocation decisions"
    ],
    howToUse: [
      "Draw a 2x2 grid: Strengths, Weaknesses, Opportunities, Threats",
      "Brainstorm items for each quadrant with your team",
      "Prioritize the most impactful items in each category",
      "Create action plans: leverage strengths, address weaknesses, seize opportunities, mitigate threats",
      "Review and update as the project environment evolves"
    ],
    whyItMatters: "SWOT gives teams a 360-degree view of their strategic position in minutes. It exposes blind spots and ensures decisions account for both internal capabilities and external realities.",
    tools: ["Miro", "Notion", "Canva", "Google Slides"],
    proTip: "Be brutally honest about weaknesses. A SWOT full of only strengths and opportunities is wishful thinking, not strategy."
  },
  {
    name: "Value Proposition Canvas",
    description: "Map the fit between what you offer and what your customer truly needs.",
    category: "Planning Tools",
    phase: "Direction & Framing",
    level: "Intermediate",
    type: "Framework",
    whatItIs: "The Value Proposition Canvas is a tool that helps teams design products and services that match customer needs. It maps customer jobs, pains, and gains against your value proposition's products, pain relievers, and gain creators.",
    whenToUse: [
      "When defining or refining your product's value proposition",
      "Before building a new feature or entering a new market",
      "When customer feedback suggests a misalignment",
      "During pitch preparation to articulate your unique value"
    ],
    howToUse: [
      "Start with the Customer Profile: list jobs, pains, and gains",
      "Fill in the Value Map: products/services, pain relievers, gain creators",
      "Check for fit: do your offerings directly address customer needs?",
      "Identify gaps where no solution addresses a key pain or gain",
      "Iterate until you achieve strong problem-solution fit"
    ],
    whyItMatters: "Most products fail because they solve a problem nobody has. The Value Proposition Canvas ensures you build what customers actually need, not what you assume they want.",
    tools: ["Strategyzer", "Miro", "Figma", "Notion"],
    proTip: "Fill in the customer side first — before even thinking about your solution. If you start with your product, you'll unconsciously shape the customer profile to fit."
  },
  {
    name: "Risk Matrix",
    description: "Identify, assess, and prioritize project risks before they become problems.",
    category: "Planning Tools",
    phase: "Direction & Framing",
    level: "Intermediate",
    type: "Framework",
    whatItIs: "A Risk Matrix is a visual tool that maps risks based on their likelihood of occurring and their potential impact. It helps teams prioritize which risks to mitigate, transfer, accept, or avoid.",
    whenToUse: [
      "At the start of every client project during planning",
      "Before major milestones or deliverables",
      "When the project scope or team changes significantly",
      "During regular project health reviews"
    ],
    howToUse: [
      "Brainstorm all potential risks with the team",
      "Rate each risk on Likelihood (1-5) and Impact (1-5)",
      "Plot risks on the matrix grid",
      "Assign mitigation strategies to high-priority risks",
      "Assign owners and review dates for each risk"
    ],
    whyItMatters: "Every client project carries risks. Teams that identify and plan for risks proactively are far more resilient than those that react to surprises. It builds client confidence.",
    tools: ["Excel", "Notion", "Miro", "RiskWatch"],
    proTip: "Don't just list technical risks. Include people risks (key person leaving), political risks (sponsor change), and external risks (market shifts). The non-obvious ones hurt the most."
  },
  {
    name: "Empathy Map",
    description: "Deeply understand what users think, feel, say, and do.",
    category: "Research Tools",
    phase: "Research & Discovery",
    level: "Beginner",
    type: "Template",
    whatItIs: "An Empathy Map is a collaborative visualization used to articulate what a team knows about a particular type of user. It captures what the user says, thinks, does, and feels to build a shared understanding of user needs.",
    whenToUse: [
      "After conducting user interviews or observations",
      "When synthesizing research into actionable insights",
      "To build team empathy before ideation sessions",
      "When onboarding new team members to user context"
    ],
    howToUse: [
      "Choose a specific user or persona to focus on",
      "Divide a canvas into four quadrants: Says, Thinks, Does, Feels",
      "Fill each quadrant with real quotes, observations, and inferences",
      "Identify contradictions (what they say vs. what they do)",
      "Use insights to inform design and product decisions"
    ],
    whyItMatters: "Empathy Maps make user research tangible and shareable. They help teams move beyond demographics to truly understand the emotional and behavioral drivers behind user decisions.",
    tools: ["Miro", "FigJam", "Notion", "Sticky Notes"],
    proTip: "Pay special attention to contradictions between 'Says' and 'Does' — that gap is where the deepest user insights hide."
  },
  {
    name: "Prioritization Matrix",
    description: "Rank ideas by impact and effort to focus on what matters most.",
    category: "Ideation Tools",
    phase: "Ideation",
    level: "Beginner",
    type: "Framework",
    whatItIs: "A Prioritization Matrix (also called Impact/Effort Matrix) is a 2x2 grid that helps teams evaluate and rank ideas, features, or tasks based on their potential impact and the effort required to implement them.",
    whenToUse: [
      "After brainstorming when you have too many ideas",
      "During roadmap planning to decide what to build next",
      "When stakeholders disagree on priorities",
      "To make objective trade-off decisions with limited resources"
    ],
    howToUse: [
      "List all ideas, features, or tasks to evaluate",
      "Score each on Impact (low to high) and Effort (low to high)",
      "Plot items on a 2x2 grid",
      "Focus on Quick Wins (high impact, low effort) first",
      "Plan Big Bets (high impact, high effort) strategically, deprioritize the rest"
    ],
    whyItMatters: "Without prioritization, teams chase shiny objects. The matrix forces objectivity and ensures limited resources go toward maximum impact.",
    tools: ["Miro", "Notion", "ProductPlan", "Airtable"],
    proTip: "Have the team vote independently before discussing. This prevents the loudest voice from dominating prioritization."
  },
  {
    name: "Prototyping",
    description: "Build quick, testable representations of your solution before full development.",
    category: "Validation Tools",
    phase: "Validation & Testing",
    level: "Intermediate",
    type: "Method",
    whatItIs: "Prototyping is the practice of creating simplified, interactive representations of a product or feature. Prototypes range from paper sketches to high-fidelity clickable mockups, all designed to test ideas before investing in development.",
    whenToUse: [
      "After ideation, before committing to development",
      "When you need stakeholder buy-in on a concept",
      "To test user flows and interactions quickly",
      "During design sprints on prototyping day"
    ],
    howToUse: [
      "Choose fidelity level: paper sketch, wireframe, or high-fidelity",
      "Focus on the core user flow you want to test",
      "Build only what's necessary to simulate the experience",
      "Test with 5 real users and observe their interactions",
      "Iterate based on feedback before development begins"
    ],
    whyItMatters: "A prototype that costs hours to build can save months of wasted development. It makes ideas tangible, testable, and debatable before a single line of code is written.",
    tools: ["Figma", "Framer", "InVision", "Marvel"],
    proTip: "Don't make prototypes too polished. If users think it's the real product, they give feedback on visuals instead of usability. Keep it rough enough to invite honest critique."
  },
  {
    name: "Kanban Board",
    description: "Visualize workflow, limit work in progress, and optimize delivery flow.",
    category: "Planning Tools",
    phase: "Execution",
    level: "Beginner",
    type: "Framework",
    whatItIs: "A Kanban Board is a visual workflow management tool that uses columns (e.g., To Do, In Progress, Done) and cards to represent work items. It helps teams visualize their process, limit work in progress, and continuously improve flow.",
    whenToUse: [
      "When managing ongoing work across a team",
      "To visualize bottlenecks in the delivery process",
      "For teams that prefer continuous flow over fixed sprints",
      "When onboarding stakeholders on project status"
    ],
    howToUse: [
      "Set up columns representing your workflow stages",
      "Create cards for each task or work item",
      "Set WIP (Work In Progress) limits for each column",
      "Move cards left to right as work progresses",
      "Review and optimize flow regularly"
    ],
    whyItMatters: "Kanban makes invisible work visible. It prevents overloading team members, surfaces bottlenecks immediately, and creates a shared source of truth for project status.",
    tools: ["Trello", "Jira", "Linear", "Notion"],
    proTip: "The power of Kanban is in WIP limits. Without them, it's just a to-do list. Limit each column to 2-3 items per person to force focus and completion."
  },
  {
    name: "RACI Matrix",
    description: "Clarify who is Responsible, Accountable, Consulted, and Informed for each task.",
    category: "Team & Collaboration",
    phase: "Team Development",
    level: "Intermediate",
    type: "Template",
    whatItIs: "A RACI Matrix maps every key task or decision to team members using four roles: Responsible (does the work), Accountable (owns the outcome), Consulted (provides input), and Informed (kept in the loop).",
    whenToUse: [
      "When forming a new cross-functional team",
      "If roles and responsibilities are unclear or overlapping",
      "At the start of a client project to set expectations",
      "When handoffs between teams cause confusion or dropped balls"
    ],
    howToUse: [
      "List all key deliverables, tasks, or decisions in rows",
      "List all team members and stakeholders in columns",
      "Assign R, A, C, or I to each intersection",
      "Ensure every task has exactly one A (Accountable person)",
      "Share with the team and revisit when scope changes"
    ],
    whyItMatters: "Unclear ownership is the silent killer of projects. RACI eliminates 'I thought you were handling that' moments and ensures nothing falls through the cracks.",
    tools: ["Google Sheets", "Notion", "Confluence", "Miro"],
    proTip: "If a task has two A's, it has zero. There must be exactly one accountable person per deliverable — shared accountability means nobody owns it."
  },
  {
    name: "Daily Stand-ups",
    description: "Short daily check-ins to align the team and unblock progress quickly.",
    category: "Team & Collaboration",
    phase: "Communication",
    level: "Beginner",
    type: "Activity",
    whatItIs: "Daily Stand-ups (or daily syncs) are brief 15-minute team meetings where each member shares what they did yesterday, what they'll do today, and any blockers. They keep the team aligned and surface issues early.",
    whenToUse: [
      "Every working day during active project execution",
      "When coordination between team members is critical",
      "To maintain momentum and accountability",
      "When working in agile or sprint-based workflows"
    ],
    howToUse: [
      "Schedule a fixed 15-minute slot at the same time daily",
      "Each person answers: What did I do? What will I do? Any blockers?",
      "Keep it timeboxed — no problem-solving during the stand-up",
      "Note blockers and address them offline after the meeting",
      "Rotate the facilitator role to build shared ownership"
    ],
    whyItMatters: "Stand-ups create a daily pulse for the project. They prevent small blockers from becoming week-long delays and keep the entire team aware of what's happening.",
    tools: ["Slack", "Teams", "Geekbot", "Notion"],
    proTip: "If your stand-up regularly exceeds 15 minutes, something is broken. Take discussions offline. The meeting is for surfacing issues, not solving them."
  },
  {
    name: "Lessons Learned",
    description: "Document key takeaways from a project to improve future performance.",
    category: "Team & Collaboration",
    phase: "Learning & Iteration",
    level: "Beginner",
    type: "Template",
    whatItIs: "Lessons Learned is a structured documentation practice where teams capture what went well, what went wrong, and what they would do differently in future projects. It turns experience into organizational knowledge.",
    whenToUse: [
      "At the end of a major project or milestone",
      "After a significant failure or unexpected success",
      "During project handoffs to new teams",
      "As input for planning the next project cycle"
    ],
    howToUse: [
      "Schedule a dedicated session (60-90 min) with the full team",
      "Review the project timeline, goals, and outcomes",
      "Discuss: What went well? What didn't? What surprised us?",
      "Document concrete, actionable takeaways",
      "Share the document in a central knowledge base for future teams"
    ],
    whyItMatters: "Organizations that don't capture lessons learned repeat the same mistakes. This practice transforms individual experience into collective intelligence that compounds over time.",
    tools: ["Notion", "Confluence", "Google Docs", "Miro"],
    proTip: "Don't just archive lessons — actually integrate them into your project kickoff template. The best lesson learned is one that automatically applies itself to the next project."
  },
];

export const collections = [
  {
    name: "Start Here",
    description: "New to HypAct ToolBox? Begin with these essential tools to frame your project and understand your users.",
    tools: ["User Interviews", "How Might We", "Lean Canvas"],
    icon: "🚀",
  },
  {
    name: "Most Used Tools",
    description: "The go-to tools that teams use in every project. Master these and you'll have a solid foundation.",
    tools: ["Brainstorming", "Personas", "Roadmapping", "Retrospectives"],
    icon: "⭐",
  },
  {
    name: "Team Essentials",
    description: "Build stronger teams with these collaboration and alignment tools.",
    tools: ["Team Canvas", "Retrospectives", "Stakeholder Mapping"],
    icon: "👥",
  },
];

export const systemFlows = [
  {
    title: "Research Flow",
    category: "Research Tools",
    nodes: ["User Interviews", "Personas", "Journey Mapping"],
    relations: ["INFORMS", "GUIDES"]
  },
  {
    title: "Ideation Flow",
    category: "Ideation Tools",
    nodes: ["How Might We", "Brainstorming", "Design Sprint"],
    relations: ["INSPIRES", "DRIVES"]
  },
  {
    title: "Validation Flow",
    category: "Validation Tools",
    nodes: ["Feedback Grid", "User Testing", "A/B Testing"],
    relations: ["TESTS", "VALIDATES"]
  },
  {
    title: "Planning & Execution Flow",
    category: "Planning Tools",
    nodes: ["Roadmapping", "OKRs", "Sprint Planning"],
    relations: ["STRUCTURES", "PRIORITIZES"]
  },
  {
    title: "Team Flow",
    category: "Team & Collaboration",
    nodes: ["Team Canvas", "Stakeholder Mapping", "Retrospectives"],
    relations: ["ALIGNS", "IMPROVES"]
  }
];

// Keep connections around for backwards compatibility with any other components
export const connections = [
  { from: "User Interviews", fromCategory: "Research Tools", relation: "Informs", to: "Personas", toCategory: "Research Tools" },
  { from: "Personas", fromCategory: "Research Tools", relation: "Guides", to: "Journey Mapping", toCategory: "Research Tools" },
  { from: "Journey Mapping", fromCategory: "Research Tools", relation: "Inspires", to: "How Might We", toCategory: "Ideation Tools" },
  { from: "How Might We", fromCategory: "Ideation Tools", relation: "Drives", to: "Brainstorming", toCategory: "Ideation Tools" },
  { from: "Brainstorming", fromCategory: "Ideation Tools", relation: "Shapes", to: "MVP (Minimum Viable Product)", toCategory: "Validation Tools" },
  { from: "MVP (Minimum Viable Product)", fromCategory: "Validation Tools", relation: "Validates", to: "User Testing", toCategory: "Validation Tools" },
];

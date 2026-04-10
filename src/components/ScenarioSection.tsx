import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";

const scenario = {
  title: "Launching a New Digital Product for a Client",
  subtitle: "Follow a real project path through the toolbox — step by step.",
  steps: [
    {
      phase: "Direction & Framing",
      color: "from-purple-500 to-purple-600",
      description: "Your team just received a new client brief. Before diving into solutions, you need to understand the strategic landscape and frame the problem correctly.",
      tools: ["Lean Canvas", "SWOT Analysis", "Value Proposition Canvas", "OKRs", "Risk Matrix"],
      outcome: "A clear project direction, identified risks, and measurable objectives that the entire team and client agree on.",
    },
    {
      phase: "Research & Discovery",
      color: "from-blue-500 to-blue-600",
      description: "Now that you know the direction, it's time to deeply understand the users and market. You need real data, not assumptions.",
      tools: ["User Interviews", "Surveys", "Empathy Map", "Personas", "Competitive Analysis", "Journey Mapping"],
      outcome: "Research-backed personas, a journey map of the current experience, and clear user pain points to solve.",
    },
    {
      phase: "Ideation",
      color: "from-amber-500 to-orange-500",
      description: "With a deep understanding of users, your team generates solutions. The goal is quantity first, quality second — diverge before you converge.",
      tools: ["How Might We", "Brainstorming", "Mind Mapping", "Prioritization Matrix", "Design Sprint"],
      outcome: "A shortlist of high-impact, feasible ideas prioritized by the team and ready for validation.",
    },
    {
      phase: "Validation & Testing",
      color: "from-emerald-500 to-teal-600",
      description: "Before building anything at scale, you test your top ideas with real users. Fail fast, learn faster.",
      tools: ["Prototyping", "User Testing", "MVP (Minimum Viable Product)", "A/B Testing", "Feedback Grid"],
      outcome: "A validated concept with real user feedback, clear iteration priorities, and confidence to move forward.",
    },
    {
      phase: "Execution",
      color: "from-rose-500 to-red-600",
      description: "The validated solution moves into development. The team needs structure, rhythm, and clear ownership to deliver.",
      tools: ["Sprint Planning", "Kanban Board", "Roadmapping"],
      outcome: "A well-organized delivery pipeline with clear sprints, visible progress, and predictable output.",
    },
    {
      phase: "Analytics & Scaling",
      color: "from-indigo-500 to-violet-600",
      description: "The product is live. Now you measure what matters and plan for growth.",
      tools: ["KPI Dashboard", "Growth Loops"],
      outcome: "Data-driven insights proving impact, and a scalable growth strategy for the client.",
    },
  ],
};

const ScenarioSection = () => {
  const [activeStep, setActiveStep] = useState(0);
  const step = scenario.steps[activeStep];

  return (
    <section id="scenario" className="py-28 px-6 bg-[#FFFFFF]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-50 text-amber-700 text-xs font-bold uppercase tracking-wider mb-5 border border-amber-100">Real-World Walkthrough</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-stone-900">
            Scenario: {scenario.title}
          </h2>
          <p className="text-stone-500 mt-4 max-w-2xl mx-auto text-lg">
            {scenario.subtitle}
          </p>
        </div>

        {/* Step Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {scenario.steps.map((s, i) => (
            <button
              key={s.phase}
              onClick={() => setActiveStep(i)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeStep === i
                  ? "bg-stone-900 text-white shadow-md"
                  : "bg-white text-stone-600 hover:bg-stone-50 hover:text-stone-900 border border-stone-200"
              }`}
            >
              {i + 1}. {s.phase}
            </button>
          ))}
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl border border-stone-200 shadow-xl overflow-hidden"
          >
            {/* Header */}
            <div className={`bg-gradient-to-r ${step.color} text-white p-8`}>
              <p className="text-sm font-bold uppercase tracking-wider opacity-90 mb-2">Phase {activeStep + 1} of {scenario.steps.length}</p>
              <h3 className="text-3xl font-bold mb-3">{step.phase}</h3>
              <p className="text-white/90 text-lg max-w-3xl">{step.description}</p>
            </div>

            {/* Body */}
            <div className="p-8">
              <h4 className="text-xs font-bold text-stone-400 uppercase tracking-[0.15em] mb-4">Tools You Would Use</h4>
              <div className="flex flex-wrap gap-3 mb-8">
                {step.tools.map((tool) => (
                  <span key={tool} className="px-4 py-2 rounded-xl bg-stone-50 text-stone-700 font-semibold text-sm border border-stone-200 hover:bg-purple-50 hover:border-purple-200 hover:text-purple-700 transition-colors cursor-default">
                    {tool}
                  </span>
                ))}
              </div>

              <h4 className="text-xs font-bold text-stone-400 uppercase tracking-[0.15em] mb-3">Expected Outcome</h4>
              <p className="text-emerald-800 text-lg leading-relaxed bg-emerald-50 border border-emerald-100 rounded-xl p-5 shadow-sm">
                ✅ {step.outcome}
              </p>
            </div>

            {/* Footer Navigation */}
            <div className="flex items-center justify-between px-8 pb-8">
              <button
                onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                disabled={activeStep === 0}
                className="px-5 py-2.5 rounded-xl border border-stone-200 text-stone-500 font-semibold text-sm hover:bg-stone-50 hover:text-stone-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                ← Previous Phase
              </button>
              <button
                onClick={() => setActiveStep(Math.min(scenario.steps.length - 1, activeStep + 1))}
                disabled={activeStep === scenario.steps.length - 1}
                className="px-5 py-2.5 rounded-xl bg-stone-900 text-white font-semibold text-sm hover:bg-stone-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-1"
              >
                Next Phase <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Process Note */}
        <div className="mt-10 p-6 rounded-2xl bg-[#FCFBF8] border border-stone-200 text-center shadow-sm">
          <p className="text-stone-600 font-semibold text-sm">
            ♻️ Throughout all phases, the <strong className="text-purple-600">Process Timeline</strong> tools run in parallel: Team Canvas, RACI Matrix, Stakeholder Mapping, Daily Stand-ups, Retrospectives, Communication Plan, and Lessons Learned.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ScenarioSection;

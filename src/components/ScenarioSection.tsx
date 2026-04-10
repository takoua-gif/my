import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";

const scenario = {
  title: "Architecting a Core Banking Transformation",
  subtitle: "Observe a concrete application of the toolkit through the lifecycle of a high-stakes enterprise initiative.",
  steps: [
    {
      phase: "Direction & Framing",
      color: "from-purple-500 to-purple-600",
      description: "Your firm is tasked with overhauling a legacy mobile banking platform. Before committing significant capital to development, you must secure executive alignment and define true North.",
      tools: ["Lean Canvas", "SWOT Analysis", "Risk Matrix", "Stakeholder Mapping"],
      outcome: "A bulletproof business case, aligned C-suite sponsors, and a clear risk mitigation strategy preventing scope creep.",
    },
    {
      phase: "Research & Discovery",
      color: "from-blue-500 to-blue-600",
      description: "Strategic direction is locked, but the actual user friction points remain unstructured. You transition from board-level assumptions to empirical user validation.",
      tools: ["User Interviews", "Empathy Map", "Journey Mapping", "Competitive Analysis"],
      outcome: "Actionable behavioral insights and quantified evidence that expose systemic UI friction within the current app.",
    },
    {
      phase: "Ideation",
      color: "from-amber-500 to-orange-500",
      description: "The problem space is comprehensively mapped. Now, your cross-functional squads (engineering, design, product owner) collaborate to systematically engineer viable solutions.",
      tools: ["How Might We", "Design Sprint", "Prioritization Matrix", "Mind Mapping"],
      outcome: "A prioritized backlog of technical innovations, graded objectively by a robust Impact vs. Effort assessment.",
    },
    {
      phase: "Validation & Testing",
      color: "from-emerald-500 to-teal-600",
      description: "You bypass the risk of over-engineering by creating lightweight interactions. Real-world target demographics are engaged to validate logic flow and interface intuitiveness.",
      tools: ["Prototyping", "User Testing", "A/B Testing", "Feedback Grid"],
      outcome: "De-risked prototypes backed by objective behavioral data, providing the green light for full execution.",
    },
    {
      phase: "Execution",
      color: "from-rose-500 to-red-600",
      description: "The validated blueprint enters the development pipeline. The mandate shifts to maintaining velocity, unblocking engineers, and ensuring uncompromising quality.",
      tools: ["Sprint Planning", "Kanban Board", "Roadmapping"],
      outcome: "A predictable delivery cadence yielding a stable, market-ready Minimum Viable Product (MVP) delivered on schedule.",
    },
    {
      phase: "Analytics & Scaling",
      color: "from-indigo-500 to-violet-600",
      description: "The product is live. The strategy transitions to measuring adoption fidelity, tracking drop-off funnels, and optimizing the acquisition mechanisms for user growth.",
      tools: ["KPI Dashboard", "Growth Loops", "OKRs"],
      outcome: "Continuous performance optimization via actionable telemetry, establishing a scalable growth trajectory for the client.",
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

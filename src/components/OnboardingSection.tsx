import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Start with the Timeline",
    description: "Identify where you are in your project. Use the Project Timeline to find your current phase and discover the right tools.",
    icon: "🧭",
    color: "bg-primary/10 text-primary border border-primary/20",
  },
  {
    number: "02",
    title: "Pick the Right Tools",
    description: "Each phase has specific tools. Click any to see what it is, when and how to use it, and why it matters.",
    icon: "🛠️",
    color: "bg-secondary/10 text-secondary border border-secondary/20",
  },
  {
    number: "03",
    title: "Follow the System Flows",
    description: "Tools don't work in isolation. The Connections section shows how tools feed into each other across your project.",
    icon: "🔗",
    color: "bg-primary/10 text-primary border border-primary/20",
  },
  {
    number: "04",
    title: "Run the Parallel Processes",
    description: "Team development, stakeholder management, and communication happen continuously alongside your project phases.",
    icon: "🔁",
    color: "bg-secondary/10 text-secondary border border-secondary/20",
  },
];

const OnboardingSection = () => {
  return (
    <section id="how-to-use" className="py-28 px-6 bg-[#FCFBF8]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-stone-100 text-stone-600 border border-stone-200 text-xs font-bold uppercase tracking-wider mb-5"
          >
            Getting Started
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-stone-900"
          >
            How to Use This{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">ToolBox</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-stone-500 mt-5 max-w-xl mx-auto text-lg"
          >
            Navigate any client project — from the first briefing to scaling the solution.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative bg-[#FFFFFF] rounded-2xl p-7 border border-[#E8E5DF] hover:border-primary/20 hover:shadow-lg transition-all duration-400"
            >
              <div className="flex items-start gap-5">
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-sm font-black shadow-sm ${step.color}`}>
                  {step.number}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">{step.icon}</span>
                    <h3 className="text-lg font-bold text-stone-800">{step.title}</h3>
                  </div>
                  <p className="text-stone-500 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-14 text-center"
        >
          <button
            onClick={() => document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" })}
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-stone-900 text-white font-bold text-base hover:bg-stone-800 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
          >
            Start Exploring
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default OnboardingSection;

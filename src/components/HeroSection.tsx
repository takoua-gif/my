import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-[100vh] hero-gradient overflow-hidden flex items-center justify-center">
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage: `linear-gradient(rgba(120,110,100,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(120,110,100,0.06) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-8 text-sm font-semibold backdrop-blur-md bg-white/60 border border-stone-200/60 text-stone-700 shadow-sm"
        >
          <Sparkles size={14} className="text-purple-600" />
          Your complete strategic toolkit for a successful project
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className="flex flex-col items-center justify-center mb-8"
        >
          <h1 className="text-7xl sm:text-8xl md:text-[10rem] lg:text-[12rem] font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-[#4285F4] to-emerald-500 leading-none">
            HYPACT
          </h1>
          <div className="flex justify-between w-full max-w-[85%] md:max-w-[75%] lg:max-w-[80%] mt-4 md:mt-8 text-sm sm:text-xl md:text-2xl lg:text-3xl font-extrabold uppercase tracking-[0.2em] md:tracking-[0.5em]">
            <span className="text-purple-600">HYPE</span>
            <span className="text-teal-500">ACTION</span>
            <span className="text-emerald-500">IMPACT</span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed text-stone-600"
        >
          Navigate any client project with the right tools at every phase. From framing the problem to scaling the solution — your team's complete playbook.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#how-to-use"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base font-bold transition-all duration-300 text-white bg-gradient-to-r from-purple-600 to-teal-500 shadow-md shadow-purple-600/15 hover:shadow-xl hover:shadow-purple-600/25 hover:-translate-y-0.5"
          >
            Get Started
            <ArrowDown size={18} className="group-hover:translate-y-0.5 transition-transform" />
          </a>
          <a
            href="#timeline"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base font-semibold transition-all duration-300 text-stone-700 bg-white border border-stone-200 hover:bg-stone-50 hover:border-stone-300 shadow-sm hover:shadow-md backdrop-blur-sm"
          >
            View Timeline
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 rounded-full border-2 border-stone-300 flex items-start justify-center p-1.5"
          >
            <motion.div
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-stone-400"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

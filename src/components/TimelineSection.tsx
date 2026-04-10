import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { projectPhases, processPhases } from "@/lib/data";

interface TimelineSectionProps {
  onPhaseClick?: (phase: string) => void;
}

const TimelineSection = ({ onPhaseClick }: TimelineSectionProps) => {
  const projectScrollRef = useRef<HTMLDivElement>(null);
  const processScrollRef = useRef<HTMLDivElement>(null);
  
  const [selectedPhase, setSelectedPhase] = useState<string | null>(null);

  const scroll = (ref: React.RefObject<HTMLDivElement>, dir: "left" | "right") => {
    if (ref.current) {
      const amount = 280;
      ref.current.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
    }
  };

  const handlePhaseClick = (phaseName: string) => {
    setSelectedPhase(phaseName);
    onPhaseClick?.(phaseName);
  };

  return (
    <section id="timeline" className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* A. PROJECT TIMELINE */}
        <div className="mb-24 relative">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-4">Primary Flow</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Project Timeline
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
              The critical path of enterprise project delivery—guiding cross-functional teams from ambiguity to scalable market impact.
            </p>
          </div>

          <button
            onClick={() => scroll(projectScrollRef, "left")}
            className="absolute left-0 top-[60%] -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors -ml-4"
          >
            <ChevronLeft size={20} className="text-gray-600" />
          </button>
          
          <button
            onClick={() => scroll(projectScrollRef, "right")}
            className="absolute right-0 top-[60%] -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors -mr-4"
          >
            <ChevronRight size={20} className="text-gray-600" />
          </button>

          <div
            ref={projectScrollRef}
            className="flex gap-4 overflow-x-auto px-8 py-4 snap-x"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {projectPhases.map((phase, i) => (
              <motion.button
                key={phase.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                onClick={() => handlePhaseClick(phase.name)}
                className={`flex-shrink-0 w-[240px] p-6 rounded-2xl cursor-pointer transition-all duration-300 text-left snap-start relative ${
                  selectedPhase === phase.name
                    ? "bg-white border-2 border-purple-500 shadow-xl scale-105 z-10"
                    : "bg-white border border-gray-200 hover:border-purple-300 hover:shadow-lg"
                }`}
              >
                <div className="absolute -top-3 left-6 bg-white px-2">
                  <span className="text-xs font-bold text-gray-400">STEP {i + 1}</span>
                </div>
                <div className="text-3xl mb-4 mt-2">{phase.emoji}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{phase.name}</h3>
                <p className="text-sm text-gray-600 font-medium">{phase.description}</p>
                {i < projectPhases.length - 1 && (
                  <div className="absolute right-[-1.25rem] top-1/2 -translate-y-1/2 text-gray-300 z-0 hidden md:block">
                    <ChevronRight size={24} />
                  </div>
                )}
              </motion.button>
            ))}
          </div>
        </div>

        {/* B. PROCESS TIMELINE */}
        <div className="relative pt-12 border-t border-dashed border-gray-300">
          <div className="mb-10 lg:flex items-end justify-between px-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                Process Timeline 
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-100 text-purple-700 uppercase tracking-wider">Parallel Layer</span>
              </h2>
              <p className="text-gray-500 mt-2 italic text-sm">
                * These processes happen continuously throughout the entire project lifecycle.
              </p>
            </div>
          </div>

          <div
            ref={processScrollRef}
            className="flex gap-4 overflow-x-auto px-8 pb-4 snap-x"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {processPhases.map((phase, i) => (
              <motion.button
                key={phase.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                onClick={() => handlePhaseClick(phase.name)}
                className={`flex-shrink-0 w-[240px] p-5 rounded-2xl cursor-pointer transition-all duration-300 text-left snap-start ${
                  selectedPhase === phase.name
                    ? "bg-[#faf5ff] border-2 border-purple-400 shadow-md"
                    : "bg-[#faf5ff]/60 border border-purple-100 hover:bg-[#faf5ff] hover:border-purple-300 hover:shadow-sm"
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-2xl">{phase.emoji}</div>
                  <h3 className="text-base font-bold text-gray-800 leading-tight">{phase.name}</h3>
                </div>
                <p className="text-sm text-gray-500 font-medium">{phase.description}</p>
              </motion.button>
            ))}
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default TimelineSection;

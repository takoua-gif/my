import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { systemFlows, tools, Tool } from "@/lib/data";

interface ConnectionsSectionProps {
  onToolClick?: (tool: Tool) => void;
}

const flowColors: Record<string, { badge: string; border: string; arrow: string; dot: string }> = {
  "Research Flow": { badge: "bg-blue-50 text-blue-700", border: "hover:border-blue-300", arrow: "border-blue-100 text-blue-600 bg-blue-50", dot: "bg-blue-400" },
  "Ideation Flow": { badge: "bg-purple-50 text-purple-700", border: "hover:border-purple-300", arrow: "border-purple-100 text-purple-600 bg-purple-50", dot: "bg-purple-400" },
  "Validation Flow": { badge: "bg-emerald-50 text-emerald-700", border: "hover:border-emerald-300", arrow: "border-emerald-100 text-emerald-600 bg-emerald-50", dot: "bg-emerald-400" },
  "Planning & Execution Flow": { badge: "bg-amber-50 text-amber-700", border: "hover:border-amber-300", arrow: "border-amber-100 text-amber-600 bg-amber-50", dot: "bg-amber-400" },
  "Team Flow": { badge: "bg-pink-50 text-pink-700", border: "hover:border-pink-300", arrow: "border-pink-100 text-pink-600 bg-pink-50", dot: "bg-pink-400" },
};

const FlowRow = ({ flow, onToolClick }: { flow: typeof systemFlows[0]; onToolClick?: (tool: Tool) => void }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const colors = flowColors[flow.title] || flowColors["Research Flow"];

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir === "left" ? -300 : 300, behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-8 last:mb-0"
    >
      <div className="flex items-center gap-3 mb-4">
        <span className={`w-2.5 h-2.5 rounded-full ${colors.dot}`} />
        <h3 className="text-lg font-bold text-stone-800">{flow.title}</h3>
      </div>

      <div className="relative group">
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white border border-stone-200 shadow-sm flex items-center justify-center hover:bg-stone-50 transition-all -ml-4 opacity-0 group-hover:opacity-100"
        >
          <ChevronLeft size={14} className="text-stone-500" />
        </button>
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white border border-stone-200 shadow-sm flex items-center justify-center hover:bg-stone-50 transition-all -mr-4 opacity-0 group-hover:opacity-100"
        >
          <ChevronRight size={14} className="text-stone-500" />
        </button>

        <div
          ref={scrollRef}
          className="flex items-center gap-0 overflow-x-auto px-2 py-3 scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {flow.nodes.map((node, i) => {
            const relation = i < flow.relations.length ? flow.relations[i] : null;
            return (
              <div key={node} className="flex items-center shrink-0">
                <motion.button
                  onClick={() => {
                    const toolData = tools.find(t => t.name === node);
                    if (toolData) onToolClick?.(toolData);
                  }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex flex-col items-center justify-center p-5 rounded-2xl bg-white border border-[#E8E5DF] min-w-[170px] text-center ${colors.border} hover:shadow-md transition-all duration-300 h-[85px]`}
                >
                  <p className="font-bold text-stone-800 text-[13px] leading-tight">{node}</p>
                  <p className="text-[10px] font-semibold text-stone-400 mt-1.5 uppercase tracking-wider">{flow.category}</p>
                </motion.button>

                {relation && (
                  <div className="flex items-center shrink-0 mx-1">
                    <div className="w-6 h-[1.5px] bg-stone-200" />
                    <span className={`text-[9px] font-bold px-2.5 py-1 rounded-full ${colors.arrow} uppercase tracking-wider whitespace-nowrap border`}>
                      {relation}
                    </span>
                    <ArrowRight size={12} className="text-stone-300 mx-1" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

const ConnectionsSection = ({ onToolClick }: ConnectionsSectionProps) => {
  return (
    <section id="connections" className="py-28 px-6 bg-[#FCFBF8]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-purple-50 text-purple-700 text-xs font-bold uppercase tracking-wider mb-5 border border-purple-100"
          >
            Systems Thinking
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-stone-900"
          >
            Tool Connections
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-stone-500 mt-4 max-w-xl mx-auto text-lg"
          >
            Map the systemic dependencies between strategic frameworks to ensure seamless transitions across complex project lifecycles.
          </motion.p>
        </div>

        <div className="flex flex-col">
          {systemFlows.map((flow) => (
            <FlowRow key={flow.title} flow={flow} onToolClick={onToolClick} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConnectionsSection;

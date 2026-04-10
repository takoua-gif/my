import { motion } from "framer-motion";
import { collections, tools, Tool } from "@/lib/data";
import { Rocket, Star, Users, ChevronRight } from "lucide-react";

interface CollectionsSectionProps {
  onToolClick?: (tool: Tool) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  "Start Here": <Rocket size={22} className="text-purple-600" />,
  "Most Used Tools": <Star size={22} className="text-amber-500" />,
  "Team Essentials": <Users size={22} className="text-teal-600" />,
};

const bgMap: Record<string, string> = {
  "Start Here": "bg-[#FAF8FC] border-purple-100",
  "Most Used Tools": "bg-[#FCF9F5] border-amber-100",
  "Team Essentials": "bg-[#F3FAF9] border-teal-100",
};

const dotMap: Record<string, string> = {
  "Start Here": "bg-purple-400",
  "Most Used Tools": "bg-amber-400",
  "Team Essentials": "bg-teal-400",
};

const CollectionsSection = ({ onToolClick }: CollectionsSectionProps) => {
  return (
    <section id="collections" className="py-28 px-6 bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-amber-50 text-amber-700 text-xs font-bold uppercase tracking-wider mb-5 border border-amber-100"
          >
            Quick Start
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-stone-900"
          >
            Featured Collections
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-stone-500 mt-4 max-w-xl mx-auto text-lg"
          >
            Curated tool bundles to help you get started quickly.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {collections.map((col, i) => (
            <motion.div
              key={col.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`${bgMap[col.name]} rounded-2xl p-7 flex flex-col h-full border transition-all duration-300 shadow-sm`}
            >
              <div className="mb-4">{iconMap[col.name]}</div>
              <h3 className="text-xl font-bold text-stone-800 mb-2">{col.name}</h3>
              <p className="text-sm text-stone-500 mb-6 flex-grow leading-relaxed">{col.description}</p>

              <div className="flex flex-col gap-2">
                {col.tools.map((toolName) => {
                  const toolData = tools.find(t => t.name === toolName);
                  return (
                    <button
                      key={toolName}
                      onClick={() => toolData && onToolClick?.(toolData)}
                      className="flex items-center justify-between bg-white px-4 py-3 rounded-xl border border-stone-100 hover:border-purple-200 hover:shadow-sm transition-all duration-300 group"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-2 h-2 rounded-full ${dotMap[col.name]} shrink-0`} />
                        <span className="text-sm font-semibold text-stone-700 text-left">{toolName}</span>
                      </div>
                      <ChevronRight size={14} className="text-stone-300 group-hover:text-purple-500 group-hover:translate-x-0.5 shrink-0 transition-all" />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionsSection;

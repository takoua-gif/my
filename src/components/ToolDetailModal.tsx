import { X } from "lucide-react";
import { Tool, phases } from "@/lib/data";
import { motion, AnimatePresence } from "framer-motion";

interface ToolDetailModalProps {
  tool: Tool | null;
  onClose: () => void;
  onPhaseClick?: (phase: string) => void;
}

const ToolDetailModal = ({ tool, onClose, onPhaseClick }: ToolDetailModalProps) => {
  if (!tool) return null;

  const phaseData = phases.find(p => p.name === tool.phase);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

        {/* Modal */}
        <motion.div
          role="dialog"
          className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto z-10 flex flex-col p-0"
          initial={{ opacity: 0, scale: 0.95, y: "50%", x: "-50%" }}
          animate={{ opacity: 1, scale: 1, y: "-50%", x: "-50%" }}
          exit={{ opacity: 0, scale: 0.95, y: "-50%", x: "-50%" }}
          transition={{ duration: 0.2 }}
          style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-black/5 transition-colors z-20 focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <X size={20} />
          </button>

          {/* Header Section */}
          <div className="bg-purple-50 p-6 sm:p-8 rounded-t-2xl">
            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="text-xs font-semibold px-2.5 py-1 text-purple-700 bg-purple-100 rounded">
                {tool.category}
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 text-teal-700 bg-teal-100 rounded">
                {tool.level}
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 text-gray-700 bg-gray-200 rounded">
                {tool.type}
              </span>
            </div>
            {/* Title */}
            <h2 className="text-3xl font-bold text-gray-900 mb-6">{tool.name}</h2>

            {/* Visual Example (Image) */}
            <div className="w-full h-48 sm:h-64 rounded-xl overflow-hidden bg-white border border-purple-100 shadow-sm relative group flex items-center justify-center">
              {tool.imageUrl ? (
                <img src={tool.imageUrl} alt={`${tool.name} Example`} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-purple-100 to-teal-50 flex flex-col items-center justify-center text-center p-6">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm mb-3">
                    <span className="text-xl">🖼️</span>
                  </div>
                  <p className="text-sm font-semibold text-purple-900">Example Template: {tool.name}</p>
                  <p className="text-xs text-purple-600/70 mt-1">Placeholder for visual use-case</p>
                </div>
              )}
            </div>
          </div>

          {/* Content Section */}
          <div className="p-6 sm:p-8 flex flex-col gap-8 bg-white">
            
            {/* What it is */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">What It Is</h3>
              <p className="text-gray-700 leading-relaxed">{tool.whatItIs}</p>
            </div>

            {/* When to use */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">When To Use It</h3>
              <ul className="space-y-3">
                {tool.whenToUse.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <span className="w-2.5 h-2.5 rounded-full bg-purple-500 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* How to use */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">How To Use It</h3>
              <ol className="space-y-4">
                {tool.howToUse.map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <span className="w-6 h-6 rounded-full bg-purple-500 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="pt-0.5 leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Where in timeline */}
            {phaseData && (
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">Where In Timeline</h3>
                <button
                  onClick={() => onPhaseClick?.(tool.phase)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100 transition-colors font-medium text-sm shadow-sm"
                >
                  {phaseData.emoji} {tool.phase}
                </button>
              </div>
            )}

            {/* Why it matters */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">Why It Matters</h3>
              <p className="text-gray-700 leading-relaxed">{tool.whyItMatters}</p>
            </div>

            {/* Tools & Platforms */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">Tools & Platforms</h3>
              <div className="flex flex-wrap gap-2">
                {tool.tools.map((t) => (
                  <span key={t} className="px-3 py-1.5 rounded-md bg-gray-50 text-gray-700 text-sm font-medium border border-gray-200 shadow-sm">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Pro Tips */}
            <div className="rounded-xl bg-purple-50 border border-purple-100 p-5 mt-2">
              <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-purple-700 mb-2">
                💡 Pro Tips
              </h3>
              <p className="text-purple-900/80 leading-relaxed text-sm">{tool.proTip}</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ToolDetailModal;

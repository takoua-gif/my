import { useState, useEffect, forwardRef, useImperativeHandle } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronDown, X } from "lucide-react";
import { tools, phases, categories, Tool } from "@/lib/data";
import ToolDetailModal from "./ToolDetailModal";

const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"];
const types = ["All Types", "Framework", "Method", "Technique", "Activity", "Template"];
const allPhases = ["All Phases", ...phases.map((p) => `${p.emoji} ${p.name}`)];
const allCategories = ["All Categories", ...categories.map((c) => c.name)];

const levelColor = (level: string) => {
  switch (level) {
    case "Beginner": return "text-emerald-600";
    case "Intermediate": return "text-amber-600";
    case "Advanced": return "text-rose-600";
    default: return "text-muted-foreground";
  }
};

const categoryColor = (cat: string) => {
  if (cat.includes("Research")) return "text-purple-600";
  if (cat.includes("Ideation")) return "text-blue-600";
  if (cat.includes("Validation")) return "text-emerald-600";
  if (cat.includes("Planning")) return "text-orange-600";
  if (cat.includes("Team")) return "text-pink-600";
  if (cat.includes("Analytics")) return "text-indigo-600";
  return "text-primary";
};

export interface ToolsSectionHandle {
  setPhaseFilter: (phase: string) => void;
  setCategoryFilter: (category: string) => void;
}

const ToolsSection = forwardRef<ToolsSectionHandle>((_, ref) => {
  const [selectedPhase, setSelectedPhase] = useState("All Phases");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedLevel, setSelectedLevel] = useState("All Levels");
  const [selectedType, setSelectedType] = useState("All Types");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);

  useImperativeHandle(ref, () => ({
    setPhaseFilter: (phase: string) => {
      const phaseEntry = phases.find(p => p.name === phase);
      if (phaseEntry) {
        setSelectedPhase(`${phaseEntry.emoji} ${phaseEntry.name}`);
      }
      setSelectedCategory("All Categories");
      setSelectedLevel("All Levels");
      setSelectedType("All Types");
      setSearchQuery("");
    },
    setCategoryFilter: (category: string) => {
      setSelectedCategory(category);
      setSelectedPhase("All Phases");
      setSelectedLevel("All Levels");
      setSelectedType("All Types");
      setSearchQuery("");
    },
  }));

  const clearAll = () => {
    setSelectedPhase("All Phases");
    setSelectedCategory("All Categories");
    setSelectedLevel("All Levels");
    setSelectedType("All Types");
    setSearchQuery("");
  };

  const hasActiveFilters = selectedPhase !== "All Phases" || selectedCategory !== "All Categories" || selectedLevel !== "All Levels" || selectedType !== "All Types" || searchQuery !== "";

  const filtered = tools.filter((t) => {
    const phaseName = selectedPhase === "All Phases" ? null : selectedPhase.replace(/^[^\s]+\s/, "");
    if (phaseName && t.phase !== phaseName) return false;
    if (selectedCategory !== "All Categories" && t.category !== selectedCategory) return false;
    if (selectedLevel !== "All Levels" && t.level !== selectedLevel) return false;
    if (selectedType !== "All Types" && t.type !== selectedType) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!t.name.toLowerCase().includes(q) && !t.description.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const handlePhaseClickInModal = (phase: string) => {
    setSelectedTool(null);
    const phaseEntry = phases.find(p => p.name === phase);
    if (phaseEntry) {
      setSelectedPhase(`${phaseEntry.emoji} ${phaseEntry.name}`);
      setSelectedCategory("All Categories");
      setSelectedLevel("All Levels");
      setSelectedType("All Types");
    }
  };

  return (
    <>
      <section id="tools" className="py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="section-badge mb-4">Strategic Repository</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 text-foreground">Framework Directory</h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg">
              Search, filter, and deploy tactical frameworks to accelerate your initiative.
            </p>
          </div>

          {/* Search & Filters Card */}
          <div className="bg-card border border-border rounded-2xl p-6 mb-8 shadow-sm">
            {/* Search */}
            <div className="relative mb-4">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <input
                type="text"
                placeholder="Search tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
              />
            </div>

            {/* Filter dropdowns */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <FilterSelect label={selectedPhase} options={allPhases} onSelect={setSelectedPhase} />
              <FilterSelect label={selectedCategory} options={allCategories} onSelect={setSelectedCategory} />
              <FilterSelect label={selectedLevel} options={levels} onSelect={setSelectedLevel} />
              <FilterSelect label={selectedType} options={types} onSelect={setSelectedType} />
            </div>

            {/* Results count & clear */}
            <div className="flex items-center gap-3 mt-4 text-sm">
              <span className="text-muted-foreground">{filtered.length} tool{filtered.length !== 1 ? "s" : ""} found</span>
              {hasActiveFilters && (
                <button onClick={clearAll} className="inline-flex items-center gap-1 text-primary hover:text-primary/80 font-medium transition-colors">
                  <X size={14} /> Clear all
                </button>
              )}
            </div>
          </div>

          {/* Tools grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <AnimatePresence mode="popLayout">
              {filtered.map((tool) => (
                <motion.button
                  key={tool.name}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setSelectedTool(tool)}
                  className="tool-card text-left"
                >
                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    <span className={`text-xs font-semibold ${categoryColor(tool.category)}`}>
                      {tool.category}
                    </span>
                    <span className={`text-xs font-semibold ${levelColor(tool.level)}`}>
                      {tool.level}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-foreground mb-2">{tool.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{tool.description}</p>
                  <div className="flex items-center gap-1 text-xs text-primary font-medium mt-auto">
                    <span>{tool.phase}</span>
                    <ChevronDown size={12} className="-rotate-90" />
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground mt-12">No tools match your filters.</p>
          )}
        </div>
      </section>

      <ToolDetailModal
        tool={selectedTool}
        onClose={() => setSelectedTool(null)}
        onPhaseClick={handlePhaseClickInModal}
      />
    </>
  );
});

ToolsSection.displayName = "ToolsSection";

const FilterSelect = ({
  label,
  options,
  onSelect,
}: {
  label: string;
  options: string[];
  onSelect: (val: string) => void;
}) => {
  const [open, setOpen] = useState(false);
  const isActive = label !== options[0];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-all border ${
          isActive
            ? "border-primary bg-primary/5 text-primary"
            : "border-border bg-background text-muted-foreground hover:border-primary/30"
        }`}
      >
        <span className="truncate">{label}</span>
        <ChevronDown size={16} className={`shrink-0 ml-2 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute top-full mt-2 left-0 right-0 z-50 bg-card border border-border rounded-xl shadow-lg py-2 max-h-64 overflow-y-auto">
            {options.map((opt) => (
              <button
                key={opt}
                onClick={() => { onSelect(opt); setOpen(false); }}
                className={`block w-full text-left px-4 py-2 text-sm transition-colors hover:bg-muted ${
                  opt === label ? "text-primary font-semibold" : "text-foreground"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ToolsSection;

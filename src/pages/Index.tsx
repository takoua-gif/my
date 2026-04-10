import { useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import OnboardingSection from "@/components/OnboardingSection";
import TimelineSection from "@/components/TimelineSection";
import ToolsSection, { ToolsSectionHandle } from "@/components/ToolsSection";
import CollectionsSection from "@/components/CollectionsSection";
import ConnectionsSection from "@/components/ConnectionsSection";
import ScenarioSection from "@/components/ScenarioSection";
import Footer from "@/components/Footer";
import ToolDetailModal from "@/components/ToolDetailModal";
import { Tool } from "@/lib/data";

const Index = () => {
  const toolsRef = useRef<ToolsSectionHandle>(null);
  const [collectionTool, setCollectionTool] = useState<Tool | null>(null);

  const handlePhaseClick = (phase: string) => {
    toolsRef.current?.setPhaseFilter(phase);
    document.getElementById("tools")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCategoryClick = (category: string) => {
    toolsRef.current?.setCategoryFilter(category);
  };

  const handleNavClick = (label: string) => {
    if (label === "Timeline") return;
    
    if (label === "Discover Tools") {
      handleCategoryClick("All Categories");
      return;
    }
    
    const categoryMap: Record<string, string> = {
      "Planning": "Planning Tools",
      "Team": "Team & Collaboration",
      "Analytics": "Analytics & Insights"
    };
    
    if (categoryMap[label]) {
      handleCategoryClick(categoryMap[label]);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar onNavClick={handleNavClick} />
      <HeroSection />
      <OnboardingSection />
      <TimelineSection onPhaseClick={handlePhaseClick} />
      <ToolsSection ref={toolsRef} />
      <CollectionsSection onToolClick={setCollectionTool} />
      <ConnectionsSection onToolClick={setCollectionTool} />
      <ScenarioSection />
      <Footer />

      <ToolDetailModal
        tool={collectionTool}
        onClose={() => setCollectionTool(null)}
        onPhaseClick={(phase) => {
          setCollectionTool(null);
          handlePhaseClick(phase);
        }}
      />
    </div>
  );
};

export default Index;

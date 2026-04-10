import { motion } from "framer-motion";
import { categories } from "@/lib/data";
import { ArrowRight } from "lucide-react";

interface CategoriesSectionProps {
  onCategoryClick?: (category: string) => void;
}

const categoryImages: Record<string, string> = {
  "Research Tools": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop",
  "Ideation Tools": "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&h=400&fit=crop",
  "Validation Tools": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
  "Planning Tools": "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=600&h=400&fit=crop",
  "Team & Collaboration": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop",
  "Analytics & Insights": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
};

const CategoriesSection = ({ onCategoryClick }: CategoriesSectionProps) => {
  return (
    <section id="categories" className="py-24 px-6 bg-muted/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="section-badge mb-4">Browse by Category</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-foreground">
            Tool Categories
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg">
            Explore tools organized by their primary purpose. Find exactly what you need for your current challenge.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group rounded-2xl overflow-hidden bg-card border border-border hover:shadow-lg transition-all duration-300"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={categoryImages[cat.name]}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className={`w-3 h-3 rounded-full ${cat.dot} mb-3`} />
                <h3 className="text-xl font-bold text-foreground mb-2">{cat.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{cat.description}</p>
                <button
                  onClick={() => {
                    onCategoryClick?.(cat.name);
                    document.getElementById("tools")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors group/btn"
                >
                  Explore <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;

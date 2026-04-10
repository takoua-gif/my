const Footer = () => {
  return (
    <footer className="bg-[#2C2A27] text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              {/* Note: since background is dark charcoal, we still need brightness-0 invert so it's a white logo */}
              <img src="/logo.png" alt="HypAct Logo" className="h-16 w-auto object-contain brightness-0 invert opacity-90" />
              <span className="font-heading text-lg font-extrabold tracking-wide uppercase">
                <span className="text-purple-400">Hyp</span>
                <span className="text-teal-400">Act</span>
                <span className="text-stone-400 font-medium ml-1">ToolBox</span>
              </span>
            </div>
            <p className="text-stone-300 text-sm leading-relaxed max-w-md">
              Your complete playbook for navigating any client project — from the first briefing to scaling the solution. Built for teams who build great things.
            </p>
          </div>

          {/* Navigate */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-stone-400 mb-5">Navigate</h4>
            <ul className="space-y-3">
              {[
                { label: "How to Use", href: "#how-to-use" },
                { label: "Project Timeline", href: "#timeline" },
                { label: "Tool Library", href: "#tools" },
                { label: "Tool Connections", href: "#connections" },
                { label: "Scenario Walkthrough", href: "#scenario" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-stone-300 hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-stone-400 mb-5">About This Project</h4>
            <p className="text-sm text-stone-300 leading-relaxed mb-4">
              HypAct ToolBox is a strategic project management resource designed to help teams navigate the full lifecycle of modern projects with proven tools, frameworks, and methods.
            </p>
            <p className="text-sm text-stone-400">
              Every tool includes what it is, when to use it, how to apply it step-by-step, why it matters, and expert tips.
            </p>
          </div>
        </div>

        <div className="border-t border-stone-700/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone-400">
            © {new Date().getFullYear()} HypAct ToolBox — A team project for strategic project management.
          </p>
          <div className="flex items-center gap-2 text-xs text-stone-400">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
            32+ tools across 11 phases
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, PlusCircle, CheckCircle2, Circle, AlertTriangle, FileUp, Send, Loader2 } from "lucide-react";
import { useMentorState, AIPhaseStatus } from "@/hooks/useMentorState";

const MENTOR_PHASES: AIPhaseStatus[] = [
  "Direction & Framing",
  "Research & Discovery",
  "Ideation",
  "Validation & Testing",
  "Execution",
  "Analytics",
  "Scaling",
];

const Mentor = () => {
  const { projects, activeProjectId, setActiveProject, createProject, addMessage, updatePhase, addFile } = useMentorState();
  const [isCreating, setIsCreating] = useState(false);
  const [newProject, setNewProject] = useState({ name: "", clientCompany: "", industry: "", projectType: "" });
  const [chatInput, setChatInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Derive active project - if none selected but projects exist, default to the most recently updated one
  let activeProject = projects.find((p) => p.id === activeProjectId);
  if (!activeProject && projects.length > 0) {
    activeProject = [...projects].sort((a, b) => b.lastUpdated - a.lastUpdated)[0];
  }

  // Force creation mode if absolutely no projects exist
  const showCreateForm = isCreating || !activeProject;

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.name) return;
    const id = createProject(newProject);
    setIsCreating(false);
    
    // Auto-generate initialization message
    setTimeout(() => {
      addMessage(id, {
        role: "assistant",
        content: "",
        parsedJSON: {
          phase_status: `Project initialized for ${newProject.clientCompany}. Awaiting initial client brief or context document.`,
          action_plan: [
            { task: "Upload client brief or context document in the right panel", rationale: "To establish a baseline understanding of the explicit and implicit problem space." }
          ]
        }
      });
    }, 500);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !activeProject) return;
    
    // In Phase 2: We would read PDF/DOCX here. 
    // For now, we simulate extraction and pushing to state.
    addFile(activeProject.id, { name: file.name, type: file.type });
    addMessage(activeProject.id, {
      role: "user",
      content: `Uploaded file: ${file.name}. Please extract insights and recommend next steps.`
    });
    
    setIsProcessing(true);
    // Simulate AI response
    setTimeout(() => {
      addMessage(activeProject.id, {
        role: "assistant",
        content: "",
        parsedJSON: {
          insight_summary: `Initial pass of ${file.name} indicates systemic UI friction mapped to legacy tech debt, though stakeholder alignment appears weak based on differing requirements.`,
          gaps: ["No direct quantitative telemetry on user drop-off flows.", "Missing executive sponsor mandate in the brief."],
          action_plan: [
            { task: "Construct a Risk Matrix mapping current stakeholder misalignment", rationale: "To prevent scope creep down the line." },
            { task: "Schedule preliminary user interviews", rationale: "To gather empirical behavioral data." }
          ],
          recommended_tools: [
            { name: "Risk Matrix", source: "HypAct", why_it_fits: "Due to missing executive mandate and diverse requirements.", how_to_use: "Map likelihood vs impact for stakeholder misalignment." },
            { name: "MECE Issue Tree", source: "External", why_it_fits: "To structure the root causes of the UI friction cleanly.", how_to_use: "Start with the core problem: 'User retention dropped by 15%'. Branch into UX vs Technical vs Content." }
          ],
          next_phase_ready: false
        }
      });
      setIsProcessing(false);
    }, 2000);
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || !activeProject) return;
    addMessage(activeProject.id, { role: "user", content: chatInput });
    setChatInput("");
    setIsProcessing(true);
    
    // Simulate AI response interpreting the query
    setTimeout(() => {
      addMessage(activeProject.id, {
        role: "assistant",
        content: "",
        parsedJSON: {
          insight_summary: "The client’s context remains partially opaque. To formulate a robust recommendation, we must decouple symptoms from root causes.",
          action_plan: [
            { task: "Execute a Root Cause Analysis (5 Whys)", rationale: "To bypass superficial symptoms and identify the structural failure point." }
          ]
        }
      });
      setIsProcessing(false);
    }, 1200);
  };

  if (showCreateForm || !activeProject) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-stone-200 shadow-xl">
          <Link to="/" className="inline-flex items-center text-sm font-semibold text-stone-500 hover:text-stone-900 mb-6 transition-colors">
            <ArrowLeft size={16} className="mr-2" /> Back to Dashboard
          </Link>
          <div className="mb-8">
            <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-[#4285F4] to-emerald-500 mb-2">My Mentor</h1>
            <p className="text-stone-500 font-medium tracking-tight">Initialize a new consulting engagement workspace.</p>
          </div>
          
          <form onSubmit={handleCreateProject} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">Project Name</label>
              <input required value={newProject.name} onChange={e => setNewProject({...newProject, name: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all font-medium" placeholder="E.g. Mobile App Redesign" />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">Client Company</label>
              <input required value={newProject.clientCompany} onChange={e => setNewProject({...newProject, clientCompany: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all font-medium" placeholder="E.g. Acme Corp" />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">Industry</label>
              <input value={newProject.industry} onChange={e => setNewProject({...newProject, industry: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all font-medium" placeholder="E.g. FinTech" />
            </div>
            <button type="submit" className="w-full py-3.5 mt-2 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-xl shadow-lg transition-colors flex justify-center items-center gap-2">
              <PlusCircle size={20} /> Initialize Workspace
            </button>
          </form>
          {projects.length > 0 && (
             <div className="mt-6 text-center">
               <button type="button" onClick={() => setIsCreating(false)} className="text-sm font-semibold text-stone-500 hover:text-stone-800">Cancel & return to existing projects</button>
             </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-[#FCFBF8]">
      {/* Top Bar */}
      <header className="h-16 border-b border-stone-200 bg-white flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex flex-col">
            <h1 className="font-black text-xl tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-emerald-500 leading-none">HYPACT</h1>
            <span className="text-[0.45rem] font-extrabold uppercase tracking-[0.2em] text-stone-500 mt-0.5">Mentor Workspace</span>
          </Link>
          
          <div className="h-6 w-px bg-stone-200" />
          
          <select 
            value={activeProject.id} 
            onChange={(e) => {
              if (e.target.value === 'new') setIsCreating(true);
              else setActiveProject(e.target.value);
            }}
            className="bg-stone-100 border border-stone-200 text-stone-800 text-sm font-bold rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
          >
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.clientCompany} - {p.name}</option>
            ))}
            <option value="new">+ Create New Project...</option>
          </select>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel: Dashboard */}
        <aside className="w-72 border-r border-stone-200 bg-white flex flex-col overflow-y-auto shrink-0">
          <div className="p-6 border-b border-stone-100">
            <h2 className="text-xl font-black text-stone-900 leading-tight mb-1">{activeProject.name}</h2>
            <p className="text-sm font-semibold text-stone-500 mb-4">{activeProject.clientCompany} • {activeProject.industry}</p>
            
            <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-xl">
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-1 block">Current Phase</span>
              <p className="font-bold text-blue-900 text-sm">{activeProject.currentPhase}</p>
            </div>
          </div>
          
          <div className="p-6">
             <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-4">Project Roadmap</h3>
             <div className="space-y-4">
               {MENTOR_PHASES.map((phase, idx) => {
                 const isCurrent = activeProject.currentPhase === phase;
                 const isPast = MENTOR_PHASES.indexOf(activeProject.currentPhase) > idx;
                 
                 return (
                   <div key={phase} className="flex flex-col">
                     <div className="flex items-center gap-3">
                       {isPast ? <CheckCircle2 size={20} className="text-emerald-500 shrink-0" /> : 
                        isCurrent ? <Circle size={20} className="text-blue-500 fill-blue-50 shrink-0" /> : 
                        <Circle size={20} className="text-stone-300 shrink-0" />}
                       <span className={`text-sm font-bold ${isPast || isCurrent ? 'text-stone-800' : 'text-stone-400'}`}>
                         {idx + 1}. {phase}
                       </span>
                     </div>
                     {isCurrent && (
                       <div className="ml-[9px] mt-2 mb-2 pl-6 border-l-2 border-blue-200">
                         {/* We can show next_phase_ready status here based on last AI message */}
                         <div className="text-xs font-semibold text-stone-500 py-1 px-2 bg-stone-100 rounded-md inline-block">Gate Status: Pending Review</div>
                       </div>
                     )}
                   </div>
                 );
               })}
             </div>
          </div>
        </aside>

        {/* Center Panel: AI Console */}
        <main className="flex-1 flex flex-col bg-[#FCFBF8] relative">
          <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
            {activeProject.history.length === 0 && (
              <div className="text-center py-20">
                <p className="text-stone-400 font-medium">Initializing mentor protocols...</p>
              </div>
            )}
            {activeProject.history.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role === 'user' ? (
                  <div className="bg-stone-900 text-white px-5 py-3.5 rounded-2xl max-w-[80%] rounded-tr-sm shadow-md">
                    <p className="text-sm font-medium">{msg.content}</p>
                  </div>
                ) : (
                  <div className="w-full max-w-3xl space-y-4">
                    {msg.parsedJSON ? (
                      <>
                        {/* Render JSON into components */}
                        {msg.parsedJSON.phase_status && (
                           <div className="bg-white border border-stone-200 p-4 rounded-xl shadow-sm">
                             <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1 block">Phase Status</span>
                             <p className="font-semibold text-stone-800 text-sm">{msg.parsedJSON.phase_status}</p>
                           </div>
                        )}
                        {msg.parsedJSON.insight_summary && (
                           <div className="bg-purple-50 border border-purple-100 p-5 rounded-2xl shadow-sm">
                             <div className="flex items-start gap-2 mb-2">
                               <div className="w-2 h-2 rounded-full bg-purple-500 mt-1.5" />
                               <span className="text-xs font-bold uppercase tracking-wider text-purple-700">Strategic Insight</span>
                             </div>
                             <p className="font-medium text-stone-800 text-sm leading-relaxed">{msg.parsedJSON.insight_summary}</p>
                           </div>
                        )}
                        {msg.parsedJSON.gaps && msg.parsedJSON.gaps.length > 0 && (
                           <div className="bg-rose-50/50 border border-rose-100 p-4 rounded-xl">
                             <span className="text-xs font-bold uppercase tracking-widest text-rose-500 mb-2 flex items-center gap-1.5"><AlertTriangle size={14} /> Gaps Identified</span>
                             <ul className="list-disc list-inside space-y-1">
                               {msg.parsedJSON.gaps.map((gap, j) => <li key={j} className="text-sm font-medium text-rose-900/80">{gap}</li>)}
                             </ul>
                           </div>
                        )}
                        {msg.parsedJSON.action_plan && msg.parsedJSON.action_plan.length > 0 && (
                           <div className="bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
                             <div className="bg-stone-50 border-b border-stone-200 px-4 py-2.5">
                               <span className="text-[10px] font-bold uppercase tracking-widest text-stone-500">Proposed Action Plan</span>
                             </div>
                             <div className="divide-y divide-stone-100">
                               {msg.parsedJSON.action_plan.map((item, j) => (
                                 <div key={j} className="p-4 flex gap-3">
                                   <div className="w-4 h-4 rounded border border-stone-300 mt-0.5 shrink-0" />
                                   <div>
                                     <p className="text-sm font-bold text-stone-800">{item.task}</p>
                                     <p className="text-xs text-stone-500 font-medium mt-1">R: {item.rationale}</p>
                                   </div>
                                 </div>
                               ))}
                             </div>
                           </div>
                        )}
                        {msg.content && !msg.parsedJSON?.insight_summary && !msg.parsedJSON?.action_plan && !msg.parsedJSON?.gaps && !msg.parsedJSON?.phase_status && (
                           <div className="bg-white border border-stone-200 px-5 py-3.5 rounded-2xl shadow-sm inline-block">
                              <p className="text-sm font-medium text-stone-700">{msg.content}</p>
                           </div>
                        )}
                      </>
                    ) : (
                      <div className="bg-white border border-stone-200 px-5 py-3.5 rounded-2xl max-w-[80%] rounded-tl-sm shadow-sm">
                        <p className="text-sm font-medium text-stone-700">{msg.content}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
            {isProcessing && (
              <div className="flex justify-start">
                 <div className="bg-white border border-stone-200 p-4 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-3">
                    <Loader2 size={16} className="text-stone-400 animate-spin" />
                    <span className="text-xs font-bold uppercase tracking-widest text-stone-400">Synthesizing...</span>
                 </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-t border-stone-200 shrink-0">
             <form onSubmit={handleChatSubmit} className="max-w-4xl mx-auto relative">
                <input 
                  value={chatInput} 
                  onChange={e => setChatInput(e.target.value)} 
                  placeholder="Ask a question, request framework guidance, or clarify scope..." 
                  className="w-full pl-5 pr-14 py-4 rounded-xl bg-[#FCFBF8] border border-stone-200 focus:outline-none focus:border-purple-300 focus:ring-4 focus:ring-purple-500/10 transition-all font-medium text-sm text-stone-800"
                  disabled={isProcessing}
                />
                <button type="submit" disabled={isProcessing || !chatInput.trim()} className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 rounded-lg bg-stone-900 disabled:bg-stone-300 hover:bg-stone-800 text-white transition-colors">
                  <Send size={16} />
                </button>
             </form>
          </div>
        </main>

        {/* Right Panel: Tools & Files */}
        <aside className="w-80 border-l border-stone-200 bg-stone-50 flex flex-col overflow-y-auto shrink-0">
           <div className="p-6">
             <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-4">Workspace Drive</h3>
             
             <div onClick={() => fileInputRef.current?.click()} className="group border-2 border-dashed border-stone-300 hover:border-purple-400 bg-stone-100 hover:bg-purple-50 transition-colors rounded-2xl p-6 text-center cursor-pointer flex flex-col items-center justify-center mb-6">
                <FileUp size={24} className="text-stone-400 group-hover:text-purple-500 mb-2 transition-colors" />
                <span className="text-sm font-bold text-stone-600 group-hover:text-purple-700">Drop files here</span>
                <span className="text-[10px] uppercase font-bold text-stone-400 mt-1">PDF, DOCX, PPTX</span>
                <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept=".pdf,.doc,.docx,.ppt,.pptx" />
             </div>

             {activeProject.files.length > 0 && (
               <div className="mb-8 space-y-2">
                 <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-3">Target Inputs</h4>
                 {activeProject.files.map((file, i) => (
                   <div key={i} className="flex items-center gap-3 bg-white p-3 rounded-xl border border-stone-200 shadow-sm">
                      <div className="w-8 h-8 rounded-lg bg-stone-100 flex items-center justify-center shrink-0">
                         <span className="text-[10px] font-bold text-stone-500">FILE</span>
                      </div>
                      <p className="text-xs font-bold text-stone-700 truncate">{file.name}</p>
                   </div>
                 ))}
               </div>
             )}

             <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-4 mt-8 border-t border-stone-200 pt-6">Recommended Frameworks</h3>
             
             <div className="space-y-3">
               {/* Extract recommended tools from latest AI message */}
               {(() => {
                 const latestMsgWithTools = [...activeProject.history].reverse().find(msg => msg.parsedJSON?.recommended_tools?.length);
                 if (!latestMsgWithTools?.parsedJSON?.recommended_tools) return <p className="text-xs font-medium text-stone-400 italic">No exact framework recommended yet. Upload a brief to begin synthesis.</p>;
                 
                 return latestMsgWithTools.parsedJSON.recommended_tools.map((tool, i) => (
                   <div key={i} className="bg-white border border-stone-200 rounded-xl p-4 shadow-sm group hover:border-purple-200 transition-colors cursor-pointer">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-bold text-stone-800">{tool.name}</h4>
                        <span className="text-[9px] font-black uppercase tracking-widest text-purple-500 bg-purple-50 px-2 py-0.5 rounded-full">{tool.source}</span>
                      </div>
                      <p className="text-[11px] font-medium text-stone-500 leading-tight mb-2"><strong>Why:</strong> {tool.why_it_fits}</p>
                   </div>
                 ));
               })()}
             </div>

           </div>
        </aside>
      </div>
    </div>
  );
};

export default Mentor;

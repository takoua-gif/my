import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type AIPhaseStatus = "Direction & Framing" | "Research & Discovery" | "Ideation" | "Validation & Testing" | "Execution" | "Analytics" | "Scaling";

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string; // Used for raw text or fallback
  parsedJSON?: MentorResponseJSON;
}

export interface MentorResponseJSON {
  phase_status?: string;
  hypothesis_status?: Array<{ hypothesis: string; status: string }>;
  insight_summary?: string;
  gaps?: string[];
  action_plan?: Array<{ task: string; rationale: string; completed?: boolean }>;
  recommended_tools?: Array<{ name: string; source: string; why_it_fits: string; how_to_use: string }>;
  risk_flags?: Array<{ risk: string; severity: "High" | "Medium" | "Low"; mitigation: string }>;
  next_phase_ready?: boolean;
}

export interface MentorProject {
  id: string;
  name: string;
  clientCompany: string;
  industry: string;
  projectType: string;
  currentPhase: AIPhaseStatus;
  history: ChatMessage[];
  files: Array<{ name: string; type: string }>;
  lastUpdated: number;
}

export interface MentorStore {
  projects: MentorProject[];
  activeProjectId: string | null;
  setActiveProject: (id: string) => void;
  createProject: (project: Omit<MentorProject, 'id' | 'history' | 'files' | 'lastUpdated' | 'currentPhase'>) => string;
  addMessage: (projectId: string, message: Omit<ChatMessage, 'id'>) => void;
  updatePhase: (projectId: string, phase: AIPhaseStatus) => void;
  addFile: (projectId: string, file: { name: string; type: string }) => void;
}

export const useMentorState = create<MentorStore>()(
  persist(
    (set, get) => ({
      projects: [],
      activeProjectId: null,

      setActiveProject: (id) => set({ activeProjectId: id }),

      createProject: (projectData) => {
        const id = crypto.randomUUID();
        const newProject: MentorProject = {
          ...projectData,
          id,
          currentPhase: "Direction & Framing",
          history: [],
          files: [],
          lastUpdated: Date.now(),
        };
        set((state) => ({
          projects: [...state.projects, newProject],
          activeProjectId: id,
        }));
        return id;
      },

      addMessage: (projectId, message) => {
        set((state) => ({
          projects: state.projects.map((p) => {
            if (p.id === projectId) {
              return {
                ...p,
                lastUpdated: Date.now(),
                history: [...p.history, { ...message, id: crypto.randomUUID() }],
              };
            }
            return p;
          }),
        }));
      },

      updatePhase: (projectId, phase) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId ? { ...p, currentPhase: phase, lastUpdated: Date.now() } : p
          ),
        }));
      },

      addFile: (projectId, file) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId ? { ...p, files: [...p.files, file], lastUpdated: Date.now() } : p
          ),
        }));
      },
    }),
    {
      name: 'veridion-mentor-storage',
    }
  )
);

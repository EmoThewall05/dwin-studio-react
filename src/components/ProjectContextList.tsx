import React, { useState } from "react";
import { ProjectContext } from "../types";
import { Plus, Trash2, Folder, Check, X } from "lucide-react";

interface ProjectContextListProps {
  projects: ProjectContext[];
  onAddProject: (name: string, desc: string) => void;
  onDeleteProject: (id: string) => void;
}

export const ProjectContextList: React.FC<ProjectContextListProps> = ({
  projects,
  onAddProject,
  onDeleteProject,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !desc) return;
    onAddProject(name, desc);
    setName("");
    setDesc("");
    setShowAddForm(false);
  };

  const [isMinimized, setIsMinimized] = useState(typeof window !== "undefined" ? window.innerWidth <= 768 : false);

  return (
    <div id="project-contexts-container" className="futuristic-dwin-card p-4 h-full flex flex-col justify-between">
      
      <div>
        {/* Header with Edit Action */}
        <div className="flex justify-between items-center mb-3 border-b border-slate-900 pb-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="p-1 bg-blue-500/10 rounded border border-blue-500/20 text-[#00e5ff] flex items-center justify-center">
              <span className="text-xs leading-none">🦋</span>
            </span>
            <span className="text-[11px] font-mono tracking-widest text-[#00e5ff] font-bold uppercase leading-none truncate">
              DWIN PROJECT CONTEXT
            </span>
          </div>
          
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="text-[9px] font-mono font-medium tracking-wide bg-slate-905 bg-slate-900 hover:bg-slate-800 text-blue-400 px-1.5 py-0.5 border border-slate-800 rounded select-none cursor-pointer"
            >
              {isEditing ? "DONE" : "EDIT"}
            </button>
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="text-[9px] font-mono font-medium tracking-wide bg-slate-905 bg-slate-900 hover:bg-slate-800 text-zinc-400 px-1.5 py-0.5 border border-slate-800 rounded select-none cursor-pointer"
            >
              {isMinimized ? "EXPAND" : "MINIMIZE"}
            </button>
          </div>
        </div>

        {!isMinimized ? (
          /* List of Contexts */
          <div id="project-context-entries" className="space-y-2 max-h-[175px] overflow-y-auto pr-1 scrollbar">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="group flex justify-between items-center p-2 rounded-lg border border-slate-900 bg-slate-950/40 hover:bg-slate-900/40 hover:border-slate-800/80 transition-all duration-200"
              >
                <div className="flex-1 min-w-0">
                  <span className="text-[7.5px] font-mono text-zinc-550 text-zinc-500 uppercase tracking-widest leading-none block mb-0.5">
                    CORE CONTEXT
                  </span>
                  <h4 className="text-[11px] font-mono font-bold text-white tracking-wide truncate">
                    {proj.name}
                  </h4>
                  <p className="text-[9.5px] font-sans text-zinc-400/80 tracking-wide mt-0.5 whitespace-pre-wrap leading-tight">
                    {proj.desc}
                  </p>
                </div>

                {isEditing && (
                  <button
                    onClick={() => onDeleteProject(proj.id)}
                    className="p-1 text-zinc-550 text-zinc-550 text-zinc-500 hover:text-red-400 rounded transition duration-150 ml-1.5"
                    title="Remove context item"
                  >
                    <Trash2 size={11} />
                  </button>
                )}
              </div>
            ))}

            {projects.length === 0 && (
              <div className="text-center py-4 text-xs font-mono text-zinc-650">
                No active project contexts loaded.
              </div>
            )}
          </div>
        ) : (
          <div 
            className="py-1 text-center text-[10px] text-zinc-500 font-mono tracking-widest cursor-pointer hover:text-white transition duration-150 uppercase bg-slate-950/20 border border-slate-900/40 rounded-lg"
            onClick={() => setIsMinimized(false)}
          >
            CONTEXTS MINIMIZED // {projects.length} CORE SYSTEM CONTEXT FRAMES ACTIVE.
          </div>
        )}
      </div>

      {!isMinimized && (
        /* Add New Context triggers */
        <div className="mt-3 pt-2.5 border-t border-slate-900 shrink-0">
          {!showAddForm ? (
            <button
              id="add-context-trigger"
              onClick={() => setShowAddForm(true)}
              className="w-full flex items-center justify-center gap-1 text-[9px] font-mono uppercase tracking-wider text-blue-400 hover:text-blue-300 py-1.5 border border-dashed border-slate-800 rounded-lg bg-slate-950/20 hover:bg-slate-900/30 cursor-pointer transition-all duration-150"
            >
              <Plus size={10} />
              + Add Context
            </button>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-1.5 bg-[#090a16] border border-slate-800 p-2 rounded-lg">
              <input
                type="text"
                placeholder="PROJECT / SERVICE NAME"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-900 rounded px-2 py-1 text-[10px] text-white placeholder-zinc-550 focus:outline-[#00E5FF] font-mono lg:text-[10px]"
              />
              <textarea
                placeholder="Context guidelines..."
                required
                rows={1}
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="w-full bg-slate-950 border border-slate-900 rounded px-2 py-1 text-[10px] text-white placeholder-zinc-550 focus:outline-[#00E5FF] font-mono resize-none"
              />
              
              <div className="flex gap-1 justify-end">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-500 text-white text-[9px] font-mono py-1 px-2.5 rounded cursor-pointer font-medium uppercase transition"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="bg-slate-905 bg-slate-900 text-zinc-400 text-[9px] font-mono py-1 px-2 rounded hover:bg-slate-800 transition"
                >
                  X
                </button>
              </div>
            </form>
          )}
        </div>
      )}

    </div>
  );
};

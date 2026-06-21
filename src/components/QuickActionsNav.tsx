import React, { useState } from "react";
import { ProjectContext } from "../types";
import { 
  Sparkles, Shield, Cpu, Database, Network, Key, Mail, Trash2, 
  MessageSquare, FileCode, FileSearch, Search, Mic, Keyboard, 
  ChevronDown, ChevronRight, Activity, Radio
} from "lucide-react";

interface QuickActionsNavProps {
  projects: ProjectContext[];
  activeView: string;
  setActiveView: (view: string) => void;
  onSelectProject: (name: string) => void;
  onClearChat: () => void;
  onPrefillPrompt: (prompt: string) => void;
  voiceActive: boolean;
  onToggleVoice: () => void;
  glowTheme?: "green" | "orange" | "violet" | "mix";
  onGlowThemeChange?: (theme: "green" | "orange" | "violet" | "mix") => void;
}

export const QuickActionsNav: React.FC<QuickActionsNavProps> = ({
  projects,
  activeView,
  setActiveView,
  onSelectProject,
  onClearChat,
  onPrefillPrompt,
  voiceActive,
  onToggleVoice,
  glowTheme = "mix",
  onGlowThemeChange,
}) => {
  const [projectOpen, setProjectOpen] = useState(typeof window !== "undefined" ? window.innerWidth > 768 : false);
  const [statusOpen, setStatusOpen] = useState(typeof window !== "undefined" ? window.innerWidth > 768 : false);
  const [actionsOpen, setActionsOpen] = useState(typeof window !== "undefined" ? window.innerWidth > 768 : true);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [glowOpen, setGlowOpen] = useState(true);

  // Custom presets for clicking quick action buttons
  const handleActionClick = (action: string) => {
    setActiveView("chat");
    switch (action) {
      case "code-assist":
        onPrefillPrompt("Refactor the following code to implement dynamic caching and optimized error bounds: \n\n```typescript\nfunction processData(input: any) {\n  return JSON.parse(input);\n}\n```");
        break;
      case "file-analyzer":
        onPrefillPrompt("Analyze state schema validation profiles from this source file for possible edge-case vulnerabilities and recommend mitigations.");
        break;
      case "web-search":
        onPrefillPrompt("Web Search: Find the official developer release dates and breaking updates for the Gemini 3.1 Pro model.");
        break;
      case "new-chat":
      default:
        onPrefillPrompt("");
        break;
    }
  };

  return (
    <div id="quick-actions-sidebar" className="space-y-4">
      
      {/* 1. PROJECTS DROPDOWN/SELECT BOX */}
      <div className="rounded-2xl border border-blue-500/10 bg-slate-950/80 p-1 shadow-2xl hover:border-violet-500/20 transition duration-300">
        <button
          onClick={() => setProjectOpen(!projectOpen)}
          className="w-full flex justify-between items-center px-4 py-2.5 text-left rounded-xl select-none cursor-pointer hover:bg-slate-900/20 transition"
        >
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-violet-500 rounded-full shadow shadow-violet-500/80" />
            <span className="text-[11px] font-mono tracking-widest text-[#a855f7] font-bold uppercase">
              PROJECTS
            </span>
          </div>
          <ChevronDown
            size={13}
            className={`text-zinc-500 transition-transform ${projectOpen ? "" : "-rotate-90"}`}
          />
        </button>

        {projectOpen && (
          <div className="space-y-2 mt-1 px-1.5 pb-1.5 pt-1.5 border-t border-slate-900/40">
            {/* EMOWALL AI 2.0 with nested subcomponents following mock style */}
            <div className="p-2 bg-[#1a1a1c]/70 rounded-xl border border-emerald-500/10 hover:border-emerald-500/25 transition duration-150">
              <div onClick={() => onSelectProject("EMOWALL AI 2.0")} className="flex justify-between items-center cursor-pointer select-none">
                <span className="text-[10px] font-bold text-emerald-400 tracking-wider uppercase">EMOWALL AI 2.0</span>
                <span className="w-1.5 h-1.5 bg-emerald-550 bg-emerald-500 rounded-full animate-pulse shadow shadow-emerald-400" />
              </div>
              <div className="grid grid-cols-3 gap-1.5 mt-2 text-center text-[7.5px] font-mono select-none">
                <div className="bg-emerald-500/5 p-1 px-1.5 rounded-lg border border-emerald-500/15">
                  <div className="text-emerald-355 text-emerald-300 font-bold truncate">EMORIES</div>
                  <div className="text-emerald-400 font-bold tracking-widest text-[6px] mt-0.5 uppercase">GREEN</div>
                </div>
                <div className="bg-orange-500/5 p-1 px-1.5 rounded-lg border border-orange-500/15">
                  <div className="text-orange-355 text-orange-400 font-bold truncate">THEWALL</div>
                  <div className="text-orange-400 font-bold tracking-widest text-[6px] mt-0.5 uppercase">ORANGE</div>
                </div>
                <div className="bg-violet-500/5 p-1 px-1.5 rounded-lg border border-violet-500/15">
                  <div className="text-violet-355 text-violet-400 font-bold truncate">EMO PRO</div>
                  <div className="text-violet-400 font-bold tracking-widest text-[6px] mt-0.5 uppercase">VIOLET</div>
                </div>
              </div>
            </div>

            {/* DDOTT TV */}
            <div 
              onClick={() => onSelectProject("DDOTT TV")}
              className="p-2 bg-[#1a1a1c]/70 hover:bg-[#202022]/70 rounded-xl border border-orange-500/10 hover:border-orange-500/25 transition duration-150 cursor-pointer flex justify-between items-center"
            >
              <div className="flex flex-col select-none">
                <span className="text-[10px] font-bold text-orange-400 tracking-widest uppercase mb-0.5">DDOTT TV</span>
                <span className="text-[7px] font-mono text-zinc-500 uppercase leading-none">STREAMING & HUB</span>
              </div>
              <span className="text-[7.5px] font-mono text-orange-400 bg-orange-500/10 border border-orange-500/20 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
                ORANGE
              </span>
            </div>

            {/* THEWALL Smart Wallet */}
            <div 
              onClick={() => onSelectProject("THEWALL")}
              className="p-2 bg-[#1a1a1c]/70 hover:bg-[#202022]/70 rounded-xl border border-violet-500/10 hover:border-violet-500/25 transition duration-150 cursor-pointer flex justify-between items-center"
            >
              <div className="flex flex-col select-none">
                <span className="text-[10px] font-bold text-violet-400 tracking-widest uppercase mb-0.5">THEWALL</span>
                <span className="text-[7px] font-mono text-zinc-500 uppercase leading-none">Sovereign Wallet</span>
              </div>
              <span className="text-[7.5px] font-mono text-violet-400 bg-violet-500/10 border border-violet-500/20 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
                VIOLET
              </span>
            </div>

            {/* EMOBIES */}
            <div 
              onClick={() => onSelectProject("EMOBIES")}
              className="p-2 bg-[#1a1a1c]/70 hover:bg-[#202022]/70 rounded-xl border border-blue-500/10 hover:border-blue-500/20 transition duration-150 cursor-pointer flex justify-between items-center"
            >
              <span className="text-[10px] font-bold text-white tracking-widest uppercase">EMOBIES</span>
              <span className="text-[7.5px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1 py-0.5 rounded font-bold uppercase tracking-wider">
                ACTIVE
              </span>
            </div>

            {/* GENERAL CONTEXT */}
            <div 
              onClick={() => onSelectProject("General Context")}
              className="p-1 px-2 hover:bg-slate-900/30 rounded-lg text-left transition text-zinc-500 hover:text-white cursor-pointer flex justify-between items-center text-[9px] font-mono"
            >
              <span className="font-bold">GENERAL CONTEXT</span>
              <span className="text-[7px] text-zinc-500 uppercase">SYS DEFAULT</span>
            </div>
          </div>
        )}
      </div>

      {/* 2. SYSTEM STATUS */}
      <div className="rounded-2xl border border-blue-500/10 bg-slate-950/80 p-1 shadow-2xl hover:border-emerald-500/15 transition duration-300">
        <button
          onClick={() => setStatusOpen(!statusOpen)}
          className="w-full flex justify-between items-center px-4 py-2.5 text-left rounded-xl select-none cursor-pointer hover:bg-slate-900/20 transition"
        >
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow shadow-emerald-400" />
            <span className="text-[11px] font-mono tracking-widest text-[#10b981] font-bold uppercase">
              SYSTEM STATUS
            </span>
          </div>
          <ChevronDown
            size={13}
            className={`text-zinc-500 transition-transform ${statusOpen ? "" : "-rotate-90"}`}
          />
        </button>

        {statusOpen && (
          <div className="mt-1 space-y-2.5 p-2 px-4.5 text-[10px] font-mono border-t border-slate-900/55 pt-3">
            <div className="flex items-center justify-between text-zinc-400">
              <span className="flex items-center gap-1.5">
                <Cpu size={12} className="text-emerald-400" />
                AI ENGINES
              </span>
              <span className="flex items-center gap-1 text-emerald-400 font-bold">
                ONLINE <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-emerald-400/55 shadow" />
              </span>
            </div>

            <div className="flex items-center justify-between text-zinc-400">
              <span className="flex items-center gap-1.5">
                <Network size={12} className="text-emerald-400" />
                MCP SERVICES
              </span>
              <span className="flex items-center gap-1 text-emerald-400 font-bold">
                ONLINE <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              </span>
            </div>

            <div className="flex items-center justify-between text-zinc-400">
              <span className="flex items-center gap-1.5">
                <Database size={12} className="text-emerald-400" />
                DATABASE
              </span>
              <span className="flex items-center gap-1 text-emerald-400 font-bold">
                ONLINE <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              </span>
            </div>

            <div className="flex items-center justify-between text-zinc-400">
              <span className="flex items-center gap-1.5">
                <Activity size={12} className="text-emerald-400" />
                PROXY GATEWAY
              </span>
              <span className="flex items-center gap-1 text-emerald-400 font-bold">
                ONLINE <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              </span>
            </div>

            <div className="flex items-center justify-between text-zinc-400">
              <span className="flex items-center gap-1.5">
                <Shield size={12} className="text-emerald-400" />
                BACKUP VAULT
              </span>
              <span className="flex items-center gap-1 text-emerald-400 border border-emerald-500/20 px-1 rounded bg-emerald-500/5 text-[9px] font-bold">
                SAFE <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
              </span>
            </div>
          </div>
        )}
      </div>

      {/* 3. QUICK ACTIONS */}
      <div className="rounded-2xl border border-blue-500/10 bg-slate-950/80 p-1 shadow-2xl hover:border-orange-500/15 transition duration-300">
        <button
          onClick={() => setActionsOpen(!actionsOpen)}
          className="w-full flex justify-between items-center px-4 py-2.5 text-left rounded-xl select-none cursor-pointer hover:bg-slate-900/20 transition"
        >
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full shadow shadow-orange-500" />
            <span className="text-[11px] font-mono tracking-widest text-orange-400 font-bold uppercase">
              QUICK ACTIONS
            </span>
          </div>
          <ChevronDown
            size={13}
            className={`text-zinc-500 transition-transform ${actionsOpen ? "" : "-rotate-90"}`}
          />
        </button>

        {actionsOpen && (
          <div className="mt-1.5 space-y-1 px-1.5 pb-1.5 text-xs border-t border-slate-900/55 pt-3">
            {/* New Chat active / blue background */}
            <button
              onClick={() => handleActionClick("new-chat")}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition duration-200 cursor-pointer ${
                activeView === "chat" 
                  ? "bg-blue-600/20 border border-blue-500/30 text-[#00e5ff] font-bold" 
                  : "text-zinc-400 hover:bg-slate-900/40 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-2">
                <MessageSquare size={13} className="text-blue-400" />
                NEW CHAT
              </span>
              <ChevronRight size={12} className="opacity-65" />
            </button>

            <button
              onClick={() => handleActionClick("code-assist")}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-zinc-450 text-zinc-400 hover:bg-slate-900/40 hover:text-white transition duration-150 cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <FileCode size={13} className="text-blue-400" />
                CODE ASSIST
              </span>
              <ChevronRight size={12} className="opacity-0 group-hover:opacity-100" />
            </button>

            <button
              onClick={() => handleActionClick("file-analyzer")}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-zinc-450 text-zinc-400 hover:bg-slate-900/40 hover:text-white transition duration-150 cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <FileSearch size={13} className="text-blue-500" />
                FILE ANALYZER
              </span>
            </button>

            <button
              onClick={() => handleActionClick("web-search")}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-zinc-450 text-zinc-400 hover:bg-slate-900/40 hover:text-white transition duration-150 cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Search size={13} className="text-blue-400" />
                WEB SEARCH
              </span>
            </button>

            {/* Voice Mode */}
            <button
              onClick={onToggleVoice}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition duration-150 cursor-pointer ${
                voiceActive 
                  ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 animate-pulse" 
                  : "text-zinc-400 hover:bg-slate-900/40 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-2">
                <Mic size={13} className={voiceActive ? "text-emerald-400" : "text-zinc-550 text-zinc-500"} />
                VOICE MODE
              </span>
              {voiceActive && (
                <span className="text-[8px] font-mono tracking-widest text-emerald-550 text-emerald-500 uppercase font-bold">
                  LIVE
                </span>
              )}
            </button>
          </div>
        )}
      </div>

      {/* 4. AMBIENT GLOW SYSTEM */}
      <div className="rounded-2xl border border-blue-500/10 bg-slate-950/80 p-1 shadow-2xl hover:border-violet-500/15 transition duration-300">
        <button
          onClick={() => setGlowOpen(!glowOpen)}
          className="w-full flex justify-between items-center px-4 py-2.5 text-left rounded-xl select-none cursor-pointer hover:bg-slate-900/20 transition"
        >
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-violet-500 rounded-full shadow shadow-violet-500/80" />
            <span className="text-[11px] font-mono tracking-widest text-violet-400 font-bold uppercase">
              AMBIENT GLOW SYSTEM
            </span>
          </div>
          <ChevronDown
            size={13}
            className={`text-zinc-500 transition-transform ${glowOpen ? "" : "-rotate-90"}`}
          />
        </button>

        {glowOpen && (
          <div className="mt-1 space-y-2 p-2 px-1.5 border-t border-slate-900/55 pt-2.5">
            <p className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest leading-normal mb-1">
              Select Core Ambient Background Lighting Theme:
            </p>
            <div className="grid grid-cols-2 gap-1.5 font-mono text-[9px]">
              
              <button
                onClick={() => onGlowThemeChange?.("green")}
                className={`flex items-center gap-1.5 justify-center py-2 px-1 rounded-lg border transition duration-150 cursor-pointer font-bold ${
                  glowTheme === "green"
                    ? "bg-emerald-500/20 border-emerald-500/45 text-emerald-400"
                    : "bg-[#1a1a1c]/40 border-slate-900 text-zinc-400 hover:text-white hover:bg-slate-900/30"
                }`}
              >
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                GREEN CORE
              </button>

              <button
                onClick={() => onGlowThemeChange?.("orange")}
                className={`flex items-center gap-1.5 justify-center py-2 px-1 rounded-lg border transition duration-150 cursor-pointer font-bold ${
                  glowTheme === "orange"
                    ? "bg-orange-500/20 border-orange-500/45 text-orange-400"
                    : "bg-[#1a1a1c]/40 border-slate-900 text-zinc-400 hover:text-white hover:bg-slate-900/30"
                }`}
              >
                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                ORANGE CORE
              </button>

              <button
                onClick={() => onGlowThemeChange?.("violet")}
                className={`flex items-center gap-1.5 justify-center py-2 px-1 rounded-lg border transition duration-150 cursor-pointer font-bold ${
                  glowTheme === "violet"
                    ? "bg-violet-500/20 border-violet-500/45 text-violet-400"
                    : "bg-[#1a1a1c]/40 border-slate-900 text-zinc-400 hover:text-white hover:bg-slate-900/30"
                }`}
              >
                <span className="w-1.5 h-1.5 bg-violet-500 rounded-full" />
                VIOLET CORE
              </button>

              <button
                onClick={() => onGlowThemeChange?.("mix")}
                className={`flex items-center gap-1.5 justify-center py-2 px-1 rounded-lg border transition duration-150 cursor-pointer font-bold ${
                  glowTheme === "mix"
                    ? "bg-blue-600/20 border-blue-500/40 text-[#00e5ff]"
                    : "bg-[#1a1a1c]/40 border-slate-900 text-zinc-400 hover:text-white hover:bg-slate-900/30"
                }`}
              >
                <span className="w-1.5 h-1.5 bg-sky-400 rounded-full " />
                MULTI GLOW
              </button>

            </div>
          </div>
        )}
      </div>

      {/* 5. SHORTCUTS */}
      <div className="rounded-2xl border border-blue-500/10 bg-slate-950/80 p-1 shadow-2xl hover:border-blue-500/20 transition duration-300">
        <button
          onClick={() => setShortcutsOpen(!shortcutsOpen)}
          className="w-full flex justify-between items-center px-4 py-2.5 text-left rounded-xl select-none cursor-pointer"
        >
          <span className="text-[11px] font-mono tracking-widest text-zinc-400 font-bold uppercase">
            SHORTCUTS
          </span>
          <ChevronDown
            size={13}
            className={`text-zinc-500 transition-transform ${shortcutsOpen ? "" : "-rotate-90"}`}
          />
        </button>

        {shortcutsOpen && (
          <div className="mt-1 space-y-2 p-1 px-1.5 border-t border-slate-900/55 pt-2 select-none">
            {/* 6 Beautiful stylized shortcuts cards following mockup layout */}
            <div className="grid grid-cols-1 gap-1.5">
              
              <div className="p-2 rounded-xl border border-slate-900 bg-slate-950/40 hover:bg-[#1a1a1c]/40 transition duration-150">
                <div className="flex justify-between items-center text-white leading-none">
                  <span className="font-bold text-[10px] tracking-wider text-blue-400 uppercase">EMOWALL AI 2.0</span>
                  <span className="text-[7px] font-mono bg-blue-500/10 text-blue-400 px-1 py-0.5 rounded select-none font-bold uppercase">SECURE</span>
                </div>
                <div className="text-[9px] text-zinc-400 font-sans mt-0.5 leading-none">AI Safety & Protection Hub</div>
                <div className="flex justify-between items-center mt-1.5 pt-1 border-t border-slate-900 text-[6.5px] font-mono text-zinc-500 tracking-wider">
                  <span>BILINGUAL MALAYALAM</span>
                  <span className="text-emerald-400 font-bold">VERIFIED</span>
                </div>
              </div>

              <div className="p-2 rounded-xl border border-slate-900 bg-slate-950/40 hover:bg-[#1a1a1c]/40 transition duration-150">
                <div className="flex justify-between items-center text-white leading-none">
                  <span className="font-bold text-[10px] tracking-wider text-purple-400 uppercase">MOBILE-FIRST</span>
                  <span className="text-[7px] font-mono bg-purple-500/10 text-purple-400 px-1 py-0.5 rounded select-none font-bold">ACODE</span>
                </div>
                <div className="text-[9px] text-zinc-400 font-sans mt-0.5 leading-none">Develop Context Anywhere</div>
              </div>

              <div className="p-2 rounded-xl border border-slate-900 bg-slate-950/40 hover:bg-[#1a1a1c]/40 transition duration-150">
                <div className="flex justify-between items-center text-white leading-none">
                  <span className="font-bold text-[10px] tracking-wider text-[#00e5ff] uppercase">MALAYALAM SUPPORT</span>
                  <span className="text-[7px] font-mono bg-emerald-500/10 text-emerald-400 px-1 py-0.5 rounded font-bold uppercase">BILINGUAL</span>
                </div>
                <div className="text-[9px] text-zinc-400 font-sans mt-0.5 leading-none">Malayalam / English Synthesizers</div>
              </div>

              <div className="p-2 rounded-xl border border-slate-900 bg-slate-950/40 hover:bg-[#1a1a1c]/40 transition duration-150">
                <div className="flex justify-between items-center text-white leading-none">
                  <span className="font-bold text-[10px] tracking-wider text-emerald-400 uppercase font-bold">EMOBIES</span>
                  <span className="text-[7px] text-zinc-500 font-mono">TERMUX</span>
                </div>
                <div className="text-[9px] text-zinc-400 font-sans mt-0.5 leading-none">Mobile repair logs & car chats</div>
              </div>

              <div className="p-2 rounded-xl border border-slate-900 bg-slate-950/40 hover:bg-[#1a1a1c]/40 transition duration-150">
                <div className="flex justify-between items-center text-[#00e5ff] leading-none">
                  <span className="font-bold text-[10px] tracking-wider uppercase">AI GUARDIAN</span>
                  <span className="text-[7px] font-mono bg-teal-500/10 text-teal-400 px-1 py-0.5 rounded font-bold">6 CHAINS</span>
                </div>
                <div className="text-[9px] text-zinc-400 font-sans mt-0.5 leading-none">Web3 Ready 6 Chains Integrated</div>
              </div>

              <div className="p-2 rounded-xl border border-slate-900 bg-slate-950/40 hover:bg-[#1a1a1c]/40 transition duration-150">
                <div className="flex justify-between items-center text-white leading-none">
                  <span className="font-bold text-[10px] tracking-wider text-pink-400 uppercase">EMOWELL AI</span>
                  <span className="text-[6.5px] text-zinc-500 uppercase font-mono">Mobile Dev</span>
                </div>
                <div className="text-[9px] text-zinc-400 font-sans mt-0.5 leading-none">Local Termux context engine</div>
              </div>

            </div>

            {/* Default Keys Shortcuts */}
            <div className="pt-2 border-t border-slate-900/60 mt-2.5 space-y-1 text-[8.5px] text-zinc-500 font-mono">
              <div className="flex justify-between items-center py-0.5">
                <span>Ctrl + K</span>
                <span className="text-zinc-350">Sovereign Vault</span>
              </div>
              <div className="flex justify-between items-center py-0.5">
                <span>Ctrl + G</span>
                <span className="text-zinc-350">Gmail + Drive Sync</span>
              </div>
              <button 
                onClick={onClearChat} 
                className="w-full flex justify-between items-center py-0.5 text-left text-zinc-500 hover:text-red-400 transition cursor-pointer"
              >
                <span>Ctrl + L</span>
                <span className="text-zinc-350 hover:text-red-400 uppercase">Clear Chat ✖</span>
              </button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

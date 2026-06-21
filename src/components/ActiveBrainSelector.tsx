import React, { useState, useEffect } from "react";
import { Brain, Sparkles, Check, Zap, Server, ChevronRight, Cpu, Compass, Cloud, Database, Activity } from "lucide-react";

interface ActiveBrainSelectorProps {
  activeEngine: string;
  onSelectEngine: (name: string) => void;
  highThinking: boolean;
  onToggleThinking: () => void;
}

export const ActiveBrainSelector: React.FC<ActiveBrainSelectorProps> = ({
  activeEngine,
  onSelectEngine,
  highThinking,
  onToggleThinking,
}) => {
  
  // Custom styled AI engine cards matching the cyberpunk design
  const engines = [
    {
      name: "GEMINI Ultra 1.5",
      id: "gemini",
      subText: "Google AI Studio",
      accent: "from-blue-600/10 to-indigo-600/5",
      glow: "text-blue-400 group-hover:text-blue-300",
      activeBorder: "border-blue-500/40 shadow-blue-500/10",
      badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    },
    {
      name: "ANTHROPIC Claude 3.5",
      id: "anthropic",
      subText: "Claude 3.5 Sonnet",
      accent: "from-amber-600/10 to-orange-600/5",
      glow: "text-amber-400 group-hover:text-amber-300",
      activeBorder: "border-amber-500/40 shadow-amber-500/10",
      badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    },
    {
      name: "OPENAI GPT-4o",
      id: "openai",
      subText: "GPT-4o Omniverse",
      accent: "from-emerald-600/10 to-teal-600/5",
      glow: "text-emerald-400 group-hover:text-emerald-300",
      activeBorder: "border-emerald-500/40 shadow-emerald-500/10",
      badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    },
    {
      name: "GROK xAI Grok 3",
      id: "grok",
      subText: "Real-time X Corp",
      accent: "from-slate-700/10 to-slate-800/10",
      glow: "text-slate-300 group-hover:text-white",
      activeBorder: "border-slate-400/40 shadow-slate-400/10",
      badgeColor: "bg-slate-500/10 text-slate-300 border-slate-500/20",
    },
    {
      name: "PERPLEXITY Sonar",
      id: "perplexity",
      subText: "Pro Web Search",
      accent: "from-cyan-600/10 to-teal-600/5",
      glow: "text-cyan-400 group-hover:text-cyan-300",
      activeBorder: "border-cyan-400/40 shadow-cyan-400/10",
      badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    },
    {
      name: "CLOUDFLARE Llama 3.1",
      id: "cloudflare-llama",
      subText: "Edge Inferencing",
      accent: "from-orange-600/10 to-amber-600/5",
      glow: "text-orange-400 group-hover:text-orange-300",
      activeBorder: "border-orange-500/40 shadow-orange-500/10",
      badgeColor: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    },
    {
      name: "DEEPSEEK R1",
      id: "deepseek",
      subText: "Deep Reasoning",
      accent: "from-purple-600/10 to-fuchsia-600/5",
      glow: "text-purple-400 group-hover:text-purple-300",
      activeBorder: "border-purple-500/40 shadow-purple-500/10",
      badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    },
  ];

  const getEngineLogo = (id: string, isActive: boolean) => {
    switch (id) {
      case "gemini":
        return <Sparkles size={14} className={isActive ? "text-blue-400 animate-pulse" : "text-zinc-550 text-zinc-600"} />;
      case "anthropic":
        return <span className={`text-[10px] font-bold select-none tracking-tighter ${isActive ? "text-amber-500" : "text-zinc-600"}`}>A\</span>;
      case "openai":
        return <Cpu size={14} className={isActive ? "text-emerald-400" : "text-zinc-600"} />;
      case "grok":
        return <span className={`text-[10px] font-mono font-bold select-none ${isActive ? "text-white" : "text-zinc-600"}`}>/</span>;
      case "perplexity":
        return <Compass size={14} className={isActive ? "text-cyan-400" : "text-zinc-600"} />;
      case "cloudflare-llama":
        return <Cloud size={14} className={isActive ? "text-orange-400" : "text-zinc-600"} />;
      case "deepseek":
        return <Database size={14} className={isActive ? "text-purple-400 animate-bounce-slow" : "text-zinc-600"} />;
      default:
        return <Zap size={14} className={isActive ? "text-blue-405 text-blue-400" : "text-zinc-600"} />;
    }
  };

  const [throughput, setThroughput] = useState(184.2);
  const [recursionDepth, setRecursionDepth] = useState(42);
  const [pulseBars, setPulseBars] = useState<number[]>([40, 60, 45, 80, 50, 75, 90, 35, 60, 70, 50, 85, 40, 60, 80, 45, 55, 65]);

  useEffect(() => {
    if (!highThinking) return;

    const interval = setInterval(() => {
      setThroughput(parseFloat((180 + Math.random() * 15).toFixed(1)));
      setRecursionDepth(Math.floor(35 + Math.random() * 25));
      setPulseBars(Array.from({ length: 18 }, () => Math.floor(20 + Math.random() * 80)));
    }, 450);

    return () => clearInterval(interval);
  }, [highThinking]);

  const [isMinimized, setIsMinimized] = useState(false);

  return (
    <div id="ai-engines-container" className="futuristic-dwin-card p-4 overflow-hidden">
      
      {/* Visual Header */}
      <div className="flex justify-between items-center mb-3.5 border-b border-slate-900 pb-2.5">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="p-1 bg-blue-500/10 rounded-md border border-blue-500/20 text-[#00e5ff] flex items-center justify-center">
            <span className="text-xs leading-none">🦋</span>
          </span>
          <span className="text-[11px] font-mono tracking-widest text-[#00e5ff] font-bold uppercase leading-none truncate">
            DWIN SEVEN BRAINS COMPUTE CORE
          </span>
        </div>
        
        <div className="flex items-center gap-2 shrink-0">
          {/* Toggle option for 'High Thinking' mode */}
          <button 
            id="high-thinking-toggle"
            onClick={onToggleThinking}
            className={`group flex items-center gap-1 px-2 py-0.5 rounded-full border text-[9px] font-mono font-medium tracking-wide transition-all cursor-pointer ${
              highThinking 
                ? "bg-blue-600/15 border-blue-500/35 text-[#00e5ff] shadow-sm shadow-blue-500/10" 
                : "bg-slate-900 border-slate-800 text-zinc-400 hover:text-white"
            }`}
          >
            <Sparkles size={9} className={highThinking ? "animate-spin text-[#00e5ff]" : ""} />
            <span>{highThinking ? "MAX" : "STANDARD"}</span>
          </button>

          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="px-2 py-1 bg-slate-905 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-blue-500/30 text-[9px] font-mono text-zinc-400 tracking-wider rounded cursor-pointer select-none transition-all duration-150"
            title={isMinimized ? "Expand Compute Core" : "Minimize Compute Core"}
          >
            {isMinimized ? "EXPAND" : "MINIMIZE"}
          </button>
        </div>
      </div>

      {!isMinimized ? (
        <>
          {/* Thinking Telemetry Throughput Visualizer */}
          {highThinking && (
            <div className="mb-3.5 p-3 rounded-xl border border-blue-500/20 bg-slate-950/90 flex flex-col md:flex-row items-center justify-between gap-4 text-white relative overflow-hidden select-none">
              {/* Subtle ambient scan waves */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-[#00e5ff]/5 to-transparent pointer-events-none" />
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-[#00e5ff]/30 to-transparent animate-pulse" />
              
              <div className="flex items-center gap-3 w-full md:w-auto truncate">
                <div className="flex items-center justify-center p-2 rounded-lg bg-blue-500/10 text-[#00e5ff] border border-blue-500/20 animate-pulse shrink-0">
                  <Activity size={14} className="text-[#00e5ff]" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono tracking-widest text-[#00e5ff] font-bold uppercase flex items-center gap-1.5">
                    REASONING COMPUTE DEEP-THINKING ACTIVE
                    <span className="inline-block w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 mt-1 text-[9px] font-mono text-zinc-400 truncate">
                    <span>COMPUTE BANDWIDTH: <span className="text-[#00e5ff] font-bold">{throughput} GFLOPS/s</span></span>
                    <span className="text-zinc-700 font-bold">•</span>
                    <span>COGNITIVE DEPTH: <span className="text-blue-400 font-bold">{recursionDepth}-LEVEL</span></span>
                    <span className="text-zinc-700 font-bold">•</span>
                    <span>LOAD STATUS: <span className="text-emerald-400 font-bold">100% SECURE MAX</span></span>
                  </div>
                </div>
              </div>

              {/* Dynamic Telemetry Throughput Bar Visualization */}
              <div className="flex items-end gap-1 h-8 pr-1 justify-end w-full md:w-auto min-w-[150px] shrink-0">
                {pulseBars.map((height, i) => (
                  <span
                    key={i}
                    style={{ height: `${height}%` }}
                    className="w-1.5 rounded-t-sm transition-all duration-300 bg-gradient-to-t from-blue-600/40 via-cyan-400/80 to-[#00e5ff] opacity-90 shadow-[0_0_6px_rgba(0,229,255,0.3)] hover:opacity-100"
                  />
                ))}
              </div>
            </div>
          )}

          {/* Grid of Brain Cards */}
          <div id="ai-brains-grid" className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2 relative z-10">
          {engines.map((eng) => {
            const isActive = activeEngine.toLowerCase().includes(eng.id) || activeEngine === eng.name;
            
            return (
              <button
                key={eng.id}
                onClick={() => onSelectEngine(eng.name)}
                className={`group flex flex-col justify-between items-center text-center p-1.5 py-2.5 rounded-lg border transition-all duration-300 cursor-pointer relative overflow-hidden min-h-[68px] ${
                  isActive 
                    ? `${eng.activeBorder} bg-[#0b0c1b]/95 border-blue-500/35 shadow-blue-500/10` 
                    : "border-slate-905 border-slate-900 bg-slate-950/40 hover:border-slate-800 hover:bg-slate-900/40"
                }`}
              >
                
                {/* Highlight background element */}
                {isActive && (
                  <span className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500 to-[#00e5ff]" />
                )}

                <div className="flex flex-col items-center w-full my-auto">
                  {/* Micro branding icon or glow */}
                  <div className={`p-1 rounded-full mb-0.5 transition-colors scale-90 ${
                    isActive ? "bg-slate-900/60" : "bg-transparent"
                  }`}>
                    {getEngineLogo(eng.id, isActive)}
                  </div>

                  <span className="text-[9px] font-mono font-bold text-white tracking-tight break-words text-center uppercase leading-none">
                    {eng.name.split(" ")[0]}
                  </span>
                  
                  <span className="text-[7px] font-mono text-zinc-500 text-center uppercase tracking-wide mt-0.5 leading-none">
                    {eng.name.split(" ").slice(1).join(" ")}
                  </span>
                </div>

                {isActive && (
                  <span className="absolute bottom-1 right-1 p-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 scale-75 origin-bottom-right">
                    <Check size={5} strokeWidth={4} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
        </>
      ) : (
        <div 
          className="py-1 text-center text-[10px] text-zinc-500 font-mono tracking-widest cursor-pointer hover:text-white transition duration-150 uppercase bg-slate-950/20 border border-slate-900/40 rounded-lg"
          onClick={() => setIsMinimized(false)}
        >
          COMPUTE CORE MINIMIZED // SEVEN COGNITIVE NEURAL INSTANCES ACTIVE. CLICK TO RESTORE.
        </div>
      )}
    </div>
  );
};

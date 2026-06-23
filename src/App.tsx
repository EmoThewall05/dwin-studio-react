import { useState, useEffect } from "react";
import { ApiKey, ProjectContext, ChatMessage, AppState } from "./types";
import { SovereignVault } from "./components/SovereignVault";
import { motion, AnimatePresence } from "motion/react";
import { ActiveBrainSelector } from "./components/ActiveBrainSelector";
import { ProjectContextList } from "./components/ProjectContextList";
import { QuickActionsNav } from "./components/QuickActionsNav";
import { ChatConsole } from "./components/ChatConsole";
import { SovereignLoginGate } from "./components/SovereignLoginGate";
import { 
  ShieldAlert, ShieldCheck, Cpu, Database, Activity, RefreshCw, 
  Terminal, Server, BarChart3, Radio, Sliders, Zap, Globe, Gauge, 
  Check, Play, Save, Trash, User, MapPin, Sparkles, BookOpen
} from "lucide-react";

export default function App() {
  const [state, setState] = useState<AppState | null>(null);
  const [activeTab, setActiveTab] = useState<string>("COMMAND CENTER");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [chatLoading, setChatLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  // Custom Login Credentials
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [gitpatInput, setGitpatInput] = useState<string>("ghp_sovereignDwinStudio40PremiumTkn");
  const [emoKeyInput, setEmoKeyInput] = useState<string>("emo_guardian_AI_safety_active_2026");

  // States for dynamic feedback
  const [voiceActive, setVoiceActive] = useState<boolean>(false);
  const [prefillPrompt, setPrefillPrompt] = useState<string>("");
  const [latencyVal, setLatencyVal] = useState<number>(18); // Dynamic latency (ms) simulator matching mockup
  const [uptimeVal, setUptimeVal] = useState<number>(99.99); // Dynamic uptime selector

  // Weather / Places list: "weather top area code plus dynamic places selector"
  const PLACES_WEATHER = [
    { city: "Dubai", country: "UAE", temp: "44.0°C", condition: "Sunny ☀️", latencyOffset: 0 },
    { city: "Kerala", country: "India", temp: "29.5°C", condition: "Heavy Rain 🌧️", latencyOffset: -6 },
    { city: "London", country: "UK", temp: "17.2°C", condition: "Cloudy ☁️", latencyOffset: 12 },
    { city: "New York", country: "USA", temp: "22.8°C", condition: "Clear 🌤️", latencyOffset: 24 },
    { city: "Tokyo", country: "Japan", temp: "25.1°C", condition: "Windy 💨", latencyOffset: 18 },
    { city: "Sydney", country: "Australia", temp: "14.3°C", condition: "Showers 🌦️", latencyOffset: 45 },
    { city: "Paris", country: "France", temp: "19.3°C", condition: "Foggy 🌫️", latencyOffset: 8 },
    { city: "Singapore", country: "Singapore", temp: "31.8°C", condition: "Thundery ⛈️", latencyOffset: 5 },
    { city: "Zurich", country: "Switzerland", temp: "11.4°C", condition: "Snowy ❄️", latencyOffset: 3 },
    { city: "Toronto", country: "Canada", temp: "15.6°C", condition: "Breezy 🍃", latencyOffset: 28 },
    { city: "Mumbai", country: "India", temp: "30.2°C", condition: "Monsoon ⛈️", latencyOffset: -2 },
    { city: "Los Angeles", country: "USA", temp: "28.0°C", condition: "Sunny ☀️", latencyOffset: 22 },
  ];

  const [selectedPlace, setSelectedPlace] = useState(PLACES_WEATHER[0]);
  const [showPlacesDropdown, setShowPlacesDropdown] = useState(false);
  const [showGlowDropdown, setShowGlowDropdown] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [glowTheme, setGlowTheme] = useState<"green" | "orange" | "violet" | "mix">("mix");

  // Fetch initial state from the server data file
  useEffect(() => {
    fetchState();
  }, []);

  // Update latency periodically depending on selected weather hub and place offset
  useEffect(() => {
    const timer = setInterval(() => {
      setLatencyVal(() => {
        const base = 18 + selectedPlace.latencyOffset;
        const change = Math.floor(Math.random() * 5) - 2;
        const nextVal = base + change;
        return nextVal > 4 && nextVal < 80 ? nextVal : base;
      });
    }, 4550);

    return () => clearInterval(timer);
  }, [selectedPlace]);

  const fetchState = async () => {
    try {
      setIsLoading(true);
      const res = await fetch(`${import.meta.env.VITE_API_URL || "https://dwin-studio-v4.meradivin.workers.dev"}/api/state`);
      if (!res.ok) throw new Error("Could not fetch server state");
      const data = await res.json();
      setState(data);
    } catch (err: any) {
      console.error(err);
      setErrorMsg("Failed to connect to Dwin Studio backend system.");
    } finally {
      setIsLoading(false);
    }
  };

  const updateServerState = async (newState: AppState) => {
    try {
      setState(newState);
      await fetch(`${import.meta.env.VITE_API_URL || "https://dwin-studio-v4.meradivin.workers.dev"}/api/state`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newState),
      });
    } catch (err) {
      console.error("Error writing backend state:", err);
    }
  };

  // Add Key
  const handleAddKey = (name: string, value: string, type: string) => {
    if (!state) return;
    const newKey: ApiKey = {
      id: "custom-" + Date.now(),
      name,
      key: value,
      status: "ACTIVE",
      type,
    };
    const newState = {
      ...state,
      keys: [...state.keys, newKey],
    };
    updateServerState(newState);
  };

  // Delete Key
  const handleDeleteKey = (id: string) => {
    if (!state) return;
    const newState = {
      ...state,
      keys: state.keys.filter((k) => k.id !== id),
    };
    updateServerState(newState);
  };

  // Toggle status of a key
  const handleToggleKeyStatus = (id: string) => {
    if (!state) return;
    const newState = {
      ...state,
      keys: state.keys.map((k) => {
        if (k.id === id) {
          return { ...k, status: k.status === "ACTIVE" ? "INACTIVE" : "ACTIVE" as any };
        }
        return k;
      }),
    };
    updateServerState(newState);
  };

  // Add custom project context
  const handleAddProject = (name: string, desc: string) => {
    if (!state) return;
    const newProj: ProjectContext = {
      id: "proj-" + Date.now(),
      name,
      desc,
    };
    const newState = {
      ...state,
      projects: [...state.projects, newProj],
    };
    updateServerState(newState);
  };

  // Delete project
  const handleDeleteProject = (id: string) => {
    if (!state) return;
    const newState = {
      ...state,
      projects: state.projects.filter((p) => p.id !== id),
    };
    updateServerState(newState);
  };

  // Active AI Engine chooser
  const handleSelectEngine = (engine: string) => {
    if (!state) return;
    const newState = {
      ...state,
      settings: {
        ...state.settings,
        activeEngine: engine,
      },
    };
    updateServerState(newState);
    
    // Add micro notification message about engine shift
    const alertMsg: ChatMessage = {
      id: "system-shift-" + Date.now(),
      role: "model",
      content: `System core recalibrated. Diverting primary intelligence streams into ${engine} engine block. Core pathways fully stable.`,
      timestamp: new Date().toISOString(),
      engine,
    };
    
    setState(prev => prev ? {
      ...prev,
      chats: [...prev.chats, alertMsg]
    } : null);
  };

  // Toggle Thinking Mode level logic
  const handleToggleThinking = () => {
    if (!state) return;
    const nextVal = !state.settings.highThinking;
    const newState = {
      ...state,
      settings: {
        ...state.settings,
        highThinking: nextVal,
      },
    };
    updateServerState(newState);
  };

  // Send message to Gemini API backend proxy!
  const handleSubmitMessage = async (msg: string) => {
    if (!state) return;

    const userMsg: ChatMessage = {
      id: "msg-" + Date.now(),
      role: "user",
      content: msg,
      timestamp: new Date().toISOString(),
      engine: state.settings.activeEngine,
    };

    const currentChats = [...state.chats, userMsg];
    
    // Save locally
    setState(prev => prev ? { ...prev, chats: currentChats } : null);
    setChatLoading(true);

    try {
      const chatPayload = currentChats.slice(-8); // send context memory buffer of last 8 messages
      const res = await fetch(`${import.meta.env.VITE_API_URL || "https://dwin-studio-v4.meradivin.workers.dev"}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: chatPayload,
          activeEngine: state.settings.activeEngine,
          highThinking: state.settings.highThinking,
        }),
      });

      const reply = await res.json();
      
      if (!res.ok) {
        throw new Error(reply.error || "Failed to call backend AI.");
      }

      const modelReply: ChatMessage = {
        id: "reply-" + Date.now(),
        role: "model",
        content: reply.content,
        timestamp: new Date().toISOString(),
        engine: state.settings.activeEngine,
      };

      const finalState = {
        ...state,
        chats: [...currentChats, modelReply],
      };
      updateServerState(finalState);
    } catch (err: any) {
      console.error(err);
      
      const errorMsgDetails = err.message || "An exception occurred during pipeline request transfer.";
      
      const systemErrorMsg: ChatMessage = {
        id: "error-" + Date.now(),
        role: "model",
        content: `⚠️ [ERROR] FAILED TO COMPILE AI ROUTE INGESTION UNIT:\n\n${errorMsgDetails}\n\n*Verify that process.env.GEMINI_API_KEY is defined inside the Secrets tab.*`,
        timestamp: new Date().toISOString(),
        engine: state.settings.activeEngine,
      };

      const errorState = {
        ...state,
        chats: [...currentChats, systemErrorMsg],
      };
      updateServerState(errorState);
    } finally {
      setChatLoading(false);
    }
  };

  const handleClearChat = async () => {
    if (!state) return;
    const clearedChats: ChatMessage[] = [
      {
        id: "welcome-cleared-" + Date.now(),
        role: "model",
        content: "Core conversation logs cleared successfully. Seven Brains status normal. Type command to begin a new session.",
        timestamp: new Date().toISOString(),
        engine: state.settings.activeEngine,
      }
    ];

    const newState = {
      ...state,
      chats: clearedChats,
    };
    updateServerState(newState);
  };

  const handleResetToDefault = async () => {
    try {
      setIsLoading(true);
      const res = await fetch(`${import.meta.env.VITE_API_URL || "https://dwin-studio-v4.meradivin.workers.dev"}/api/state/reset`, { method: "POST" });
      const data = await res.json();
      setState(data.state);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-cyber-dark cyber-grid-bg text-[#00e5ff] flex flex-col items-center justify-center p-4">
        <div className="cyber-panel p-8 rounded-2xl border border-blue-500/30 text-center flex flex-col items-center max-w-sm">
          <RefreshCw size={44} className="animate-spin text-cyan-400 mb-4" />
          <h1 className="text-xl font-display font-medium tracking-widest text-white">DWIN STUDIO V4.0</h1>
          <p className="text-xs font-mono text-zinc-500 mt-2">BOOTING SECURE DIGITAL FRAMEWORK...</p>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <SovereignLoginGate 
        gitpat={gitpatInput}
        setGitpat={setGitpatInput}
        emoKey={emoKeyInput}
        setEmoKey={setEmoKeyInput}
        onLogin={() => setIsLoggedIn(true)}
      />
    );
  }

  // Active elements
  const activeEngine = state?.settings?.activeEngine || "GEMINI Ultra 1.5";
  const highThinking = state?.settings?.highThinking ?? true;

  return (
    <div className="min-h-screen bg-cyber-dark text-slate-100 font-sans cyber-grid-bg selection:bg-purple-600/50 relative overflow-x-hidden antialiased pb-12 flex flex-col justify-between">
      
      {/* Dynamic Ambient Glowing Color Background Layers (Green, Orange, Violet) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
        <AnimatePresence mode="wait">
          {glowTheme === "green" && (
            <motion.div 
              key="green-glow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            >
              <div className="absolute top-[-10%] left-[-15%] w-[80vw] h-[80vw] max-w-[800px] rounded-full bg-emerald-500/8 blur-[130px] animate-pulse duration-[8000ms]" />
              <div className="absolute bottom-[-15%] right-[-10%] w-[70vw] h-[70vw] max-w-[700px] rounded-full bg-emerald-600/4 blur-[150px]" />
            </motion.div>
          )}

          {glowTheme === "orange" && (
            <motion.div 
              key="orange-glow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            >
              <div className="absolute top-[-10%] right-[-15%] w-[80vw] h-[80vw] max-w-[800px] rounded-full bg-orange-500/8 blur-[130px] animate-pulse duration-[8000ms]" />
              <div className="absolute bottom-[-15%] left-[-10%] w-[70vw] h-[70vw] max-w-[700px] rounded-full bg-orange-600/4 blur-[150px]" />
            </motion.div>
          )}

          {glowTheme === "violet" && (
            <motion.div 
              key="violet-glow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            >
              <div className="absolute top-[10%] left-[10%] w-[80vw] h-[80vw] max-w-[800px] rounded-full bg-violet-600/8 blur-[140px] animate-pulse duration-[8000ms]" />
              <div className="absolute bottom-[-15%] right-[-10%] w-[70vw] h-[70vw] max-w-[700px] rounded-full bg-purple-600/4 blur-[130px]" />
            </motion.div>
          )}

          {glowTheme === "mix" && (
            <motion.div 
              key="mix-glow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            >
              <div className="absolute top-[-10%] left-[-15%] w-[50vw] h-[50vw] max-w-[600px] rounded-full bg-emerald-500/6 blur-[120px] animate-pulse duration-[8000ms]" />
              <div className="absolute top-[30%] right-[-15%] w-[55vw] h-[55vw] max-w-[700px] rounded-full bg-orange-500/6 blur-[140px] animate-pulse duration-[10000ms]" />
              <div className="absolute bottom-[-10%] left-[20%] w-[50vw] h-[50vw] max-w-[650px] rounded-full bg-violet-600/6 blur-[130px] animate-pulse duration-[9000ms]" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {/* 1. TOP STATUS BAR HEADER (Sleek Compact Reduction) */}
      <header id="top-bar-header" className="border-b border-[#0a0a0a] bg-[#1a1a1c]/95 backdrop-blur-md sticky top-0 z-50 px-3 py-1 shrink-0 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex flex-row justify-between items-center gap-4">
          
          {/* Logo & Versioning (Extremely Small and Compact) */}
          <div className="flex items-center gap-2">
            {/* Elegant Vector Butterfly styled container matching D4 mock */}
            <div className="w-7 h-7 flex items-center justify-center bg-blue-600 rounded-lg border border-blue-500/30 relative shadow-lg group">
              <span className="font-bold text-white text-[10px] select-none relative z-10">
                D4
              </span>
              <span className="absolute -inset-0.5 bg-blue-400 rounded-lg opacity-10 filter blur group-hover:opacity-40 transition-opacity" />
            </div>
            
            <div className="leading-none">
              <div className="flex items-center gap-1 leading-none">
                <h1 className="font-display font-bold tracking-widest text-gray-100 text-xs leading-none uppercase">
                  DWIN Studio
                </h1>
              </div>
              <span className="text-[8px] font-mono tracking-wider text-blue-400 font-medium select-none flex items-center gap-1 mt-0.5 leading-none">
                v4.0 • Sovereign Elite <span title="Elite Tier Developer Build">👑</span> • <span className="text-zinc-505 text-zinc-500 font-normal hover:text-cyan-400 duration-100 transition-colors uppercase tracking-tight">dwin-studio-v4@e-mobies.com</span>
              </span>
            </div>
          </div>

          {/* Secure All Systems status tracker (Sleek, Compact Badges) */}
          <div className="flex flex-wrap items-center gap-1 md:gap-2">
            
            {/* System Status Banner */}
            <div className="flex items-center gap-1.5 px-2 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-md shadow shadow-emerald-500/5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-emerald-400 shadow" />
              <span className="text-[9px] font-mono tracking-wider text-emerald-400 font-bold uppercase">
                SECURE OPERATIONAL
              </span>
            </div>

            {/* Brains Count Block */}
            <div className="flex items-center gap-1 px-2 py-1 bg-[#1e1e1f] border border-[#2d2d2f] rounded-md" title="Total micro-intelligent compute units active">
              <span className="text-[10px]">🧠</span>
              <span className="text-[8px] font-mono text-zinc-400 uppercase tracking-wider">
                {state?.settings?.brainsCount || 7} BRAINS
              </span>
            </div>

            {/* Chains Count Block */}
            <div className="flex items-center gap-1 px-2 py-1 bg-[#1e1e1f] border border-[#2d2d2f] rounded-md" title="Blockchains and API validation channels active">
              <span className="text-[10px]">🔗</span>
              <span className="text-[8px] font-mono text-zinc-400 uppercase tracking-wider">
                {state?.settings?.chainsCount || 6} CHAINS
              </span>
            </div>

            {/* Sync rate Block */}
            <div className="flex items-center gap-1 px-2 py-1 bg-[#1e1e1f] border border-[#2d2d2f] rounded-md" title="State cache synchronicity metric">
              <span className="text-[10px]">✓</span>
              <span className="text-[8px] font-mono text-blue-400 font-bold">
                100% SYNC
              </span>
            </div>

          </div>

          {/* User Profile & INTERACTIVE WEATHER PLACE Block */}
          <div id="user-profile-widget" className="flex items-center gap-2.5 sm:border-l sm:border-slate-800 sm:pl-3 relative select-none">
            
            {/* Ambient Light Quick Dropdown Control */}
            <div className="relative">
              <button
                onClick={() => setShowGlowDropdown(!showGlowDropdown)}
                className={`flex items-center gap-1 px-2 py-1 bg-slate-950/40 border rounded-md text-[8px] font-mono font-bold tracking-wider select-none cursor-pointer duration-150 transition-all ${
                  glowTheme === "green" 
                    ? "border-emerald-500/30 text-emerald-400 hover:border-emerald-500/50 shadow shadow-emerald-500/10" 
                    : glowTheme === "orange" 
                    ? "border-orange-500/30 text-orange-400 hover:border-orange-500/50 shadow shadow-orange-500/10" 
                    : glowTheme === "violet" 
                    ? "border-violet-500/30 text-violet-400 hover:border-violet-500/50 shadow shadow-violet-500/10" 
                    : "border-blue-500/20 text-[#00e5ff] hover:border-blue-500/40 shadow shadow-blue-500/10"
                }`}
                title="Switch Ambient Background Glow (Green, Orange, Violet, Multi)"
              >
                <Sparkles 
                  size={10} 
                  className={`animate-pulse shrink-0 ${
                    glowTheme === "green" ? "text-emerald-400" :
                    glowTheme === "orange" ? "text-orange-400" :
                    glowTheme === "violet" ? "text-violet-400" :
                    "text-[#00e5ff]"
                  }`} 
                />
                <span className="hidden xs:inline">GLOW</span>
                <span className="text-[7px] uppercase opacity-90 px-0.5 rounded bg-slate-900/60 font-sans tracking-wide">
                  {glowTheme}
                </span>
                <span className="text-[5px] text-zinc-500">▼</span>
              </button>

              <AnimatePresence>
                {showGlowDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    onClick={(e) => e.stopPropagation()}
                    className="absolute right-0 top-7.5 z-[110] w-40 rounded-xl border border-blue-500/20 bg-slate-950/85 backdrop-blur-md p-1.5 shadow-2xl origin-top"
                  >
                    <div className="text-[7.5px] font-mono tracking-widest text-[#00e5ff] font-bold mb-1 pb-1 px-1 border-b border-slate-900 uppercase flex justify-between items-center">
                      <span>GLOW SYSTEM</span>
                      <span className={`w-1 h-1 rounded-full animate-ping ${
                        glowTheme === "green" ? "bg-emerald-400" :
                        glowTheme === "orange" ? "bg-orange-400" :
                        glowTheme === "violet" ? "bg-violet-400" : "bg-[#00e5ff]"
                      }`} />
                    </div>
                    <div className="space-y-1">
                      {[
                        { id: "green", label: "GREEN CORE", dot: "bg-emerald-500", text: "text-emerald-400 hover:text-emerald-300" },
                        { id: "orange", label: "ORANGE CORE", dot: "bg-orange-500", text: "text-orange-400 hover:text-orange-300" },
                        { id: "violet", label: "VIOLET CORE", dot: "bg-violet-500", text: "text-violet-400 hover:text-violet-300" },
                        { id: "mix", label: "MULTI GLOW", dot: "bg-sky-400", text: "text-[#00e5ff] hover:text-sky-300" },
                      ].map((item) => {
                        const isCurrent = glowTheme === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => {
                              setGlowTheme(item.id as "green" | "orange" | "violet" | "mix");
                              setShowGlowDropdown(false);
                            }}
                            className={`w-full text-left p-1 rounded-lg text-[9px] font-mono transition flex justify-between items-center cursor-pointer ${
                              isCurrent 
                                ? "bg-slate-900 text-white font-bold border border-blue-500/20" 
                                : "text-zinc-400 hover:bg-slate-900/50 hover:text-white border border-transparent"
                            }`}
                          >
                            <div className="flex items-center gap-1.5">
                              <span className={`w-1 h-1 rounded-full ${item.dot}`} />
                              <span className={item.text}>{item.label}</span>
                            </div>
                            {isCurrent && (
                              <span className="text-[6.5px] text-emerald-400 border border-emerald-500/20 px-1 py-0.2 rounded bg-emerald-500/10 font-bold leading-none scale-90">
                                SEL
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex flex-col items-end leading-none">
              <span className="text-[10px] font-display font-semibold text-white">Dwin 05</span>
              
              {/* Elegant dynamic place selector drop button */}
              <button 
                onClick={() => setShowPlacesDropdown(!showPlacesDropdown)}
                className="text-[8px] font-mono text-blue-400 mt-1 uppercase tracking-widest flex items-center gap-1 hover:text-[#00e5ff] cursor-pointer transition select-none bg-slate-950/40 px-1 py-0.5 rounded border border-blue-500/10 hover:border-blue-500/30 max-w-[130px] truncate"
                title="Click to Switch System Hub Place / Weather Location"
              >
                <span>{selectedPlace.city}</span>
                <span className="text-zinc-650">•</span>
                <span className="text-emerald-400 font-bold">{selectedPlace.temp} {selectedPlace.condition.split(" ")[1]}</span>
                <span className="text-zinc-500 text-[6px]">▼</span>
              </button>

              {/* Collapsed Places Dropdown List with Smooth Motion backdrop-blur transition */}
              <AnimatePresence>
                {showPlacesDropdown && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute right-0 top-10.5 z-[100] w-52 rounded-xl border border-blue-500/20 bg-slate-950/85 backdrop-blur-md p-2 shadow-2xl origin-top"
                  >
                    <div className="text-[8px] font-mono tracking-widest text-[#00e5ff] font-bold mb-1.5 pb-1 border-b border-slate-900 uppercase flex justify-between items-center">
                      <span>SYSTEM WEATHER HUBS</span>
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                    </div>
                    <div className="space-y-1 max-h-48 overflow-y-auto scrollbar pr-0.5">
                      {PLACES_WEATHER.map((pl) => {
                        const isSel = pl.city === selectedPlace.city;
                        
                        // Dynamically resolve green, orange, or violet color theme based on temperature or condition
                        let themeClass = "text-sky-400 bg-sky-500/5 border-sky-500/15";
                        let accentText = "text-sky-400";
                        if (pl.condition.includes("Clear") || pl.condition.includes("Sunny") || pl.condition.includes("Breezy") || pl.condition.includes("Windy")) {
                          themeClass = "text-orange-400 bg-orange-500/5 border-orange-500/15";
                          accentText = "text-orange-400";
                        } else if (pl.condition.includes("Monsoon") || pl.condition.includes("Thundery") || pl.condition.includes("Showers")) {
                          themeClass = "text-emerald-400 bg-emerald-500/5 border-emerald-500/15";
                          accentText = "text-emerald-400";
                        } else {
                          themeClass = "text-violet-400 bg-violet-500/5 border-violet-500/15";
                          accentText = "text-violet-400";
                        }

                        return (
                          <button
                            key={pl.city}
                            onClick={() => {
                              setSelectedPlace(pl);
                              setShowPlacesDropdown(false);
                            }}
                            className={`w-full text-left p-1.5 rounded-lg text-xs font-mono transition duration-150 flex justify-between items-center ${
                              isSel 
                                ? "bg-blue-600/20 text-[#00e5ff] font-bold border border-blue-500/30" 
                                : "text-zinc-400 hover:bg-slate-900/60 hover:text-white"
                            }`}
                          >
                            <div className="flex flex-col">
                              <span className="font-semibold text-[10px] text-white leading-none">{pl.city}</span>
                              <span className="text-[7px] text-zinc-500 leading-none mt-1">{pl.country}</span>
                            </div>
                            <div className={`text-right flex items-center gap-1.5 text-[8.5px] px-1 py-0.5 rounded border ${isSel ? 'border-transparent' : themeClass}`}>
                              <span className={`font-bold leading-none ${isSel ? 'text-[#00e5ff]' : accentText}`}>{pl.temp}</span>
                              <span className="text-[9px] leading-none">{pl.condition.split(" ")[pl.condition.split(" ").length - 1]}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <button 
              onClick={() => setIsLoggedIn(false)}
              title="Secure Session Disconnect (Logout)"
              className="w-6.5 h-6.5 rounded-md bg-[#1e1e1f] border border-blue-500/30 hover:border-red-500/35 hover:text-red-400 text-blue-400 flex items-center justify-center shadow-md font-mono text-[10px] font-bold leading-none select-none cursor-pointer transition-colors duration-150 shrink-0"
            >
              D5
            </button>
          </div>

        </div>
      </header>

      {/* 2. SUB NAVIGATION TABS */}
      <nav id="tabs-navigation-subbar" className="bg-[#1e1e1f] border-b border-[#0a0a0a] shrink-0">
        <div className="max-w-7xl mx-auto px-3 flex justify-between items-center overflow-x-auto text-[11px] py-0.5 scrollbar">
          <div className="flex items-center gap-1 shrink-0">
            {[
              { name: "COMMAND CENTER", icon: <Terminal size={10} /> },
              { name: "SYSTEM MONITOR", icon: <Gauge size={10} /> },
              { name: "AI ROUTER", icon: <Sliders size={10} /> },
              { name: "DATA CORE", icon: <Database size={10} /> },
              { name: "AUTOMATION", icon: <Activity size={10} /> },
              { name: "SETTINGS", icon: <Server size={10} /> },
            ].map((tab) => {
              const isActive = activeTab === tab.name;
              return (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  className={`flex items-center gap-1 px-3 py-1 font-display tracking-widest font-semibold transition cursor-pointer border-t-2 text-[10px] uppercase ${
                    isActive
                      ? "border-blue-500 text-white bg-[#141415] font-bold text-[#00e5ff]"
                      : "border-transparent text-gray-400 hover:text-white"
                  }`}
                >
                  {tab.icon}
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Collapse Sidebar controller allowing user to expand Central space immediately */}
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="px-2 py-0.5 text-[9px] font-mono font-bold tracking-wider text-blue-400 bg-blue-900/10 border border-blue-500/20 hover:border-blue-400/40 rounded-md hover:bg-blue-600/10 transition uppercase select-none cursor-pointer flex items-center gap-1"
              title="Show / Hide Left Control Panels Sidebar to maximize interaction space"
            >
              <span>📟</span>
              <span>{sidebarCollapsed ? "Expand Sidebar" : "Hide Sidebar"}</span>
            </button>
            <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest leading-none hidden md:block select-none">
              v4.0.0 Sovereign Built
            </div>
          </div>
        </div>
      </nav>

      {/* 3. CORE VIEWPORT CONTAINER */}
      <main className="max-w-7xl mx-auto px-3 sm:px-4 py-3 w-full flex-grow relative z-10">
        
        {/* Dynamic Warning Alert banner */}
        {errorMsg && (
          <div className="mb-4 p-3 bg-red-950/20 border border-red-500/30 rounded-xl text-xs text-red-200 flex items-center gap-3">
            <ShieldAlert size={15} className="text-red-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* ======================================= */}
        {/* TAB 1: COMMAND CENTER (Screenshot Copy) */}
        {/* ======================================= */}
        {activeTab === "COMMAND CENTER" && (
          <div className="grid grid-cols-12 gap-3.5 items-start">
            
            {/* Sidebar Columns - Small details grouped cleanly on the left (Toggleable) */}
            <div 
              id="cc-sidebar" 
              className={`col-span-12 lg:col-span-3.5 space-y-3.5 ${
                sidebarCollapsed ? "hidden lg:hidden" : "block"
              } transition-all duration-300`}
            >
              <QuickActionsNav 
                projects={state?.projects || []}
                activeView={"chat"}
                setActiveView={() => {}}
                onSelectProject={(name) => {
                  handleSubmitMessage(`Set project context dynamically to ${name}. Analyze active interfaces.`);
                }}
                onClearChat={handleClearChat}
                onPrefillPrompt={setPrefillPrompt}
                voiceActive={voiceActive}
                onToggleVoice={() => setVoiceActive(!voiceActive)}
                glowTheme={glowTheme}
                onGlowThemeChange={setGlowTheme}
              />

              <ProjectContextList 
                projects={state?.projects || []}
                onAddProject={handleAddProject}
                onDeleteProject={handleDeleteProject}
              />
            </div>

            {/* Center Main Panel - AI boxes and interactive console (Spans full width if sidebar is hidden!) */}
            <div 
              id="cc-center-panel" 
              className={`col-span-12 ${
                sidebarCollapsed ? "lg:col-span-12" : "lg:col-span-8.5"
              } space-y-3.5 transition-all duration-350`}
            >
              
              {/* Engine Chooser (Ai boxes prominent in the middle space) */}
              <ActiveBrainSelector 
                activeEngine={activeEngine}
                onSelectEngine={handleSelectEngine}
                highThinking={highThinking}
                onToggleThinking={handleToggleThinking}
              />

              {/* Core AI Workspace Chat Console (Chat interactive flow) */}
              <ChatConsole 
                messages={state?.chats || []}
                onSubmitMessage={handleSubmitMessage}
                onClearChat={handleClearChat}
                isLoading={chatLoading}
                activeEngine={activeEngine}
                highThinking={highThinking}
                prefillPrompt={prefillPrompt}
                setPrefillPrompt={setPrefillPrompt}
                voiceActive={voiceActive}
              />

              {/* Encrypted API Vault (Collapsed underneath the core chat, easily expandable on click) */}
              <SovereignVault 
                keys={state?.keys || []}
                onAddKey={handleAddKey}
                onDeleteKey={handleDeleteKey}
                onToggleStatus={handleToggleKeyStatus}
              />

              {/* Additional Specs Grid at the very bottom */}
              <div id="specs-grid" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                
                <div className="p-3.5 bg-slate-950/60 border border-slate-900 rounded-xl flex items-center gap-2.5">
                  <span className="p-1.5 bg-blue-500/10 rounded-lg text-blue-400 text-xs">📱</span>
                  <div className="leading-none">
                    <h5 className="text-[10px] font-display font-medium text-white tracking-wide uppercase">MOBILE-FIRST</h5>
                    <p className="text-[8px] font-mono text-zinc-500 mt-0.5 leading-none">Develop Anywhere</p>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-950/60 border border-slate-900 rounded-xl flex items-center gap-2.5">
                  <span className="p-1.5 bg-purple-500/10 rounded-lg text-purple-400 text-xs">🌐</span>
                  <div className="leading-none">
                    <h5 className="text-[10px] font-display font-medium text-white tracking-wide uppercase leading-none">BILINGUAL</h5>
                    <p className="text-[8px] font-mono text-purple-300 mt-0.5 leading-none">Malayalam + English</p>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-950/60 border border-slate-900 rounded-xl flex items-center gap-2.5">
                  <span className="p-1.5 bg-cyan-500/10 rounded-lg text-cyan-400 text-xs">🛡️</span>
                  <div className="leading-none">
                    <h5 className="text-[10px] font-display font-medium text-white tracking-wide uppercase leading-none">AI GUARDIAN</h5>
                    <p className="text-[8px] font-mono text-zinc-500 mt-0.5 leading-none font-medium">Emowall Security</p>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-950/60 border border-slate-900 rounded-xl flex items-center gap-2.5">
                  <span className="p-1.5 bg-emerald-500/10 rounded-lg text-emerald-400 text-xs">⛓️</span>
                  <div className="leading-none">
                    <h5 className="text-[10px] font-display font-medium text-white tracking-wide uppercase leading-none">WEB3 READY</h5>
                    <p className="text-[8px] font-mono text-zinc-500 mt-0.5 leading-none">6 active chains</p>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-950/60 border border-slate-900 rounded-xl flex items-center gap-2.5">
                  <span className="p-1.5 bg-amber-500/10 rounded-lg text-amber-400 text-xs">🔒</span>
                  <div className="leading-none">
                    <h5 className="text-[10px] font-display font-medium text-white tracking-wide uppercase leading-none">SECURE SYNC</h5>
                    <p className="text-[8px] font-mono text-zinc-500 mt-0.5 leading-none">Real-time backup</p>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-950/60 border border-slate-900 rounded-xl flex items-center gap-2.5">
                  <span className="p-1.5 bg-teal-500/10 rounded-lg text-teal-400 text-xs">🔄</span>
                  <div className="leading-none">
                    <h5 className="text-[10px] font-display font-medium text-white tracking-wide uppercase leading-none">AUTO BACKUP</h5>
                    <p className="text-[8px] font-mono text-emerald-400 mt-0.5 leading-none">Every 5 Minutes</p>
                  </div>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* ======================================= */}
        {/* TAB 2: SYSTEM MONITOR (CYBER GAUGES)    */}
        {/* ======================================= */}
        {activeTab === "SYSTEM MONITOR" && (
          <div id="system-monitor-container" className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
            
            {/* Visual Gauges */}
            <div className="p-5 rounded-xl border border-zinc-800 bg-[#252526] col-span-1 shadow-md">
              <h3 className="text-xs font-mono uppercase tracking-widest text-blue-400 mb-4 border-b border-zinc-850 pb-2 flex items-center gap-1.5">
                <Gauge size={13} />
                COMPUTE GAUGES
              </h3>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between font-mono text-[10px] text-zinc-400 mb-1.5">
                    <span>AI COMPUTE ALLOCATION</span>
                    <span className="text-blue-400">42% / 100%</span>
                  </div>
                  <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-zinc-800">
                    <div className="bg-blue-600 h-full rounded-full" style={{ width: "42%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-mono text-[10px] text-[#8b8b8b] mb-1.5">
                    <span>MEMORY INDEXING BUFFER</span>
                    <span className="text-blue-400">68% / 100%</span>
                  </div>
                  <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-zinc-800">
                    <div className="bg-blue-500 h-full rounded-full" style={{ width: "68%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-mono text-[10px] text-zinc-400 mb-1.5">
                    <span>BANDWIDTH PIPELINE</span>
                    <span className="text-emerald-400">12.4 Gbps</span>
                  </div>
                  <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-zinc-800">
                    <div className="bg-emerald-400 h-full rounded-full" style={{ width: "85%" }} />
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-zinc-855 flex justify-between items-center text-[10px] font-mono">
                <span className="text-zinc-500">MCP OVERLOAD RATIO</span>
                <span className="text-emerald-400 px-1.5 py-0.5 rounded bg-emerald-500/5 border border-emerald-500/20">NOMINAL</span>
              </div>
            </div>

            {/* Simulated Server Live Activity Terminal */}
            <div className="p-5 rounded-xl border border-zinc-800 bg-[#252526] col-span-2 flex flex-col justify-between shadow-md">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-blue-400 mb-4 border-b border-zinc-850 pb-2 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Terminal size={13} />
                    LIVE TELEMETRY LOGS
                  </span>
                  <span className="text-[9px] text-blue-400 animate-pulse">● FEED ONLINE</span>
                </h3>

                <div className="bg-[#1e1e1e] border border-zinc-850 rounded-xl p-3.5 font-mono text-[10px] text-zinc-400 space-y-2 h-64 overflow-y-auto scrollbar">
                  <p className="text-zinc-600">[2026-06-18 03:55:01] INITIALIZED SECURE AES EXCHANGE TUNNEL MODULE</p>
                  <p className="text-blue-400">[2026-06-18 03:55:10] SYNCED KEYS VAULT CHECKSUM WITH 11 SECURITY NODES SECURELY</p>
                  <p className="text-blue-500">[2026-06-18 03:55:18] CORE COGNITIVE ROUTER: ASSIGNED MAIN PIPELINE TO GEMINI 3.1 PRO</p>
                  <p className="text-zinc-600">[2026-06-18 03:55:41] PENDING BACKUP SEQUENCE VERIFIED: ALL DATA DEPOSITED IN LOCAL VAULT</p>
                  <p className="text-emerald-400">[2026-06-18 03:56:02] NETWORK STATUS CHECK: LATENCY AT {latencyVal}MS, UPTIME IS {uptimeVal}%</p>
                  <p className="text-zinc-600">[2026-06-18 03:56:59] HEALTHCHECK VALIDATED OK: Dwin Studio Sovereign Core OPERATIONAL</p>
                </div>
              </div>

              <div className="flex gap-2 justify-end mt-4">
                <button 
                  onClick={() => alert("Simulated diagnostic check initiated. Core systems are perfectly green.")}
                  className="bg-blue-600 font-mono text-[11px] font-medium tracking-wide text-white uppercase px-3.5 py-1.5 rounded-lg cursor-pointer hover:bg-blue-500 transition duration-150"
                >
                  RUN SYSTEM DIAGNOSTICS
                </button>
              </div>
            </div>

          </div>
        )}

        {/* ======================================= */}
        {/* TAB 3: AI ROUTER (INTELLIGENT DECISIONS) */}
        {/* ======================================= */}
        {activeTab === "AI ROUTER" && (
          <div id="ai-router-container" className="p-6 rounded-xl border border-zinc-800 bg-[#252526] shadow-xl animate-fadeIn">
            <h3 className="text-sm font-mono uppercase tracking-widest text-blue-400 mb-4 border-b border-zinc-850 pb-2 flex items-center gap-2">
              <Sliders size={16} />
              AI Cognitive Router Calibration
            </h3>
            
            <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
              Dwin Studio routes incoming API commands intelligently to optimize billing speeds against answer complexities. 
              Toggle presets below or view routing percentages dynamically based on computational loads.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="bg-[#1e1e1e] p-4 rounded-xl border border-zinc-850">
                <span className="text-xs font-mono text-blue-400 uppercase font-semibold">SPEED OPTIMIZED</span>
                <p className="text-[11px] text-zinc-500 mt-1">Routes simple scripting questions through Gemini 3.1 Flash-Lite immediately.</p>
                <div className="mt-4 flex items-center gap-1">
                  <span className="text-emerald-400 text-xs">● Active Sync</span>
                </div>
              </div>

              <div className="bg-[#1e1e1e] p-4 rounded-xl border border-blue-500/20">
                <span className="text-xs font-mono text-blue-400 uppercase font-semibold">BALANCED AGENT</span>
                <p className="text-[11px] text-zinc-500 mt-1">Weighs costs against precision. Dynamic Fallbacks route securely to Anthropic / Gemini.</p>
                <div className="mt-4 flex items-center gap-1">
                  <span className="text-emerald-400 text-xs">● Active Sync</span>
                </div>
              </div>

              <div className="bg-[#1e1e1e] p-4 rounded-xl border border-zinc-855">
                <span className="text-xs font-mono text-amber-500 uppercase font-semibold">HIGH THINKING MODE</span>
                <p className="text-[11px] text-zinc-500 mt-1">Forces all answers through the Gemini 3.1 Pro preview model with high thinking parameters.</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-blue-400 text-xs font-mono">THINKING MODE: ACTIVE</span>
                  <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-ping" />
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* TAB 4: DATA CORE (LOCAL CONFIG VALUES)  */}
        {/* ======================================= */}
        {activeTab === "DATA CORE" && (
          <div id="data-core-container" className="p-6 rounded-xl border border-zinc-800 bg-[#252526] shadow-xl animate-fadeIn">
            <h3 className="text-sm font-mono uppercase tracking-widest text-blue-400 mb-4 border-b border-zinc-850 pb-2 flex items-center gap-1.5">
              <Database size={15} />
              SYSTEM DATA CORE SCHEMAS
            </h3>

            <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
              View the active JSON data layout synced with the server disk space storage index (`data-store.json`).
            </p>

            <div className="bg-[#1e1e1e] border border-zinc-850 rounded-xl p-4 font-mono text-xs text-zinc-350 h-96 overflow-y-auto scrollbar">
              <pre>{JSON.stringify(state, null, 2)}</pre>
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* TAB 5: AUTOMATION WORKFLOWS             */}
        {/* ======================================= */}
        {activeTab === "AUTOMATION" && (
          <div id="automation-container" className="p-6 rounded-xl border border-zinc-800 bg-[#252526] shadow-xl animate-fadeIn">
            <h2 className="text-sm font-mono uppercase tracking-widest text-emerald-400 mb-4 border-b border-zinc-850 pb-2 flex items-center gap-1.5">
              <Activity size={15} />
              Cron Integrations & Agent Automations
            </h2>

            <div className="space-y-4">
              <div className="p-4 bg-zinc-900/40 border border-zinc-850 hover:border-blue-500/20 transition rounded-xl flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-display font-medium text-white">AUTO BACKUP PIPELINE</h4>
                  <p className="text-[10px] font-mono text-zinc-500 mt-0.5">Triggers auto backup cycles every 5 minutes recursively</p>
                </div>
                <span className="text-[10px] font-mono py-1 px-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full font-medium">
                  ENABLED (Cron: */5)
                </span>
              </div>

              <div className="p-4 bg-zinc-900/40 border border-zinc-855 hover:border-blue-500/20 transition rounded-xl flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-display font-medium text-white">API VAULT CHECKSUM</h4>
                  <p className="text-[10px] font-mono text-zinc-500 mt-0.5">Encrypts, audits and verifies credentials health hourly</p>
                </div>
                <span className="text-[10px] font-mono py-1 px-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full font-medium">
                  ENABLED (Cron: *0)
                </span>
              </div>

              <div className="p-4 bg-zinc-900/40 border border-zinc-855 hover:border-zinc-800 transition rounded-xl flex items-center justify-between text-zinc-550">
                <div>
                  <h4 className="text-xs font-display font-medium text-zinc-400">GMAIL TELEMETRY DIGEST</h4>
                  <p className="text-[10px] font-mono text-zinc-650 mt-0.5">Pushes compilation digests to verified emails daily</p>
                </div>
                <span className="text-[10px] font-mono py-1 px-3 bg-zinc-950 text-zinc-600 border border-zinc-850 rounded-full">
                  PAUSED
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* TAB 6: SETTINGS (WORKFLOW RESETS)      */}
        {/* ======================================= */}
        {/* ======================================= */}
        {/* TAB 6: SETTINGS (WORKFLOW RESETS)      */}
        {/* ======================================= */}
        {activeTab === "SETTINGS" && (
          <div id="settings-container" className="p-6 rounded-xl border border-zinc-800 bg-[#252526] max-w-2xl mx-auto shadow-xl animate-fadeIn space-y-6">
            <h3 className="text-sm font-mono uppercase tracking-widest text-blue-400 mb-4 border-b border-zinc-850 pb-2 flex items-center gap-1.5">
              <Server size={15} />
              SYSTEM CALIBRATION PREFERENCES
            </h3>

            {/* Change Sync Rates / Stats */}
            <div className="space-y-4 text-xs font-mono">
              <div className="flex justify-between items-center bg-[#1e1e1e] p-3 rounded-lg border border-zinc-800">
                <span className="text-zinc-400">SYNC CYCLE FREQUENCY</span>
                <select
                  value={state?.settings?.syncSpeed || "Fast"}
                  onChange={(e) => {
                    if (!state) return;
                    updateServerState({
                      ...state,
                      settings: { ...state.settings, syncSpeed: e.target.value }
                    });
                  }}
                  className="bg-zinc-950 border border-zinc-850 rounded px-2 py-1 text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="Instant">Instant (Realtime WebSocket)</option>
                  <option value="Fast">Fast (5 Minutes)</option>
                  <option value="Interval">Normal (Hourly Checksums)</option>
                </select>
              </div>

              <div className="flex justify-between items-center bg-[#1e1e1e] p-3 rounded-lg border border-zinc-800">
                <span className="text-zinc-400">ACTIVE BRAINS (INTELLIGENT COMPUTES)</span>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={state?.settings?.brainsCount || 7}
                  onChange={(e) => {
                    if (!state) return;
                    updateServerState({
                      ...state,
                      settings: { ...state.settings, brainsCount: Number(e.target.value) }
                    });
                  }}
                  className="bg-zinc-950 border border-zinc-855 rounded w-16 text-center py-1 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex justify-between items-center bg-[#1e1e1e] p-3 rounded-lg border border-zinc-800">
                <span className="text-zinc-400">ACTIVE COMPUTE CHAIN CHANNELS</span>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={state?.settings?.chainsCount || 6}
                  onChange={(e) => {
                    if (!state) return;
                    updateServerState({
                      ...state,
                      settings: { ...state.settings, chainsCount: Number(e.target.value) }
                    });
                  }}
                  className="bg-zinc-950 border border-zinc-855 rounded w-16 text-center py-1 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="p-3 bg-red-950/15 border border-red-500/20 rounded-lg space-y-2">
                <h4 className="text-red-400 font-semibold tracking-wide uppercase text-[10px] flex items-center gap-1.5 font-display">
                  <ShieldAlert size={12} />
                  Sovereign Workspace Storage resets
                </h4>
                <p className="text-[10px] text-zinc-400 font-sans leading-relaxed">
                  Clear all active custom keys, reset project contexts, and wipe chat history back to brand-new state. This will refresh Dwin Studio immediately.
                </p>
                <div className="pt-1">
                  <button
                    onClick={handleResetToDefault}
                    className="bg-red-950/60 hover:bg-red-900 border border-red-500/30 text-red-200 text-[10px] font-mono font-medium tracking-wide py-1.5 px-3.5 rounded cursor-pointer uppercase transition"
                  >
                    RESET DATA STORE SYSTEM
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </main>

      {/* 4. FOOTER STATUS BAR */}
      <footer id="bottom-footer-bar" className="bg-blue-600 text-white fixed bottom-0 left-0 w-full z-50 p-2.5 py-1.5 text-[10px] font-mono select-none shrink-0 border-t border-blue-500/20 shadow-lg flex items-center">
        <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row justify-between items-center gap-2">
          
          <div className="flex items-center gap-2.5 text-blue-100">
            <span className="font-semibold text-white">DWIN Studio V4.0</span>
            <span>•</span>
            <span className="text-blue-200">Sovereign Elite Build</span>
            <span>•</span>
            <span className="text-[#00e5ff] font-medium selection:bg-white selection:text-blue-600 uppercase">dwin-studio-v4@e-mobies.com</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-blue-100">
            <span className="flex items-center gap-1.5 text-emerald-300">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
              CONNECTED TO EMO-PROXY
            </span>
            <span>|</span>
            <span>LATENCY: <strong className="text-white font-medium">{latencyVal}ms</strong></span>
            <span>|</span>
            <span>UPTIME: <strong className="text-white font-medium">{uptimeVal}%</strong></span>
            <span>|</span>
            <span className="text-white font-semibold">18:57:32 | May 31, 2026</span>
          </div>

        </div>
      </footer>

    </div>
  );
}

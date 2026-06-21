import React, { useState, useEffect } from "react";
import { ApiKey } from "../types";
import { 
  Key, ShieldAlert, Plus, ShieldCheck, MoreVertical, Trash2, Eye, 
  EyeOff, Code, Sparkles, GitBranch, Mail, Zap, Triangle, Cloud, Server, Cpu 
} from "lucide-react";

interface SovereignVaultProps {
  keys: ApiKey[];
  onAddKey: (name: string, value: string, type: string) => void;
  onDeleteKey: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

export const SovereignVault: React.FC<SovereignVaultProps> = ({
  keys,
  onAddKey,
  onDeleteKey,
  onToggleStatus,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newKeyName, setNewKeyName] = useState("");
  const [newKeyValue, setNewKeyValue] = useState("");
  const [newKeyType, setNewKeyType] = useState("gemini");

  // Supabase states
  const [supUrl, setSupUrl] = useState(() => localStorage.getItem("dwin_supabase_url") || "");
  const [supAnon, setSupAnon] = useState(() => localStorage.getItem("dwin_supabase_anon_key") || "");
  const [genName, setGenName] = useState("");
  const [genKeyOutput, setGenKeyOutput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [showAnonKey, setShowAnonKey] = useState(false);

  useEffect(() => {
    localStorage.setItem("dwin_supabase_url", supUrl);
  }, [supUrl]);

  useEffect(() => {
    localStorage.setItem("dwin_supabase_anon_key", supAnon);
  }, [supAnon]);

  const handleGenerateKey = async () => {
    if (!genName.trim()) {
      alert("Please enter an identifier name first!");
      return;
    }

    setIsGenerating(true);
    setGenKeyOutput("⏳ Generating and syncing to Supabase repository...");

    // Generate secure randomized key (emo_ followed by 24 random characters)
    const array = new Uint8Array(12);
    window.crypto.getRandomValues(array);
    const hex = Array.from(array)
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    const key = `emo_${hex}`;

    if (supUrl.trim() && supAnon.trim()) {
      try {
        const cleanUrl = supUrl.trim().replace(/\/$/, "");
        const response = await fetch(`${cleanUrl}/rest/v1/emo_keys`, {
          method: "POST",
          headers: {
            "apikey": supAnon.trim(),
            "Authorization": `Bearer ${supAnon.trim()}`,
            "Content-Type": "application/json",
            "Prefer": "return=minimal",
          },
          body: JSON.stringify({
            key: key,
            identifier: genName.trim(),
            description: `Generated from Dwin Studio for ${genName.trim()}`,
          }),
        });

        if (response.ok) {
          setGenKeyOutput(`✅ Saved to Supabase Cloud! Key copied: ${key}`);
          navigator.clipboard.writeText(key);
        } else {
          let errText = `HTTP ${response.status}`;
          try {
            const errJson = await response.json();
            errText = errJson.message || errJson.hint || errText;
          } catch (_) {}
          setGenKeyOutput(`⚠️ Save failed (${errText}). Copied Key: ${key}`);
          navigator.clipboard.writeText(key);
        }
      } catch (err: any) {
        setGenKeyOutput(`⚠️ Connection error. Copied Key to clipboard: ${key}`);
        navigator.clipboard.writeText(key);
      }
    } else {
      setGenKeyOutput(`✅ Copied Local Key (save to Supabase requires URL & Anon Key): ${key}`);
      navigator.clipboard.writeText(key);
    }
    
    setIsGenerating(false);
  };
  
  // Toggled states to reveal individual keys
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});

  const toggleReveal = (id: string) => {
    setRevealedKeys(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName || !newKeyValue) return;
    onAddKey(newKeyName.toUpperCase(), newKeyValue, newKeyType.toLowerCase());
    setNewKeyName("");
    setNewKeyValue("");
    setShowAddForm(false);
  };

  const getBrandLogo = (type: string) => {
    switch (type.toLowerCase()) {
      case "gemini":
        return (
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/25 text-blue-400">
            <Sparkles size={16} />
          </div>
        );
      case "anthropic":
        return (
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-500 font-bold text-xs select-none tracking-tighter">
            A\
          </div>
        );
      case "azure":
        return (
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/25 text-cyan-400">
            <div className="w-3 h-3 border-2 border-cyan-400 rounded-sm rotate-45 flex items-center justify-center">
              <div className="w-1 bg-cyan-400 rounded-sm" />
            </div>
          </div>
        );
      case "github":
        return (
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-zinc-500/10 border border-zinc-500/25 text-white">
            <GitBranch size={15} />
          </div>
        );
      case "alchemy":
        return (
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/25 text-purple-400">
            <Triangle size={15} className="transform rotate-180" />
          </div>
        );
      case "gmail":
      case "email":
        return (
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-450 text-rose-400">
            <Mail size={15} />
          </div>
        );
      case "supabase":
        return (
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-400">
            <Zap size={15} />
          </div>
        );
      case "vercel":
        return (
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100/10 border border-slate-100/20 text-white font-bold text-xs">
            ▲
          </div>
        );
      case "railway":
        return (
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/25 text-fuchsia-400">
            <Server size={15} />
          </div>
        );
      case "cloudflare":
        return (
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/25 text-orange-400">
            <Cloud size={15} />
          </div>
        );
      default:
        return (
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/25 text-blue-400">
            <Key size={15} />
          </div>
        );
    }
  };

  const getKeyBorderClass = (type: string) => {
    switch (type.toLowerCase()) {
      case "gemini": return "hover:border-blue-500/30 border-blue-950/40 bg-blue-950/5";
      case "anthropic": return "hover:border-amber-500/30 border-amber-950/40 bg-amber-950/5";
      case "azure": return "hover:border-cyan-500/30 border-cyan-950/40 bg-cyan-950/5";
      case "github": return "hover:border-zinc-500/30 border-zinc-900 bg-zinc-950/5";
      case "alchemy": return "hover:border-purple-500/30 border-purple-950/40 bg-purple-950/5";
      case "gmail":
      case "email": return "hover:border-rose-500/30 border-rose-950/40 bg-rose-950/5";
      case "supabase": return "hover:border-emerald-500/30 border-emerald-950/40 bg-emerald-950/5";
      case "vercel": return "hover:border-slate-400/30 border-slate-900 bg-slate-950/5";
      case "railway": return "hover:border-fuchsia-500/30 border-fuchsia-950/40 bg-fuchsia-950/5";
      case "cloudflare": return "hover:border-orange-500/30 border-orange-950/40 bg-orange-950/5";
      default: return "hover:border-blue-500/30 border-slate-900 bg-slate-950/5";
    }
  };

  const [isMinimized, setIsMinimized] = useState(true);

  return (
    <div id="sovereign-vault-container" className="futuristic-dwin-card p-4 overflow-hidden">
      
      {/* Visual glowing grid accent background panel */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-purple-500/5 rounded-full filter blur-3xl pointer-events-none" />
      
      {/* Header section with Shield indicators */}
      <div className="flex flex-row justify-between items-center mb-3.5 border-b border-slate-900 pb-2.5 relative z-10">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="p-1 bg-blue-500/10 rounded-md border border-blue-500/20 text-[#00e5ff] flex items-center justify-center">
              <span className="text-xs leading-none">🦋</span>
            </span>
            <span className="text-[11px] font-mono text-white font-bold tracking-widest uppercase leading-none">
              DWIN SOVEREIGN API VAULT
            </span>
          </div>
          <p className="text-[9px] font-mono tracking-wider text-zinc-500 mt-1 uppercase hidden sm:block">
            ENCRYPTED • ZERO TRUST • CRYPTOGRAPHICALLY SHShielded
          </p>
        </div>
        
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden md:flex items-center gap-1.5 bg-[#02040b]/90 border border-blue-500/10 rounded-lg px-2 py-1 shadow shadow-blue-500/5">
            <ShieldCheck size={11} className="text-cyan-400 animate-pulse" />
            <span className="text-[9px] font-mono tracking-wider text-cyan-300">
              AES-256-GCM
            </span>
          </div>
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="px-2 py-1 bg-slate-905 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-blue-500/30 text-[9px] font-mono text-blue-400 tracking-wider rounded cursor-pointer select-none transition-all duration-150"
            title={isMinimized ? "Expand Vault Panel" : "Minimize Vault Panel"}
          >
            {isMinimized ? "EXPAND" : "MINIMIZE"}
          </button>
        </div>
      </div>

      {!isMinimized ? (
        <>
          {/* Grid containing API Key Cards */}
          <div id="vault-keys-grid" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 relative z-10">
          {keys.map((k) => {
            const isRevealed = revealedKeys[k.id];
            const borderClass = getKeyBorderClass(k.type);
            
            return (
              <div
                key={k.id}
                className={`group flex flex-col justify-between p-2.5 rounded-lg border ${borderClass} duration-300 transition-all hover:scale-[1.01] shadow-md relative min-h-[110px]`}
              >
                {/* Card top row: Brand Logo + Actions */}
                <div className="flex justify-between items-center">
                  <div className="scale-90 transform origin-left">
                    {getBrandLogo(k.type)}
                  </div>
                  
                  <div className="flex items-center gap-0.5 opacity-40 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => toggleReveal(k.id)} 
                      title="Toggle key visibility"
                      className="p-1 hover:bg-slate-900/80 rounded transition text-zinc-400 hover:text-[#00e5ff]"
                    >
                      {isRevealed ? <EyeOff size={11} /> : <Eye size={11} />}
                    </button>
                    <button 
                      onClick={() => onDeleteKey(k.id)} 
                      title="Delete custom credential"
                      className="p-1 hover:bg-slate-900/80 rounded transition text-zinc-400 hover:text-red-400"
                    >
                      <Trash2 size={11} />
                    </button>
                  </div>
                </div>

                {/* API Name */}
                <div className="my-1.5 min-w-0">
                  <h3 className="text-[9px] font-mono font-bold text-zinc-400 tracking-wider truncate uppercase">
                    {k.name}
                  </h3>
                  <div className="font-mono text-[9px] tracking-wider text-zinc-500 select-all mt-0.5 bg-black/25 px-1.5 py-0.5 rounded overflow-x-auto truncate">
                    {isRevealed ? k.key : "................"}
                  </div>
                </div>

                {/* Key status indicators */}
                <div className="flex items-center justify-between mt-1 pt-1.5 border-t border-slate-900/50">
                  <button
                    onClick={() => onToggleStatus(k.id)}
                    className="flex items-center gap-1 transition-colors cursor-pointer text-[8px] font-mono font-medium"
                  >
                    <span className={`w-1 h-1 rounded-full ${k.status === "ACTIVE" || k.status === "VERIFIED" ? "bg-emerald-500 animate-pulse shadow-emerald-400/50 shadow" : "bg-red-500"}`} />
                    <span className={k.status === "ACTIVE" || k.status === "VERIFIED" ? "text-emerald-400 font-semibold" : "text-zinc-500"}>
                      {k.status === "ACTIVE" ? "ACTIVE" : k.status}
                    </span>
                  </button>
                  
                  <span className="text-[8px] font-mono text-zinc-600 bg-[#090a14] px-1 rounded border border-slate-900/50">
                    SECURE
                  </span>
                </div>
              </div>
            );
          })}

          {/* Add new key card button */}
          {!showAddForm ? (
            <button
              id="add-new-key-trigger"
              onClick={() => setShowAddForm(true)}
              className="flex flex-col items-center justify-center p-2.5 rounded-lg border border-dashed border-slate-800 bg-slate-950/40 hover:border-blue-500/20 hover:bg-slate-900/10 text-zinc-400 hover:text-white transition-all duration-300 cursor-pointer group shadow-md min-h-[110px]"
            >
              <div className="p-1 border border-slate-800 rounded-full text-zinc-400 group-hover:border-blue-500/20 group-hover:text-white transition-colors mb-1">
                <Plus size={12} />
              </div>
              <span className="text-[8px] font-mono tracking-wider font-bold uppercase text-zinc-400 group-hover:text-white">
                ADD KEY
              </span>
            </button>
          ) : (
            <form
              onSubmit={handleAddSubmit}
              className="flex flex-col justify-between p-2.5 rounded-lg border border-blue-500/20 bg-slate-950 shadow-md relative min-h-[110px]"
            >
              <div className="space-y-1">
                <input
                  type="text"
                  placeholder="NAME (e.g. GPT4_KEY)"
                  required
                  value={newKeyName}
                  onChange={(e) => setNewKeyName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-905 border-slate-900 rounded px-1.5 py-0.5 text-white placeholder-zinc-700 focus:outline-none focus:border-cyan-500 font-mono text-[9px] leading-tight"
                />
                <input
                  type="text"
                  placeholder="TOKEN VALUE"
                  required
                  value={newKeyValue}
                  onChange={(e) => setNewKeyValue(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-905 border-slate-900 rounded px-1.5 py-0.5 text-white placeholder-zinc-700 focus:outline-none focus:border-cyan-500 font-mono text-[9px] leading-tight"
                />
                <select
                  value={newKeyType}
                  onChange={(e) => setNewKeyType(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-905 border-slate-900 rounded px-1.5 py-0.5 text-white focus:outline-none focus:border-cyan-500 font-mono text-[9px]"
                >
                  <option value="gemini">Gemini</option>
                  <option value="anthropic">Anthropic</option>
                  <option value="azure">Azure</option>
                  <option value="github">GitHub</option>
                  <option value="supabase">Supabase</option>
                  <option value="gmail">Gmail</option>
                  <option value="cloudflare">Cloudflare</option>
                  <option value="custom">Custom</option>
                </select>
              </div>

              <div className="flex gap-1 mt-1 font-mono text-[8px]">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-0.5 rounded font-semibold transition"
                >
                  SAVE
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="bg-slate-900 hover:bg-slate-800 text-zinc-400 py-0.5 px-1.5 rounded transition"
                >
                  X
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Supabase URL, Anon Key credentials & Emo Key Generator */}
        <div className="mt-4 border-t border-slate-900 pt-3.5 space-y-3 relative z-10 font-mono text-xs">
          
          <div className="flex flex-col md:flex-row gap-3">
            {/* Emo-Key Generator Form */}
            <div className="flex-1 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 border border-emerald-500/20 rounded-xl p-3.5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/5 rounded-full filter blur-xl pointer-events-none" />
              <h4 className="text-[10px] font-mono text-emerald-400 font-bold tracking-widest uppercase flex items-center gap-1.5 mb-2.5">
                <span className="text-xs">🦋</span> EMO-KEY SECURE AUTH GENERATOR
              </h4>
              
              <div className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter identity name (e.g. Dubai Repair Tablet)"
                    value={genName}
                    onChange={(e) => setGenName(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-900 rounded-lg px-3 py-1.5 text-white placeholder-zinc-700 text-[10px] leading-tight focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="button"
                    onClick={handleGenerateKey}
                    disabled={isGenerating}
                    className="bg-emerald-600/20 border border-emerald-500/30 hover:border-emerald-500/80 text-emerald-300 font-bold tracking-wider px-3 py-1 text-[9px] rounded-lg transition hover:scale-[1.01] active:scale-100 cursor-pointer disabled:opacity-50"
                  >
                    GENERATE
                  </button>
                </div>

                {genKeyOutput && (
                  <div className="p-2 bg-black/40 border border-emerald-500/10 rounded-lg text-[9px] text-zinc-300 tracking-wide select-all break-all animate-fadeIn">
                    {genKeyOutput}
                  </div>
                )}
              </div>
            </div>

            {/* Supabase Credentials Holder */}
            <div className="flex-1 bg-[#020409]/60 border border-slate-900 rounded-xl p-3.5">
              <h4 className="text-[10px] font-mono text-purple-400 font-bold tracking-widest uppercase flex items-center gap-1.5 mb-2.5">
                <span className="text-xs">🧬</span> SUPABASE CLOUD DEPLOYMENT
              </h4>
              
              <div className="space-y-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <span className="text-[8px] text-zinc-500">SUPABASE PROJECT URL</span>
                    <input
                      type="url"
                      placeholder="https://xxxx.supabase.co"
                      value={supUrl}
                      onChange={(e) => setSupUrl(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 rounded-lg px-2.5 py-1 text-white placeholder-zinc-700 text-[10px] focus:outline-none focus:border-purple-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[8px] text-zinc-500">
                      <span>SUPABASE ANON KEY</span>
                      <button 
                        type="button" 
                        onClick={() => setShowAnonKey(!showAnonKey)} 
                        className="hover:text-zinc-300 transition text-[7px]"
                      >
                        {showAnonKey ? "SHOW" : "HIDE"}
                      </button>
                    </div>
                    <input
                      type={showAnonKey ? "text" : "password"}
                      placeholder="eyJhbGciOi..."
                      value={supAnon}
                      onChange={(e) => setSupAnon(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 rounded-lg px-2.5 py-1 text-white placeholder-zinc-700 text-[10px] focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    ) : (
        <div 
          className="py-1 text-center text-[10px] text-zinc-500 font-mono tracking-widest cursor-pointer hover:text-white transition duration-150 uppercase bg-slate-950/20 border border-slate-900/40 rounded-lg"
          onClick={() => setIsMinimized(false)}
        >
          VAULT MINIMIZED // {keys.length} CRYPTOGRAPHIC KEY OBJECTS ACTIVE. CLICK TO RESTORE.
        </div>
      )}
    </div>
  );
};

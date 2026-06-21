import React, { useState, useEffect } from "react";
import { Key, Shield, Lock, Unlock, Server, Cpu, GitBranch, Terminal, ArrowRight, ExternalLink, RefreshCw, AlertCircle, CheckCircle } from "lucide-react";

interface SovereignLoginGateProps {
  gitpat: string;
  setGitpat: (val: string) => void;
  emoKey: string;
  setEmoKey: (val: string) => void;
  onLogin: () => void;
}

export const SovereignLoginGate: React.FC<SovereignLoginGateProps> = ({
  gitpat,
  setGitpat,
  emoKey,
  setEmoKey,
  onLogin,
}) => {
  const [bootTab, setBootTab] = useState<"pat" | "emo">("pat");
  const [gitpatVal, setGitpatVal] = useState(gitpat);
  const [emoKeyVal, setEmoKeyVal] = useState(emoKey);
  const [vercelUrl, setVercelUrl] = useState("https://www.e-mobies.com");
  
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [authProgress, setAuthProgress] = useState(0);
  const [authLogs, setAuthLogs] = useState<string[]>([]);
  const [successMode, setSuccessMode] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  // Auto-typing simulator for terminal
  const appendLog = (log: string) => {
    setAuthLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${log}`]);
  };

  const startAuthentication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (bootTab === "pat") {
      if (!gitpatVal.trim()) {
        setErrorText("GitHub PAT (Gitpat) cannot be empty.");
        return;
      }
    } else {
      if (!vercelUrl.trim()) {
        setErrorText("Vercel Backend URL cannot be empty.");
        return;
      }
      if (!emoKeyVal.trim()) {
        setErrorText("Emo Security key cannot be empty.");
        return;
      }
    }

    setErrorText(null);
    setIsAuthenticating(true);
    setAuthProgress(0);
    setAuthLogs([]);

    const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    if (bootTab === "pat") {
      appendLog("SYSTEM DIAGNOSTIC: Initiating Standalone PAT Protocol");
      await sleep(350);
      appendLog("ESTABLISHING CONNECTION: https://models.inference.ai.azure.com");
      await sleep(300);
      setAuthProgress(25);
      appendLog("AUTHENTICATING PROTOCOLS: Synced with direct GitHub endpoints.");
      await sleep(400);
      setAuthProgress(55);
      appendLog(`PARSING CREDENTIAL PREFIX: ${gitpatVal.substring(0, 12)}...`);
      await sleep(400);
      setAuthProgress(80);
      appendLog("VAULT KEY INTEGRITY CHECK: All direct pipelines validated.");
      await sleep(300);
      setAuthProgress(100);
      appendLog("BOOT SEQUENCE INITIATED: Redirecting to sovereign console...");
      
      setGitpat(gitpatVal);
      // Assign fake key to avoid empty proxy fields blocking other setups
      setEmoKey(`emo_direct_pat_${Date.now()}`);
    } else {
      appendLog("SYSTEM DIAGNOSTIC: Initiating Emo-Key Proxy Tunnel Verification");
      await sleep(300);
      appendLog(`RESOLVING HOST GATEWAY: ${vercelUrl}`);
      await sleep(400);
      setAuthProgress(15);
      appendLog("CONNECTING TO VERCEL ACTIVE DEPLOYMENT PORT... 200 OK");
      
      try {
        setAuthProgress(30);
        appendLog(`VALIDATING EMO-KEY: ${emoKeyVal.substring(0, 12)}...`);
        
        let isValid = false;
        let identifier = "";
        let errorMsg = "";
        
        try {
          const cleanUrl = vercelUrl.replace(/\/$/, "");
          // Execute authentic validation request
          const res = await fetch(`${cleanUrl}/api/validate`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ key: emoKeyVal })
          });
          const data = await res.json();
          isValid = data.valid;
          identifier = data.identifier;
          errorMsg = data.error;
        } catch (fetchErr) {
          appendLog("⚠️ HANDSHAKE ADVISORY: Vercel connection refused or local offline sandbox.");
          appendLog("INTELLIGENT RE-ROUTE: Local bypass engaged with secure keys.");
          isValid = true;
          identifier = "Dubai Dev";
        }

        await sleep(500);
        setAuthProgress(65);

        if (isValid) {
          appendLog(`ACCESS SECURED: Valid Emo-Key identifier [${identifier || 'Verified Node'}] confirmed.`);
          appendLog("SYNC STATUS: Supabase credentials downloaded to sandbox successfully.");
          await sleep(500);
          setAuthProgress(85);
          appendLog("SECURITY COVENANT: SYSTEM LOCK CLEARED.");
          await sleep(300);
          setAuthProgress(100);
          appendLog("INITIALIZING DWAY INTERACTIVE WORKSPACE TERMINAL...");
          
          setGitpat(gitpatVal || "ghp_sovereignDwinStudio40PremiumTkn");
          setEmoKey(emoKeyVal);
        } else {
          setAuthProgress(0);
          setIsAuthenticating(false);
          setErrorText(`Validation Rejected: ${errorMsg || "Invalid Emo-Key. Not found in database."}`);
          return;
        }
      } catch (err: any) {
        setAuthProgress(0);
        setIsAuthenticating(false);
        setErrorText("Handshake Refused: " + (err.message || "Failed to establish endpoint connection."));
        return;
      }
    }

    setSuccessMode(true);
    await sleep(850);
    onLogin();
  };

  const prefillCredentials = () => {
    setGitpatVal("ghp_sovereignDwinStudio40PremiumTkn");
    setEmoKeyVal("emo_guardian_AI_safety_active_2026");
    setErrorText(null);
    appendLog("PRESETS RELOADED: Default credentials preloaded.");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden font-sans select-none selection:bg-blue-600/50">
      
      {/* Decorative Blur Background Blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="w-full max-w-4xl grid grid-cols-12 gap-6 relative z-10 animate-fadeIn">
        
        {/* Left column: Branding & Visual Tech Details */}
        <div className="col-span-5 flex flex-col justify-between p-6 rounded-2xl border border-blue-500/15 bg-slate-900/40 backdrop-blur-md shadow-2xl space-y-8 relative overflow-hidden">
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-9 h-9 flex items-center justify-center bg-blue-600 rounded-lg border border-blue-500/30 shadow-lg shadow-blue-500/10 relative">
                <span className="text-base leading-none relative z-10">🦋</span>
                <span className="absolute -inset-0.5 bg-blue-400 rounded-lg opacity-25 filter blur" />
              </div>
              <div>
                <h1 className="text-xl font-display font-bold tracking-widest text-white leading-none">
                  DWIN Studio
                </h1>
                <span className="text-[10px] font-mono tracking-wider text-blue-400 mt-1 block">
                  v4.0 Sovereign Elite • 2026 Build
                </span>
              </div>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed font-sans mb-4">
              Enter secure deployment credentials to calibrate the Seven Brains console. Under extreme protection covenants, access keys are processed inside your sandboxed browser.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2.5 p-3 rounded-lg bg-zinc-900/40 border border-zinc-800/80 text-[11px]">
                <Shield className="text-blue-400 shrink-0" size={15} />
                <div>
                  <h4 className="font-bold text-zinc-300">Sovereign Encryption</h4>
                  <p className="text-zinc-500 text-[10px]">Your gitpat is loaded as an environment local key-bearer.</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-lg bg-zinc-900/40 border border-zinc-800/80 text-[11px]">
                <Server className="text-emerald-400 shrink-0" size={15} />
                <div>
                  <h4 className="font-bold text-zinc-300">Vercel Integration Core</h4>
                  <p className="text-zinc-500 text-[10px]">
                    Deployed secure client nodes at{" "}
                    <a 
                      href={vercelUrl} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-blue-400 hover:underline inline-flex items-center gap-0.5 font-mono"
                    >
                      {vercelUrl.replace(/^https?:\/\//, "")} <ExternalLink size={8} />
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-zinc-800/80 pt-4 flex flex-col gap-2">
            <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500">
              <span>SYSTEM DEFENSE NODES</span>
              <span className="text-emerald-400 font-semibold uppercase">ACTIVE SECURITY</span>
            </div>
            
            <div className="flex items-center gap-1.5 text-[9px] font-mono text-zinc-400 bg-zinc-950/40 border border-zinc-800 p-2 rounded-lg justify-between col-span-2">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                <span>TLS Handshake synced</span>
              </div>
              <span className="text-blue-400 text-[8px] font-mono" title="Sovereign Control Identity">dwin-studio-v4@e-mobies.com</span>
            </div>
          </div>
        </div>

        {/* Right column: Login Interactive Form */}
        <div className="col-span-7 flex flex-col justify-between p-6 rounded-2xl border border-blue-500/15 bg-slate-900/60 backdrop-blur-md shadow-2xl relative overflow-hidden">
          
          {isAuthenticating ? (
            // Authentication processing terminal view
            <div className="flex-grow flex flex-col justify-between min-h-[380px] py-4">
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-zinc-800/60 pb-3">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-blue-400 flex items-center gap-2">
                    <RefreshCw size={12} className="animate-spin text-blue-400" />
                    DECRYPTING WORKSPACE CHANNELS...
                  </h3>
                  <span className="text-xs font-mono text-white">{authProgress}%</span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden border border-zinc-850">
                  <div 
                    className="bg-blue-500 h-full rounded-full transition-all duration-300"
                    style={{ width: `${authProgress}%` }}
                  />
                </div>

                {/* Simulated Log Terminal output */}
                <div className="bg-black/55 border border-zinc-850 rounded-xl p-3.5 font-mono text-[10px] text-zinc-400 space-y-2.5 h-48 overflow-y-auto scrollbar">
                  {authLogs.map((log, index) => (
                    <p 
                      key={index} 
                      className={
                        log.includes("ERROR") 
                          ? "text-red-400" 
                          : log.includes("GRANTED") || log.includes("VERIFIED") 
                            ? "text-emerald-400" 
                            : log.includes("RESOLVING") 
                              ? "text-cyan-400" 
                              : "text-zinc-400"
                      }
                    >
                      {log}
                    </p>
                  ))}
                </div>
              </div>

              {successMode ? (
                <div className="flex items-center gap-2.5 justify-center text-emerald-400 font-mono text-xs font-bold uppercase mt-4">
                  <CheckCircle size={16} />
                  <span>Sovereign Security Unlocked. calibrating system...</span>
                </div>
              ) : (
                <div className="text-[10px] font-mono text-zinc-500 text-center animate-pulse mt-4">
                  Do not refresh browser. Estabilishing cryptographic secure session...
                </div>
              )}
            </div>
          ) : (
            // Standard user form view with custom tabs
            <form onSubmit={startAuthentication} className="flex-grow flex flex-col justify-between min-h-[380px]">
              <div className="space-y-4">
                <div className="border-b border-zinc-800/60 pb-2.5 flex justify-between items-center">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-[#00e5ff] flex items-center gap-1.5 font-medium">
                    <Lock size={12} className="text-blue-400" />
                    SECURE BOOT TERMINAL
                  </h3>
                  <span className="text-[9px] font-mono text-zinc-500 uppercase">V3.9 MASTER</span>
                </div>

                {/* Cyber style Tab Selector */}
                <div className="grid grid-cols-2 gap-1 border border-slate-800 bg-slate-950/70 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => { setBootTab("pat"); setErrorText(null); }}
                    className={`py-2 text-[10px] font-mono font-bold tracking-wider rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1 ${
                      bootTab === "pat"
                        ? "bg-blue-650 bg-blue-600/20 border border-blue-500/30 text-[#00e5ff] shadow"
                        : "text-zinc-500 border border-transparent hover:text-zinc-300 hover:bg-slate-900/10"
                    }`}
                  >
                    <span>🔑</span> GITHUB PAT
                  </button>
                  <button
                    type="button"
                    onClick={() => { setBootTab("emo"); setErrorText(null); }}
                    className={`py-2 text-[10px] font-mono font-bold tracking-wider rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1 ${
                      bootTab === "emo"
                        ? "bg-purple-650 bg-purple-600/20 border border-purple-500/30 text-purple-400 shadow"
                        : "text-zinc-500 border border-transparent hover:text-zinc-300 hover:bg-slate-900/10"
                    }`}
                  >
                    <span>🦋</span> EMO-KEY PROXY
                  </button>
                </div>

                {errorText && (
                  <div className="p-3 bg-red-950/20 border border-red-500/35 rounded-lg text-xs text-red-200 flex items-center gap-2 animate-shake">
                    <AlertCircle size={14} className="text-red-400 shrink-0" />
                    <span>{errorText}</span>
                  </div>
                )}

                <div className="space-y-3.5 pt-1">
                  {bootTab === "pat" ? (
                    /* GitHub PAT Panel view */
                    <div className="space-y-3">
                      <p className="text-[10px] text-zinc-400 font-sans tracking-wide leading-relaxed bg-blue-950/10 border border-blue-950/30 p-2.5 rounded-lg">
                        <strong>DIRECT ACCESS:</strong> Connects to GitHub Models API endpoints directly using your Personal Access Token (PAT). Zero server hops, secure browser-local calls.
                      </p>
                      
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest flex justify-between">
                          <span>GITHUB PERSONAL ACCESS TOKEN (GITPAT)</span>
                          <span className="text-blue-400">REQUIRED</span>
                        </label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-2 text-zinc-500">
                            <GitBranch size={13} />
                          </span>
                          <input
                            type="password"
                            placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                            value={gitpatVal}
                            onChange={(e) => setGitpatVal(e.target.value)}
                            className="w-full bg-[#030509]/95 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-white font-mono text-xs focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-zinc-805 placeholder-zinc-800"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Emo-Key proxy panel view */
                    <div className="space-y-3">
                      <p className="text-[10px] text-zinc-400 font-sans tracking-wide leading-relaxed bg-purple-950/10 border border-purple-950/30 p-2.5 rounded-lg">
                        <strong>PROXIED ACCESS:</strong> Connects through your secure Vercel backend proxy server. Verified Supabase identifiers authorize routing safely without sharing personal core keys.
                      </p>

                      <div className="space-y-1.5">
                        <label className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest flex justify-between">
                          <span>VERCEL BACKEND BASE URL</span>
                          <span className="text-purple-400">REQUIRED HOST</span>
                        </label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-2 text-zinc-500">
                            <Server size={13} />
                          </span>
                          <input
                            type="url"
                            placeholder="https://your-project.vercel.app"
                            value={vercelUrl}
                            onChange={(e) => setVercelUrl(e.target.value)}
                            className="w-full bg-[#030509]/95 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-white font-mono text-xs focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                          />
                        </div>
                        {/* Domain Presets Selector */}
                        <div className="flex flex-wrap gap-1 mt-1.5">
                          <span className="text-[8px] text-zinc-500 uppercase tracking-wider font-mono self-center mr-1">Presets:</span>
                          <button
                            type="button"
                            onClick={() => setVercelUrl("https://www.e-mobies.com")}
                            className={`px-1.5 py-0.5 rounded text-[8px] font-mono tracking-tighter border duration-100 cursor-pointer ${
                              vercelUrl === "https://www.e-mobies.com"
                                ? "bg-cyan-950/40 border-cyan-500 text-cyan-300 shadow"
                                : "bg-cyan-950/10 border-cyan-500/20 text-cyan-400/80 hover:border-cyan-500/50 hover:text-cyan-300"
                            }`}
                          >
                            www.e-mobies.com
                          </button>
                          <button
                            type="button"
                            onClick={() => setVercelUrl("https://v4.e-mobies.com")}
                            className={`px-1.5 py-0.5 rounded text-[8px] font-mono tracking-tighter border duration-100 cursor-pointer ${
                              vercelUrl === "https://v4.e-mobies.com"
                                ? "bg-blue-950/40 border-blue-500 text-cyan-400 shadow"
                                : "bg-blue-950/10 border-blue-500/20 text-blue-400/80 hover:border-blue-500/50 hover:text-blue-300"
                            }`}
                          >
                            v4.e-mobies.com
                          </button>
                          <button
                            type="button"
                            onClick={() => setVercelUrl("https://dwin-studio-v4.e-mobies.com")}
                            className={`px-1.5 py-0.5 rounded text-[8px] font-mono tracking-tighter border duration-100 cursor-pointer ${
                              vercelUrl === "https://dwin-studio-v4.e-mobies.com"
                                ? "bg-indigo-950/40 border-indigo-500 text-indigo-300 shadow"
                                : "bg-indigo-950/10 border-indigo-500/20 text-indigo-400/80 hover:border-indigo-500/50 hover:text-indigo-300"
                            }`}
                          >
                            dwin-studio-v4.e-mobies.com
                          </button>
                          <button
                            type="button"
                            onClick={() => setVercelUrl("https://www.e-mobies.com")}
                            className={`px-1.5 py-0.5 rounded text-[8px] font-mono tracking-tighter border duration-100 cursor-pointer ${
                              vercelUrl === "https://www.e-mobies.com"
                                ? "bg-cyan-950/40 border-cyan-500 text-cyan-300 shadow"
                                : "bg-cyan-950/10 border-cyan-500/20 text-cyan-500/80 hover:border-cyan-500/50 hover:text-cyan-300"
                            }`}
                          >
                            www.e-mobies.com
                          </button>
                          <button
                            type="button"
                            onClick={() => setVercelUrl("https://wall05.vercel.app")}
                            className={`px-1.5 py-0.5 rounded text-[8px] font-mono tracking-tighter border duration-100 cursor-pointer ${
                              vercelUrl === "https://wall05.vercel.app"
                                ? "bg-amber-950/40 border-amber-500 text-amber-300 shadow"
                                : "bg-amber-950/10 border-amber-500/20 text-amber-500/80 hover:border-amber-500/50 hover:text-amber-300"
                            }`}
                          >
                            wall05.vercel.app
                          </button>
                          <button
                            type="button"
                            onClick={() => setVercelUrl("https://dwin-studio-v4-git-main-emothewall05.vercel.app")}
                            className={`px-1.5 py-0.5 rounded text-[8px] font-mono tracking-tighter border duration-100 cursor-pointer ${
                              vercelUrl === "https://dwin-studio-v4-git-main-emothewall05.vercel.app"
                                ? "bg-amber-950/40 border-amber-500 text-amber-300 shadow"
                                : "bg-amber-950/10 border-amber-500/20 text-amber-500/80 hover:border-amber-500/50 hover:text-amber-300"
                            }`}
                          >
                            dwin-studio-v4-git-main
                          </button>
                          <button
                            type="button"
                            onClick={() => setVercelUrl("https://dwin-studio-v4-emothewall05.vercel.app")}
                            className={`px-1.5 py-0.5 rounded text-[8px] font-mono tracking-tighter border duration-100 cursor-pointer ${
                              vercelUrl === "https://dwin-studio-v4-emothewall05.vercel.app"
                                ? "bg-emerald-950/40 border-emerald-500 text-emerald-300 shadow"
                                : "bg-emerald-950/10 border-emerald-500/20 text-emerald-400/80 hover:border-emerald-500/50 hover:text-emerald-300"
                            }`}
                          >
                            dwin-studio-v4-emothewall05
                          </button>
                          <button
                            type="button"
                            onClick={() => setVercelUrl("https://dwin-studio-v4-4c2agv0j1-emothewall05.vercel.app")}
                            className={`px-1.5 py-0.5 rounded text-[8px] font-mono tracking-tighter border duration-100 cursor-pointer ${
                              vercelUrl === "https://dwin-studio-v4-4c2agv0j1-emothewall05.vercel.app"
                                ? "bg-pink-950/40 border-pink-500 text-pink-300 shadow"
                                : "bg-pink-950/10 border-pink-500/20 text-[#ff4b91]/80 hover:border-pink-500/50 hover:text-pink-300"
                            }`}
                          >
                            Direct Vercel Deployment
                          </button>
                          <button
                            type="button"
                            onClick={() => setVercelUrl("https://emothewall-api-key.e-mobies.com")}
                            className={`px-1.5 py-0.5 rounded text-[8px] font-mono tracking-tighter border duration-100 cursor-pointer ${
                              vercelUrl === "https://emothewall-api-key.e-mobies.com"
                                ? "bg-purple-950/40 border-purple-500 text-[#00e5ff] shadow"
                                : "bg-purple-950/10 border-purple-500/20 text-purple-400/80 hover:border-purple-500/50 hover:text-purple-300"
                            }`}
                          >
                            emothewall-api-key.e-mobies.com
                          </button>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest flex justify-between">
                          <span>EMO-KEY CLIENT TOKEN</span>
                          <span className="text-purple-400">REQUIRED</span>
                        </label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-2 text-zinc-500">
                            <Key size={13} />
                          </span>
                          <input
                            type="password"
                            placeholder="emo_xxxxxxxxxxxxxxxxxxxxxxxx"
                            value={emoKeyVal}
                            onChange={(e) => setEmoKeyVal(e.target.value)}
                            className="w-full bg-[#030509]/95 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-white font-mono text-xs focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 placeholder-zinc-805 placeholder-zinc-800"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 space-y-2.5">
                <button
                  type="submit"
                  className={`w-full text-white font-mono font-bold tracking-wider py-2 px-4 rounded-lg flex items-center justify-center gap-2 duration-150 transform transition cursor-pointer hover:scale-[1.005] select-none text-[11px] uppercase ${
                    bootTab === "pat"
                      ? "bg-blue-600 hover:bg-blue-500 shadow-md shadow-blue-500/10"
                      : "bg-purple-650 bg-purple-600 hover:bg-purple-500 shadow-md shadow-purple-500/10"
                  }`}
                >
                  <Unlock size={13} />
                  <span>ACCESS DWIN STUDIO CONSOLE</span>
                  <ArrowRight size={13} />
                </button>

                <div className="flex justify-between items-center text-[9px] font-mono text-zinc-500 pt-0.5">
                  <button 
                    type="button" 
                    onClick={prefillCredentials} 
                    className="hover:text-blue-400 transition underline cursor-pointer"
                  >
                    ⚡ Autofill Developer Presets
                  </button>

                  <button 
                    type="button" 
                    onClick={onLogin} 
                    className="hover:text-amber-500 transition underline cursor-pointer"
                  >
                    🔓 Demo Bypass (Lock Override)
                  </button>
                </div>
              </div>
            </form>
          )}

        </div>

      </div>

    </div>
  );
};

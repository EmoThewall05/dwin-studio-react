import React, { useState, useRef, useEffect } from "react";
import { ChatMessage } from "../types";
import { 
  Send, Bot, CornerDownLeft, Sparkles, AlertCircle, Trash2, 
  Paperclip, Mic, ArrowDownCircle, RefreshCw, Cpu
} from "lucide-react";

interface ChatConsoleProps {
  messages: ChatMessage[];
  onSubmitMessage: (msg: string) => void;
  onClearChat: () => void;
  isLoading: boolean;
  activeEngine: string;
  highThinking: boolean;
  prefillPrompt: string;
  setPrefillPrompt: (prompt: string) => void;
  voiceActive: boolean;
}

export const ChatConsole: React.FC<ChatConsoleProps> = ({
  messages,
  onSubmitMessage,
  onClearChat,
  isLoading,
  activeEngine,
  highThinking,
  prefillPrompt,
  setPrefillPrompt,
  voiceActive,
}) => {
  const [inputVal, setInputVal] = useState("");
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Sync with prefill prompts from quick actions list
  useEffect(() => {
    if (prefillPrompt) {
      setInputVal(prefillPrompt);
      // Reset after setting
      setPrefillPrompt("");
    }
  }, [prefillPrompt]);

  // Handle scrolling down safely on new messages
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim() || isLoading) return;
    onSubmitMessage(inputVal);
    setInputVal("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const [isMinimized, setIsMinimized] = useState(false);

  return (
    <div id="chat-console-panel" className={`futuristic-dwin-card p-4 flex flex-col justify-between ${isMinimized ? '' : 'min-h-[350px] md:min-h-[440px]'} h-full overflow-hidden`}>
      
      {/* Glow highlight inside chat panel */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/15 via-blue-400/10 to-transparent" />

      {/* Header section of chat block */}
      <div className="flex justify-between items-center pb-2.5 border-b border-slate-900 mb-3.5 shrink-0">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="p-1.5 bg-blue-500/10 rounded-lg border border-blue-500/20 text-[#00e5ff] flex items-center justify-center">
            <span className="text-xs leading-none">🦋</span>
          </span>
          <h3 className="text-xs font-mono uppercase tracking-widest text-[#00e5ff] font-bold flex items-center gap-1.5 truncate">
            DWIN CONSOLE
          </h3>
          <span className="text-[9px] font-mono text-zinc-400 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800 truncate hidden sm:inline-block">
            {activeEngine}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={onClearChat}
            title="Clear active workspace conversation history"
            className="flex items-center gap-1 text-[9px] font-mono text-zinc-500 hover:text-red-400 transition cursor-pointer bg-slate-950 px-2 py-1 rounded border border-slate-900 hover:border-red-500/20"
          >
            <Trash2 size={10} />
            CLEAR
          </button>
          
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="text-[9px] font-mono font-medium tracking-wide bg-slate-955 bg-slate-900 hover:bg-slate-800 text-zinc-400 px-1.5 py-1 border border-slate-800 rounded select-none cursor-pointer"
          >
            {isMinimized ? "EXPAND" : "MINIMIZE"}
          </button>
        </div>
      </div>

      {!isMinimized ? (
        <>
          {/* Message Feed Display */}
          <div id="messages-scroller" className="flex-1 overflow-y-auto space-y-3.5 mb-3.5 pr-1 scrollbar select-text">
        {messages.map((msg) => {
          const isUser = msg.role === "user";
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? "items-end" : "items-start"} max-w-full animate-fadeIn`}
            >
              {/* Header/Sender info */}
              <div className="flex items-center gap-1.5 mb-1 px-1 text-[9px] font-mono select-none">
                {isUser ? (
                  <>
                    <span className="text-blue-400">OPERATOR (DUBAI, UAE)</span>
                    <span className="text-zinc-650 text-zinc-500">|</span>
                    <span className="text-zinc-500">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </>
                ) : (
                  <>
                    <span className="text-cyan-400">🦋 SEVEN BRAINS: {msg.engine}</span>
                    <span className="text-zinc-650 text-zinc-500">|</span>
                    <span className="text-zinc-500">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </>
                )}
              </div>

              {/* Message frame with beautiful glassmorphism */}
              <div
                className={`p-3.5 px-4 rounded-xl text-xs font-sans border leading-relaxed max-w-[85%] whitespace-pre-wrap break-words transition-all duration-200 ${
                  isUser
                    ? "bg-[#0c0d1b] border-blue-500/25 text-blue-50 hover:border-blue-500/40 shadow-blue-500/5 shadow"
                    : "bg-[#030409]/90 border-slate-900 text-zinc-200 hover:border-blue-500/10"
                }`}
              >
                {msg.content}
              </div>
            </div>
          );
        })}

        {/* Loading / Deep Reasoning Animating State */}
        {isLoading && (
          <div className="flex flex-col items-start max-w-full">
            <div className="flex items-center gap-1.5 mb-1 px-1 text-[9px] font-mono text-cyan-400 select-none">
              <span>SUMMONING SEVEN BRAINS...</span>
            </div>
            
            <div className="p-4 rounded-xl text-xs font-mono bg-[#030409]/95 border border-slate-900 text-blue-300 shadow-md max-w-[85%] flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <RefreshCw size={14} className="animate-spin text-cyan-400" />
                <span className="text-[10px] tracking-wide text-zinc-400 font-sans">
                  AI is calculating a deep reasoning pathway...
                </span>
              </div>
              
              {highThinking && (
                <div className="text-[9px] text-cyan-400 border-t border-slate-900 pt-2 flex items-center gap-1.5 font-medium tracking-wide">
                  <Sparkles size={11} className="animate-pulse" />
                  <span>HIGH INTELLECT MODE: Complete telemetry & codebase calibration active</span>
                </div>
              )}
            </div>
          </div>
        )}
        <div ref={chatBottomRef} />
      </div>

      {/* Input controls frame */}
      <form onSubmit={handleSubmit} className="shrink-0 pt-3 border-t border-slate-900">
        
        {/* Status indicator bar inline details */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 mb-2 text-[9px] font-mono text-zinc-500">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1">
              <span className="text-[10px] mr-0.5">🦋</span>
              ACTIVE CORE: <span className="text-white font-medium">{activeEngine}</span>
            </span>
            <span className="text-zinc-[750] text-[#121424]">•</span>
            <span>THINKING LEVEL: {highThinking ? "MAX" : "STANDARD"}</span>
          </div>

          <div className="flex items-center gap-1">
            <span className="text-zinc-500">INPUT PROTOCOL: UTF-8 SECURE</span>
          </div>
        </div>

        {/* Real-world Input block with buttons */}
        <div className="relative flex items-center bg-[#030409]/95 border border-slate-900 focus-within:border-blue-500/35 rounded-xl p-2 pl-3 group duration-200 transition-all">
          
          {/* Pre-input static icon of Dwin Butterfly */}
          <div className="text-cyan-400 mr-2 flex items-center">
            <span className="text-sm">🦋</span>
          </div>

          <textarea
            rows={1}
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Ask Dwin brains anything... (${highThinking ? 'Max Intelligence' : 'Standard Intelligence'})`}
            className="flex-1 bg-transparent border-0 text-zinc-100 text-xs placeholder-zinc-500 focus:outline-none resize-none pr-12 max-h-24 scrollbar leading-relaxed align-middle py-1 font-sans"
          />

          <div className="absolute right-2 flex items-center gap-1.5">
            {/* Simulation attachment buttons */}
            <button
              type="button"
              title="Add File Context or Image"
              onClick={() => setInputVal(prev => prev + " [FILEATTACHMENT_SIM] ")}
              className="p-1.5 hover:bg-slate-900 hover:text-cyan-400 text-zinc-500 rounded-lg transition"
            >
              <Paperclip size={13} />
            </button>
            
            <button
              type="button"
              title="Toggle microphone"
              className={`p-1.5 rounded-lg transition ${
                voiceActive 
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 animate-pulse" 
                  : "hover:bg-slate-900 text-zinc-500 hover:text-cyan-400"
              }`}
            >
              <Mic size={13} />
            </button>

            {/* Submit Arrow button */}
            <button
              type="submit"
              disabled={isLoading || !inputVal.trim()}
              className={`p-2 rounded-lg font-medium transition cursor-pointer flex items-center justify-center ${
                inputVal.trim() && !isLoading
                  ? "bg-blue-600 hover:bg-blue-500 text-white shadow shadow-blue-500/20"
                  : "bg-slate-900 text-zinc-650 cursor-not-allowed border border-[#161a2e]/30"
              }`}
            >
              <Send size={11} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </form>
        </>
      ) : (
        <div 
          className="py-2 text-center text-[10px] text-zinc-500 font-mono tracking-widest cursor-pointer hover:text-white transition duration-150 uppercase bg-slate-950/20 border border-slate-900/40 rounded-lg"
          onClick={() => setIsMinimized(false)}
        >
          CHAT INTERCONNECT STANDBY // CONSOLE STREAM SUSPENDED. CLICK TO RESTORE.
        </div>
      )}
      
    </div>
  );
};

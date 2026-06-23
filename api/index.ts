import type { VercelRequest, VercelResponse } from '@vercel/node';

const defaultState = {
  keys: [],
  projects: [
    { id: "proj-1", name: "Dwin Studio V4", desc: "Command center UI" },
    { id: "proj-2", name: "Ddott TV", desc: "Watch and earn platform" },
    { id: "proj-3", name: "TheWall Web3", desc: "Crypto wallet" },
  ],
  chats: [
    {
      id: "welcome-1",
      role: "model",
      content: "Dwin Studio V4 online. Seven Brains ready. Type a command to begin.",
      timestamp: new Date().toISOString(),
      engine: "GEMINI Ultra 1.5",
    }
  ],
  settings: {
    activeEngine: "GEMINI Ultra 1.5",
    highThinking: true,
    brainsCount: 7,
    chainsCount: 6,
    syncSpeed: "Fast",
  }
};

let stateStore = { ...defaultState };

export default function handler(req: VercelRequest, res: VercelResponse) {
  const url = req.url || "";

  if (url.includes("/api/state/reset") && req.method === "POST") {
    stateStore = { ...defaultState };
    return res.status(200).json({ state: stateStore });
  }

  if (url.includes("/api/state")) {
    if (req.method === "GET") {
      return res.status(200).json(stateStore);
    }
    if (req.method === "POST") {
      stateStore = { ...stateStore, ...req.body };
      return res.status(200).json(stateStore);
    }
  }

  return res.status(404).json({ error: "Route not found" });
}

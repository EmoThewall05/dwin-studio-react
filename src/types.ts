export interface ApiKey {
  id: string;
  name: string;
  key: string;
  status: "ACTIVE" | "VERIFIED" | "INACTIVE";
  type: string;
}

export interface ProjectContext {
  id: string;
  name: string;
  desc: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: string;
  engine: string;
  mode?: string;
}

export interface AppState {
  keys: ApiKey[];
  projects: ProjectContext[];
  chats: ChatMessage[];
  settings: {
    syncSpeed: string;
    brainsCount: number;
    chainsCount: number;
    activeEngine: string;
    voiceMode: boolean;
    highThinking: boolean;
  };
}

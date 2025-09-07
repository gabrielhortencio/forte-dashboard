import { create } from 'zustand';

interface LogEntry {
  id: string;
  timestamp: string;
  who: string;
  what: string;
  meta: Record<string, unknown>; // JSON object
}

interface LogsState {
  logs: LogEntry[];
  addLog: (log: LogEntry) => void;
}

export const useLogsStore = create<LogsState>((set) => ({
  logs: [],
  addLog: (log) => set((state) => ({ logs: [...state.logs, log] })),
}));



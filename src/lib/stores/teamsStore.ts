import { create } from 'zustand';

interface Team {
  id: string;
  name: string;
  foreman: string;
  phone: string;
  jobsWeekly: number;
  boxesWeekly: number;
}

interface TeamsState {
  teams: Team[];
  addTeam: (team: Team) => void;
  updateTeam: (team: Team) => void;
  deleteTeam: (id: string) => void;
}

export const useTeamsStore = create<TeamsState>((set) => ({
  teams: [],
  addTeam: (team) => set((state) => ({ teams: [...state.teams, team] })),
  updateTeam: (updatedTeam) =>
    set((state) => ({
      teams: state.teams.map((team) =>
        team.id === updatedTeam.id ? updatedTeam : team
      ),
    })),
  deleteTeam: (id) =>
    set((state) => ({ teams: state.teams.filter((team) => team.id !== id) })),
}));



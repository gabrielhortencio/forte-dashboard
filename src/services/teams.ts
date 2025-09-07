import { useTeamsStore } from "@/lib/stores/teamsStore";

interface Team {
  id: string;
  name: string;
  foreman: string;
  phone: string;
  jobsWeekly: number;
  boxesWeekly: number;
}

export const teamsService = {
  list: async (): Promise<Team[]> => {
    return useTeamsStore.getState().teams;
  },
  create: async (team: Team): Promise<Team> => {
    useTeamsStore.getState().addTeam(team);
    return team;
  },
  update: async (team: Team): Promise<Team> => {
    useTeamsStore.getState().updateTeam(team);
    return team;
  },
  delete: async (id: string): Promise<void> => {
    useTeamsStore.getState().deleteTeam(id);
  },
};



import { useJobsStore } from "@/lib/stores/jobsStore";

interface Job {
  id: string;
  title: string;
  project: string;
  team: string;
  status: string;
  priority: string;
  boxesInstalled: number;
  boxesTotal: number;
  deadline: string;
}

export const jobsService = {
  list: async (): Promise<Job[]> => {
    return useJobsStore.getState().jobs;
  },
  create: async (job: Job): Promise<Job> => {
    useJobsStore.getState().addJob(job);
    return job;
  },
  update: async (job: Job): Promise<Job> => {
    useJobsStore.getState().updateJob(job);
    return job;
  },
  delete: async (id: string): Promise<void> => {
    useJobsStore.getState().deleteJob(id);
  },
};



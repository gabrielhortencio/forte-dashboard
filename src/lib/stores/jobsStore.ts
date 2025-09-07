import { create } from 'zustand';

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

interface JobsState {
  jobs: Job[];
  addJob: (job: Job) => void;
  updateJob: (job: Job) => void;
  deleteJob: (id: string) => void;
}

export const useJobsStore = create<JobsState>((set) => ({
  jobs: [],
  addJob: (job) => set((state) => ({ jobs: [...state.jobs, job] })),
  updateJob: (updatedJob) =>
    set((state) => ({
      jobs: state.jobs.map((job) =>
        job.id === updatedJob.id ? updatedJob : job
      ),
    })),
  deleteJob: (id) =>
    set((state) => ({ jobs: state.jobs.filter((job) => job.id !== id) })),
}));



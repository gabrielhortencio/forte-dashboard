import { create } from 'zustand';

interface Report {
  id: string;
  title: string;
  date: string;
  content: Record<string, unknown>; // Can be a complex object representing report data
}

interface ReportsState {
  reports: Report[];
  addReport: (report: Report) => void;
  updateReport: (report: Report) => void;
  deleteReport: (id: string) => void;
}

export const useReportsStore = create<ReportsState>((set) => ({
  reports: [],
  addReport: (report) => set((state) => ({ reports: [...state.reports, report] })),
  updateReport: (updatedReport) =>
    set((state) => ({
      reports: state.reports.map((report) =>
        report.id === updatedReport.id ? updatedReport : report
      ),
    })),
  deleteReport: (id) =>
    set((state) => ({ reports: state.reports.filter((report) => report.id !== id) })),
}));



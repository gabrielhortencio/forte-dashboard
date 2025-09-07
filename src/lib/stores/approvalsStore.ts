import { create } from 'zustand';

interface Approval {
  id: string;
  type: string;
  description: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  notes?: string;
}

interface ApprovalsState {
  approvals: Approval[];
  addApproval: (approval: Approval) => void;
  updateApproval: (approval: Approval) => void;
  deleteApproval: (id: string) => void;
}

export const useApprovalsStore = create<ApprovalsState>((set) => ({
  approvals: [],
  addApproval: (approval) => set((state) => ({ approvals: [...state.approvals, approval] })),
  updateApproval: (updatedApproval) =>
    set((state) => ({
      approvals: state.approvals.map((approval) =>
        approval.id === updatedApproval.id ? updatedApproval : approval
      ),
    })),
  deleteApproval: (id) =>
    set((state) => ({ approvals: state.approvals.filter((approval) => approval.id !== id) })),
}));



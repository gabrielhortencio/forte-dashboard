import { useApprovalsStore } from "@/lib/stores/approvalsStore";

interface Approval {
  id: string;
  type: string;
  description: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  notes?: string;
}

export const approvalsService = {
  list: async (): Promise<Approval[]> => {
    return useApprovalsStore.getState().approvals;
  },
  create: async (approval: Approval): Promise<Approval> => {
    useApprovalsStore.getState().addApproval(approval);
    return approval;
  },
  update: async (approval: Approval): Promise<Approval> => {
    useApprovalsStore.getState().updateApproval(approval);
    return approval;
  },
  approve: async (id: string, notes?: string): Promise<Approval | undefined> => {
    const approval = useApprovalsStore.getState().approvals.find(a => a.id === id);
    if (approval) {
      const updatedApproval: Approval = { ...approval, status: 'Approved' as const, notes };
      useApprovalsStore.getState().updateApproval(updatedApproval);
      return updatedApproval;
    }
    return undefined;
  },
  reject: async (id: string, notes?: string): Promise<Approval | undefined> => {
    const approval = useApprovalsStore.getState().approvals.find(a => a.id === id);
    if (approval) {
      const updatedApproval: Approval = { ...approval, status: 'Rejected' as const, notes };
      useApprovalsStore.getState().updateApproval(updatedApproval);
      return updatedApproval;
    }
    return undefined;
  },
  delete: async (id: string): Promise<void> => {
    useApprovalsStore.getState().deleteApproval(id);
  },
};



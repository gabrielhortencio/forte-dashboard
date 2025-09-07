import { useBoxesStore } from "@/lib/stores/boxesStore";

interface Box {
  id: string;
  jobId: string;
  name: string;
  number: string;
  street: string;
  notes: string;
  status: 'Pendente' | 'Instalada';
}

export const boxesService = {
  list: async (): Promise<Box[]> => {
    return useBoxesStore.getState().boxes;
  },
  create: async (box: Box): Promise<Box> => {
    useBoxesStore.getState().addBox(box);
    return box;
  },
  update: async (box: Box): Promise<Box> => {
    useBoxesStore.getState().updateBox(box);
    return box;
  },
  delete: async (id: string): Promise<void> => {
    useBoxesStore.getState().deleteBox(id);
  },
};



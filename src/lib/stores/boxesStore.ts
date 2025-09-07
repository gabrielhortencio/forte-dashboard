import { create } from 'zustand';

interface Box {
  id: string;
  jobId: string;
  name: string;
  number: string;
  street: string;
  notes: string;
  status: 'Pendente' | 'Instalada';
}

interface BoxesState {
  boxes: Box[];
  addBox: (box: Box) => void;
  updateBox: (box: Box) => void;
  deleteBox: (id: string) => void;
}

export const useBoxesStore = create<BoxesState>((set) => ({
  boxes: [],
  addBox: (box) => set((state) => ({ boxes: [...state.boxes, box] })),
  updateBox: (updatedBox) =>
    set((state) => ({
      boxes: state.boxes.map((box) =>
        box.id === updatedBox.id ? updatedBox : box
      ),
    })),
  deleteBox: (id) =>
    set((state) => ({ boxes: state.boxes.filter((box) => box.id !== id) })),
}));



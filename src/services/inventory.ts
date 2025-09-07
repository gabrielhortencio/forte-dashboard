import { useInventoryStore } from "@/lib/stores/inventoryStore";

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  stock: number;
  minStock: number;
}

export const inventoryService = {
  list: async (): Promise<InventoryItem[]> => {
    return useInventoryStore.getState().items;
  },
  create: async (item: InventoryItem): Promise<InventoryItem> => {
    useInventoryStore.getState().addItem(item);
    return item;
  },
  update: async (item: InventoryItem): Promise<InventoryItem> => {
    useInventoryStore.getState().updateItem(item);
    return item;
  },
  delete: async (id: string): Promise<void> => {
    useInventoryStore.getState().deleteItem(id);
  },
};



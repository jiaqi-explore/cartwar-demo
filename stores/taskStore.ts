// Minimal global store for: Planning (Listing) -> Task creation -> Shopping execution -> Completion -> Goal
// Persistence: optional — use zustand persist middleware when needed.

import { create } from "zustand";

export type TabKey = "listing" | "shopping" | "goal";

export type FlowPhase = "planning" | "active" | "completed";

export type ItemSource = "manual" | "scan";

export type ItemStatus =
  | "planned"
  | "consideration"
  | "in_list"
  | "scanned";

export type Item = {
  id: string;
  name: string;
  iconType?: "emoji" | "asset";
  iconValue?: string;
  imageUrl?: string;
  estPrice?: number;
  minPrice?: number;
  maxPrice?: number;
  finalPrice?: number;
  quantity?: number;
  status: ItemStatus;
  source: ItemSource;
};

export type Budget = {
  limit: number;
  spent: number;
  tax: number;
  currency: "USD";
};

export type Task = {
  id: string;
  title: string;
  createdAt: number;
  status: FlowPhase;
  items: Item[];
  scannedCount: number;
  totalCount: number;
  /** Set when task is finalized; used to compute savings (limit - spent) */
  budgetAtCompletion?: { limit: number; spent: number };
};

export type Goal = {
  targetAmount: number;
};

export type UserState = {
  coins: number;
};

export type ListingDraft = {
  budgetLimitDraft: number | null;
  selectedItems: Item[];
  considerationItems: Item[];
};

export type AppState = {
  activeTab: TabKey;
  listingDraft: ListingDraft;
  budget: Budget;
  currentTask: Task | null;
  completedTasks: Task[];
  goal: Goal;
  user: UserState;
  ui: {
    showCongrats: boolean;
    showCheckoutConfirm: boolean;
  };
};

export type AppActions = {
  setActiveTab: (tab: TabKey) => void;
  setBudgetLimitDraft: (limit: number) => void;
  addPlannedItem: (item: Omit<Item, "status" | "source">) => void;
  movePlannedToConsideration: (itemId: string) => void;
  removeDraftItem: (itemId: string) => void;
  setDraftItemQuantity: (itemId: string, quantity: number) => void;
  saveAsTask: (params?: { title?: string }) => void;
  setTax: (tax: number) => void;
  scanItem: (params: {
    itemId: string;
    finalPrice: number;
    quantity?: number;
  }) => void;
  unscanItem: (itemId: string) => void;
  checkCompletion: () => boolean;
  /** Mark task completed and keep in store; caller navigates to /shopping/congratulations */
  completeTaskAndGoCongrats: () => void;
  /** Push task to completedTasks, clear currentTask, set tab to goal; caller navigates to /goal */
  finalizeTaskAndGoGoal: () => void;
  setShowCheckoutConfirm: (show: boolean) => void;
  setGoalTargetAmount: (amount: number) => void;
  resetDraft: () => void;
  resetAll: () => void;
};

// --- Selectors (derived from state; use with useTaskStore(selectX) ---

export function selectTotalSavings(state: AppState): number {
  return state.completedTasks.reduce((sum, t) => {
    const b = t.budgetAtCompletion;
    return sum + (b ? Math.max(0, b.limit - b.spent) : 0);
  }, 0);
}

export function selectStillNeeded(state: AppState): number {
  return Math.max(0, state.goal.targetAmount - selectTotalSavings(state));
}

export function selectProgress(state: AppState): number {
  const target = state.goal.targetAmount;
  if (target <= 0) return 0;
  return Math.min(1, selectTotalSavings(state) / target);
}

/** Sum of estPrice * quantity for listing draft selected items */
export function selectListingEstimatedTotal(state: AppState): number {
  return state.listingDraft.selectedItems.reduce(
    (sum, i) => sum + (i.estPrice ?? 0) * (i.quantity ?? 1),
    0
  );
}

/** Budget limit from draft (0 if not set) */
export function selectListingBudgetLimit(state: AppState): number {
  return state.listingDraft.budgetLimitDraft ?? 0;
}

/** max(0, limit - estimatedTotal) for listing draft */
export function selectListingEstimatedRemain(state: AppState): number {
  const limit = selectListingBudgetLimit(state);
  const total = selectListingEstimatedTotal(state);
  return Math.max(0, limit - total);
}

const defaultBudget: Budget = {
  limit: 0,
  spent: 0,
  tax: 0,
  currency: "USD",
};

const defaultListingDraft: ListingDraft = {
  budgetLimitDraft: null,
  selectedItems: [],
  considerationItems: [],
};

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

const defaultGoal: Goal = { targetAmount: 0 };
const defaultUser: UserState = { coins: 0 };

export const useTaskStore = create<AppState & AppActions>((set, get) => ({
  activeTab: "listing",
  listingDraft: defaultListingDraft,
  budget: defaultBudget,
  currentTask: null,
  completedTasks: [],
  goal: defaultGoal,
  user: defaultUser,
  ui: { showCongrats: false, showCheckoutConfirm: false },

  setActiveTab: (tab) => {
    set({ activeTab: tab });
    if (typeof window !== "undefined") {
      console.log("[taskStore] setActiveTab", tab);
    }
  },

  setBudgetLimitDraft: (limit) => {
    set((s) => ({
      listingDraft: {
        ...s.listingDraft,
        budgetLimitDraft: limit,
      },
    }));
    if (typeof window !== "undefined") {
      console.log("[taskStore] setBudgetLimitDraft", limit);
    }
  },

  addPlannedItem: (item) => {
    const addQty = item.quantity ?? 1;
    const itemId = item.id || generateId();
    set((s) => {
      const existing = s.listingDraft.selectedItems.find((i) => i.id === itemId);
      if (existing) {
        const newQty = (existing.quantity ?? 1) + addQty;
        return {
          listingDraft: {
            ...s.listingDraft,
            selectedItems: s.listingDraft.selectedItems.map((i) =>
              i.id === itemId ? { ...i, quantity: newQty } : i
            ),
          },
        };
      }
      const newItem: Item = {
        ...item,
        id: itemId,
        quantity: addQty,
        status: "planned",
        source: "manual",
      };
      return {
        listingDraft: {
          ...s.listingDraft,
          selectedItems: [...s.listingDraft.selectedItems, newItem],
        },
      };
    });
    if (typeof window !== "undefined") {
      console.log("[taskStore] addPlannedItem", itemId, "qty +", addQty);
    }
  },

  movePlannedToConsideration: (itemId) => {
    set((s) => {
      const idx = s.listingDraft.selectedItems.findIndex((i) => i.id === itemId);
      if (idx < 0) return s;
      const item = s.listingDraft.selectedItems[idx];
      const updated = {
        ...item,
        status: "consideration" as ItemStatus,
      };
      const selectedItems = s.listingDraft.selectedItems.filter(
        (i) => i.id !== itemId
      );
      return {
        listingDraft: {
          ...s.listingDraft,
          selectedItems,
          considerationItems: [...s.listingDraft.considerationItems, updated],
        },
      };
    });
    if (typeof window !== "undefined") {
      console.log("[taskStore] movePlannedToConsideration", itemId);
    }
  },

  removeDraftItem: (itemId) => {
    set((s) => ({
      listingDraft: {
        ...s.listingDraft,
        selectedItems: s.listingDraft.selectedItems.filter((i) => i.id !== itemId),
        considerationItems: s.listingDraft.considerationItems.filter(
          (i) => i.id !== itemId
        ),
      },
    }));
    if (typeof window !== "undefined") {
      console.log("[taskStore] removeDraftItem", itemId);
    }
  },

  setDraftItemQuantity: (itemId, quantity) => {
    const q = Math.max(1, quantity);
    set((s) => ({
      listingDraft: {
        ...s.listingDraft,
        selectedItems: s.listingDraft.selectedItems.map((i) =>
          i.id === itemId ? { ...i, quantity: q } : i
        ),
      },
    }));
    if (typeof window !== "undefined") {
      console.log("[taskStore] setDraftItemQuantity", itemId, q);
    }
  },

  saveAsTask: (params) => {
    const { listingDraft, budget: prevBudget } = get();
    const limit = listingDraft.budgetLimitDraft ?? prevBudget.limit;
    const taskItems: Item[] = listingDraft.selectedItems.map((i) => ({
      ...i,
      status: "in_list" as ItemStatus,
    }));
    const task: Task = {
      id: generateId(),
      title: params?.title ?? "Grocery shopping",
      createdAt: Date.now(),
      status: "active",
      items: taskItems,
      scannedCount: 0,
      totalCount: taskItems.length,
    };
    set({
      currentTask: task,
      budget: {
        ...defaultBudget,
        limit,
        currency: "USD",
      },
      activeTab: "shopping",
    });
    if (typeof window !== "undefined") {
      console.log("[taskStore] saveAsTask", task);
    }
  },

  setTax: (tax) => {
    set((s) => ({ budget: { ...s.budget, tax } }));
    if (typeof window !== "undefined") {
      console.log("[taskStore] setTax", tax);
    }
  },

  scanItem: ({ itemId, finalPrice, quantity = 1 }) => {
    const COINS_PER_SCAN = 6;
    set((s) => {
      if (!s.currentTask) return s;
      const items = s.currentTask.items.map((i) =>
        i.id === itemId
          ? {
              ...i,
              finalPrice,
              quantity,
              status: "scanned" as ItemStatus,
            }
          : i
      );
      const scannedCount = items.filter((i) => i.status === "scanned").length;
      const added = finalPrice * quantity;
      return {
        currentTask: {
          ...s.currentTask,
          items,
          scannedCount,
        },
        budget: {
          ...s.budget,
          spent: s.budget.spent + added,
        },
        user: {
          ...s.user,
          coins: s.user.coins + COINS_PER_SCAN,
        },
      };
    });
    if (typeof window !== "undefined") {
      console.log("[taskStore] scanItem", { itemId, finalPrice, quantity });
    }
  },

  unscanItem: (itemId) => {
    set((s) => {
      if (!s.currentTask) return s;
      const item = s.currentTask.items.find((i) => i.id === itemId);
      if (!item || item.status !== "scanned") return s;
      const items = s.currentTask.items.map((i) =>
        i.id === itemId
          ? { ...i, finalPrice: undefined, quantity: 1, status: "in_list" as ItemStatus }
          : i
      );
      const scannedCount = items.filter((i) => i.status === "scanned").length;
      const subtracted = (item.finalPrice ?? 0) * (item.quantity ?? 1);
      return {
        currentTask: {
          ...s.currentTask,
          items,
          scannedCount,
        },
        budget: {
          ...s.budget,
          spent: Math.max(0, s.budget.spent - subtracted),
        },
      };
    });
    if (typeof window !== "undefined") {
      console.log("[taskStore] unscanItem", itemId);
    }
  },

  checkCompletion: () => {
    const { currentTask } = get();
    if (!currentTask) return false;
    return currentTask.items.every((i) => i.status === "scanned");
  },

  completeTaskAndGoCongrats: () => {
    const { currentTask } = get();
    if (!currentTask) return;
    set((s) => ({
      currentTask: { ...s.currentTask!, status: "completed" },
      ui: { ...s.ui, showCongrats: true },
    }));
    if (typeof window !== "undefined") {
      console.log("[taskStore] completeTaskAndGoCongrats");
    }
  },

  finalizeTaskAndGoGoal: () => {
    const { currentTask, budget } = get();
    if (!currentTask) return;
    const taskWithBudget: Task = {
      ...currentTask,
      budgetAtCompletion: { limit: budget.limit, spent: budget.spent },
    };
    set((s) => ({
      currentTask: null,
      completedTasks: [...s.completedTasks, taskWithBudget],
      activeTab: "goal",
      ui: { ...s.ui, showCongrats: false, showCheckoutConfirm: false },
    }));
    if (typeof window !== "undefined") {
      console.log("[taskStore] finalizeTaskAndGoGoal");
    }
  },

  setShowCheckoutConfirm: (show) => {
    set((s) => ({ ui: { ...s.ui, showCheckoutConfirm: show } }));
    if (typeof window !== "undefined") {
      console.log("[taskStore] setShowCheckoutConfirm", show);
    }
  },

  setGoalTargetAmount: (amount) => {
    set((s) => ({ goal: { ...s.goal, targetAmount: amount } }));
    if (typeof window !== "undefined") {
      console.log("[taskStore] setGoalTargetAmount", amount);
    }
  },

  resetDraft: () => {
    set({ listingDraft: defaultListingDraft });
    if (typeof window !== "undefined") {
      console.log("[taskStore] resetDraft");
    }
  },

  resetAll: () => {
    set({
      listingDraft: defaultListingDraft,
      budget: defaultBudget,
      currentTask: null,
      completedTasks: [],
      goal: defaultGoal,
      user: defaultUser,
      activeTab: "listing",
      ui: { showCongrats: false, showCheckoutConfirm: false },
    });
    if (typeof window !== "undefined") {
      console.log("[taskStore] resetAll");
    }
  },
}));

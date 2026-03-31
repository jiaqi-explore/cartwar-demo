"use client";

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TaskMainPage from "./page";
import { useTaskStore } from "@/stores/taskStore";

const mockPush = jest.fn();
jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
}));

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: { alt: string; src: string }) => <img alt={props.alt} src={props.src} />,
}));

describe("Shopping Task Page", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useTaskStore.getState().resetAll();
  });

  it("shows empty state when no current task", () => {
    render(<TaskMainPage />);

    expect(screen.getByRole("heading", { name: /task/i })).toBeInTheDocument();
    expect(
      screen.getByText(/no active task\. start from listing to create a shopping list\./i)
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /our budget/i })).toHaveAttribute(
      "href",
      "/shopping/budget"
    );
  });

  it("shows task with items when current task exists", () => {
    useTaskStore.setState((s) => ({
      ...s,
      listingDraft: {
        ...s.listingDraft,
        budgetLimitDraft: 100,
        selectedItems: [
          {
            id: "veg_spinach",
            name: "Spinach",
            quantity: 1,
            status: "planned",
            source: "manual",
          },
        ],
      },
    }));
    useTaskStore.getState().saveAsTask({ title: "Grocery" });

    render(<TaskMainPage />);

    expect(screen.getByText(/click to take a scan/i)).toBeInTheDocument();
    expect(screen.getByText("Spinach")).toBeInTheDocument();
  });

  it("checkout confirm: Yes, check out navigates to congratulations", async () => {
    useTaskStore.setState((s) => ({
      ...s,
      currentTask: {
        id: "t1",
        title: "Grocery",
        createdAt: Date.now(),
        status: "active",
        items: [
          {
            id: "veg_spinach",
            name: "Spinach",
            quantity: 1,
            status: "scanned",
            source: "manual",
            finalPrice: 3,
          },
        ],
        scannedCount: 1,
        totalCount: 1,
      },
      budget: { limit: 50, spent: 3, tax: 0, currency: "USD" },
      ui: { ...s.ui, showCheckoutConfirm: true },
    }));

    render(<TaskMainPage />);

    expect(screen.getByRole("heading", { name: /all done!/i })).toBeInTheDocument();
    const checkoutBtn = screen.getByRole("button", { name: /yes, check out/i });
    await userEvent.click(checkoutBtn);

    expect(mockPush).toHaveBeenCalledWith("/shopping/congratulations");
  });

  it("checkout confirm: Edit list navigates to view-shopping-list", async () => {
    useTaskStore.setState((s) => ({
      ...s,
      currentTask: {
        id: "t1",
        title: "Grocery",
        createdAt: Date.now(),
        status: "active",
        items: [
          { id: "veg_spinach", name: "Spinach", quantity: 1, status: "scanned", source: "manual", finalPrice: 3 },
        ],
        scannedCount: 1,
        totalCount: 1,
      },
      ui: { ...s.ui, showCheckoutConfirm: true },
    }));

    render(<TaskMainPage />);

    const editBtn = screen.getByRole("button", { name: /edit list/i });
    await userEvent.click(editBtn);

    expect(mockPush).toHaveBeenCalledWith("/listing/view-shopping-list");
  });
});

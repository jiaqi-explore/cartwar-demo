"use client";

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ScanResultPage from "./page";
import { useTaskStore } from "@/stores/taskStore";

const mockPush = jest.fn();
let mockSearchParamsReturn: URLSearchParams = new URLSearchParams({
  itemId: "veg_spinach",
  price: "3.49",
});

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
  useSearchParams: () => mockSearchParamsReturn,
}));

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: { alt: string; src: string }) => <img alt={props.alt} src={props.src} />,
}));

describe("Scan Result Page", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useTaskStore.getState().resetAll();
  });

  it("renders scan success title and price from URL", () => {
    mockSearchParamsReturn = new URLSearchParams({ itemId: "veg_spinach", price: "3.49" });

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
            status: "in_list",
            source: "manual",
            estPrice: 3.24,
          },
        ],
        scannedCount: 0,
        totalCount: 1,
      },
    }));

    render(<ScanResultPage />);

    expect(screen.getByRole("heading", { name: /successfully scan!/i })).toBeInTheDocument();
    expect(screen.getByText("$3.49")).toBeInTheDocument();
  });

  it("Continue button calls scanItem and navigates to task", async () => {
    mockSearchParamsReturn = new URLSearchParams({ itemId: "veg_spinach", price: "2.99" });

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
            status: "in_list",
            source: "manual",
          },
        ],
        scannedCount: 0,
        totalCount: 1,
      },
    }));

    render(<ScanResultPage />);

    const continueBtn = screen.getByRole("button", { name: /continue/i });
    await userEvent.click(continueBtn);

    expect(mockPush).toHaveBeenCalledWith("/shopping/task");
    const state = useTaskStore.getState();
    expect(state.currentTask?.items[0].status).toBe("scanned");
    expect(state.currentTask?.items[0].finalPrice).toBe(2.99);
  });

  it("Rescan button navigates to scan with itemId", async () => {
    mockSearchParamsReturn = new URLSearchParams({ itemId: "veg_broccoli", price: "2.50" });

    render(<ScanResultPage />);

    const rescanBtn = screen.getByRole("button", { name: /rescan/i });
    await userEvent.click(rescanBtn);

    expect(mockPush).toHaveBeenCalledWith("/shopping/scan?itemId=veg_broccoli");
  });

  it("shows delta from estimate when estPrice exists", () => {
    mockSearchParamsReturn = new URLSearchParams({ itemId: "veg_spinach", price: "4.00" });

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
            status: "in_list",
            source: "manual",
            estPrice: 3.24,
          },
        ],
        scannedCount: 0,
        totalCount: 1,
      },
    }));

    render(<ScanResultPage />);

    expect(screen.getByText(/\+?\$0\.76/)).toBeInTheDocument();
    expect(screen.getByText(/from estimate/i)).toBeInTheDocument();
  });
});

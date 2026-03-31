"use client";

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CongratulationsPage from "./page";
import { useTaskStore } from "@/stores/taskStore";

const mockPush = jest.fn();
jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
}));

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: { alt: string; src: string }) => <img alt={props.alt} src={props.src} />,
}));

describe("Congratulations Page", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useTaskStore.getState().resetAll();
  });

  it("renders congratulations heading and saving amount", () => {
    useTaskStore.setState((s) => ({
      ...s,
      currentTask: {
        id: "t1",
        title: "Grocery",
        createdAt: Date.now(),
        status: "completed",
        items: [
          {
            id: "veg_spinach",
            name: "Spinach",
            quantity: 1,
            status: "scanned",
            source: "manual",
            estPrice: 4,
            finalPrice: 3,
          },
        ],
        scannedCount: 1,
        totalCount: 1,
      },
    }));

    render(<CongratulationsPage />);

    expect(screen.getByRole("heading", { name: /congratulations on/i })).toBeInTheDocument();
    expect(screen.getByText(/saving/i)).toBeInTheDocument();
    expect(screen.getByText("$1.00")).toBeInTheDocument();
  });

  it("computes saving from est vs actual and shows ice cream equivalent", () => {
    useTaskStore.setState((s) => ({
      ...s,
      currentTask: {
        id: "t1",
        title: "Grocery",
        createdAt: Date.now(),
        status: "completed",
        items: [
          {
            id: "veg_spinach",
            name: "Spinach",
            quantity: 1,
            status: "scanned",
            source: "manual",
            estPrice: 10,
            finalPrice: 6,
          },
        ],
        scannedCount: 1,
        totalCount: 1,
      },
    }));

    render(<CongratulationsPage />);

    expect(screen.getByText("$4.00")).toBeInTheDocument();
    expect(screen.getByText(/equivalent to/i)).toBeInTheDocument();
    const iceCreamSection = screen.getByText(/ice creams/i).closest("p");
    expect(iceCreamSection).toHaveTextContent("1");
  });

  it("shows vegetable count for items with veg_ prefix", () => {
    useTaskStore.setState((s) => ({
      ...s,
      currentTask: {
        id: "t1",
        title: "Grocery",
        createdAt: Date.now(),
        status: "completed",
        items: [
          {
            id: "veg_spinach",
            name: "Spinach",
            quantity: 1,
            status: "scanned",
            source: "manual",
            estPrice: 3,
            finalPrice: 2.5,
          },
          {
            id: "veg_broccoli",
            name: "Broccoli",
            quantity: 1,
            status: "scanned",
            source: "manual",
            estPrice: 2,
            finalPrice: 2,
          },
        ],
        scannedCount: 2,
        totalCount: 2,
      },
    }));

    render(<CongratulationsPage />);

    expect(screen.getByText(/you picked/i)).toBeInTheDocument();
    const vegSection = screen.getByText(/vegetables this time/i).closest("p");
    expect(vegSection).toHaveTextContent("2");
  });

  it("Check-out button calls finalizeTaskAndGoGoal and navigates to goal", async () => {
    useTaskStore.setState((s) => ({
      ...s,
      currentTask: {
        id: "t1",
        title: "Grocery",
        createdAt: Date.now(),
        status: "completed",
        items: [
          {
            id: "veg_spinach",
            name: "Spinach",
            quantity: 1,
            status: "scanned",
            source: "manual",
            estPrice: 3,
            finalPrice: 2,
          },
        ],
        scannedCount: 1,
        totalCount: 1,
      },
    }));

    render(<CongratulationsPage />);

    const checkoutBtn = screen.getByRole("button", { name: /check-out/i });
    await userEvent.click(checkoutBtn);

    expect(mockPush).toHaveBeenCalledWith("/goal");
    expect(useTaskStore.getState().currentTask).toBeNull();
    expect(useTaskStore.getState().completedTasks).toHaveLength(1);
  });
});

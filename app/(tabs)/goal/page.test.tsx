"use client";

import { render, screen } from "@testing-library/react";
import GoalPage from "./page";
import { useTaskStore } from "@/stores/taskStore";

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: { alt: string; src: string }) => <img alt={props.alt} src={props.src} />,
}));

describe("Goal Home Page", () => {
  beforeEach(() => {
    useTaskStore.getState().resetAll();
  });

  it("renders goal title and header with coins", () => {
    useTaskStore.setState((s) => ({
      ...s,
      user: { coins: 42 },
      goal: { targetAmount: 500 },
    }));

    render(<GoalPage />);

    expect(screen.getByText("Go to the amusement park")).toBeInTheDocument();
    expect(screen.getByText("42")).toBeInTheDocument();
  });

  it("shows total savings and still needed from store when targetAmount > 0", () => {
    useTaskStore.setState((s) => ({
      ...s,
      goal: { targetAmount: 500 },
      completedTasks: [
        {
          id: "t1",
          title: "Grocery",
          createdAt: Date.now(),
          status: "completed",
          items: [],
          scannedCount: 0,
          totalCount: 0,
          budgetAtCompletion: { limit: 100, spent: 70 },
        },
      ],
    }));

    render(<GoalPage />);

    expect(screen.getByText("$30")).toBeInTheDocument();
    expect(screen.getByText(/total savings/i)).toBeInTheDocument();
    expect(screen.getByText(/still needed/i)).toBeInTheDocument();
  });

  it("renders weekly savings section", () => {
    render(<GoalPage />);

    expect(screen.getByRole("heading", { name: /weekly savings/i })).toBeInTheDocument();
    expect(screen.getByText("Mon")).toBeInTheDocument();
    expect(screen.getByText("Sun")).toBeInTheDocument();
  });

  it("renders Family Achievements with see more link", () => {
    render(<GoalPage />);

    expect(screen.getByRole("heading", { name: /family achievements/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /see more/i })).toHaveAttribute(
      "href",
      "/goal/achievements"
    );
    expect(screen.getByText("Super Saver Family")).toBeInTheDocument();
  });

  it("edit goal link points to /goal/edit", () => {
    render(<GoalPage />);

    const editLink = screen.getByRole("link", { name: /edit goal/i });
    expect(editLink).toHaveAttribute("href", "/goal/edit");
  });
});

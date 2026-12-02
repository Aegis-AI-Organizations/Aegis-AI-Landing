import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { advance, setupLandingTestEnv } from "./test-utils";

vi.mock("gsap", async () => (await import("./test-utils")).gsapModule());
vi.mock("gsap/ScrollTrigger", async () =>
  (await import("./test-utils")).scrollTriggerModule(),
);
vi.mock("next/navigation", async () =>
  (await import("./test-utils")).navigationModule(),
);
vi.mock("lenis", async () => (await import("./test-utils")).lenisModule());

import { ConsoleDemo, CONSOLE_VIEWS } from "./ConsoleDemo";

setupLandingTestEnv();

describe("console demo", () => {
  it("plays every view with sample data", () => {
    const onNavigate = vi.fn();
    const { rerender } = render(
      <ConsoleDemo view="overview" onNavigate={onNavigate} />,
    );
    advance(5000);
    expect(screen.getByText("Activité de l'agent")).toBeInTheDocument();
    for (const view of CONSOLE_VIEWS) {
      rerender(<ConsoleDemo view={view} onNavigate={onNavigate} />);
      advance(6000);
    }
    expect(
      screen.getByText("Correction envoyée à votre équipe").parentElement,
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Rapports/ }));
    expect(onNavigate).toHaveBeenCalledWith("report");
  });

  it("walks through a finding from proof to fix", () => {
    const { container } = render(<ConsoleDemo view="findings" />);
    advance(5500);
    expect(container.querySelector(".drawer.on")).toBeInTheDocument();
    expect(container.querySelector(".toast-pr.on")).toBeInTheDocument();
    expect(screen.getAllByText("corrigée").length).toBeGreaterThan(2);
    fireEvent.click(
      screen.getByText("Base clients exposée", { selector: ".frow span" }),
    );
    expect(container.querySelector(".toast-pr.on")).not.toBeInTheDocument();
  });
});

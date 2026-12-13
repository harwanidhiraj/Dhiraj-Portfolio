import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ProjectsSection from "@/components/ProjectsSection";

vi.mock("@/constants", () => ({
  PROJECTS: [
    {
      title: "Project With Live URL",
      category: "Shopify",
      bullets: ["Built feature"],
      tags: ["React"],
      liveUrl: "https://example.com/project",
    },
    {
      title: "Project Without Links",
      category: "Mobile",
      bullets: ["Another feature"],
      tags: ["Node.js"],
    },
    {
      title: "Project With Blank Live URL",
      category: "Full Stack",
      bullets: ["Blank link check"],
      tags: ["TypeScript"],
      githubUrl: "https://github.com/example/repo",
      liveUrl: "   ",
    },
  ],
}));

describe("ProjectsSection", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "IntersectionObserver",
      vi.fn(() => ({
        observe: vi.fn(),
        disconnect: vi.fn(),
        unobserve: vi.fn(),
      })),
    );
  });

  it("renders optional githubUrl and liveUrl only when non-empty", () => {
    render(<ProjectsSection />);

    const sourceLinks = screen.getAllByRole("link", { name: /source code/i });
    expect(sourceLinks).toHaveLength(1);
    expect(sourceLinks[0]).toHaveAttribute("href", "https://github.com/example/repo");
    expect(sourceLinks[0]).toHaveAttribute("target", "_blank");
    expect(sourceLinks[0]).toHaveAttribute("rel", "noopener noreferrer");

    const liveLinks = screen.getAllByRole("link", { name: /live preview/i });
    expect(liveLinks).toHaveLength(1);
    expect(liveLinks[0]).toHaveAttribute("href", "https://example.com/project");
    expect(liveLinks[0]).toHaveAttribute("target", "_blank");
    expect(liveLinks[0]).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("filters projects by category", () => {
    render(<ProjectsSection />);

    expect(screen.getByText("Project With Live URL")).toBeInTheDocument();
    expect(screen.getByText("Project Without Links")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /shopify \(1\)/i }));
    expect(screen.getByText("Project With Live URL")).toBeInTheDocument();
    expect(screen.queryByText("Project Without Links")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /all \(3\)/i }));
    expect(screen.getByText("Project Without Links")).toBeInTheDocument();
  });
});

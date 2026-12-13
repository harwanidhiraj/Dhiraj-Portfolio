import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import ServicesSection from "@/components/ServicesSection";
import ContactSection from "@/components/ContactSection";
import Terminal from "@/components/Terminal";
import NotFound from "@/pages/NotFound";
import {
  PERSONAL_INFO,
  ENGINEERING_PILLARS,
  EXPERIENCES,
  FREELANCE_SERVICES,
  PROJECT_INQUIRY_TYPES,
} from "@/constants";

describe("Portfolio enhancements", () => {
  beforeEach(() => {
    document.documentElement.classList.remove("dark");
    window.localStorage.clear();
    vi.stubGlobal(
      "IntersectionObserver",
      vi.fn(() => ({
        observe: vi.fn(),
        disconnect: vi.fn(),
        unobserve: vi.fn(),
      })),
    );
  });

  it("toggles dark mode class and persists preference", () => {
    render(
      <ThemeProvider>
        <Navbar />
      </ThemeProvider>,
    );

    const toggleButtons = screen.getAllByRole("button", {
      name: /switch to dark mode/i,
    });
    expect(document.documentElement.classList.contains("dark")).toBe(false);

    fireEvent.click(toggleButtons[0]);
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(window.localStorage.getItem("portfolio-theme")).toBe("dark");

    const lightButtons = screen.getAllByRole("button", {
      name: /switch to light mode/i,
    });
    fireEvent.click(lightButtons[0]);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("renders engineering pillars, availability, and timezone in AboutSection", () => {
    render(<AboutSection />);

    expect(
      screen.getByText(/Engineering Approach & Core Pillars/i),
    ).toBeInTheDocument();
    for (const pillar of ENGINEERING_PILLARS) {
      expect(screen.getByText(pillar.title)).toBeInTheDocument();
    }
    expect(
      screen.getByText(
        new RegExp(PERSONAL_INFO.timezone.replace(/[()+]/g, "\\$&")),
      ),
    ).toBeInTheDocument();
    expect(screen.getByText(PERSONAL_INFO.availability)).toBeInTheDocument();
  });

  it("renders experience roles and tech tags in ExperienceSection", () => {
    render(<ExperienceSection />);

    for (const exp of EXPERIENCES) {
      expect(screen.getByText(exp.company)).toBeInTheDocument();
      for (const tag of exp.tags ?? []) {
        expect(screen.getByText(tag)).toBeInTheDocument();
      }
    }
  });

  it("renders freelance services and Fiverr CTA in ServicesSection", () => {
    render(<ServicesSection />);

    expect(screen.getByText(/Freelance Services/i)).toBeInTheDocument();
    for (const service of FREELANCE_SERVICES) {
      expect(screen.getByText(service.title)).toBeInTheDocument();
    }
    expect(
      screen.getByRole("link", { name: /hire on fiverr/i }),
    ).toHaveAttribute("href", PERSONAL_INFO.fiverrUrl);
  });

  it("supports both Email and WhatsApp channels, inquiry types, and direct contact links in ContactSection", () => {
    render(<ContactSection />);

    expect(
      screen.getByRole("link", { name: PERSONAL_INFO.email }),
    ).toHaveAttribute("href", `mailto:${PERSONAL_INFO.email}`);
    expect(
      screen.getByRole("link", { name: PERSONAL_INFO.phone }),
    ).toHaveAttribute("href", `tel:${PERSONAL_INFO.phone}`);
    expect(screen.getByRole("link", { name: /resume pdf/i })).toHaveAttribute(
      "href",
      PERSONAL_INFO.resumeUrl,
    );
    expect(screen.getByRole("link", { name: "GitHub" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "LinkedIn" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Fiverr" })).toHaveAttribute(
      "href",
      PERSONAL_INFO.fiverrUrl,
    );
    expect(
      screen.getByRole("link", { name: /hire on fiverr/i }),
    ).toHaveAttribute("href", PERSONAL_INFO.fiverrUrl);

    expect(
      screen.getByRole("button", { name: /send via email/i }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^whatsapp$/i }));
    expect(
      screen.getByRole("button", { name: /send via whatsapp/i }),
    ).toBeInTheDocument();

    const firstType = screen.getByRole("button", {
      name: PROJECT_INQUIRY_TYPES[0],
    });
    const secondType = screen.getByRole("button", {
      name: PROJECT_INQUIRY_TYPES[1],
    });
    expect(firstType).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(secondType);
    expect(secondType).toHaveAttribute("aria-pressed", "true");
    expect(firstType).toHaveAttribute("aria-pressed", "false");
  });

  it("supports Terminal commands, Tab autocomplete, and ArrowUp history", () => {
    render(<Terminal />);

    fireEvent.click(screen.getByRole("button", { name: /open terminal/i }));
    const input = screen.getByRole("textbox", {
      name: /terminal command input/i,
    }) as HTMLInputElement;

    fireEvent.change(input, { target: { value: "exp" } });
    fireEvent.keyDown(input, { key: "Tab" });
    expect(input.value).toBe("experience");

    fireEvent.submit(input.closest("form")!);
    expect(screen.getByText(/Tatva Soft/i)).toBeInTheDocument();

    fireEvent.keyDown(input, { key: "ArrowUp" });
    expect(input.value).toBe("experience");
  });

  it("renders styled NotFound page with link back home", () => {
    render(
      <MemoryRouter>
        <NotFound />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { name: "404" })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /return to home/i }),
    ).toHaveAttribute("href", "/");
  });
});

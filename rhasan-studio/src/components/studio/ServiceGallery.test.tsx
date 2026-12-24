import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ServiceGallery from "./ServiceGallery";

// Mock the BeforeAfterSlider to avoid Three.js/Framer Motion complexity in tests
vi.mock("./BeforeAfterSlider", () => ({
  default: () => <div data-testid="slider" className="h-64 w-full bg-obsidian" />,
}));

describe("ServiceGallery", () => {
  it("renders the default category (E-commerce) on mount", () => {
    render(<ServiceGallery />);
    const slider = screen.getByTestId("slider");
    expect(slider).toBeDefined();

    // Check default category button is active
    const ecomBtn = screen.getByRole("button", { name: /E-commerce/i });
    expect(ecomBtn.getAttribute("aria-pressed")).toBe("true");
  });

  it("switches slider content when category button is clicked", () => {
    render(<ServiceGallery />);

    // Click Jewelry category
    const jewelryBtn = screen.getByRole("button", { name: /Jewelry/i });
    fireEvent.click(jewelryBtn);

    // Verify the category button is now active
    expect(jewelryBtn.getAttribute("aria-pressed")).toBe("true");

    // The slider should still be there (just with different images internally)
    const slider = screen.getByTestId("slider");
    expect(slider).toBeDefined();
  });

  it("shows all four service categories", () => {
    render(<ServiceGallery />);

    expect(screen.getByRole("button", { name: /E-commerce/i })).toBeDefined();
    expect(screen.getByRole("button", { name: /Apparel/i })).toBeDefined();
    expect(screen.getByRole("button", { name: /Jewelry/i })).toBeDefined();
    expect(screen.getByRole("button", { name: /Tech/i })).toBeDefined();
  });

  it("has proper accessibility attributes", () => {
    render(<ServiceGallery />);

    const buttons = screen.getAllByRole("button");
    buttons.forEach((btn) => {
      expect(btn.getAttribute("aria-pressed")).not.toBeNull();
    });
  });
});

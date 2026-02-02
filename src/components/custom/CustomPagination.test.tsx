import { fireEvent, render, screen } from "@testing-library/react";
import { describe, test, expect, vi } from "vitest";
import { MemoryRouter } from "react-router";
import type { PropsWithChildren } from "react";

import { CustomPagination } from "./CustomPagination";

vi.mock("../ui/button", () => ({
  Button: ({ children, ...props }: PropsWithChildren) => (
    <button {...props}>{children}</button>
  ),
}));

const renderWithRouter = (
  component: React.ReactElement,
  initialEntries?: string[],
) => {
  return render(
    <MemoryRouter initialEntries={initialEntries}>{component}</MemoryRouter>,
  );
};

describe("Tests on CustomPagination", () => {
  test("should render component with default values", () => {
    renderWithRouter(<CustomPagination totalPages={5} />);

    expect(screen.getByText("Previous")).toBeDefined();
    expect(screen.getByText("Next")).toBeDefined();
  });

  test("should disabled previous button when page is 1", () => {
    renderWithRouter(<CustomPagination totalPages={5} />);

    const previousBtn = screen.getByText("Previous");
    expect(previousBtn.getAttributeNames()).toContain("disabled");
  });

  test("should disabled next button when we are in the last page", () => {
    renderWithRouter(<CustomPagination totalPages={5} />, ["/?page=5"]);

    const nextBtn = screen.getByText("Next");
    expect(nextBtn.getAttributeNames()).toContain("disabled");
  });

  test("should disabled the button nº3 when we are in this page", () => {
    renderWithRouter(<CustomPagination totalPages={5} />, ["/?page=3"]);

    const btn3 = screen.getByText("3");
    expect(btn3.getAttribute("variant")).toContain("default");
  });

  test("should change page when click on number btn", () => {
    renderWithRouter(<CustomPagination totalPages={10} />, ["/?page=3"]);

    const btn3 = screen.getByText("3");
    const btn2 = screen.getByText("2");

    expect(btn3.getAttribute("variant")).toContain("default");
    expect(btn2.getAttribute("variant")).toContain("outline");

    fireEvent.click(btn2);
    expect(btn3.getAttribute("variant")).toContain("outline");
    expect(btn2.getAttribute("variant")).toContain("default");
  });
});

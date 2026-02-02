import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { useHeroSummary } from "../hooks/useHeroSummary";
import type { SummaryInformationResponse } from "../types/summary-information.response";
import { FavoriteHeroProvider } from "../context/FavoriteHeroContext";
import { firstHero, mockSummaryData } from "@/helpers/testsHelpers";
import { HeroStats } from "./HeroStats";

vi.mock("../hooks/useHeroSummary");
const mockUseHeroSummary = vi.mocked(useHeroSummary);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

const renderHeroStats = (mockData?: Partial<SummaryInformationResponse>) => {
  if (mockData) {
    mockUseHeroSummary.mockReturnValue({
      data: mockData,
    } as unknown as ReturnType<typeof useHeroSummary>);
  } else {
    mockUseHeroSummary.mockReturnValue({
      data: undefined,
    } as unknown as ReturnType<typeof useHeroSummary>);
  }

  return render(
    <QueryClientProvider client={queryClient}>
      <FavoriteHeroProvider>
        <HeroStats />
      </FavoriteHeroProvider>
    </QueryClientProvider>,
  );
};

describe("Tests on HeroStats", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("should render component with default values", () => {
    const { container } = renderHeroStats();

    expect(screen.getByText("Loading...")).toBeDefined();
    expect(container).toMatchSnapshot();
  });

  test("should render HeroStats with mock data", () => {
    const { container } = renderHeroStats(mockSummaryData);

    expect(container).toMatchSnapshot();
    expect(screen.getByText("Total Characters")).toBeDefined();
    expect(screen.getByText("Favoritos")).toBeDefined();
  });

  test("should change the percentage of favorites when a hero is added to fav", () => {
    localStorage.setItem("favorites", JSON.stringify([firstHero]));

    renderHeroStats(mockSummaryData);

    const favoritePercentageElement = screen.getByTestId("favorite-percentage");
    const favoriteCountElement = screen.getByTestId("favorite-count");

    expect(favoritePercentageElement.innerHTML).toContain("4.00%");
    expect(favoriteCountElement.innerHTML).toContain("1");
  });
});

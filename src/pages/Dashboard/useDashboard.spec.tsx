import { renderHook, act, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { useDashboard } from "./useDashboard";
import { dashboardService } from "./dashboard.service";

vi.mock("./dashboard.service", () => ({
  dashboardService: {
    getYearsWithMultipleWinners: vi.fn().mockResolvedValue([]),
    getStudiosByWinCount: vi.fn().mockResolvedValue([]),
    getMaxMinWinIntervalForProducers: vi.fn().mockResolvedValue([]),
    getWinnersByYear: vi.fn().mockResolvedValue([]),
  },
}));

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}

describe("useDashboard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should initialize correctly and call initial queries", async () => {
    const { result } = renderHook(() => useDashboard(), {
      wrapper: createWrapper(),
    });

    expect(result.current.year).toBeNull();

    await waitFor(() => {
      expect(dashboardService.getYearsWithMultipleWinners).toHaveBeenCalled();
    });

    expect(dashboardService.getStudiosByWinCount).toHaveBeenCalled();

    expect(
      dashboardService.getMaxMinWinIntervalForProducers,
    ).toHaveBeenCalled();
  });

  it("should not call winnersByYear when year is null", async () => {
    renderHook(() => useDashboard(), {
      wrapper: createWrapper(),
    });

    expect(dashboardService.getWinnersByYear).not.toHaveBeenCalled();
  });

  it("should call winnersByYear when year is set", async () => {
    const { result } = renderHook(() => useDashboard(), {
      wrapper: createWrapper(),
    });

    act(() => {
      result.current.setYear(2000);
    });

    await waitFor(() => {
      expect(dashboardService.getWinnersByYear).toHaveBeenCalledWith(2000);
    });
  });

  it("should update inputYear independently", () => {
    const { result } = renderHook(() => useDashboard(), {
      wrapper: createWrapper(),
    });

    act(() => {
      result.current.setInputYear(1999);
    });

    expect(result.current.inputYear).toBe(1999);
  });
});

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { PropsWithChildren } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useMoviesList } from "./useMoviesList";
import { moviesListService } from "./moviesList.service";

vi.mock("./moviesList.service", () => ({
  moviesListService: {
    getMovies: vi.fn(),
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

  return ({ children }: PropsWithChildren) => (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}

describe("useMoviesList", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should initialize pagination with page 0 and page size 15", () => {
    vi.mocked(moviesListService.getMovies).mockResolvedValue({
      content: [],
      totalElements: 0,
      totalPages: 0,
      number: 0,
      size: 15,
      numberOfElements: 0,
      first: true,
      last: true,
    });

    const { result } = renderHook(() => useMoviesList(), {
      wrapper: createWrapper(),
    });

    expect(result.current.paginationModel).toEqual({
      page: 0,
      pageSize: 15,
    });
  });

  it("should call service with initial pagination", async () => {
    vi.mocked(moviesListService.getMovies).mockResolvedValue({
      content: [],
      totalElements: 0,
      totalPages: 0,
      number: 0,
      size: 15,
      numberOfElements: 0,
      first: true,
      last: true,
    });

    renderHook(() => useMoviesList(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(moviesListService.getMovies).toHaveBeenCalled();
    });

    expect(moviesListService.getMovies).toHaveBeenCalledWith({
      page: 0,
      size: 15,
      year: undefined,
      winner: undefined,
    });
  });

  it("should expose the expected columns", () => {
    vi.mocked(moviesListService.getMovies).mockResolvedValue({
      content: [],
      totalElements: 0,
      totalPages: 0,
      number: 0,
      size: 15,
      numberOfElements: 0,
      first: true,
      last: true,
    });

    const { result } = renderHook(() => useMoviesList(), {
      wrapper: createWrapper(),
    });

    expect(result.current.columns).toHaveLength(4);

    expect(result.current.columns.map((c) => c.field)).toEqual([
      "id",
      "year",
      "title",
      "winner",
    ]);
  });
});
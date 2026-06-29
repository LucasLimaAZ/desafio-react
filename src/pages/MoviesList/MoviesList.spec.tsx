import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import MoviesList from "./MoviesList";
import { useMoviesList } from "./useMoviesList";

vi.mock("./useMoviesList", () => ({
  useMoviesList: vi.fn(),
}));

vi.mock("@mui/x-data-grid", () => ({
  DataGrid: () => <div data-testid="data-grid" />,
}));

describe("MoviesList", () => {
  it("should render loading message", () => {
    vi.mocked(useMoviesList).mockReturnValue({
      movies: {
        isLoading: true,
      },
      columns: [],
      paginationModel: {
        page: 0,
        pageSize: 15,
      },
      setPaginationModel: vi.fn(),
    } as any);

    render(<MoviesList />);

    expect(screen.getByText("Carregando...")).toBeInTheDocument();
  });

  it("should render title and data grid", () => {
    vi.mocked(useMoviesList).mockReturnValue({
      movies: {
        isLoading: false,
        data: {
          content: [],
          totalElements: 0,
        },
      },
      columns: [],
      paginationModel: {
        page: 0,
        pageSize: 15,
      },
      setPaginationModel: vi.fn(),
    } as any);

    render(<MoviesList />);

    expect(screen.getByText("Filmes")).toBeInTheDocument();
    expect(screen.getByTestId("data-grid")).toBeInTheDocument();
  });
});

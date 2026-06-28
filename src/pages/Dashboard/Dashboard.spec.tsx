import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import Dashboard from "./Dashboard";
import { useDashboard } from "./useDashboard";
import type { GridColDef } from "@mui/x-data-grid";

vi.mock("./useDashboard");

vi.mock("./components/YearsWithMultipleWinnersCard", () => ({
  default: ({ loading, rows }: { loading: boolean; rows: GridColDef[] }) => (
    <div data-testid="years-card">
      loading:{String(loading)} rows:{rows.length}
    </div>
  ),
}));

vi.mock("./components/StudiosByWinCountCard", () => ({
  default: ({ loading, rows }: { loading: boolean; rows: GridColDef[] }) => (
    <div data-testid="studios-card">
      loading:{String(loading)} rows:{rows.length}
    </div>
  ),
}));

vi.mock("./components/ProducersIntervalCard", () => ({
  default: ({
    loading,
    rowsMin,
    rowsMax,
  }: {
    loading: boolean;
    rowsMin: GridColDef[];
    rowsMax: GridColDef[];
  }) => (
    <div data-testid="producers-card">
      loading:{String(loading)} min:{rowsMin.length} max:{rowsMax.length}
    </div>
  ),
}));

vi.mock("./components/WinnersByYearCards", () => ({
  default: ({
    loading,
    rows,
    setYear,
  }: {
    loading: boolean;
    rows: GridColDef[];
    setYear: (year: number) => void;
  }) => (
    <div data-testid="winners-card">
      loading:{String(loading)} rows:{rows.length}
      <button onClick={() => setYear(2000)}>set year</button>
    </div>
  ),
}));

describe("Dashboard (presentation layer)", () => {
  it("should render all cards with data", () => {
    vi.mocked(useDashboard).mockReturnValue({
      yearsWithMultipleWinners: {
        isLoading: false,
        data: [{ year: 2000, winnerCount: 2 }],
      },
      studiosByWinCount: {
        isLoading: false,
        data: [{ name: "Studio A", winCount: 5 }],
      },
      maxMinWinIntervalForProducers: {
        isLoading: false,
        data: {
          min: [{ producer: "P1" }],
          max: [{ producer: "P2" }],
        },
      },
      winnersByYear: {
        isLoading: false,
        data: [{ title: "Movie 1", year: 2000 }],
      },
      setYear: vi.fn(),
      inputYear: 2000,
      setInputYear: vi.fn(),
      columnsMultipleWinners: [],
      columnsStudios: [],
      columnsProducers: [],
      columnsWinnersByYear: [],
    } as any);

    render(<Dashboard />);

    expect(screen.getByTestId("years-card")).toHaveTextContent("rows:1");
    expect(screen.getByTestId("studios-card")).toHaveTextContent("rows:1");
    expect(screen.getByTestId("producers-card")).toBeInTheDocument();
    expect(screen.getByTestId("winners-card")).toHaveTextContent("rows:1");
  });

  it("should show loading state", () => {
    vi.mocked(useDashboard).mockReturnValue({
      yearsWithMultipleWinners: { isLoading: true, data: [] },
      studiosByWinCount: { isLoading: true, data: [] },
      maxMinWinIntervalForProducers: {
        isLoading: true,
        data: { min: [], max: [] },
      },
      winnersByYear: { isLoading: true, data: [] },
      setYear: vi.fn(),
      inputYear: null,
      setInputYear: vi.fn(),
      columnsMultipleWinners: [],
      columnsStudios: [],
      columnsProducers: [],
      columnsWinnersByYear: [],
    } as any);

    render(<Dashboard />);

    expect(screen.getAllByText(/loading:true/).length).toBeGreaterThan(0);
  });

  it("should call setYear when interacting", () => {
    const setYearMock = vi.fn();

    vi.mocked(useDashboard).mockReturnValue({
      yearsWithMultipleWinners: { isLoading: false, data: [] },
      studiosByWinCount: { isLoading: false, data: [] },
      maxMinWinIntervalForProducers: {
        isLoading: false,
        data: { min: [], max: [] },
      },
      winnersByYear: { isLoading: false, data: [] },
      setYear: setYearMock,
      inputYear: null,
      setInputYear: vi.fn(),
      columnsMultipleWinners: [],
      columnsStudios: [],
      columnsProducers: [],
      columnsWinnersByYear: [],
    } as any);

    render(<Dashboard />);

    fireEvent.click(screen.getByText("set year"));

    expect(setYearMock).toHaveBeenCalledWith(2000);
  });
});

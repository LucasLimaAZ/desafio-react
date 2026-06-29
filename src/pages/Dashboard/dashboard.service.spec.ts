import { describe, expect, it, vi, beforeEach } from "vitest";

import { dashboardService } from "./dashboard.service";
import { httpClient } from "../../shared/api/httpClient";

vi.mock("../../shared/api/httpClient", () => ({
  httpClient: {
    get: vi.fn(),
  },
}));

describe("dashboardService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should return years with multiple winners", async () => {
    const response = {
      data: {
        years: [
          {
            year: 1980,
            winnerCount: 2,
          },
        ],
      },
    };

    vi.mocked(httpClient.get).mockResolvedValue(response);

    const result = await dashboardService.getYearsWithMultipleWinners();

    expect(httpClient.get).toHaveBeenCalledWith(
      "/movies/yearsWithMultipleWinners",
    );
    expect(result).toEqual(response.data.years);
  });

  it("should return studios", async () => {
    const response = {
      data: {
        studios: [
          {
            name: "Warner",
            winCount: 10,
          },
        ],
      },
    };

    vi.mocked(httpClient.get).mockResolvedValue(response);

    const result = await dashboardService.getStudiosByWinCount();

    expect(httpClient.get).toHaveBeenCalledWith("/movies/studiosWithWinCount");
    expect(result).toEqual(response.data.studios);
  });

  it("should return max and min producers", async () => {
    const response = {
      data: {
        min: [
          {
            producer: "Joel Silver",
            interval: 1,
            previousWin: 1990,
            followingWin: 1991,
          },
        ],
        max: [
          {
            producer: "Matthew Vaughn",
            interval: 5,
            previousWin: 2002,
            followingWin: 2015,
          },
        ],
      },
    };

    vi.mocked(httpClient.get).mockResolvedValue(response);

    const result = await dashboardService.getMaxMinWinIntervalForProducers();

    expect(httpClient.get).toHaveBeenCalledWith(
      "/movies/maxMinWinIntervalForProducers",
    );
    expect(result).toEqual(response.data);
  });

  it("should return winners by year", async () => {
    const response = {
      data: [
        {
          id: 1,
          title: "Swept Away",
          year: 2002,
          winner: true,
        },
      ],
    };

    vi.mocked(httpClient.get).mockResolvedValue(response);

    const result = await dashboardService.getWinnersByYear(2002);

    expect(httpClient.get).toHaveBeenCalledWith(
      "/movies/winnersByYear?year=2002",
    );
    expect(result).toEqual(response.data);
  });
});

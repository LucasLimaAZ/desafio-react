import { describe, expect, it, vi, beforeEach } from "vitest";
import { moviesListService } from "./moviesList.service";
import { httpClient } from "../../shared/api/httpClient";
import type { PaginatedResponse } from "../../shared/types/pagination";
import type { Movie } from "../../shared/types/movie";

vi.mock("../../shared/api/httpClient", () => ({
  httpClient: {
    get: vi.fn(),
  },
}));

describe("moviesListService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should fetch movies with pagination and filters", async () => {
    const params = {
      page: 1,
      size: 15,
      year: 1984,
      winner: true,
    };

    const response: PaginatedResponse<Movie> = {
      content: [
        {
          id: 1,
          year: 1984,
          title: "Movie",
          studios: [],
          producers: [],
          winner: true,
        },
      ],
      totalElements: 1,
      totalPages: 1,
      number: 1,
      size: 15,
      numberOfElements: 1,
      first: true,
      last: true,
    };

    vi.mocked(httpClient.get).mockResolvedValue({
      data: response,
    });

    const result = await moviesListService.getMovies(params);

    expect(httpClient.get).toHaveBeenCalledWith("/movies", {
      params,
    });

    expect(result).toEqual(response);
  });
});

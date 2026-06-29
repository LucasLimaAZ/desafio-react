import { httpClient } from "../../shared/api/httpClient";
import type { Movie } from "../../shared/types/movie";
import type { PaginatedResponse } from "../../shared/types/pagination";

export interface GetMoviesParams {
  page: number;
  size: number;
  year?: number;
  winner?: boolean;
}

export const moviesListService = {
  async getMovies(params: GetMoviesParams): Promise<PaginatedResponse<Movie>> {
    const response = await httpClient.get<PaginatedResponse<Movie>>("/movies", {
      params,
    });

    return response.data;
  },
};

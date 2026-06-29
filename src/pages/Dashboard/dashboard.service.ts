import { httpClient } from "../../shared/api/httpClient";
import type { Movie } from "../../shared/types/movie";
import type { Producer } from "../../shared/types/producer";
import type { Studio } from "../../shared/types/studio";
import type { Year } from "../../shared/types/year";

export const dashboardService = {
  async getYearsWithMultipleWinners(): Promise<Year[]> {
    const response = await httpClient.get<{ years: Year[] }>(
      "/movies/yearsWithMultipleWinners",
    );

    return response.data.years;
  },

  async getStudiosByWinCount(): Promise<Studio[]> {
    const response = await httpClient.get<{ studios: Studio[] }>(
      "/movies/studiosWithWinCount",
    );

    return response.data.studios.slice(0, 3);
  },

  async getMaxMinWinIntervalForProducers(): Promise<{
    min: Producer[];
    max: Producer[];
  }> {
    const response = await httpClient.get<{ min: Producer[]; max: Producer[] }>(
      "/movies/maxMinWinIntervalForProducers",
    );

    return response.data;
  },

  async getWinnersByYear(year: number): Promise<Movie[]> {
    const response = await httpClient.get<Movie[]>(
      `/movies/winnersByYear?year=${year}`,
    );

    return response.data;
  },
};

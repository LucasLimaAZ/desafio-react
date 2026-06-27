import { httpClient } from "../../shared/api/httpClient";
import type { Movie } from "../../shared/types/movie";
import type { Producer } from "../../shared/types/producer";
import type { Studio } from "../../shared/types/studio";
import type { Year } from "../../shared/types/year";

export const dashboardService = {
  async getYearsWithMultipleWinners(): Promise<Year[]> {
    const response = await httpClient.get<{ years: Year[] }>(
      "/yearsWithMultipleWinners",
    );

    return response.data.years;
  },

  async getStudiosByWinCount(): Promise<Studio[]> {
    const response = await httpClient.get<{ studios: Studio[] }>(
      "/studiosWithWinCount",
    );

    return response.data.studios;
  },

  async getMaxMinWinIntervalForProducers(): Promise<{
    min: Producer[];
    max: Producer[];
  }> {
    const response = await httpClient.get<{ min: Producer[]; max: Producer[] }>(
      "/maxMinWinIntervalForProducers",
    );

    return response.data;
  },

  async getWinnersByYear(year: number): Promise<Movie[]> {
    const response = await httpClient.get<Movie[]>(
      `/winnersByYear?year=${year}`,
    );

    return response.data;
  },
};

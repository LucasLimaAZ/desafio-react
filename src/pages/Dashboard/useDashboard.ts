import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "./dashboard.service.ts";
import type { GridColDef } from "@mui/x-data-grid";
import type { Year } from "../../shared/types/year.ts";
import type { Studio } from "../../shared/types/studio.ts";
import type { Producer } from "../../shared/types/producer.ts";
import { useState } from "react";

export const useDashboard = () => {
  const [inputYear, setInputYear] = useState<number | null>(null);
  const [year, setYear] = useState<number | null>(null);

  const yearsWithMultipleWinners = useQuery({
    queryKey: ["yearsWithMultipleWinners"],
    queryFn: dashboardService.getYearsWithMultipleWinners,
  });

  const studiosByWinCount = useQuery({
    queryKey: ["studiosWithWinCount"],
    queryFn: dashboardService.getStudiosByWinCount,
  });

  const maxMinWinIntervalForProducers = useQuery({
    queryKey: ["maxMinWinIntervalForProducers"],
    queryFn: dashboardService.getMaxMinWinIntervalForProducers,
  });

  const winnersByYear = useQuery({
    queryKey: ["winnersByYear", year],
    queryFn: () => {
      if (!year) throw new Error("Year is required");
      return dashboardService.getWinnersByYear(year);
    },
    enabled: !!year,
  });

  const columnsMultipleWinners: GridColDef<Year>[] = [
    { field: "year", headerName: "Ano", width: 150 },
    { field: "winnerCount", headerName: "Número de vencedores", width: 200 },
  ];

  const columnsStudios: GridColDef<Studio>[] = [
    { field: "name", headerName: "Nome", width: 200 },
    { field: "winCount", headerName: "Número de vitórias", width: 200 },
  ];

  const columnsProducers: GridColDef<Producer>[] = [
    { field: "producer", headerName: "Produtor", width: 200 },
    { field: "interval", headerName: "Intervalo", width: 150 },
    { field: "previousWin", headerName: "Vitória Anterior", width: 200 },
    { field: "followingWin", headerName: "Vitória Seguinte", width: 200 },
  ];

  const columnsWinnersByYear: GridColDef[] = [
    { field: "title", headerName: "Título", width: 200 },
    { field: "year", headerName: "Ano", width: 150 },
  ];

  return {
    yearsWithMultipleWinners,
    studiosByWinCount,
    maxMinWinIntervalForProducers,
    winnersByYear,
    year,
    setYear,
    inputYear,
    setInputYear,
    columnsMultipleWinners,
    columnsStudios,
    columnsProducers,
    columnsWinnersByYear,
  };
};

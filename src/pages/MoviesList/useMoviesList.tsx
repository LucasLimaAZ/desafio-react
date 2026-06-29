import { useQuery } from "@tanstack/react-query";
import { moviesListService } from "./moviesList.service";
import type { GridColDef } from "@mui/x-data-grid";
import type { Movie } from "../../shared/types/movie";
import { useState } from "react";
import { InputLabel, MenuItem, Select, TextField } from "@mui/material";

export const useMoviesList = () => {
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 15,
  });
  const [yearFilter, setYearFilter] = useState<number | undefined>();
  const [winnerFilter, setWinnerFilter] = useState<boolean | undefined>();

  const movies = useQuery({
    queryKey: ["movies", paginationModel, yearFilter, winnerFilter],
    queryFn: () =>
      moviesListService.getMovies({
        page: paginationModel.page,
        size: paginationModel.pageSize,
        year: yearFilter,
        winner: winnerFilter,
      }),
  });

  const columns: GridColDef<Movie>[] = [
    { field: "id", headerName: "ID", width: 100 },
    {
      field: "year",
      headerName: "Ano",
      width: 300,
      renderHeader: () => (
        <TextField
          size="small"
          placeholder="Ano"
          value={yearFilter}
          onChange={(e) => {
            if (e.target.value.length == 4)
              setYearFilter(Number(e.target.value));
            else setYearFilter(undefined);
          }}
        />
      ),
    },
    { field: "title", headerName: "Título", width: 400 },
    {
      field: "winner",
      headerName: "Vencedor?",
      width: 200,
      renderHeader: () => (
        <>
          <InputLabel id="winner-label">Vencedor?</InputLabel>
          <Select
            labelId="winner-label"
            label="Vendedor?"
            size="small"
            value={winnerFilter ?? ""}
            onChange={(e) => {
              const value = e.target.value;

              if (value === "") {
                setWinnerFilter(undefined);
              } else {
                setWinnerFilter(value === "true");
              }
            }}
            sx={{ marginLeft: "8px" }}
          >
            <MenuItem value="">Sim/Não</MenuItem>
            <MenuItem value="true">Sim</MenuItem>
            <MenuItem value="false">Não</MenuItem>
          </Select>
        </>
      ),
    },
  ];

  return {
    movies,
    columns,
    paginationModel,
    setPaginationModel,
  };
};

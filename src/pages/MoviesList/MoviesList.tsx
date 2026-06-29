import { Box, Card, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useMoviesList } from "./useMoviesList";

const MoviesList = () => {
  const { movies, columns, paginationModel, setPaginationModel } =
    useMoviesList();

  return (
    <Box>
      <Card sx={{ padding: "2%" }}>
        {movies.isLoading ? (
          <Typography>Carregando...</Typography>
        ) : (
          <>
            <Typography sx={{ fontSize: "28px", marginBottom: "8px" }}>
              Filmes
            </Typography>
            <DataGrid
              rows={movies.data?.content ?? []}
              columns={columns}
              rowCount={movies.data?.totalElements ?? 0}
              paginationMode="server"
              paginationModel={paginationModel}
              onPaginationModelChange={setPaginationModel}
            />
          </>
        )}
      </Card>
    </Box>
  );
};

export default MoviesList;

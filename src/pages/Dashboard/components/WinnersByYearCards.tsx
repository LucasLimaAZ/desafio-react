import { Button, Card, TextField } from "@mui/material";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import type { Movie } from "../../../shared/types/movie";

interface WinnersByYearCardsProps {
  loading: boolean;
  rows: Movie[];
  columns: GridColDef<Movie>[];
  inputYear: number | null;
  setInputYear: (year: number | null) => void;
  setYear: (year: number | null) => void;
}

const WinnersByYearCards = ({
  loading,
  rows,
  columns,
  inputYear,
  setInputYear,
  setYear,
}: WinnersByYearCardsProps) => {
  return (
    <Card sx={{ padding: "2%" }}>
      <TextField
        label="Ano"
        value={inputYear || ""}
        onChange={(e) => setInputYear(Number(e.target.value))}
      />
      <Button
        variant="contained"
        onClick={() => setYear(inputYear ? Number(inputYear) : null)}
      >
        Buscar
      </Button>
      {loading ? (
        <p>Carregando...</p>
      ) : (
        rows && (
          <DataGrid
            getRowId={(row) => row.title}
            rows={rows}
            columns={columns}
            initialState={{
              pagination: {
                paginationModel: {
                  pageSize: 5,
                },
              },
            }}
            pageSizeOptions={[5]}
            disableRowSelectionOnClick
          />
        )
      )}
    </Card>
  );
};

export default WinnersByYearCards;

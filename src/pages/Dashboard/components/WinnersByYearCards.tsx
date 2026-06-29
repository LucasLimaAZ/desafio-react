import { Button, Card, TextField, Typography } from "@mui/material";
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
    <Card sx={{ padding: "2%", flex: 1, marginBottom: "32px" }}>
      <Typography sx={{ fontSize: "28px", marginBottom: "8px" }}>
        Listar vencedores por ano
      </Typography>
      <TextField
        label="Ano"
        size="small"
        value={inputYear || ""}
        onChange={(e) => setInputYear(Number(e.target.value))}
      />
      <Button
        sx={{ marginLeft: "8px" }}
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
            sx={{ height: "auto", marginTop: "16px" }}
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

import { Box, Card, Typography } from "@mui/material";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import type { Year } from "../../../shared/types/year";

interface YearsWithMultipleWinnersCardProps {
  loading: boolean;
  rows: Year[];
  columns: GridColDef<Year>[];
}

const YearsWithMultipleWinnersCard = ({
  loading,
  rows,
  columns,
}: YearsWithMultipleWinnersCardProps) => {
  return (
    <Card sx={{ padding: "2%", flex: 1 }}>
      {loading ? (
        <p>Carregando...</p>
      ) : (
        <Box>
          <Typography sx={{ fontSize: "28px", marginBottom: "8px" }}>
            Anos com múltiplos vencedores
          </Typography>
          {rows.length > 0 && (
            <DataGrid
              getRowId={(row) => row.year}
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
          )}
        </Box>
      )}
    </Card>
  );
};

export default YearsWithMultipleWinnersCard;

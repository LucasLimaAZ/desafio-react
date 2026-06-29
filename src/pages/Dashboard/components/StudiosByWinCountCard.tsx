import { Box, Card, Typography } from "@mui/material";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import type { Studio } from "../../../shared/types/studio";

interface StudiosByWinCountCardProps {
  loading: boolean;
  rows: Studio[];
  columns: GridColDef<Studio>[];
}

const StudiosByWinCountCard = ({
  loading,
  rows,
  columns,
}: StudiosByWinCountCardProps) => {
  return (
    <Card sx={{ padding: "2%", flex: 1 }}>
      {loading ? (
        <p>Carregando...</p>
      ) : (
        <Box>
          <Typography sx={{ fontSize: "28px", marginBottom: "8px" }}>
            Top 3 studios com mais vencedores
          </Typography>
          {rows.length > 0 && (
            <DataGrid
              getRowId={(row) => row.name}
              rows={rows}
              columns={columns}
              initialState={{
                pagination: {
                  paginationModel: {
                    pageSize: 3,
                  },
                },
              }}
              disableRowSelectionOnClick
            />
          )}
        </Box>
      )}
    </Card>
  );
};

export default StudiosByWinCountCard;

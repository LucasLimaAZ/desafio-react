import { Box, Card, Typography } from "@mui/material";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import type { Producer } from "../../../shared/types/producer";

interface ProducersIntervalCardProps {
  loading: boolean;
  rowsMin: Producer[];
  rowsMax: Producer[];
  columns: GridColDef<Producer>[];
}

const ProducersIntervalCard = ({
  loading,
  rowsMin,
  rowsMax,
  columns,
}: ProducersIntervalCardProps) => {
  return (
    <Card sx={{ padding: "2%", flex: 1, marginBottom: "32px" }}>
      {loading ? (
        <p>Carregando...</p>
      ) : (
        <>
          <Box>
            <Typography sx={{ fontSize: "28px", marginBottom: "8px" }}>
              Produtores com maior e menor intervalo entre vitórias
            </Typography>
            {rowsMin.length > 0 && (
              <>
                <Typography>Menor intervalo</Typography>
                <DataGrid
                  getRowId={(row) => row.producer}
                  rows={rowsMin}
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
              </>
            )}
          </Box>
          <Box sx={{ marginTop: "16px" }}>
            {rowsMax.length > 0 && (
              <>
                <Typography>Maior intervalo</Typography>
                <DataGrid
                  getRowId={(row) => row.producer}
                  rows={rowsMax}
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
              </>
            )}
          </Box>
        </>
      )}
    </Card>
  );
};

export default ProducersIntervalCard;

import { Box, Card } from "@mui/material";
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
    <Card sx={{ padding: "2%", flex: 1 }}>
      {loading ? (
        <p>Carregando...</p>
      ) : (
        <>
          <Box>
            {rowsMin.length > 0 && (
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
            )}
          </Box>
          <Box>
            {rowsMax.length > 0 && (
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
            )}
          </Box>
        </>
      )}
    </Card>
  );
};

export default ProducersIntervalCard;

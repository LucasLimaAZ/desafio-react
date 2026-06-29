import { Box } from "@mui/material";
import { useDashboard } from "./useDashboard";
import YearsWithMultipleWinnersCard from "./components/YearsWithMultipleWinnersCard";
import StudiosByWinCountCard from "./components/StudiosByWinCountCard";
import ProducersIntervalCard from "./components/ProducersIntervalCard";
import WinnersByYearCards from "./components/WinnersByYearCards";

const Dashboard = () => {
  const {
    yearsWithMultipleWinners,
    studiosByWinCount,
    maxMinWinIntervalForProducers,
    winnersByYear,
    setYear,
    inputYear,
    setInputYear,
    columnsMultipleWinners,
    columnsStudios,
    columnsProducers,
    columnsWinnersByYear,
  } = useDashboard();

  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: {
            md: "column",
            lg: "row",
          },
          gap: 2,
        }}
      >
        <YearsWithMultipleWinnersCard
          loading={yearsWithMultipleWinners.isLoading}
          rows={yearsWithMultipleWinners.data ?? []}
          columns={columnsMultipleWinners}
        />
        <StudiosByWinCountCard
          loading={studiosByWinCount.isLoading}
          rows={studiosByWinCount.data ?? []}
          columns={columnsStudios}
        />
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: {
            md: "column",
            lg: "row",
          },
          gap: 2,
          mt: 4,
        }}
      >
        <ProducersIntervalCard
          loading={maxMinWinIntervalForProducers.isLoading}
          rowsMin={maxMinWinIntervalForProducers.data?.min ?? []}
          rowsMax={maxMinWinIntervalForProducers.data?.max ?? []}
          columns={columnsProducers}
        />
        <WinnersByYearCards
          loading={winnersByYear.isLoading}
          rows={winnersByYear.data ?? []}
          columns={columnsWinnersByYear}
          inputYear={inputYear}
          setInputYear={setInputYear}
          setYear={setYear}
        />
      </Box>
    </>
  );
};

export default Dashboard;

import { Box } from "@mui/material";
import TopBar from "../TopBar/TopBar";
import SideMenu from "../SideMenu/SideMenu";

const Container: React.FC<{ children: React.ReactElement }> = ({
  children,
}) => {
  return (
    <Box>
      <TopBar />
      <Box sx={{ display: "flex", height: "100vh" }}>
        <SideMenu />
        <Box sx={{ flexGrow: 1, p: 2 }}>{children}</Box>
      </Box>
    </Box>
  );
};

export default Container;

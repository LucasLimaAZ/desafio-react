import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router";

const SideMenu = () => {
  const navigate = useNavigate();
  const menuItemStyle = {
    cursor: "pointer",
    padding: "10px 0 10px 15px",
    borderBottom: "1px solid #e1e1e1",
    "&:hover": {
      backgroundColor: "#ababab",
    },
  };

  return (
    <Box sx={{ backgroundColor: "lightgray", width: "200px", height: "100%" }}>
      <Typography sx={menuItemStyle} onClick={() => navigate("/")}>
        Dashboard
      </Typography>
      <Typography sx={menuItemStyle} onClick={() => navigate("/list")}>
        Filmes
      </Typography>
    </Box>
  );
};

export default SideMenu;

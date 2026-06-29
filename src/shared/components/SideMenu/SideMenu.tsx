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

  const shadoStyle =
    "0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)";

  return (
    <Box
      sx={{
        backgroundColor: "#fff",
        width: "200px",
        minWidth: "130px",
        height: "100%",
        boxShadow: shadoStyle,
      }}
    >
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

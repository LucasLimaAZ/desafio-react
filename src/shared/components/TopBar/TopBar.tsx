import { AppBar, Toolbar, Typography } from "@mui/material";

const TopBar = () => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Desafio React
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default TopBar;

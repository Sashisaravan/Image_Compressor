import React from "react";
import { Box, Button, Typography } from "@mui/material";
import { FiBox } from "react-icons/fi";
import MuiStyles from "../styles/MuiStyles";

const Header = () => {
  return (
    <Box sx={MuiStyles.header}>
      <Box sx={MuiStyles.logo}>
        <Box sx={MuiStyles.logoIcon}>
          <FiBox size={18} />
        </Box>

        <Typography sx={{ fontWeight: 700 }}>
          ImageCompressor
        </Typography>
      </Box>
    </Box>
  );
};

export default Header;
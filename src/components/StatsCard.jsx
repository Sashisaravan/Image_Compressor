import React from "react";
import { Box, Typography } from "@mui/material";
import MuiStyles from "../styles/MuiStyles";

const StatsCard = ({ label, value }) => {
  return (
    <Box>
      <Typography sx={MuiStyles.statLabel}>
        {label}
      </Typography>

      <Typography sx={MuiStyles.statValue}>
        {value}
      </Typography>
    </Box>
  );
};

export default StatsCard;
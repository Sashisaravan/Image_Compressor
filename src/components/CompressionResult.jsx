import React from "react";
import { Box, Button, Typography } from "@mui/material";
import { FiDownload, FiRefreshCw } from "react-icons/fi";

import MuiStyles from "../styles/MuiStyles";

const CompressionResult = ({
  compressedUrl,
  compressedSize,
  onDownload,
  onReset,
}) => {
  if (!compressedUrl) return null;

  return (
    <Box sx={MuiStyles.panel}>
      <Typography sx={MuiStyles.panelTitle}>
        Compression Result
      </Typography>

      <Box sx={MuiStyles.resultContainer}>
        <Typography
          sx={{
            color: "#999999",
            fontSize: "12px",
          }}
        >
          Compressed Size
        </Typography>

        <Typography
          sx={{
            color: "#ffffff",
            fontSize: "20px",
            fontWeight: 600,
          }}
        >
          {compressedSize}
        </Typography>

        <Button
          startIcon={<FiDownload />}
          onClick={onDownload}
          sx={MuiStyles.downloadButton}
        >
          Download Compressed Image
        </Button>

        <Button
          startIcon={<FiRefreshCw />}
          onClick={onReset}
          sx={MuiStyles.resetButton}
        >
          Compress Another Image
        </Button>
      </Box>
    </Box>
  );
};

export default CompressionResult;
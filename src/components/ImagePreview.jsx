import React from "react";
import { Box, Typography } from "@mui/material";
import MuiStyles from "../styles/MuiStyles";

const ImagePreview = ({
  originalUrl,
  compressedUrl,
  hasCompressed,
}) => {
  if (!originalUrl) {
    return (
      <Box sx={MuiStyles.panel}>
        <Typography sx={MuiStyles.panelTitle}>
          Image Preview
        </Typography>

        <Box sx={MuiStyles.emptyPreview}>
          Upload an image to preview
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={MuiStyles.panel}>
      <Typography sx={MuiStyles.panelTitle}>
        Image Preview
      </Typography>

      <Box sx={MuiStyles.previewContainer}>
        <Box sx={MuiStyles.previewBadge}>
          {hasCompressed ? "Compressed" : "Original"}
        </Box>

        <Box
          component="img"
          src={compressedUrl || originalUrl}
          alt="Preview"
          sx={MuiStyles.previewImage}
        />
      </Box>
    </Box>
  );
};

export default ImagePreview;
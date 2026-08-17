import React from "react";
import {
  Box,
  Button,
  Slider,
  Typography,
} from "@mui/material";

import MuiStyles from "../styles/MuiStyles";

const CompressionSettings = ({
  quality,
  setQuality,
  maxWidth,
  setMaxWidth,
  format,
  setFormat,
  onCompress,
  disabled,
}) => {
  const formats = ["webp", "jpeg", "png", "gif"];

  return (
    <Box sx={MuiStyles.panel}>
      <Typography sx={MuiStyles.panelTitle}>
        Compression Settings
      </Typography>

      {/* Quality */}
      <Box sx={MuiStyles.settingsGroup}>
        <Box sx={MuiStyles.settingHeader}>
          <Typography sx={MuiStyles.settingLabel}>
            Quality
          </Typography>

          <Typography sx={MuiStyles.settingValue}>
            {quality}%
          </Typography>
        </Box>

        <Slider
          value={quality}
          min={10}
          max={100}
          step={5}
          onChange={(event, value) => setQuality(value)}
          sx={MuiStyles.slider}
        />
      </Box>

      {/* Max Width */}
      <Box sx={MuiStyles.settingsGroup}>
        <Box sx={MuiStyles.settingHeader}>
          <Typography sx={MuiStyles.settingLabel}>
            Max Width
          </Typography>

          <Typography sx={MuiStyles.settingValue}>
            {maxWidth}px
          </Typography>
        </Box>

        <Slider
          value={maxWidth}
          min={400}
          max={3000}
          step={100}
          onChange={(event, value) => setMaxWidth(value)}
          sx={MuiStyles.slider}
        />
      </Box>

      {/* Format */}
      <Box sx={MuiStyles.settingsGroup}>
        <Typography
          sx={{
            ...MuiStyles.settingLabel,
            display: "block",
            marginBottom: "8px",
          }}
        >
          Output Format
        </Typography>

        <Box sx={MuiStyles.formatContainer}>
          {formats.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFormat(item)}
              style={{
                ...MuiStyles.formatButton,
                ...(format === item
                  ? MuiStyles.formatButtonActive
                  : {}),
              }}
            >
              {item.toUpperCase()}
            </button>
          ))}
        </Box>
      </Box>

      <Button
        variant="contained"
        disabled={disabled}
        onClick={onCompress}
        sx={MuiStyles.primaryButton}
      >
        Compress Image
      </Button>
    </Box>
  );
};

export default CompressionSettings;
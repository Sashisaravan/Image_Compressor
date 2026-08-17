import React, { useRef, useState } from "react";
import { Box, Typography } from "@mui/material";
import { FiUploadCloud } from "react-icons/fi";
import MuiStyles from "../styles/MuiStyles";

const UploadArea = ({ onFileSelect }) => {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (file) => {
    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please select JPG, PNG, WebP or GIF image.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert("Maximum file size is 10MB.");
      return;
    }

    onFileSelect(file);
  };

  const handleInputChange = (event) => {
    handleFile(event.target.files[0]);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);

    const file = event.dataTransfer.files[0];
    handleFile(file);
  };

  return (
    <Box sx={MuiStyles.panel}>
      <Typography sx={MuiStyles.panelTitle}>
        Upload Image
      </Typography>

      <Box
        sx={{
          ...MuiStyles.uploadBox,
          ...(dragging && {
            borderColor: "#ffffff",
            background: "#101010",
          }),
        }}
        onClick={() => inputRef.current.click()}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        <FiUploadCloud style={MuiStyles.uploadIcon} />

        <Typography sx={MuiStyles.uploadText}>
          Click to upload or drag and drop
        </Typography>

        <Typography sx={MuiStyles.uploadSubText}>
          PNG, JPG, WEBP, GIF up to 10MB
        </Typography>

        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          style={MuiStyles.hiddenInput}
          onChange={handleInputChange}
        />
      </Box>
    </Box>
  );
};

export default UploadArea;
import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";

import Header from "./components/Header";
import UploadArea from "./components/UploadArea";
import ImagePreview from "./components/ImagePreview";
import CompressionSettings from "./components/CompressionSettings";
import CompressionResult from "./components/CompressionResult";
import StatsCard from "./components/StatsCard";

import { compressImage } from "./utils/imageCompressor";
import { formatFileSize, calculateSavings } from "./utils/fileUtils";
import { getImageDimensions } from "./utils/imageUtils";

import MuiStyles from "./styles/MuiStyles";

const App = () => {
  const [file, setFile] = useState(null);
  const [originalUrl, setOriginalUrl] = useState("");
  const [compressedUrl, setCompressedUrl] = useState("");
  const [compressedBlob, setCompressedBlob] = useState(null);
  const [quality, setQuality] = useState(80);
  const [maxWidth, setMaxWidth] = useState(1200);
  const [format, setFormat] = useState("webp");
  const [dimensions, setDimensions] =
    useState({
      width: 0,
      height: 0,
    });

  const [isCompressing, setIsCompressing] =
    useState(false);

  const handleFileSelect = async (selectedFile) => {
    if (originalUrl) {
      URL.revokeObjectURL(originalUrl);
    }

    if (compressedUrl) {
      URL.revokeObjectURL(compressedUrl);
    }

    setFile(selectedFile);

    const url = URL.createObjectURL(
      selectedFile
    );

    setOriginalUrl(url);

    setCompressedUrl("");
    setCompressedBlob(null);

    const imageDimensions =
      await getImageDimensions(
        selectedFile
      );

    setDimensions(imageDimensions);
  };

  const handleCompress = async () => {
    if (!file) return;

    try {
      setIsCompressing(true);

      const result = await compressImage({
        file,
        quality,
        maxWidth,
        format,
      });

      setCompressedUrl(result.url);
      setCompressedBlob(result.blob);
    } catch (error) {
      console.error(error);
      alert("Unable to compress image.");
    } finally {
      setIsCompressing(false);
    }
  };

  const handleDownload = () => {
    if (!compressedBlob) return;

    const extension =
      format === "jpeg"
        ? "jpg"
        : format;

    const link =
      document.createElement("a");

    link.href =
      compressedUrl;

    link.download = `compressed-image.${extension}`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
  };

  const handleReset = () => {
    if (originalUrl) {
      URL.revokeObjectURL(originalUrl);
    }

    if (compressedUrl) {
      URL.revokeObjectURL(compressedUrl);
    }

    setFile(null);
    setOriginalUrl("");
    setCompressedUrl("");
    setCompressedBlob(null);

    setDimensions({
      width: 0,
      height: 0,
    });
  };

  useEffect(() => {
    return () => {
      if (originalUrl) {
        URL.revokeObjectURL(originalUrl);
      }

      if (compressedUrl) {
        URL.revokeObjectURL(compressedUrl);
      }
    };
  }, [originalUrl, compressedUrl]);

  const originalSize = file?.size || 0;

  const compressedSize =
    compressedBlob?.size || 0;

  const savings = calculateSavings(
    originalSize,
    compressedSize
  );

  return (
    <>
      <Box sx={MuiStyles.app}>
        <Box sx={MuiStyles.container}>
          <Header />
          <Box sx={MuiStyles.mainGrid}>
            <Box sx={MuiStyles.leftColumn}>
              <UploadArea
                onFileSelect={
                  handleFileSelect
                }
              />

              {file && (
                <CompressionSettings
                  quality={quality}
                  setQuality={setQuality}
                  maxWidth={maxWidth}
                  setMaxWidth={setMaxWidth}
                  format={format}
                  setFormat={setFormat}
                  onCompress={
                    handleCompress
                  }
                  disabled={isCompressing}
                />
              )}
            </Box>
            <Box sx={MuiStyles.rightColumn}>
              <ImagePreview
                originalUrl={originalUrl}
                compressedUrl={
                  compressedUrl
                }
                hasCompressed={
                  Boolean(compressedUrl)
                }
              />
              {file && (
                <Box sx={MuiStyles.panel}>

                  <Typography
                    sx={MuiStyles.panelTitle}
                  >
                    Image Statistics
                  </Typography>

                  <Box sx={MuiStyles.statsGrid}>

                    <StatsCard
                      label="Original Size"
                      value={formatFileSize(
                        originalSize
                      )}
                    />

                    <StatsCard
                      label="Compressed Size"
                      value={
                        compressedSize
                          ? formatFileSize(
                            compressedSize
                          )
                          : "--"
                      }
                    />
                    <StatsCard
                      label="Original Dimensions"
                      value={`${dimensions.width} × ${dimensions.height}`}
                    />
                    <StatsCard
                      label="Max Width"
                      value={`${maxWidth}px`}
                    />
                  </Box>
                  {compressedSize > 0 && (
                    <Box sx={MuiStyles.savings}>
                      <Typography
                        sx={
                          MuiStyles.savingsText
                        }
                      >
                        {savings}% smaller
                      </Typography>
                    </Box>
                  )}

                </Box>
              )}

              {compressedUrl && (
                <CompressionResult
                  compressedUrl={
                    compressedUrl
                  }
                  compressedSize={formatFileSize(
                    compressedSize
                  )}
                  onDownload={
                    handleDownload
                  }
                  onReset={handleReset}
                />
              )}

            </Box>

          </Box>
        </Box>
      </Box>
      <footer className="footer">
        Developed by <strong>Sashi Saravan</strong>
      </footer>

    </>);
};

export default App;
export const formatFileSize = (bytes) => {
  if (!bytes || bytes === 0) {
    return "0 Bytes";
  }

  const units = [
    "Bytes",
    "KB",
    "MB",
    "GB",
  ];

  const index = Math.floor(
    Math.log(bytes) / Math.log(1024)
  );

  return `${(
    bytes / Math.pow(1024, index)
  ).toFixed(2)} ${units[index]}`;
};

export const calculateSavings = (
  originalSize,
  compressedSize
) => {
  if (!originalSize || !compressedSize) {
    return 0;
  }

  return (
    ((originalSize - compressedSize) /
      originalSize) *
    100
  ).toFixed(1);
};
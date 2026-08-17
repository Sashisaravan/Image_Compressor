const MuiStyles = {
  app: {
    minHeight: "100vh",
    background: "#050505",
    color: "#ffffff",
    fontFamily: "Inter, Arial, sans-serif",
    paddingBottom: "40px",
  },

  container: {
    width: "100%",
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "24px",
    boxSizing: "border-box",
  },

  header: {
    height: "64px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottom: "1px solid #1f1f1f",
    marginBottom: "24px",
  },

  logo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "20px",
    fontWeight: 700,
    color: "#ffffff",
  },

  logoIcon: {
    width: "34px",
    height: "34px",
    borderRadius: "8px",
    background: "#ffffff",
    color: "#000000",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  headerActions: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },

  headerButton: {
    color: "#bdbdbd",
    fontSize: "13px",
    textTransform: "none",
    minWidth: "auto",
    padding: "6px 12px",
  },

  mainGrid: {
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      md: "1fr 1fr",
    },
    gap: "22px",
    alignItems: "start",
  },

  leftColumn: {
    display: "flex",
    flexDirection: "column",
    gap: "22px",
  },

  rightColumn: {
    display: "flex",
    flexDirection: "column",
    gap: "22px",
  },

  panel: {
    background: "#080808",
    border: "1px solid #222222",
    borderRadius: "8px",
    padding: "22px",
    boxSizing: "border-box",
  },

  panelTitle: {
    color: "#ffffff",
    fontSize: "17px",
    fontWeight: 600,
    marginBottom: "18px",
  },

  uploadBox: {
    minHeight: "165px",
    border: "1px dashed #363636",
    borderRadius: "6px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "all 0.2s ease",
    padding: "20px",
    boxSizing: "border-box",

    "&:hover": {
      borderColor: "#777777",
      background: "#0d0d0d",
    },
  },

  uploadIcon: {
    fontSize: "38px",
    color: "#bdbdbd",
    marginBottom: "12px",
  },

  uploadText: {
    color: "#d0d0d0",
    fontSize: "14px",
    marginBottom: "6px",
  },

  uploadSubText: {
    color: "#777777",
    fontSize: "11px",
  },

  hiddenInput: {
    display: "none",
  },

  settingsGroup: {
    marginBottom: "22px",
  },

  settingHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "8px",
  },

  settingLabel: {
    color: "#dddddd",
    fontSize: "13px",
    fontWeight: 500,
  },

  settingValue: {
    color: "#ffffff",
    fontSize: "13px",
    fontWeight: 600,
  },

  slider: {
    color: "#ffffff",
    height: 3,

    "& .MuiSlider-thumb": {
      width: 18,
      height: 18,
      backgroundColor: "#080808",
      border: "2px solid #8b8b8b",
    },

    "& .MuiSlider-track": {
      border: "none",
    },

    "& .MuiSlider-rail": {
      backgroundColor: "#292929",
      opacity: 1,
    },
  },

  formatContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    background: "#202020",
    borderRadius: "5px",
    overflow: "hidden",
  },

  formatButton: {
    height: "38px",
    border: "1px solid transparent",
    background: "transparent",
    color: "#999999",
    cursor: "pointer",
    fontSize: "12px",
    transition: "all 0.2s ease",
  },

  formatButtonActive: {
    background: "#090909",
    color: "#ffffff",
    border: "1px solid #3d3d3d",
    borderRadius: "5px",
  },

  primaryButton: {
    width: "100%",
    height: "42px",
    marginTop: "8px",
    background: "#ffffff",
    color: "#000000",
    fontWeight: 600,
    fontSize: "13px",
    textTransform: "none",
    borderRadius: "5px",

    "&:hover": {
      background: "#dddddd",
    },
  },

  previewContainer: {
    position: "relative",
    width: "100%",
    height: "300px",
    background: "#f5f5f5",
    borderRadius: "6px",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  previewImage: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  },

  previewBadge: {
    position: "absolute",
    top: "8px",
    left: "8px",
    background: "#333333",
    color: "#ffffff",
    padding: "4px 8px",
    borderRadius: "3px",
    fontSize: "10px",
    fontWeight: 600,
    zIndex: 2,
  },

  originalBadge: {
    position: "absolute",
    top: "8px",
    right: "8px",
    background: "#333333",
    color: "#ffffff",
    padding: "4px 8px",
    borderRadius: "3px",
    fontSize: "10px",
    fontWeight: 600,
    zIndex: 2,
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      sm: "repeat(2, 1fr)",
    },
    gap: "22px",
  },

  statLabel: {
    color: "#666666",
    fontSize: "12px",
    marginBottom: "7px",
  },

  statValue: {
    color: "#ffffff",
    fontSize: "16px",
    fontWeight: 600,
  },

  savings: {
    marginTop: "20px",
    padding: "12px",
    background: "#111111",
    borderRadius: "5px",
    textAlign: "center",
  },

  savingsText: {
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: 600,
  },

  resultContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  downloadButton: {
    width: "100%",
    height: "42px",
    background: "#ffffff",
    color: "#000000",
    borderRadius: "5px",
    textTransform: "none",
    fontWeight: 600,
    fontSize: "13px",

    "&:hover": {
      background: "#dddddd",
    },
  },

  resetButton: {
    width: "100%",
    height: "38px",
    border: "1px solid #333333",
    color: "#cccccc",
    background: "transparent",
    borderRadius: "5px",
    textTransform: "none",
    fontSize: "12px",

    "&:hover": {
      background: "#111111",
    },
  },

  emptyPreview: {
    height: "300px",
    background: "#101010",
    border: "1px solid #202020",
    borderRadius: "6px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#555555",
    fontSize: "13px",
  },
};

export default MuiStyles;
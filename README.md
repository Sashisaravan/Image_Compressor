# 🖼️ Image Compressor

A modern and lightweight **Image Compressor** built with **React.js, Vite, and Material UI**. Compress images directly in the browser while controlling image quality, maximum width, and output format.

The application uses the browser's **Canvas API**, so images can be processed locally without uploading them to a backend server.

---

## ✨ Features

* 📤 Upload images using file selection
* 🖱️ Drag & drop image upload
* 🖼️ Image preview
* 📊 Display original image statistics
* 🎚️ Adjustable compression quality
* 📐 Adjustable maximum image width
* 🔄 Convert images to different formats
* ⚡ Client-side image compression
* 📉 Display compressed file size
* 💾 Calculate compression savings
* ⬇️ Download compressed image
* 🔄 Compress another image
* 📱 Responsive layout
* 🌙 Modern dark-themed UI
* 🔒 Images are processed locally in the browser

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* JavaScript
* Material UI (MUI)
* React Icons

### Browser APIs

* Canvas API
* File API
* Blob API
* URL API

---

## 📂 Project Structure

```text
image-compressor/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── UploadArea.jsx
│   │   ├── ImagePreview.jsx
│   │   ├── CompressionSettings.jsx
│   │   ├── CompressionResult.jsx
│   │   └── StatsCard.jsx
│   │
│   ├── utils/
│   │   ├── imageCompressor.js
│   │   ├── imageUtils.js
│   │   └── fileUtils.js
│   │
│   ├── styles/
│   │   └── MuiStyles.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── README.md
├── eslint.config.js
├── package.json
├── package-lock.json
└── vite.config.js
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/image-compressor.git
```

### 2. Navigate to the project

```bash
cd image-compressor
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

---

## 📦 Required Packages

Install Material UI and React Icons:

```bash
npm install @mui/material @emotion/react @emotion/styled react-icons
```

---

## 🎯 How It Works

The application follows this workflow:

```text
Upload Image
      ↓
Validate File
      ↓
Generate Image Preview
      ↓
Select Compression Settings
      ↓
Canvas API
      ↓
Resize Image
      ↓
Compress Image
      ↓
Generate Blob
      ↓
Display Compressed Image
      ↓
Calculate Statistics
      ↓
Download Image
```

---

## ⚙️ Compression Settings

### Quality

The quality slider controls the compression quality.

```text
10% ───────────────────── 100%
```

A lower quality generally produces a smaller file, while a higher quality preserves more image detail.

---

### Maximum Width

The maximum width setting allows large images to be resized before compression.

Example:

```text
Original Width: 4000px
Maximum Width: 1200px

Result:
1200px × proportional height
```

This can significantly reduce the final file size.

---

### Output Format

Supported output formats:

* WebP
* JPEG
* PNG

Images can be uploaded as:

* JPG
* JPEG
* PNG
* WebP
* GIF

> GIF can be accepted as an input image, but Canvas does not provide native animated GIF encoding. Therefore, GIF is not used as an output format in the browser-based compressor.

---

## 📊 Image Statistics

The application displays useful compression statistics such as:

```text
Original Size
Compressed Size
Original Dimensions
Maximum Width
Compression Percentage
```

Example:

```text
Original Size       2.40 MB
Compressed Size     680 KB
Original Dimensions 4000 × 3000
Maximum Width       1200px

Savings             71.6%
```

---

## 🔒 Privacy

This application performs image processing **directly inside the user's browser**.

Images are not uploaded to a backend server.

```text
User Image
    ↓
Browser
    ↓
Canvas API
    ↓
Compressed Image
    ↓
Download
```

## 📸 Screenshots

<img width="906" height="403" alt="image" src="https://github.com/user-attachments/assets/cea6b4a5-31c5-41fa-a177-29c67f0019b8" />

<img width="616" height="401" alt="image" src="https://github.com/user-attachments/assets/19ef18c3-af42-438d-8d16-3de1d5003910" />

<img width="737" height="409" alt="image" src="https://github.com/user-attachments/assets/cc9720ed-3448-496d-a539-857a861bb395" />


export const compressImage = ({
  file,
  quality,
  maxWidth,
  format,
}) => {
  return new Promise((resolve, reject) => {
    const image = new Image();

    const objectUrl = URL.createObjectURL(file);

    image.onload = () => {
      try {
        let width = image.width;
        let height = image.height;

        // Resize if image is larger than max width
        if (width > maxWidth) {
          const ratio = maxWidth / width;

          width = maxWidth;
          height = height * ratio;
        }

        const canvas = document.createElement("canvas");

        canvas.width = width;
        canvas.height = height;

        const context = canvas.getContext("2d");

        context.drawImage(
          image,
          0,
          0,
          width,
          height
        );

        let mimeType = "image/webp";

        if (format === "jpeg") {
          mimeType = "image/jpeg";
        }

        if (format === "png") {
          mimeType = "image/png";
        }

        canvas.toBlob(
          (blob) => {
            URL.revokeObjectURL(objectUrl);

            if (!blob) {
              reject(
                new Error("Compression failed.")
              );
              return;
            }

            const compressedUrl =
              URL.createObjectURL(blob);

            resolve({
              blob,
              url: compressedUrl,
              width,
              height,
            });
          },
          mimeType,
          quality / 100
        );
      } catch (error) {
        URL.revokeObjectURL(objectUrl);
        reject(error);
      }
    };

    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);

      reject(
        new Error("Unable to process image.")
      );
    };

    image.src = objectUrl;
  });
};
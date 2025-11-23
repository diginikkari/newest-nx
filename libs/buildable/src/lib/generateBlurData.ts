import { encode } from 'blurhash';

// Function to generate blur data from an image file
export async function generateBlurData(file: File) {
  return new Promise<{
    blurHash: string;
    width: number;
    height: number;
  } | null>((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      resolve(null);
      return;
    }
    const reader = new FileReader();

    reader.onload = () => {
      const image = new Image();
      image.crossOrigin = 'Anonymous'; // Needed if the image is from a different origin
      image.onload = () => {
        try {
          // Create a canvas element
          const canvas = document.createElement('canvas');
          const context = canvas.getContext('2d');

          if (!context) {
            reject('Canvas context not available.');
            return;
          }

          // Set canvas dimensions
          const width = 32; // Width for the blurhash calculation
          const height = Math.round((image.height / image.width) * width);

          canvas.width = width;
          canvas.height = height;

          // Draw the image onto the canvas
          context.drawImage(image, 0, 0, width, height);

          // Get image data from the canvas
          const imageData = context.getImageData(0, 0, width, height);

          // Generate the blurhash string
          const blurHash = encode(
            imageData.data,
            imageData.width,
            imageData.height,
            4,
            4,
          );
          resolve({
            blurHash,
            width: image.width,
            height: image.height,
          });
        } catch (error) {
          reject(error);
        }
      };
      image.onerror = (error) => reject('Image load error: ' + error);
      image.src = reader.result as string;
    };

    reader.onerror = (error) => reject('File read error: ' + error);
    reader.readAsDataURL(file);
  });
}

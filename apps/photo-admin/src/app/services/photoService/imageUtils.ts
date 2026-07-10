import sharp from "sharp";

export const getPhotoDimensions = async (
  file: Buffer,
): Promise<{ width: number; height: number }> => {
  const sharpImage = sharp(file);
  const metadata = await sharpImage.metadata();
  return { width: metadata.width, height: metadata.height };
};

export const resizeImage = async (image: ArrayBuffer, width: number) => {
  const sharpImage = sharp(image);
  return await sharpImage
    .resize({
      width: width,
      withoutEnlargement: true,
      fit: "inside",
    })
    .toBuffer();
};

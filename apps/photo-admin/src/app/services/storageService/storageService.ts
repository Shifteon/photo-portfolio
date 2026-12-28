import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";

const R2_ACCOUNT_ID = process.env.R2_ACCOUNT_ID;
const R2_ACCESS_KEY_ID = process.env.R2_ACCESS_KEY_ID;
const R2_SECRET_ACCESS_KEY = process.env.R2_SECRET_ACCESS_KEY;
const R2_BUCKET_NAME = process.env.R2_BUCKET_NAME;
const R2_PUBLIC_URL = process.env.R2_PUBLIC_URL;
const R2_ENDPOINT = process.env.R2_ENDPOINT;
const R2_REGION = process.env.R2_REGION || "auto";
const R2_FORCE_PATH_STYLE = process.env.R2_FORCE_PATH_STYLE === "true";

const s3Client = new S3Client({
  region: R2_REGION,
  endpoint: R2_ENDPOINT || `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  forcePathStyle: R2_FORCE_PATH_STYLE,
  credentials: {
    accessKeyId: R2_ACCESS_KEY_ID || "",
    secretAccessKey: R2_SECRET_ACCESS_KEY || "",
  },
});

const processFileName = (fileName: string) => {
  // TODO: Handle invalid file names?
  const splitFileName = fileName.split(/(\.[0-9a-z]+$)/i, 2);
  return splitFileName[0] + Date.now() + splitFileName[1];
};

export const uploadFile = async (
  file: Buffer,
  fileName: string,
  contentType: string,
) => {
  if (!R2_BUCKET_NAME) {
    throw new Error("R2_BUCKET_NAME environment variable is not set");
  }

  const processedFileName = processFileName(fileName);

  const command = new PutObjectCommand({
    Bucket: R2_BUCKET_NAME,
    Key: processedFileName,
    Body: file,
    ContentType: contentType,
    CacheControl: "public, max-age=31536000, immutable",
  });

  try {
    await s3Client.send(command);

    if (R2_PUBLIC_URL) {
      return `${R2_PUBLIC_URL}/${processedFileName}`;
    }
    // Fallback if public URL is not set, though typical R2 setup uses a custom domain or worker.
    // We can return the R2 standard URL if needed, but it's usually not public.
    return `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com/${R2_BUCKET_NAME}/${processedFileName}`;
  } catch (error) {
    console.error("Error uploading file to R2:", error);
    throw error;
  }
};

export const deleteFile = async (fileName: string) => {
  if (!R2_BUCKET_NAME) {
    throw new Error("R2_BUCKET_NAME environment variable is not set");
  }

  const command = new DeleteObjectCommand({
    Bucket: R2_BUCKET_NAME,
    Key: fileName,
  });

  try {
    await s3Client.send(command);
    return true;
  } catch (error) {
    console.error(
      `Error deleting file: ${fileName}. Error: ${error instanceof Error ? error.message : "Unkown error"}`,
    );
    return false;
  }
};

export const convertStoragePathToFileName = (storagePath: string) => {
  try {
    const url = new URL(storagePath);

    const pathSegments = url.pathname.split("/");
    const rawFileName = pathSegments[pathSegments.length - 1];

    return decodeURIComponent(rawFileName);
  } catch (error) {
    console.error("Invalid URL provided:", error);
    return "";
  }
};

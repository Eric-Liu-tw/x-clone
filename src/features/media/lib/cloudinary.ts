export const cloudinaryConfig = {
  cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "",
  uploadPreset: process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET ?? "",
};

export const MAX_MEDIA_SIZE_MB = 50;
export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
];
export const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/webm", "video/quicktime"];

export function validateMediaFile(file: File): string | null {
  const isImage = ALLOWED_IMAGE_TYPES.includes(file.type);
  const isVideo = ALLOWED_VIDEO_TYPES.includes(file.type);

  if (!isImage && !isVideo) {
    return "僅支援 JPG、PNG、GIF、WebP 圖片或 MP4、WebM 影片";
  }

  const maxBytes = MAX_MEDIA_SIZE_MB * 1024 * 1024;
  if (file.size > maxBytes) {
    return `檔案大小不可超過 ${MAX_MEDIA_SIZE_MB}MB`;
  }

  return null;
}

export async function uploadToCloudinary(file: File): Promise<{
  url: string;
  type: "image" | "video";
}> {
  const { cloudName, uploadPreset } = cloudinaryConfig;

  if (!cloudName || !uploadPreset) {
    throw new Error("Cloudinary 環境變數未設定");
  }

  const validationError = validateMediaFile(file);
  if (validationError) {
    throw new Error(validationError);
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);

  const resourceType = ALLOWED_VIDEO_TYPES.includes(file.type)
    ? "video"
    : "image";

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`,
    { method: "POST", body: formData },
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Cloudinary 上傳失敗: ${error}`);
  }

  const data = (await response.json()) as { secure_url: string };

  return {
    url: data.secure_url,
    type: resourceType,
  };
}

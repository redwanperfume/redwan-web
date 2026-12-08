import { v2 as cloudinary } from "cloudinary";
import { isCloudinaryConfigured } from "@/lib/supabase/config";

export function getCloudinaryInstance() {
  if (!isCloudinaryConfigured()) {
    return null;
  }

  cloudinary.config({
    cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });

  return cloudinary;
}

export async function uploadImageToCloudinary(
  buffer: Buffer,
  folder?: string
): Promise<{ url: string; publicId: string }> {
  const client = getCloudinaryInstance();
  if (!client) {
    throw new Error(
      "Cloudinary is not configured yet. Add NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET to .env.local."
    );
  }

  const uploadFolder =
    folder || process.env.CLOUDINARY_UPLOAD_FOLDER || "redwan-perfume";

  return new Promise((resolve, reject) => {
    const stream = client.uploader.upload_stream(
      {
        folder: uploadFolder,
        resource_type: "image",
        transformation: [{ quality: "auto", fetch_format: "auto" }],
      },
      (error, result) => {
        if (error || !result) {
          reject(new Error(error?.message || "Cloudinary upload failed."));
          return;
        }
        resolve({
          url: result.secure_url,
          publicId: result.public_id,
        });
      }
    );
    stream.end(buffer);
  });
}

export async function deleteCloudinaryImage(publicId: string): Promise<void> {
  const client = getCloudinaryInstance();
  if (!client || !publicId) return;
  try {
    await client.uploader.destroy(publicId);
  } catch {
    // Non-fatal cleanup error
  }
}

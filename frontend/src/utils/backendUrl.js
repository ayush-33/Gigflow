const normalizeBaseUrl = (value) => (value || "").trim().replace(/\/+$/, "");

const envApiUrl = normalizeBaseUrl(
  import.meta.env.VITE_API_URL ?? import.meta.env.VITE_BACKEND_URL
);

const envSocketUrl = normalizeBaseUrl(import.meta.env.VITE_SOCKET_URL);

// Local Vite dev defaults to http://localhost:5001 when no VITE_* override is provided.
// Production builds default to "" so requests use the same origin behind Nginx.
export const BACKEND_URL = envApiUrl || (import.meta.env.DEV ? "http://localhost:5001" : "");

export const API_BASE_URL = `${BACKEND_URL}/api`;

export const SOCKET_URL = envSocketUrl || BACKEND_URL;

/**
 * Resolves gig image URLs across Cloudinary URLs and legacy `/uploads` paths.
 */
export function resolveImageUrl(image) {
  if (!image) return null;

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  if (image.includes("\\")) {
    const filename = image.split("\\").pop();
    return `${BACKEND_URL}/uploads/${filename}`;
  }

  if (image.includes("/uploads/")) {
    const filename = image.split("/uploads/").pop();
    return `${BACKEND_URL}/uploads/${filename}`;
  }

  if (image.startsWith("uploads/")) {
    return `${BACKEND_URL}/${image}`;
  }

  return `${BACKEND_URL}/uploads/${image}`;
}

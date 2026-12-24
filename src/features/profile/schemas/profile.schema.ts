import * as z from "zod";

/** Profile edit form — mirrors `PATCH /users/me` (name, phone, bio only). */
export const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name is too long."),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long.")
    .refine(
      (value) => value === "" || /^[+0-9()\-.\s]{6,30}$/.test(value),
      "Enter a valid phone number.",
    ),
  bio: z
    .string()
    .trim()
    .max(1000, "Bio must be 1000 characters or fewer."),
});

export type ProfileValues = z.infer<typeof profileSchema>;

export const PROFILE_IMAGE_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
] as const;

export const PROFILE_IMAGE_MAX_BYTES = 5 * 1024 * 1024;

/** Validate a chosen avatar file before reading it as a data URL. */
export function validateProfileImageFile(file: File): string | null {
  if (!(PROFILE_IMAGE_TYPES as readonly string[]).includes(file.type)) {
    return "Choose a PNG, JPEG, WebP or GIF image.";
  }
  if (file.size > PROFILE_IMAGE_MAX_BYTES) {
    return "Image must be 5 MB or smaller.";
  }
  return null;
}

/** Read a file as a base64 data URL for the authenticated upload endpoint. */
export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("Could not read that image."));
    };
    reader.onerror = () => reject(new Error("Could not read that image."));
    reader.readAsDataURL(file);
  });
}

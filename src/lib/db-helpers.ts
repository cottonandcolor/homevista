export function serializeImages(images: string[]): string {
  return JSON.stringify(images);
}

export function serializeAmenities(amenities: string[]): string {
  return JSON.stringify(amenities);
}

export function parseListing(raw: Record<string, unknown>) {
  return {
    ...raw,
    images: safeJsonParse(raw.images as string, []),
    amenities: safeJsonParse(raw.amenities as string, []),
  };
}

function safeJsonParse<T>(str: string | undefined | null, fallback: T): T {
  try {
    return str ? JSON.parse(str) : fallback;
  } catch {
    return fallback;
  }
}

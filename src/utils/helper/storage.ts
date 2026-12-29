// Upload keys look like `<folder>/<name>.<ext>` and are validated by the API too.
export const STORAGE_KEY_PATTERN =
  /^(images|articles|projects)\/[A-Za-z0-9_.-]+$/;

export const isStorageKey = (
  value: string | null | undefined,
): value is string =>
  typeof value === "string" && STORAGE_KEY_PATTERN.test(value);

export const getStorageFileUrl = (
  filePath: string | null | undefined,
): string => {
  if (!filePath) return "";

  if (
    filePath.startsWith("http://") ||
    filePath.startsWith("https://") ||
    filePath.startsWith("/")
  ) {
    return filePath;
  }

  return (
    "/files/" +
    filePath.split("/").map((segment) => encodeURIComponent(segment)).join("/")
  );
};

// De-duped list of real storage keys among the given fields, skipping
// empty values, external URLs, and content that was never uploaded.
export const collectStorageKeys = (
  ...values: (string | null | undefined)[]
): string[] => Array.from(new Set(values.filter(isStorageKey)));

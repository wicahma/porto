export const ACCEPTED_LOGO_TYPES = [
  "image/svg+xml",
  "image/png",
  "image/jpeg",
  "image/webp",
];

export const ACCEPTED_LOGO_TYPES_ACCEPT = ACCEPTED_LOGO_TYPES.join(",");

/** Logos are inlined into the experience row, so keep them genuinely small. */
export const MAX_LOGO_BYTES = 64 * 1024;

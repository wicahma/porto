/** Inline plate used when an image inside rich content fails to load. */
export const CONTENT_IMAGE_FALLBACK = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450"><rect width="800" height="450" fill="#0d0d0d"/><path d="M0 320 Q100 280 200 320 T400 320 T600 320 T800 320 V450 H0 Z" fill="#3b82f6" fill-opacity="0.28"/><path d="M0 352 Q100 392 200 352 T400 352 T600 352 T800 352 V450 H0 Z" fill="#0c4db8" fill-opacity="0.55"/><g fill="none" stroke="#8f8f8f" stroke-width="6" stroke-linecap="square"><rect x="340" y="195" width="120" height="68" rx="6"/><path d="M324 278l44-44 38 38 28-28 52 52"/><circle cx="384" cy="220" r="9" fill="#8f8f8f"/></g></svg>`,
)}`;

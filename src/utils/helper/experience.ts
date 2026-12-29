export const EXPERIENCE_UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function experienceHref(id: string): string {
  return EXPERIENCE_UUID_PATTERN.test(id) ? `/experience/${id}` : "/experience";
}

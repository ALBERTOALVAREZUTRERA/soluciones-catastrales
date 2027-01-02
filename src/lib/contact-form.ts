/** Teléfono español (con o sin +34) o internacional con prefijo. Devuelve null si no es válido. */
export function parsePhone(value: string): string | null {
  const phone = value.trim();
  if (phone.length > 30 || !/^\+?[\d\s().-]+$/.test(phone)) return null;
  const digits = phone.replace(/\D/g, "").replace(/^00/, "");
  const international = phone.startsWith("+") || /^\s*00/.test(phone);
  if (/^(34)?[6-9]\d{8}$/.test(digits)) return phone;
  return international && !digits.startsWith("34") && /^\d{8,15}$/.test(digits) ? phone : null;
}

/** Quita espacios y guiones de una referencia pegada y la limita a 20 caracteres. */
export const cleanReference = (value: string) =>
  value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 20);

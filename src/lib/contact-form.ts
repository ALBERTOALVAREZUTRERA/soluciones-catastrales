/** Reparte el campo único «teléfono o correo» en los dos que espera la API. Devuelve null si no es válido. */
export function parseContact(value: string): { email: string; phone: string } | null {
  const contact = value.trim();
  if (contact.includes("@")) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact) ? { email: contact, phone: "" } : null;
  }
  const digits = contact.replace(/\D/g, "").length;
  return /^\+?[\d\s().-]+$/.test(contact) && contact.length <= 30 && digits >= 9 && digits <= 15
    ? { email: "", phone: contact }
    : null;
}

/** Quita espacios y guiones de una referencia pegada y la limita a 20 caracteres. */
export const cleanReference = (value: string) =>
  value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 20);

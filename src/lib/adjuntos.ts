/** Límites de los adjuntos del formulario, comunes al navegador y a la API. */
export const MAX_ADJUNTOS = 3;
export const MAX_BYTES_ARCHIVO = 10 * 1024 * 1024;
/** Vercel rechaza peticiones de más de 4,5 MB: el conjunto enviado debe quedar por debajo. */
export const MAX_BYTES_ENVIO = 4 * 1024 * 1024;
export const EXTENSIONES_ADJUNTOS = /\.(pdf|jpe?g|png)$/i;

/** Mensaje de error, o null si la selección es válida. */
export function revisarAdjuntos(files: readonly { name: string; size: number }[]): string | null {
  if (files.length > MAX_ADJUNTOS) return `Puede adjuntar un máximo de ${MAX_ADJUNTOS} archivos.`;
  const malFormato = files.find((file) => !EXTENSIONES_ADJUNTOS.test(file.name));
  if (malFormato) return `«${malFormato.name}» no es un PDF, JPG o PNG.`;
  const grande = files.find((file) => file.size > MAX_BYTES_ARCHIVO);
  if (grande) return `«${grande.name}» supera los 10 MB.`;
  const vacio = files.find((file) => file.size === 0);
  if (vacio) return `«${vacio.name}» está vacío.`;
  return null;
}

/** Reduce las fotografías de más de 1 MB para que quepan en el envío. Si no puede, devuelve el original. */
export async function reducirImagen(file: File): Promise<File> {
  if (file.size <= 1024 * 1024 || /\.pdf$/i.test(file.name)) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const escala = Math.min(1, 2200 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * escala);
    canvas.height = Math.round(bitmap.height * escala);
    const contexto = canvas.getContext("2d");
    if (!contexto) return file;
    // El JPG no admite transparencia: sin fondo blanco, un PNG transparente saldría negro.
    contexto.fillStyle = "#fff";
    contexto.fillRect(0, 0, canvas.width, canvas.height);
    contexto.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.8));
    return blob && blob.size < file.size
      ? new File([blob], file.name.replace(/\.[^.]+$/, ".jpg"), { type: "image/jpeg" })
      : file;
  } catch {
    return file;
  }
}

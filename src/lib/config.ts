export const WHATSAPP_NUMERO = "573165560492";
export const WHATSAPP_NUMERO_VISIBLE = "+57 316 556 0492";

export function linkWhatsApp(mensaje: string) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
}

const WHATSAPP_NUMBER = "2349074815410"; // protocol-qualified international format

export const buildWhatsAppUrl = ({ cart, customerName }) => {
  if (!cart || cart.length === 0) return "#";

  const lines = [];
  lines.push("Hello Eastern Homes, I'd like to make an inquiry:");
  lines.push("");

  if (customerName?.trim()) {
    lines.push(`Name: ${customerName.trim()}`);
    lines.push("");
  }

  cart.forEach((item) => {
    lines.push(`• ${item.title} — Qty: ${item.quantity}`);
  });

  lines.push("");
  lines.push("Please share more details. Thank you!");

  const message = lines.join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};
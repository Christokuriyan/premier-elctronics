import { siteConfig } from "@/config/site";
import type { CartItem, CustomerInquiryDetails, Product } from "@/types/catalog";

function buildBaseUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatCartWhatsAppMessage(
  items: CartItem[],
  customer?: CustomerInquiryDetails
): string {
  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);

  const lines: string[] = [
    `Hello *${siteConfig.name}*!`,
    `I would like to request a quote & availability for the following items from your website:`,
    "",
    `━━━━━━━━━━━━━━━━━━`,
  ];

  items.forEach((item, index) => {
    lines.push(
      `${index + 1}. *${item.name}*`,
      `   • Model / Ref: ${item.code}`,
      `   • Category: ${item.categoryName}`,
      `   • Qty: *${item.quantity}*${item.selectedNote ? ` (${item.selectedNote})` : ""}`
    );
    if (index < items.length - 1) lines.push("");
  });

  lines.push(
    `━━━━━━━━━━━━━━━━━━`,
    `*Total Products:* ${items.length}`,
    `*Total Quantity:* ${totalUnits} unit${totalUnits === 1 ? "" : "s"}`
  );

  if (customer?.name?.trim()) {
    lines.push("", `*Name:* ${customer.name.trim()}`);
  }
  if (customer?.business?.trim()) {
    lines.push(`*Company / Shop:* ${customer.business.trim()}`);
  }
  if (customer?.city?.trim()) {
    lines.push(`*Location:* ${customer.city.trim()}`);
  }
  if (customer?.note?.trim()) {
    lines.push(`*Notes:* ${customer.note.trim()}`);
  }

  lines.push("", "Please share current pricing and delivery/pickup details. Thank you!");

  return lines.join("\n");
}

export function getCartWhatsAppUrl(
  items: CartItem[],
  customer?: CustomerInquiryDetails
): string {
  return buildBaseUrl(formatCartWhatsAppMessage(items, customer));
}

export function getSingleProductWhatsAppUrl(
  product: Pick<Product, "id" | "slug" | "code" | "name" | "categoryName" | "image">,
  quantity = 1,
  note?: string
): string {
  const cartItem: CartItem = {
    productId: product.id,
    slug: product.slug,
    code: product.code,
    name: product.name,
    categoryName: product.categoryName,
    image: product.image,
    quantity,
    selectedNote: note,
  };
  return getCartWhatsAppUrl([cartItem]);
}

export function getGeneralWhatsAppUrl(customMessage?: string): string {
  const msg =
    customMessage ??
    `Hello *${siteConfig.name}*, Thrissur! I'm looking for electrical enclosures / ABS cabinets and would like to enquire about availability and pricing.`;
  return buildBaseUrl(msg);
}

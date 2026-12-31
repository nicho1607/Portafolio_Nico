"use server";

export async function contactDestination(channel: "email" | "whatsapp") {
  const { CONTACT_EMAIL, CONTACT_PHONE } = process.env;
  if (channel === "email" && CONTACT_EMAIL && /^[^\s?&]+@[^\s?&]+$/.test(CONTACT_EMAIL)) {
    return `mailto:${CONTACT_EMAIL}`;
  }
  if (channel === "whatsapp" && CONTACT_PHONE && /^\d{7,15}$/.test(CONTACT_PHONE)) {
    return `https://wa.me/${CONTACT_PHONE}`;
  }
  return null;
}

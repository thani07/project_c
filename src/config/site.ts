/**
 * Central, editable business configuration.
 *
 * Phone numbers and WhatsApp are set. Email, address, service area, hours and social
 * accounts have not been supplied; empty values are hidden in the UI rather than faked.
 */
export interface SiteConfig {
  name: string;
  tagline: string;
  supportingMessage: string;
  description: string;
  announcement: string;
  url: string;
  contact: {
    whatsappNumber: string;
    phones: { display: string; href: string }[];
    email: string;
    address: string;
    serviceArea: string;
    hours: string;
  };
  social: { instagram: string; facebook: string; youtube: string };
}

export const siteConfig: SiteConfig = {
  name: "SR Catering",
  tagline: "Every Feast Begins with Tradition.",
  supportingMessage:
    "Bringing the Rich Flavours of South India to Life's Most Memorable Celebrations.",
  description:
    "South Indian catering for weddings, receptions, family functions, traditional ceremonies and corporate events. Authentic flavours, thoughtfully planned menus.",
  announcement: "Bringing Traditional South Indian Flavours to Your Special Occasions.",
  /** Production origin, used for metadata. Set NEXT_PUBLIC_SITE_URL when deploying. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  contact: {
    /** Every enquiry goes to this WhatsApp number. International format, digits only. */
    whatsappNumber: "919962031962",
    /** Shown for calls, in this order. */
    phones: [
      { display: "+91 99620 31962", href: "+919962031962" },
      { display: "+91 98847 51962", href: "+919884751962" },
    ],
    email: "",
    address: "",
    serviceArea: "",
    hours: "",
  },

  /** Add real profile URLs here; empty entries are not rendered. */
  social: {
    instagram: "https://www.instagram.com/srcateringsevent?utm_source=qr&evlk=MTAyNWZrZXZ3d25oOQ==",
    facebook: "",
    youtube: "",
  },
};

export const hasContactDetails = Boolean(
  siteConfig.contact.phones.length > 0 || siteConfig.contact.email || siteConfig.contact.address,
);

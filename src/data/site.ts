export const site = {
  name: "The Literary Legacy of Ed Stauffer",
  shortName: "Ed Stauffer",
  publisher: "Janice Stauffer Publishing",
  imprint: "The Ed Stauffer Legacy Editions",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  tagline:
    "Exploring timeless stories of good, evil, and the human spirit — brought to light through Janice Stauffer Publishing.",
  description:
    "The home of The Ed Stauffer Legacy Editions: ten novels by the late Ed Stauffer, personally edited and presented by Janice Stauffer.",
  sealText:
    "A Posthumous Tribute. Personally Edited and Presented by Janice Stauffer. Under the Imprint of Janice Stauffer Publishing.",
  // Page&Pixel handles enquiries for this site.
  contact: {
    email: "info@page-and-pixel.com",
    phone: "(734) 235-5802",
    phoneHref: "tel:+17342355802",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Books", href: "/books" },
    { label: "Publishing Vision", href: "/publishing-vision" },
    { label: "About Ed", href: "/about-ed" },
    { label: "Contact", href: "/contact" },
  ],
  social: [
    {
      name: "Facebook",
      href: "https://www.facebook.com/p/Janice-Stauffer-Publishing-61593758562365/",
      label: "Janice Stauffer Publishing on Facebook",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/j.s_publishing/",
      handle: "@j.s_publishing",
      label: "Janice Stauffer Publishing on Instagram",
    },
  ],
} as const;

import {
  FiPhone,
  FiMessageCircle,
  FiMail,
  FiFileText,
} from "react-icons/fi";

export const CTA_CONTENT = {
  badge: "WHOLESALE PARTNER",

  heading: {
    line1: "Ready To Grow",
    highlight: "Your Business?",
  },

  description:
    "Partner with us for genuine cold drinks, competitive wholesale pricing, fast delivery and reliable customer support. Let's grow your retail business together.",

  actions: [
    {
      id: 1,
      title: "Call Now",
      icon: FiPhone,
      link: "tel:+919876543210",
      variant: "primary",
    },
    {
      id: 2,
      title: "WhatsApp",
      icon: FiMessageCircle,
      link: "https://wa.me/919876543210",
      variant: "secondary",
    },
    {
      id: 3,
      title: "Email Us",
      icon: FiMail,
      link: "mailto:info@example.com",
      variant: "outline",
    },
    {
      id: 4,
      title: "Request Quote",
      icon: FiFileText,
      link: "/contact",
      variant: "outline",
    },
  ],

  highlights: [
    "Wholesale Pricing",
    "Bulk Orders",
    "Fast Delivery",
    "Cash on Delivery",
  ],
};
export const siteConfig = {
  name: "Atharva Advisors",
  tagline: "Clarity in Complexity. Confidence in Every Decision.",
  description:
    "Atharva Advisors provides strategic advisory services across transactions, tax and regulatory matters, empowering businesses with the clarity, insight and confidence to make informed decisions and move forward with certainty.",
  colors: {
    navyBlue: "#162134",
    champagneGold: "#B99665",
    pureWhite: "#FFFFFF",
    lightGrey: "#F3F5F4",
    grey: "#B3B5B4",
    deepPurple: "#342F59",
  },
  // Update LinkedIn and Instagram URLs here when your social pages are live
  socials: {
    linkedin: "https://www.linkedin.com/company/atharva-advisors-placeholder",
    instagram: "https://www.instagram.com/atharvaadvisors.placeholder",
  },
  // Dummy contact details — replace with official office phone, email, and addresses
  contact: {
    email: "contact@atharvaadvisors.example",
    phone: "+91 22 4000 1234",
    secondaryPhone: "+91 80 4000 5678",
    offices: [
      {
        city: "Mumbai",
        label: "Corporate Advisory Hub",
        address: "Suite 802, Crest Chambers, Nariman Point, Mumbai 400021 (Placeholder)",
      },
      {
        city: "Bengaluru",
        label: "Technology & Startup Desk",
        address: "Level 5, Residency Plaza, Ashok Nagar, Bengaluru 560025 (Placeholder)",
      },
      {
        city: "New Delhi",
        label: "Regulatory & Policy Practice",
        address: "3rd Floor, Meridian Tower, Barakhamba Road, New Delhi 110001 (Placeholder)",
      },
    ],
  },
} as const;

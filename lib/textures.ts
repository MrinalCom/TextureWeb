export interface TextureItem {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  useCases: string[];
}

export const defaultTextures: TextureItem[] = [
  {
    id: "1",
    name: "Venetian Marble",
    category: "Premium Interior",
    description:
      "A classic Venetian plaster technique that creates the appearance of polished marble. Rich, luminous depth that catches the light beautifully in any room.",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=85&auto=format&fit=crop",
    useCases: ["Living Room", "Master Bedroom", "Hotel Lobby", "Dining Room"],
  },
  {
    id: "2",
    name: "Nordic Linen",
    category: "Minimalist",
    description:
      "Inspired by Scandinavian design, this subtle linen-textured finish adds warmth and understated elegance to any space.",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85&auto=format&fit=crop",
    useCases: ["Bedroom", "Home Office", "Yoga Studio", "Boutique"],
  },
  {
    id: "3",
    name: "Desert Sandstone",
    category: "Natural Stone",
    description:
      "Evokes the warm, rugged beauty of sandstone cliffs. Features organic striations and a matte finish that adds dramatic depth.",
    image:
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=800&q=85&auto=format&fit=crop",
    useCases: ["Exterior", "Feature Wall", "Restaurant", "Spa"],
  },
  {
    id: "4",
    name: "Urban Concrete",
    category: "Industrial",
    description:
      "A refined concrete look with the smooth tactility of polished cement. Perfect for modern, industrial-chic interiors.",
    image:
      "https://images.unsplash.com/photo-1544986581-efac024faf62?w=800&q=85&auto=format&fit=crop",
    useCases: ["Office", "Loft Apartment", "Cafe", "Commercial"],
  },
  {
    id: "5",
    name: "Royal Damask",
    category: "Luxury",
    description:
      "An embossed damask pattern in a warm gold finish. A statement of opulence and grandeur, ideal for premium spaces.",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=85&auto=format&fit=crop",
    useCases: ["Hotel Suite", "Banquet Hall", "Palace", "VIP Lounge"],
  },
  {
    id: "6",
    name: "Coastal Stucco",
    category: "Exterior",
    description:
      "A durable stucco finish in warm coastal tones. Weather-resistant and beautiful, designed for exterior walls.",
    image:
      "https://images.unsplash.com/photo-1593696140826-c58b021acf8b?w=800&q=85&auto=format&fit=crop",
    useCases: ["Exterior", "Villa", "Beach House", "Resort"],
  },
  {
    id: "7",
    name: "Bamboo Weave",
    category: "Eco-Friendly",
    description:
      "Nature-inspired bamboo weave pattern in soft earth tones. Sustainable materials, extraordinary aesthetics.",
    image:
      "https://images.unsplash.com/photo-1565967511849-76a60a516170?w=800&q=85&auto=format&fit=crop",
    useCases: ["Living Room", "Spa", "Eco Resort", "Wellness Center"],
  },
  {
    id: "8",
    name: "Slate Peak",
    category: "Natural Stone",
    description:
      "Dark, dramatic slate-inspired texture with natural cleft lines. Brings sophisticated edge to any interior.",
    image:
      "https://images.unsplash.com/photo-1595514535116-a65f87bbb4e0?w=800&q=85&auto=format&fit=crop",
    useCases: ["Fireplace Wall", "Bar", "Office", "Restaurant"],
  },
];

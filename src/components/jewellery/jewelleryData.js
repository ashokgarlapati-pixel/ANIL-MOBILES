const defaultJewellery = [
  {
    id: "gold-necklace-set",
    name: "22K Gold Necklace Set",
    category: "Gold Collection",
    price: "₹89,999",
    priceNumber: 89999,
    tagline: "Floral Filigree Work. Traditional Elegance.",
    description: "A traditional necklace handcrafted in 22K hallmarked gold, featuring intricate floral filigree detailing and paired with matching drop earrings.",
    specs: [
      { label: "Purity", val: "22K (916 Hallmarked Gold)" },
      { label: "Gross Weight", val: "14.8 grams" },
      { label: "Net Weight", val: "14.8 grams" },
      { label: "Design", val: "Traditional Antique Filigree" },
      { label: "Includes", val: "Necklace + 1 Pair of Earrings" }
    ],
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
    visualType: "necklace",
    visualColor: "from-luxury-gold to-yellow-600"
  },
  {
    id: "solitaire-diamond-ring",
    name: "Solitaire Diamond Ring",
    category: "Diamond Collection",
    price: "₹49,999",
    priceNumber: 49999,
    tagline: "VVS1 Clarity. Six-Prong Platinum Setting.",
    description: "A brilliant round-cut solitaire diamond set in an elegant six-prong platinum band. Sourced ethically and certified by GIA.",
    specs: [
      { label: "Diamond Type", val: "Natural Ethically Sourced Solitaire" },
      { label: "Carat Weight", val: "0.75 Carats" },
      { label: "Clarity Grade", val: "VVS1 (Flawless Clarity)" },
      { label: "Color Grade", val: "E Grade (Colorless)" },
      { label: "Metal", val: "950 Premium Platinum" }
    ],
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80",
    visualType: "ring",
    visualColor: "from-slate-400 to-slate-200"
  },
  {
    id: "diamond-bangles-pair",
    name: "Diamond Bangles Pair",
    category: "Diamond Collection",
    price: "₹1,24,999",
    priceNumber: 124999,
    tagline: "Pavé Setting. 18K Rose Gold band.",
    description: "A pair of contemporary sliding bangles studded with pavé-set round brilliant cut diamonds on a flexible 18K rose gold base.",
    specs: [
      { label: "Total Diamond", val: "3.20 Carats" },
      { label: "Metal", val: "18K Rose Gold" },
      { label: "Diamond Cut", val: "Round Brilliant Cut" },
      { label: "Certification", val: "IGI Certified" },
      { label: "Size Options", val: "2.4, 2.6, 2.8 available" }
    ],
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    visualType: "ring", // (looks like circular bracelet)
    visualColor: "from-pink-400 to-yellow-500"
  },
  {
    id: "bridal-gold-choker",
    name: "Bridal Gold Choker Set",
    category: "Bridal Set",
    price: "₹1,74,999",
    priceNumber: 174999,
    tagline: "Heavy Kundan Work. Premium Meenakari.",
    description: "Make your day unforgettable. A majestic bridal choker set in solid 22K gold, decorated with Kundan stones and royal red/green Meenakari work.",
    specs: [
      { label: "Design style", val: "Royal Rajputana Choker Set" },
      { label: "Purity", val: "22K Hallmarked Gold" },
      { label: "Stones", val: "Polki, Pearls & Kundan gemstones" },
      { label: "Gross Weight", val: "32.5 grams" },
      { label: "Includes", val: "Choker + Heavy Jhumkas + Maang Tikka" }
    ],
    image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=600&q=80",
    visualType: "necklace",
    visualColor: "from-luxury-gold to-yellow-600"
  },
  {
    id: "diamond-pendant-necklace",
    name: "Diamond Pendant Necklace",
    category: "Rings & Pendants",
    price: "₹34,999",
    priceNumber: 34999,
    tagline: "Infinity Teardrop. 18K White Gold Chain.",
    description: "An elegant teardrop-shaped infinity loop pendant studded with micro-diamonds, suspended from a classic 18K white gold box chain.",
    specs: [
      { label: "Pendant Metal", val: "18K Solid White Gold" },
      { label: "Chain Length", val: "18 inches (adjustable)" },
      { label: "Diamonds", val: "38 Round Diamonds (0.35 Carat)" },
      { label: "Clarity", val: "VS1" },
      { label: "Color", val: "G-H Colorless" }
    ],
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80",
    visualType: "necklace",
    visualColor: "from-slate-400 to-slate-200"
  },
  {
    id: "gold-jhumka-earrings",
    name: "Gold Jhumka Earrings",
    category: "Gold Collection",
    price: "₹12,999",
    priceNumber: 12999,
    tagline: "Intricate Bell motif. Tiny Hanging Pearls.",
    description: "Handcrafted bell-shaped Jhumka earrings in 22K gold, decorated with dangling seed pearls and classic temple motifs.",
    specs: [
      { label: "Purity", val: "22K Gold (916 Hallmarked)" },
      { label: "Weight", val: "4.20 grams" },
      { label: "Accent", val: "Natural Cultured Pearls" },
      { label: "Back Type", val: "Screw-back mechanism" },
      { label: "Finish", val: "Polished Gold & Matte Antique" }
    ],
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80",
    visualType: "ring", // (looks like hanging loops)
    visualColor: "from-luxury-gold to-yellow-500"
  },
  {
    id: "silver-anklet-pair",
    name: "Silver Anklet Pair",
    category: "Silver Collection",
    price: "₹3,999",
    priceNumber: 3999,
    tagline: "925 Sterling Silver. Ghungroo Accents.",
    description: "A pair of traditional anklets crafted in pure 925 sterling silver, featuring a smooth interlocking pattern and tiny musical ghungroo drops.",
    specs: [
      { label: "Purity", val: "92.5% Sterling Silver (hallmarked)" },
      { label: "Length", val: "10.2 inches (standard ankle size)" },
      { label: "Weight", val: "38 grams" },
      { label: "Clasp", val: "Sturdy S-Hook clasp" },
      { label: "Finish", val: "Oxidized Silver detailing" }
    ],
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80",
    visualType: "ring",
    visualColor: "from-slate-300 to-slate-100"
  },
  {
    id: "gold-chain-men",
    name: "Gold Chain for Men 22K",
    category: "Gold Collection",
    price: "₹24,999",
    priceNumber: 24999,
    tagline: "Solid Curb Link. Rugged masculine design.",
    description: "A classic curb-link gold chain crafted in pure 22K gold, featuring a flat-profile locking grid and an ultra-durable spring lobster clasp.",
    specs: [
      { label: "Purity", val: "22K Hallmarked Gold" },
      { label: "Link Type", val: "Curb-Link Pattern" },
      { label: "Chain Length", val: "20 inches" },
      { label: "Gross Weight", val: "8.50 grams" },
      { label: "Clasp", val: "Lobster Claw Lock" }
    ],
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80", // Using necklace view
    visualType: "necklace",
    visualColor: "from-luxury-gold to-yellow-600"
  }
];

let parsedJewellery = defaultJewellery;
if (typeof window !== 'undefined') {
  try {
    const stored = localStorage.getItem('anil_jewelleryData');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        parsedJewellery = parsed;
      } else {
        localStorage.setItem('anil_jewelleryData', JSON.stringify(defaultJewellery));
      }
    } else {
      localStorage.setItem('anil_jewelleryData', JSON.stringify(defaultJewellery));
    }
  } catch (e) {
    console.error("Error parsing jewelleryData from localStorage, resetting to defaults:", e);
    localStorage.removeItem('anil_jewelleryData');
    parsedJewellery = defaultJewellery;
  }
}

export const jewelleryData = parsedJewellery;

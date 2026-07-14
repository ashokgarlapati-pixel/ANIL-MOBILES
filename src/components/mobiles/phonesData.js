const defaultPhones = [
  {
    id: "iphone-16-pro-max",
    name: "iPhone 16 Pro Max",
    brand: "Apple",
    price: "₹1,49,999",
    priceNumber: 149999,
    tagline: "The Ultimate iPhone. Built for Intelligence.",
    description: "Supercharged by the blazing fast A18 Pro chip, featuring a premium Grade 5 titanium design, the new Camera Control button, and the largest, thinnest-bezel screen ever on an iPhone.",
    specs: [
      { label: "Display", val: "6.9\" Super Retina XDR OLED (120Hz)" },
      { label: "Processor", val: "A18 Pro Chip (3nm Architecture)" },
      { label: "Memory", val: "8GB RAM with Apple Intelligence" },
      { label: "Storage", val: "256GB / 512GB / 1TB NVMe" },
      { label: "Battery", val: "Up to 33 hrs video playback (Qi2)" },
      { label: "Camera", val: "48MP Fusion + 48MP Ultra Wide + 12MP 5x Telephoto" }
    ],
    compareSpecs: {
      ram: 8,
      storage: 256,
      battery: 4685,
      camera: 48,
    },
    image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16-pro-max.jpg",
    visualType: "titanium",
    visualColor: "from-zinc-700 to-zinc-400"
  },
  {
    id: "iphone-16-pro",
    name: "iPhone 16 Pro",
    brand: "Apple",
    price: "₹1,19,999",
    priceNumber: 119999,
    tagline: "Pro Power in a Compact Form.",
    description: "Featuring a lightweight Grade 5 titanium design, the A18 Pro chip, and custom Camera Control, all within an elegant 6.3-inch design.",
    specs: [
      { label: "Display", val: "6.3\" Super Retina XDR OLED (120Hz)" },
      { label: "Processor", val: "A18 Pro Chip (3nm Architecture)" },
      { label: "Memory", val: "8GB RAM with Apple Intelligence" },
      { label: "Storage", val: "128GB / 256GB / 512GB / 1TB" },
      { label: "Battery", val: "Up to 27 hrs video playback" },
      { label: "Camera", val: "48MP Fusion + 48MP Ultra Wide + 12MP 5x Telephoto" }
    ],
    compareSpecs: {
      ram: 8,
      storage: 128,
      battery: 3582,
      camera: 48,
    },
    image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16-pro.jpg",
    visualType: "titanium",
    visualColor: "from-slate-600 to-slate-400"
  },
  {
    id: "iphone-16",
    name: "iPhone 16",
    brand: "Apple",
    price: "₹79,999",
    priceNumber: 79999,
    tagline: "A Total Powerhouse. Bursting with Color.",
    description: "Equipped with the all-new A18 chip, Action button, and Camera Control, housed in a vibrant color-infused glass and aluminum shell.",
    specs: [
      { label: "Display", val: "6.1\" Super Retina XDR OLED" },
      { label: "Processor", val: "A18 Chip (3nm Architecture)" },
      { label: "Memory", val: "8GB RAM with Apple Intelligence" },
      { label: "Storage", val: "128GB / 256GB / 512GB" },
      { label: "Battery", val: "Up to 22 hrs video playback" },
      { label: "Camera", val: "48MP Fusion + 12MP Ultra Wide" }
    ],
    compareSpecs: {
      ram: 8,
      storage: 128,
      battery: 3561,
      camera: 48,
    },
    image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16.jpg",
    visualType: "standard",
    visualColor: "from-teal-600 to-teal-400"
  },
  {
    id: "samsung-galaxy-s25-ultra",
    name: "Galaxy S25 Ultra",
    brand: "Samsung",
    price: "₹1,29,999",
    priceNumber: 129999,
    tagline: "The Ultimate AI Powerhouse.",
    description: "Built with Titanium, incorporating the integrated S Pen, an ultra-fast Snapdragon 8 Elite, and advanced Galaxy AI real-time translation and zoom.",
    specs: [
      { label: "Display", val: "6.8\" Dynamic AMOLED 2X, QHD+ (120Hz)" },
      { label: "Processor", val: "Snapdragon 8 Elite (Octa-Core)" },
      { label: "Memory", val: "12GB / 16GB LPDDR5X RAM" },
      { label: "Storage", val: "256GB / 512GB / 1TB UFS 4.0" },
      { label: "Battery", val: "5,000mAh with 45W Fast Charging" },
      { label: "Camera", val: "200MP Main + 50MP Periscope + 50MP Ultra Wide + 10MP Telephoto" }
    ],
    compareSpecs: {
      ram: 16,
      storage: 256,
      battery: 5000,
      camera: 200,
    },
    image: "https://static0.howtogeekimages.com/wordpress/wp-content/uploads/2025/01/samsung-galaxy-s25-ultra-1.jpg",
    visualType: "ultra",
    visualColor: "from-slate-800 to-slate-500"
  },
  {
    id: "samsung-galaxy-s25-plus",
    name: "Galaxy S25+",
    brand: "Samsung",
    price: "₹99,999",
    priceNumber: 99999,
    tagline: "Premium Design, Unmatched Performance.",
    description: "Armor aluminum casing enclosing a high-clarity 120Hz display, featuring pro-grade AI image capture and all-day battery life.",
    specs: [
      { label: "Display", val: "6.7\" Dynamic AMOLED 2X, QHD+ (120Hz)" },
      { label: "Processor", val: "Snapdragon 8 Elite / Exynos 2500" },
      { label: "Memory", val: "12GB LPDDR5X RAM" },
      { label: "Storage", val: "256GB / 512GB UFS 4.0" },
      { label: "Battery", val: "4,900mAh with 45W Fast Charging" },
      { label: "Camera", val: "50MP Main + 12MP Ultra Wide + 10MP Telephoto" }
    ],
    compareSpecs: {
      ram: 12,
      storage: 256,
      battery: 4900,
      camera: 50,
    },
    image: "data:image/jpeg;base64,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",
    visualType: "standard",
    visualColor: "from-blue-700 to-blue-400"
  },
  {
    id: "samsung-galaxy-z-fold-6",
    name: "Galaxy Z Fold 6",
    brand: "Samsung",
    price: "₹1,64,999",
    priceNumber: 164999,
    tagline: "Multitasking Elevated. PC in Your Pocket.",
    description: "Ultra-thin, light, and armored. A folding 7.6\" main canvas that delivers split-screen productivity and an immersive cinematic mobile display.",
    specs: [
      { label: "Display", val: "7.6\" Foldable AMOLED + 6.3\" Cover" },
      { label: "Processor", val: "Snapdragon 8 Gen 3 for Galaxy" },
      { label: "Memory", val: "12GB LPDDR5X RAM" },
      { label: "Storage", val: "256GB / 512GB / 1TB" },
      { label: "Battery", val: "4,400mAh with 25W Fast Charging" },
      { label: "Camera", val: "50MP Main + 12MP Ultra Wide + 10MP Telephoto" }
    ],
    compareSpecs: {
      ram: 12,
      storage: 256,
      battery: 4400,
      camera: 50,
    },
    image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-fold6.jpg",
    visualType: "foldable",
    visualColor: "from-indigo-600 to-indigo-400"
  },
  {
    id: "samsung-galaxy-z-flip-6",
    name: "Galaxy Z Flip 6",
    brand: "Samsung",
    price: "₹89,999",
    priceNumber: 89999,
    tagline: "Compact. Expressive. Pocket-Perfect.",
    description: "Stand out and stand tall with FlexCam hands-free capturing, custom cover widgets on a 3.4\" FlexWindow, and a robust folding frame.",
    specs: [
      { label: "Display", val: "6.7\" Foldable AMOLED + 3.4\" Cover Window" },
      { label: "Processor", val: "Snapdragon 8 Gen 3 (4nm)" },
      { label: "Memory", val: "12GB LPDDR5X RAM" },
      { label: "Storage", val: "256GB / 512GB UFS 4.0" },
      { label: "Battery", val: "4,000mAh with 25W Fast Charging" },
      { label: "Camera", val: "50MP Main + 12MP Ultra Wide" }
    ],
    compareSpecs: {
      ram: 12,
      storage: 256,
      battery: 4000,
      camera: 50,
    },
    image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-flip6.jpg",
    visualType: "flip",
    visualColor: "from-pink-600 to-pink-400"
  },
  {
    id: "oneplus-13",
    name: "OnePlus 13",
    brand: "OnePlus",
    price: "₹69,999",
    priceNumber: 69999,
    tagline: "True Flagship Power, Reimagined.",
    description: "Co-developed with Hasselblad. Outfitted with the Snapdragon 8 Elite, a custom BOE quad-curved 2K display, and a giant glacier battery.",
    specs: [
      { label: "Display", val: "6.82\" 2K Oriental AMOLED (120Hz)" },
      { label: "Processor", val: "Snapdragon 8 Elite (3nm)" },
      { label: "Memory", val: "12GB / 16GB / 24GB LPDDR5X" },
      { label: "Storage", val: "256GB / 512GB / 1TB" },
      { label: "Battery", val: "6,000mAh with 100W SUPERVOOC" },
      { label: "Camera", val: "50MP Sony LYT-808 + 50MP Periscope + 50MP Ultra Wide" }
    ],
    compareSpecs: {
      ram: 16,
      storage: 256,
      battery: 6000,
      camera: 50,
    },
    image: "https://fdn2.gsmarena.com/vv/bigpic/oneplus-13.jpg",
    visualType: "oneplus",
    visualColor: "from-red-700 to-red-400"
  },
  {
    id: "oneplus-13r",
    name: "OnePlus 13R",
    brand: "OnePlus",
    price: "₹39,999",
    priceNumber: 39999,
    tagline: "The Flagship Killer Lives On.",
    description: "Delivers maximum frames and supreme battery life at an unbeatable value. Outfitted with 100W charging and Snapdragon 8 Gen 3 performance.",
    specs: [
      { label: "Display", val: "6.78\" 1.5K AMOLED (120Hz LTPO)" },
      { label: "Processor", val: "Snapdragon 8 Gen 3" },
      { label: "Memory", val: "12GB / 16GB RAM" },
      { label: "Storage", val: "256GB / 512GB UFS 4.0" },
      { label: "Battery", val: "5,800mAh with 100W SUPERVOOC" },
      { label: "Camera", val: "50MP Sony Main + 8MP Ultra Wide + 2MP Macro" }
    ],
    compareSpecs: {
      ram: 12,
      storage: 256,
      battery: 5800,
      camera: 50,
    },
    image: "https://fdn2.gsmarena.com/vv/bigpic/oneplus-13r.jpg",
    visualType: "oneplus",
    visualColor: "from-slate-700 to-red-500"
  },
  {
    id: "samsung-galaxy-s25-plus",
    name: "Galaxy S25+",
    brand: "Samsung",
    price: "₹99,999",
    priceNumber: 99999,
    tagline: "Premium Design, Unmatched Performance.",
    description: "Armor aluminum casing enclosing a high-clarity 120Hz display, featuring pro-grade AI image capture and all-day battery life.",
    specs: [
      { label: "Display", val: "6.7\" Dynamic AMOLED 2X, QHD+ (120Hz)" },
      { label: "Processor", val: "Snapdragon 8 Elite / Exynos 2500" },
      { label: "Memory", val: "12GB LPDDR5X RAM" },
      { label: "Storage", val: "256GB / 512GB UFS 4.0" },
      { label: "Battery", val: "4,900mAh with 45W Fast Charging" },
      { label: "Camera", val: "50MP Main + 12MP Ultra Wide + 10MP Telephoto" }
    ],
    compareSpecs: {
      ram: 12,
      storage: 256,
      battery: 4900,
      camera: 50,
    },
    image: "data:image/jpeg;base64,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",
    visualType: "standard",
    visualColor: "from-blue-700 to-blue-400"
  }
];

let parsedPhones = defaultPhones;
if (typeof window !== 'undefined') {
  try {
    const stored = localStorage.getItem('anil_phonesData');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        parsedPhones = parsed;
      } else {
        localStorage.setItem('anil_phonesData', JSON.stringify(defaultPhones));
      }
    } else {
      localStorage.setItem('anil_phonesData', JSON.stringify(defaultPhones));
    }
  } catch (e) {
    console.error("Error parsing phonesData from localStorage, resetting to defaults:", e);
    localStorage.removeItem('anil_phonesData');
    parsedPhones = defaultPhones;
  }
}

export const phonesData = parsedPhones;

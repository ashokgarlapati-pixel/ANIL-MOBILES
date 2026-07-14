const defaultOffers = [
  {
    id: "iphone-16-pro",
    name: "iPhone 16 Pro",
    category: "Mobiles",
    price: "₹1,19,999",
    originalPrice: "₹1,34,999",
    discount: "10% OFF",
    priceNumber: 119999,
    originalPriceNumber: 134999,
    tagline: "Pro Power in a Compact Form.",
    description: "Featuring a lightweight Grade 5 titanium design, the fast A18 Pro chip, and custom Camera Control, all within an elegant 6.3-inch design.",
    specs: [
      { label: "Display", val: "6.3\" Super Retina XDR OLED (120Hz)" },
      { label: "Processor", val: "A18 Pro Chip (3nm Architecture)" },
      { label: "Memory", val: "8GB RAM with Apple Intelligence" },
      { label: "Storage", val: "128GB NVMe" },
      { label: "Camera", val: "48MP Fusion + 48MP Ultra Wide + 12MP 5x Telephoto" }
    ],
    image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16-pro.jpg",
    visualType: "titanium",
    visualColor: "from-slate-600 to-slate-400"
  },
  {
    id: "samsung-s25",
    name: "Samsung Galaxy S25",
    category: "Mobiles",
    price: "₹79,999",
    originalPrice: "₹89,999",
    discount: "11% OFF",
    priceNumber: 79999,
    originalPriceNumber: 89999,
    tagline: "Slim Form. Giant Galaxy AI.",
    description: "The sleekest flagship designed with Armor Aluminum, running the raw performance of Snapdragon 8 Elite, paired with complete real-time translation and zoom.",
    specs: [
      { label: "Display", val: "6.2\" Dynamic AMOLED 2X FHD+ (120Hz)" },
      { label: "Processor", val: "Snapdragon 8 Elite (Octa-Core)" },
      { label: "Memory", val: "12GB LPDDR5X RAM" },
      { label: "Storage", val: "256GB UFS 4.0" },
      { label: "Battery", val: "4,000mAh with 25W Fast Charge" }
    ],
    image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s25.jpg",
    visualType: "titanium",
    visualColor: "from-blue-600 to-sky-400"
  },
  {
    id: "lg-oled-65",
    name: "LG 65 Inch OLED TV",
    category: "Electronics",
    price: "₹74,999",
    originalPrice: "₹89,999",
    discount: "17% OFF",
    priceNumber: 74999,
    originalPriceNumber: 89999,
    tagline: "Self-lit OLED Pixels. infinite Contrast.",
    description: "A gorgeous 4K display powered by the alpha 9 AI Processor Gen 6, featuring Dolby Vision IQ & Dolby Atmos for cinematic home audio-visuals.",
    specs: [
      { label: "Display Size", val: "65-Inch 4K UHD OLED screen" },
      { label: "Refresh Rate", val: "120Hz Native refresh rate" },
      { label: "Sound Output", val: "40W Sound Output (2.2 Channel)" },
      { label: "Smart TV OS", val: "webOS with ThinQ AI support" },
      { label: "HDMI Ports", val: "4 x HDMI 2.1 ports (ideal for VRR/gaming)" }
    ],
    image: "https://images.unsplash.com/photo-1593789198777-f29bc259780e?auto=format&fit=crop&w=600&q=80",
    visualType: "sphere",
    visualColor: "from-indigo-600 to-purple-500"
  },
  {
    id: "sofa-l-shape",
    name: "L-Shape Sofa Set",
    category: "Furniture",
    price: "₹38,999",
    originalPrice: "₹45,999",
    discount: "15% OFF",
    priceNumber: 38999,
    originalPriceNumber: 45999,
    tagline: "Premium Suede Fabric. High Density Foam.",
    description: "A plush, modular 5-seater L-Shape Sofa built on seasoned solid Sal wood, featuring premium pocketed spring support and high-end suede fabric.",
    specs: [
      { label: "Frame", val: "Solid seasoned Sal Wood frame" },
      { label: "Fabric", val: "High-density premium suede fabric" },
      { label: "Seating", val: "32 Density polyurethane cushioning + pocket spring" },
      { label: "Dimensions", val: "90 x 90 x 32 Inches" },
      { label: "Warranty", val: "3-Year warranty on frame structure" }
    ],
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=600&q=80",
    visualType: "chair",
    visualColor: "from-amber-600 to-rose-400"
  },
  {
    id: "gold-necklace-set",
    name: "Gold Necklace Set",
    category: "Jewellery",
    price: "₹79,999",
    originalPrice: "₹89,999",
    discount: "11% OFF",
    priceNumber: 79999,
    originalPriceNumber: 89999,
    tagline: "22 Karat Gold. Traditional Choker Design.",
    description: "An authentic, handcrafted choker set showcasing beautiful traditional filigree carving details, fully BIS Hallmark certified for ultimate purity.",
    specs: [
      { label: "Purity", val: "22 Karat (91.6% Gold Hallmark Certified)" },
      { label: "Net Weight", val: "14.50 Grams" },
      { label: "Stones", val: "Semi-precious Ruby & Emerald placements" },
      { label: "Includes", val: "1 Neckpiece + 2 Matching Jhumka Earrings" },
      { label: "Making Charges", val: "Flat 0% making charges on festival booking" }
    ],
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
    visualType: "necklace",
    visualColor: "from-yellow-600 to-amber-500"
  },
  {
    id: "designer-lehenga",
    name: "Designer Lehenga Choli",
    category: "Fashion",
    price: "₹5,999",
    originalPrice: "₹7,999",
    discount: "25% OFF",
    priceNumber: 5999,
    originalPriceNumber: 7999,
    tagline: "Georgette Base. Sequence Floral Embroidery.",
    description: "A gorgeous semi-stitched bridal-festive lehenga choli set in premium georgette fabric, featuring heavy sequence floral embroidery and a matching net dupatta.",
    specs: [
      { label: "Fabric", val: "Premium Georgette (Lehenga) + Net (Dupatta)" },
      { label: "Work Type", val: "Intricate sequin work & zari embroidery" },
      { label: "Flair", val: "3.2 Meter circular layout" },
      { label: "Size Type", val: "Semi-Stitched (fits up to size 44)" },
      { label: "Care", val: "Dry Clean Only" }
    ],
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
    visualType: "coat",
    visualColor: "from-rose-500 to-purple-600"
  },
  {
    id: "oneplus-13",
    name: "OnePlus 13",
    category: "Mobiles",
    price: "₹59,999",
    originalPrice: "₹69,999",
    discount: "14% OFF",
    priceNumber: 59999,
    originalPriceNumber: 69999,
    tagline: "Raw Performance. Hasselblad Cameras.",
    description: "Running the super-fast Snapdragon 8 Elite chip, featuring 100W SuperVOOC wired fast charging, IP69 rating, and custom 4th Gen Hasselblad camera software.",
    specs: [
      { label: "Display", val: "6.82\" BOE X2 Quad-Curved AMOLED (120Hz)" },
      { label: "Processor", val: "Snapdragon 8 Elite (3nm Architecture)" },
      { label: "Memory", val: "12GB LPDDR5X RAM" },
      { label: "Battery", val: "6,000mAh with 100W wired charging" },
      { label: "Camera", val: "50MP Main + 50MP Periscope + 50MP Ultra Wide" }
    ],
    image: "https://fdn2.gsmarena.com/vv/bigpic/oneplus-13.jpg",
    visualType: "titanium",
    visualColor: "from-emerald-700 to-teal-500"
  },
  {
    id: "bosch-washing-machine",
    name: "Bosch Washing Machine",
    category: "Electronics",
    price: "₹44,999",
    originalPrice: "₹54,999",
    discount: "18% OFF",
    priceNumber: 44999,
    originalPriceNumber: 54999,
    tagline: "8kg Front Load. EcoSilence Drive.",
    description: "An incredibly silent front-loader equipped with an anti-vibration design, active water management, and 15 fabric wash program cycles.",
    specs: [
      { label: "Capacity", val: "8.0kg wash load capacity" },
      { label: "Motor", val: "EcoSilence Drive brushless motor" },
      { label: "Spin Speed", val: "1400 RPM maximum spin speed" },
      { label: "Energy Rating", val: "5-Star BEE energy certified" },
      { label: "Control", val: "Full touch LED dashboard controls" }
    ],
    image: "https://images.unsplash.com/photo-1582730147233-ac811145b23d?auto=format&fit=crop&w=600&q=80",
    visualType: "sphere",
    visualColor: "from-slate-700 to-blue-900"
  }
];

const defaultLimitedDeals = [
  {
    id: "lim-1",
    name: "Sony WH-1000XM5 Headset",
    category: "Electronics",
    price: "₹21,999",
    originalPrice: "₹29,999",
    discount: "26% OFF",
    hoursLeft: 3,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    text: "WH-1000XM5 Headset Deal"
  },
  {
    id: "lim-2",
    name: "iPad Air M2 (11-Inch)",
    category: "Mobiles",
    price: "₹49,999",
    originalPrice: "₹59,900",
    discount: "16% OFF",
    hoursLeft: 5,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80",
    text: "iPad Air M2 Deal"
  },
  {
    id: "lim-3",
    name: "Bespoke Glass Dining Table",
    category: "Furniture",
    price: "₹24,999",
    originalPrice: "₹32,999",
    discount: "24% OFF",
    hoursLeft: 8,
    image: "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=600&q=80",
    text: "Dining Table Deal"
  }
];

let parsedOffers = defaultOffers;
let parsedLimitedDeals = defaultLimitedDeals;

if (typeof window !== 'undefined') {
  // Parse offersData
  try {
    const storedOffers = localStorage.getItem('anil_offersData');
    if (storedOffers) {
      const parsed = JSON.parse(storedOffers);
      if (Array.isArray(parsed) && parsed.length > 0) {
        parsedOffers = parsed;
      } else {
        localStorage.setItem('anil_offersData', JSON.stringify(defaultOffers));
      }
    } else {
      localStorage.setItem('anil_offersData', JSON.stringify(defaultOffers));
    }
  } catch (e) {
    console.error("Error parsing offersData from localStorage, resetting to defaults:", e);
    localStorage.removeItem('anil_offersData');
    parsedOffers = defaultOffers;
  }

  // Parse limitedDeals
  try {
    const storedDeals = localStorage.getItem('anil_limitedDeals');
    if (storedDeals) {
      const parsed = JSON.parse(storedDeals);
      if (Array.isArray(parsed) && parsed.length > 0) {
        parsedLimitedDeals = parsed;
      } else {
        localStorage.setItem('anil_limitedDeals', JSON.stringify(defaultLimitedDeals));
      }
    } else {
      localStorage.setItem('anil_limitedDeals', JSON.stringify(defaultLimitedDeals));
    }
  } catch (e) {
    console.error("Error parsing limitedDeals from localStorage, resetting to defaults:", e);
    localStorage.removeItem('anil_limitedDeals');
    parsedLimitedDeals = defaultLimitedDeals;
  }
}

export const offersData = parsedOffers;
export const limitedDeals = parsedLimitedDeals;

const defaultFurniture = [
  // 1. Sofas
  {
    id: "premium-l-shape-sofa",
    name: "Premium L-Shape Sofa Set",
    category: "Sofas",
    price: "₹45,999",
    priceNumber: 45999,
    tagline: "Supreme Comfort. Modernist Aesthetic.",
    description: "Upholstered in stain-resistant performance velvet with high-density memory foam cushioning and solid teak wood support frames.",
    specs: [
      { label: "Dimensions", val: "10.5' x 6.5' L-Configuration" },
      { label: "Fabric", val: "Premium Stain-Resistant Velvet" },
      { label: "Structure", val: "Solid Teak Wood & Steel Springs" },
      { label: "Cushioning", val: "High-Resilient Memory Foam" },
      { label: "Warranty", val: "3 Years on Frame & Springs" }
    ],
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80",
    visualType: "chair",
    visualColor: "from-amber-700 to-amber-500"
  },
  {
    id: "luxury-recliner-sofa",
    name: "Luxury Recliner Sofa Set (3+2)",
    category: "Sofas",
    price: "₹64,999",
    priceNumber: 64999,
    tagline: "Independent Recline. Premium Leatherette.",
    description: "Experience absolute relaxation with dual-motor recline options, built-in USB charging ports, and cup-holder center consoles.",
    specs: [
      { label: "Configuration", val: "3-Seater Sofa + 2-Seater Loveseat" },
      { label: "Recline Mech", val: "Dual-Motor Power Recline (150°)" },
      { label: "Material", val: "High-Grade Breathable Leatherette" },
      { label: "Features", val: "USB Charging Port & Storage Box" },
      { label: "Warranty", val: "2 Years on Recliner Mechanism" }
    ],
    image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80",
    visualType: "chair",
    visualColor: "from-amber-800 to-amber-600"
  },

  // 2. Dining Tables
  {
    id: "modern-6-seater-dining",
    name: "Modern 6-Seater Dining Table",
    category: "Dining Tables",
    price: "₹24,999",
    priceNumber: 24999,
    tagline: "Sheesham Wood Table. Padded High-Back Chairs.",
    description: "Solid Sheesham wood table with a smooth natural grain finish, paired with six high-back dining chairs cushioned in wear-resistant fabrics.",
    specs: [
      { label: "Dimensions", val: "60\" L x 36\" W x 30\" H" },
      { label: "Wood Type", val: "Solid Sheesham Wood (Rosewood)" },
      { label: "Chairs", val: "6 Padded Seats Included" },
      { label: "Finish", val: "Natural Honey Polish" },
      { label: "Assembly", val: "Free Showroom Installation" }
    ],
    image: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=600&q=80",
    visualType: "table",
    visualColor: "from-amber-800 to-yellow-600"
  },
  {
    id: "luxury-marble-dining",
    name: "Luxury Marble Top Dining Table",
    category: "Dining Tables",
    price: "₹48,999",
    priceNumber: 48999,
    tagline: "Italian Marble Slab. Gold Brushed Metal Legs.",
    description: "Polished Italian white marble slab tabletop supported by heavy-duty carbon steel framing, finished in custom electroplated gold coating.",
    specs: [
      { label: "Table Top", val: "18mm Thick Solid Italian Marble" },
      { label: "Dimensions", val: "72\" L x 38\" W x 30\" H" },
      { label: "Base Frame", val: "Carbon Steel with Gold Plating" },
      { label: "Chairs", val: "6 Luxury Leatherette Chairs" },
      { label: "Care", val: "Heat & Stain Resistant Sealer" }
    ],
    image: "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=600&q=80",
    visualType: "table",
    visualColor: "from-slate-400 to-yellow-600"
  },

  // 3. Beds
  {
    id: "king-size-luxury-bed",
    name: "King Size Luxury Bed with Storage",
    category: "Beds",
    price: "₹38,999",
    priceNumber: 38999,
    tagline: "Tufted Velvet Headboard. Hydraulic Storage.",
    description: "Premium engineered wood frame with high tufted wingback headboard, featuring a smooth gas-lift hydraulic lifting mechanism for easy storage access.",
    specs: [
      { label: "Bed Size", val: "78\" W x 72\" L (Standard King)" },
      { label: "Storage", val: "Hydraulic Lift-up (800L Capacity)" },
      { label: "Material", val: "Termite-Resistant Engineered Wood" },
      { label: "Headboard", val: "Tufted Foam with Premium Linen" },
      { label: "Finish", val: "Dark Walnut Melamine Polish" }
    ],
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80",
    visualType: "bed",
    visualColor: "from-amber-600 to-yellow-500"
  },
  {
    id: "kids-bunk-bed-slide",
    name: "Kids Bunk Bed with Slide",
    category: "Beds",
    price: "₹18,999",
    priceNumber: 18999,
    tagline: "Solid Pine Wood. Integrated Play Slide.",
    description: "Turn bedroom time into a play arena. Heavy-duty bunk bed built with solid pine wood structure, safety guardrails, drawer stairs, and a fun slide.",
    specs: [
      { label: "Dimensions", val: "76\" H x 38\" W x 75\" L" },
      { label: "Wood Type", val: "Solid New Zealand Pine Wood" },
      { label: "Safety", val: "14\" High Safety Guardrails on top tier" },
      { label: "Features", val: "Reversible Slide, Under-stair Drawers" },
      { label: "Finish", val: "Eco-friendly, Non-toxic water-based white lacquer" }
    ],
    image: "https://images.unsplash.com/photo-1505692952047-1a78307da8f2?auto=format&fit=crop&w=600&q=80",
    visualType: "bed",
    visualColor: "from-blue-400 to-yellow-500"
  },

  // 4. Chairs & Office Chairs
  {
    id: "ergonomic-executive-chair",
    name: "Ergonomic Executive Office Chair",
    category: "Chairs & Office Chairs",
    price: "₹12,999",
    priceNumber: 12999,
    tagline: "Lumbar Adaptive. Multi-Angle Recline.",
    description: "Improve workspace focus. Features a high-breathability mesh back, adaptive posture lumbar support, 3D armrests, and synchro-tilt recline control.",
    specs: [
      { label: "Base", val: "Heavy-Duty Aluminium Alloy Base" },
      { label: "Upholstery", val: "High-Tensile Korean Mesh Back" },
      { label: "Gas Lift", val: "Class 4 Pneumatic Cylinder (140kg cap)" },
      { label: "Adjustability", val: "3D Armrests, Headrest, & Lumbar Height" },
      { label: "Tilt", val: "Multi-position Tilt-Lock mechanism" }
    ],
    image: "https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?auto=format&fit=crop&w=600&q=80",
    visualType: "chair",
    visualColor: "from-slate-700 to-amber-700"
  },
  {
    id: "royal-velvet-accent-chair",
    name: "Royal Velvet Accent Chair",
    category: "Chairs & Office Chairs",
    price: "₹14,999",
    priceNumber: 14999,
    tagline: "Wingback Silhouette. Golden Metal Legs.",
    description: "A premium statement wingback armchair upholstered in royal velvet, featuring tufted button details and sleek steel-tipped golden legs.",
    specs: [
      { label: "Dimensions", val: "32\" W x 30\" D x 40\" H" },
      { label: "Upholstery", val: "Royal Velvet Fabric (High Rub Count)" },
      { label: "Framing", val: "Solid Hardwood Inner Shell" },
      { label: "Legs", val: "Electroplated Golden Steel Legs" },
      { label: "Cushion", val: "High-Density Foam Wrap" }
    ],
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=600&q=80",
    visualType: "chair",
    visualColor: "from-yellow-600 to-amber-700"
  },

  // 5. Curtains
  {
    id: "premium-blackout-curtains",
    name: "Premium Blackout Velvet Curtains",
    category: "Curtains",
    price: "₹4,999",
    priceNumber: 4999,
    tagline: "100% Light Blocking. Heavyweight Fabric.",
    description: "Luxury velvet drapes designed for thermal insulation and noise reduction. Pre-treated for dust protection. Comes in a set of 2 window panels.",
    specs: [
      { label: "Dimensions", val: "9 feet Height x 4 feet Width" },
      { label: "Fabric", val: "Heavy Triple-Weave Velvet (350 GSM)" },
      { label: "Blackout", val: "100% Light & UV Ray Blocking" },
      { label: "Grommets", val: "8 Rust-Proof Brass Ring Eyelets" },
      { label: "Maintenance", val: "Dry Clean Recommended" }
    ],
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80",
    visualType: "curtains",
    visualColor: "from-amber-900 to-amber-600"
  },
  {
    id: "motorized-smart-curtains",
    name: "Motorized Smart Sheer Curtains",
    category: "Curtains",
    price: "₹15,999",
    priceNumber: 15999,
    tagline: "Wi-Fi Connected. Quiet Brushless Motor.",
    description: "Control your lighting with a tap. Motorized tracks compatible with Smart Life app, Alexa, and Google Assistant. Premium sheer linen-blend included.",
    specs: [
      { label: "Smart Control", val: "App Control, Alexa/Google Home, & RF Remote" },
      { label: "Motor", val: "Silent DC Motor (<25dB) with Soft Start/Stop" },
      { label: "Fabric", val: "Premium Diffused Linen Sheer" },
      { label: "Track Length", val: "Up to 15 Feet (Customizable)" },
      { label: "Feature", val: "Manual Touch Trigger (Pull to start)" }
    ],
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80",
    visualType: "curtains",
    visualColor: "from-slate-300 to-amber-200"
  },

  // 6. Wardrobes
  {
    id: "3-door-premium-wardrobe",
    name: "3-Door Premium Wardrobe",
    category: "Wardrobes",
    price: "₹28,999",
    priceNumber: 28999,
    tagline: "Multi-Tier Shelves. Built-in Dressing Mirror.",
    description: "Laminate wood wardrobe with 3 hinged doors, heavy-duty hanger rails, locker drawers with safety keys, and a vertical dressing mirror.",
    specs: [
      { label: "Dimensions", val: "78\" H x 54\" W x 22\" D" },
      { label: "Mirror Size", val: "Full-Length 4mm Float Glass" },
      { label: "Lockers", val: "2 Drawer Vaults with Safety Key Locks" },
      { label: "Material", val: "High-Grade Plywood & Hard Laminates" },
      { label: "Warranty", val: "2 Years on Hinges & Handles" }
    ],
    image: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=600&q=80",
    visualType: "wardrobe",
    visualColor: "from-amber-700 to-amber-900"
  },
  {
    id: "modern-sliding-wardrobe",
    name: "Modern 4-Door Sliding Wardrobe",
    category: "Wardrobes",
    price: "₹42,999",
    priceNumber: 42999,
    tagline: "Sliding Mirror Panels. Soft-Closing rails.",
    description: "Space-saving sliding wardrobe with high-gloss laminate finish, internal drawers, adjustable shelf heights, and automated wardrobe LED strip sensor lighting.",
    specs: [
      { label: "Dimensions", val: "78\" H x 72\" W x 24\" D" },
      { label: "Sliding Track", val: "Anti-Jump Aluminium Track with Soft Close" },
      { label: "Doors", val: "2 Mirror Sliding Doors + 2 Wood panels" },
      { label: "Lighting", val: "Battery-powered Auto-On LED Sensors" },
      { label: "Hardware", val: "German-engineered soft-close hinges" }
    ],
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=80",
    visualType: "wardrobe",
    visualColor: "from-amber-700 to-yellow-500"
  }
];

let parsedFurniture = defaultFurniture;
if (typeof window !== 'undefined') {
  try {
    const stored = localStorage.getItem('anil_furnitureData');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        parsedFurniture = parsed;
      } else {
        localStorage.setItem('anil_furnitureData', JSON.stringify(defaultFurniture));
      }
    } else {
      localStorage.setItem('anil_furnitureData', JSON.stringify(defaultFurniture));
    }
  } catch (e) {
    console.error("Error parsing furnitureData from localStorage, resetting to defaults:", e);
    localStorage.removeItem('anil_furnitureData');
    parsedFurniture = defaultFurniture;
  }
}

export const furnitureData = parsedFurniture;

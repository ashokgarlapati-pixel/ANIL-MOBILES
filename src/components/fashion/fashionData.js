const defaultFashion = [
  {
    id: "mens-blazer",
    name: "Premium Men's Blazer",
    category: "Western Wear",
    price: "₹4,999",
    priceNumber: 4999,
    tagline: "Slim Fit. Double-Breasted Velvet.",
    description: "An exquisite double-breasted velvet blazer featuring structured shoulder pads, peak lapels, and a sleek satin inner lining for statement styling.",
    specs: [
      { label: "Material", val: "Premium Cotton Velvet (60% Cotton, 40% Poly)" },
      { label: "Fit", val: "Slim Fit tailored structure" },
      { label: "Lining", val: "100% Breathable Satin Polyester" },
      { label: "Lapel", val: "Satin Peak Lapel" },
      { label: "Care", val: "Dry Clean Only" }
    ],
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
    visualType: "suit",
    visualColor: "from-slate-800 to-slate-700"
  },
  {
    id: "anarkali-suit",
    name: "Designer Anarkali Suit",
    category: "Ethnic Wear",
    price: "₹3,499",
    priceNumber: 3499,
    tagline: "Georgette Fabric. Heavy Gota Patti Work.",
    description: "A stunning floor-length georgette Anarkali dress featuring micro-pleats, delicate gold Gota Patti embroidery on the yoke, paired with an organza dupatta.",
    specs: [
      { label: "Fabric", val: "Faux Georgette (Anarkali) + Organza (Dupatta)" },
      { label: "Work Type", val: "Handcrafted Gota Patti & Zari work" },
      { label: "Stitch Type", val: "Semi-Stitched (adjustable up to size 44)" },
      { label: "Inner", val: "Micro Cotton soft lining" },
      { label: "Length", val: "56 inches (Floor length)" }
    ],
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80",
    visualType: "coat",
    visualColor: "from-rose-400 to-pink-500"
  },
  {
    id: "kids-party-wear",
    name: "Kids Party Wear Set",
    category: "Kids Wear",
    price: "₹1,799",
    priceNumber: 1799,
    tagline: "Unisex Party Tux/Gown set. Soft Lining.",
    description: "Keep your little one smiling. Premium, skin-friendly cotton-blend party suit featuring a soft bow-tie, matching waistcoat, and trousers.",
    specs: [
      { label: "Age Group", val: "3 - 8 Years old sizes available" },
      { label: "Material", val: "Skin-Friendly Cotton Blend (90% Cotton)" },
      { label: "Pockets", val: "Functional welt pockets" },
      { label: "Waistband", val: "Elasticated adjustable waist trousers" },
      { label: "Closure", val: "Soft single-breasted buttoning" }
    ],
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=600&q=80",
    visualType: "suit",
    visualColor: "from-blue-400 to-rose-400"
  },
  {
    id: "linen-kurta-set",
    name: "Men's Linen Kurta Set",
    category: "Ethnic Wear",
    price: "₹2,299",
    priceNumber: 2299,
    tagline: "Pure Linen. Mandarin Collar.",
    description: "Classic ethnic style redefined. A breathable pure linen kurta with side pockets, a mandarin collar, paired with white premium cotton churidar pyjamas.",
    specs: [
      { label: "Kurta Fabric", val: "100% Pure Organic Linen" },
      { label: "Pyjama Fabric", val: "Pure Premium Cotton" },
      { label: "Collar", val: "Classic Mandarin Collar (Chinese neck)" },
      { label: "Pockets", val: "2 Side seam pockets" },
      { label: "Sleeves", val: "Full Sleeves with adjustable cuffs" }
    ],
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80", // Using men model representation
    visualType: "suit",
    visualColor: "from-slate-600 to-slate-400"
  },
  {
    id: "lehenga-choli",
    name: "Embroidered Lehenga Choli",
    category: "Ethnic Wear",
    price: "₹7,999",
    priceNumber: 7999,
    tagline: "Velvet Lehenga. Sequence Embroidery.",
    description: "A show-stopping bridal/festive lehenga choli set in heavy velvet, featuring intricate sequence floral embroidery and a matching net dupatta.",
    specs: [
      { label: "Lehenga Fabric", val: "Heavy Micro-Velvet (Fully stitched)" },
      { label: "Choli Fabric", val: "Micro-Velvet (Unstitched 1 meter)" },
      { label: "Dupatta", val: "Soft Net with velvet border piping" },
      { label: "Flair", val: "3.5 Meter circular flare with double can-can" },
      { label: "Work", val: "Dual-color thread & gold sequin embroidery" }
    ],
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
    visualType: "coat",
    visualColor: "from-rose-500 to-purple-600"
  },
  {
    id: "denim-jacket",
    name: "Casual Denim Jacket",
    category: "Western Wear",
    price: "₹2,499",
    priceNumber: 2499,
    tagline: "Stone-Washed Cotton. Metal Buttons.",
    description: "Heavyweight stone-washed classic denim jacket featuring buttoned chest pockets, side hand pockets, and adjustable waist tab buttons.",
    specs: [
      { label: "Fabric", val: "100% Ring-Spun Cotton Denim (12 Oz)" },
      { label: "Finish", val: "Stone-washed distressed blue finish" },
      { label: "Pockets", val: "4 Functional Pockets (2 chest, 2 side)" },
      { label: "Hardware", val: "Rust-resistant steel buttons" },
      { label: "Fit", val: "Relaxed vintage fit" }
    ],
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80",
    visualType: "coat",
    visualColor: "from-blue-600 to-indigo-500"
  },
  {
    id: "silk-saree",
    name: "Silk Saree with Blouse",
    category: "Ethnic Wear",
    price: "₹4,499",
    priceNumber: 4499,
    tagline: "Banarasi Silk. Zari Border.",
    description: "A traditional Banarasi soft silk saree featuring hand-woven gold Zari floral motifs on the pallu, complete with an unstitched brocade blouse piece.",
    specs: [
      { label: "Saree Fabric", val: "Katan Silk Blend (Soft Finish)" },
      { label: "Blouse Fabric", val: "Brocade Silk (0.80 meters)" },
      { label: "Saree Length", val: "5.5 Meters" },
      { label: "Border Work", val: "Kadhi Zari borders" },
      { label: "Occasion", val: "Weddings, Festivals, & Formal ceremonies" }
    ],
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
    visualType: "coat",
    visualColor: "from-rose-600 to-yellow-500"
  },
  {
    id: "mens-shirt-combo",
    name: "Men's Formal Shirt + Trouser Combo",
    category: "Western Wear",
    price: "₹1,999",
    priceNumber: 1999,
    tagline: "Giza Cotton Shirt. Flex Trousers.",
    description: "A matching boardroom outfit. Consists of a Giza cotton slim-fit dress shirt and flexible wrinkle-resistant pleated formal trousers.",
    specs: [
      { label: "Shirt Material", val: "100% Giza Cotton (80s Two-ply weave)" },
      { label: "Trouser Material", val: "Poly-Viscose stretch blend" },
      { label: "Shirt Collar", val: "Semi-cutaway formal collar" },
      { label: "Trouser Fit", val: "Flat front regular fit" },
      { label: "Care", val: "Easy-iron wash cycle" }
    ],
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgI8Uy_UjBA4LMLYc6_1ed1gbEoGouNfMQ9A&s",
    visualType: "suit",
    visualColor: "from-slate-700 to-slate-900"
  }
];

let parsedFashion = defaultFashion;
if (typeof window !== 'undefined') {
  try {
    const stored = localStorage.getItem('teja_fashionData');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        parsedFashion = parsed;
      } else {
        localStorage.setItem('teja_fashionData', JSON.stringify(defaultFashion));
      }
    } else {
      localStorage.setItem('teja_fashionData', JSON.stringify(defaultFashion));
    }
  } catch (e) {
    console.error("Error parsing fashionData from localStorage, resetting to defaults:", e);
    localStorage.removeItem('teja_fashionData');
    parsedFashion = defaultFashion;
  }
}

export const fashionData = parsedFashion;

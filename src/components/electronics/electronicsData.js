const defaultElectronics = [
  {
    id: "lg-oled-65-tv",
    name: "LG OLED 65 Inch Smart TV",
    category: "TVs",
    price: "₹89,999",
    priceNumber: 89999,
    tagline: "Infinite Contrast. Ultimate Gaming.",
    description: "Powered by the α9 AI Processor Gen7. Experience perfect blacks, infinite contrast, and over a billion colors with self-lit OLED pixels.",
    specs: [
      { label: "Display", val: "65\" 4K Self-Lit OLED Evo (120Hz)" },
      { label: "Processor", val: "α9 AI Processor Gen7 (4K)" },
      { label: "Audio", val: "9.1.2 Virtual Surround Sound (Dolby Atmos)" },
      { label: "Gaming", val: "0.1ms Response Time, G-Sync, FreeSync" },
      { label: "Smart Features", val: "webOS with ThinQ AI, Hands-free Voice" }
    ],
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=600&q=80",
    visualColor: "from-purple-800 to-indigo-600"
  },
  {
    id: "samsung-qled-55-tv",
    name: "Samsung 4K QLED 55 Inch",
    category: "TVs",
    price: "₹64,999",
    priceNumber: 64999,
    tagline: "Quantum Dot Color. Cinematic Depth.",
    description: "Quantum Processor Lite 4K powers dual-LED backlight technology, offering 100% Color Volume with Quantum Dot for breathtaking visuals.",
    specs: [
      { label: "Display", val: "55\" QLED 4K Dual-LED (100% Color)" },
      { label: "Processor", val: "Quantum Processor Lite 4K" },
      { label: "Audio", val: "Object Tracking Sound Lite, Q-Symphony" },
      { label: "Smart TV", val: "Tizen OS, SmartThings Hub Built-in" },
      { label: "Design", val: "AirSlim Design with Adjustable Stand" }
    ],
    image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=600&q=80",
    visualColor: "from-blue-700 to-cyan-500"
  },
  {
    id: "sony-bravia-75-tv",
    name: "Sony Bravia 75 Inch",
    category: "TVs",
    price: "₹1,19,999",
    priceNumber: 119999,
    tagline: "Ultimate Realism. Breathtaking Sound.",
    description: "Sony's 4K HDR Processor X1 delivers smooth, clear pictures with vivid colors. Sound aligns perfectly with the action via Acoustic Multi-Audio.",
    specs: [
      { label: "Display", val: "75\" 4K HDR Triluminos Pro LCD" },
      { label: "Processor", val: "4K HDR Processor X1" },
      { label: "Audio", val: "X-Balanced Speaker, Dolby Vision & Atmos" },
      { label: "OS", val: "Google TV with Hands-free OK Google" },
      { label: "Build", val: "Flush Surface Bezel Design" }
    ],
    image: "https://images.unsplash.com/photo-1601944179066-29786cb9d32a?auto=format&fit=crop&w=600&q=80",
    visualColor: "from-zinc-800 to-zinc-600"
  },
  {
    id: "samsung-french-door-fridge",
    name: "Samsung 580L French Door Fridge",
    category: "Refrigerators",
    price: "₹74,999",
    priceNumber: 74999,
    tagline: "Dual Cooling. Ultimate Freshness.",
    description: "Convertible french door refrigerator featuring Twin Cooling Plus technology, optimizing temperature and humidity with separate cooling units.",
    specs: [
      { label: "Capacity", val: "580 Litres Convertible Space" },
      { label: "Cooling Tech", val: "Twin Cooling Plus (No Odour Mixing)" },
      { label: "Compressor", val: "Digital Inverter (20 Year Warranty)" },
      { label: "Design", val: "Matt Stainless Steel Finish, Anti-Fingerprint" },
      { label: "Dispenser", val: "Auto Ice Maker & Water Pitcher" }
    ],
    image: "data:image/jpeg;base64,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",
    visualColor: "from-slate-700 to-slate-500"
  },
  {
    id: "lg-inverter-ac-15-ton",
    name: "LG 6 Star Inverter AC 1.5 Ton",
    category: "ACs",
    price: "₹42,999",
    priceNumber: 42999,
    tagline: "Hyper-Efficiency. Silent Cooling.",
    description: "Dual Inverter AC with super-convertible 6-in-1 cooling modes, featuring custom gold fin anti-corrosion protection and 4-way spatial swing.",
    specs: [
      { label: "Capacity", val: "1.5 Ton (Ideal for rooms up to 180 sq ft)" },
      { label: "Compressor", val: "AI Dual Inverter (Variable speed cooling)" },
      { label: "Efficiency", val: "6 Star Equivalent (Ultra-low power draw)" },
      { label: "Filter", val: "HD Filter with Anti-Virus protection" },
      { label: "Warranty", val: "10 Years on Compressor" }
    ],
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSpcjWbYPimNJGCGm-4kTECGw7l9-cewH0aAQKq6qUNF5IivM46sZs14PsmUqUXwF_84iomeqmdAAIlzgSWDOZi0nHazL_tLK2P6bbb5QIC_lPhHWxB-rII6fO1X3vP3P_IWyGqtfPYYw&usqp=CAc",
    visualColor: "from-teal-600 to-cyan-500"
  },
  {
    id: "bosch-washing-machine-9kg",
    name: "Bosch 9Kg Front Load Washing Machine",
    category: "Washing Machines",
    price: "₹54,999",
    priceNumber: 54999,
    tagline: "EcoSilence Drive. SpeedPerfect Care.",
    description: "Engineered with EcoSilence Drive brushless motor, reducing friction heat and noise, combined with AntiTangle program for delicate fabrics.",
    specs: [
      { label: "Capacity", val: "9.0 Kilograms (Large family size)" },
      { label: "Motor", val: "EcoSilence Drive (Friction-free, quiet)" },
      { label: "Drum", val: "VarioDrum (Gentle and efficient wash)" },
      { label: "Speed", val: "1400 RPM Spin Speed (Fast drying)" },
      { label: "Safety", val: "Anti-Vibration Side Panels, AquaSecure" }
    ],
    image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=600&q=80",
    visualColor: "from-blue-800 to-slate-700"
  },
  {
    id: "apple-macbook-air-m3",
    name: "Apple MacBook Air M3",
    category: "Laptops",
    price: "₹1,14,999",
    priceNumber: 114999,
    tagline: "Lean. Mean. M3 Machine.",
    description: "Supercharged by the next-generation M3 chip. Offers up to 18 hours of battery life and support for up to two external displays in a fanless, silent build.",
    specs: [
      { label: "Display", val: "13.6\" Liquid Retina Display (500 nits)" },
      { label: "Processor", val: "Apple M3 Chip (8-core CPU / 10-core GPU)" },
      { label: "Memory", val: "8GB Unified Memory (Optional 16GB/24GB)" },
      { label: "Storage", val: "256GB / 512GB Fast SSD" },
      { label: "Battery", val: "Up to 18 hours battery life (MagSafe 3)" }
    ],
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80",
    visualColor: "from-slate-800 to-indigo-900"
  },
  {
    id: "bose-soundlink-max-speaker",
    name: "Bose SoundLink Max Speaker",
    category: "Speakers",
    price: "₹29,999",
    priceNumber: 29999,
    tagline: "Epic Stereo Sound. Rugged Build.",
    description: "The ultimate portable party speaker. Delivering deep stereo sound with dual passive radiators, an IP67 waterproof design, and a comfortable carry strap.",
    specs: [
      { label: "Sound", val: "High-Fidelity Stereo Sound with Bose DSP" },
      { label: "Battery", val: "Up to 20 hours playback (USB-C powerbank)" },
      { label: "Durability", val: "IP67 Waterproof & Dustproof (Floats)" },
      { label: "Input", val: "Bluetooth 5.3 & 3.5mm AUX analog input" },
      { label: "EQ", val: "Customisable EQ settings via Bose App" }
    ],
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80",
    visualColor: "from-amber-600 to-red-500"
  }
];

let parsedElectronics = defaultElectronics;
if (typeof window !== 'undefined') {
  try {
    const stored = localStorage.getItem('anil_electronicsData');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        parsedElectronics = parsed;
      } else {
        localStorage.setItem('anil_electronicsData', JSON.stringify(defaultElectronics));
      }
    } else {
      localStorage.setItem('anil_electronicsData', JSON.stringify(defaultElectronics));
    }
  } catch (e) {
    console.error("Error parsing electronicsData from localStorage, resetting to defaults:", e);
    localStorage.removeItem('anil_electronicsData');
    parsedElectronics = defaultElectronics;
  }
}

export const electronicsData = parsedElectronics;

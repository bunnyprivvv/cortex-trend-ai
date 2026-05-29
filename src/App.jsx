import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp, Search, Zap, ShoppingBag, BarChart2,
  Globe, Star, ArrowRight, RefreshCw, CheckCircle,
  Flame, Target, DollarSign, Package, Megaphone,
  Lightbulb, Sparkles, Cpu, Layers, HelpCircle,
  Briefcase, ArrowUpRight, Clipboard, Sliders, 
  ChevronRight, User, AlertCircle, Key, Lock, Menu, X, ShieldAlert,
  Map, Truck, FileText, Activity, CreditCard
} from 'lucide-react';

/* ─── Aesthetic Colors Palette ─── */
const C = {
  bg:         '#090514',
  bgGradient: 'linear-gradient(185deg, #05030c 0%, #100b21 100%)',
  surface:    'rgba(21, 15, 41, 0.5)',
  card:       'rgba(30, 20, 58, 0.65)',
  cardHover:  'rgba(45, 30, 85, 0.85)',
  border:     'rgba(167, 139, 250, 0.16)',
  borderHover: 'rgba(167, 139, 250, 0.38)',
  purple:     '#a78bfa',
  royal:      '#8b5cf6',
  emerald:    '#34d399',
  emeraldLt:  'rgba(52, 211, 153, 0.12)',
  gold:       '#fbbf24',
  goldLt:     'rgba(251, 191, 36, 0.12)',
  rose:       '#f87171',
  text:       '#e2d9f3',
  textMuted:  '#8a7baf',
  white:      '#ffffff',
};

/* ─── Web Audio Interactive Chime Synthesizer ─── */
const playSynthSound = (type) => {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'click') {
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } else if (type === 'success') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(350, ctx.currentTime);
      osc.frequency.setValueAtTime(520, ctx.currentTime + 0.08);
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.16);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } else if (type === 'glitch') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, ctx.currentTime);
      osc.frequency.setValueAtTime(70, ctx.currentTime + 0.07);
      osc.frequency.setValueAtTime(180, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
      osc.start();
      osc.stop(ctx.currentTime + 0.22);
    } else if (type === 'hover') {
      osc.frequency.setValueAtTime(950, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1100, ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.008, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.04);
      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    }
  } catch (e) {
    // browser audio autoplay safety block
  }
};

/* ─── Static Regions Config ─── */
const REGIONS = [
  { id: 'US', label: 'United States', flag: '🇺🇸' },
  { id: 'GB', label: 'United Kingdom', flag: '🇬🇧' },
  { id: 'CA', label: 'Canada', flag: '🇨🇦' },
  { id: 'AU', label: 'Australia', flag: '🇦🇺' },
  { id: 'IN', label: 'India', flag: '🇮🇳' },
  { id: 'BR', label: 'Brazil', flag: '🇧🇷' },
  { id: 'ID', label: 'Indonesia', flag: '🇮🇩' },
  { id: 'DE', label: 'Germany', flag: '🇩🇪' },
  { id: 'JP', label: 'Japan', flag: '🇯🇵' }
];

/* ─── Intelligent Trend-to-Product Mapper ─── */
const mapTrendToProduct = (keyword, searchVolume, index, picture, description, regionCode = 'US') => {
  const cleanKeyword = keyword.trim();
  const qLower = cleanKeyword.toLowerCase();
  
  let category = 'tech';
  let emoji = '🔌';
  let baseSourcingCost = 6.40;
  let defaultProductName = `Cortex™ Smart ${cleanKeyword} Multi-Tool`;
  
  if (qLower.includes('dog') || qLower.includes('cat') || qLower.includes('pet') || qLower.includes('puppy') || qLower.includes('vet') || qLower.includes('bird')) {
    category = 'pets';
    emoji = '🐕';
    baseSourcingCost = 3.80;
    defaultProductName = `EcoPaw™ Wireless ${cleanKeyword} Sourcing`;
  } else if (qLower.includes('face') || qLower.includes('skin') || qLower.includes('beauty') || qLower.includes('cream') || qLower.includes('hair') || qLower.includes('contour')) {
    category = 'beauty';
    emoji = '💅';
    baseSourcingCost = 7.10;
    defaultProductName = `GlowTonic™ Micro-current ${cleanKeyword} Sculptor`;
  } else if (qLower.includes('home') || qLower.includes('lamp') || qLower.includes('cozy') || qLower.includes('light') || qLower.includes('kitchen') || qLower.includes('pillow') || qLower.includes('sleep')) {
    category = 'home';
    emoji = '🌅';
    baseSourcingCost = 4.50;
    defaultProductName = `Lumina™ Ambience ${cleanKeyword} Projector`;
  } else if (qLower.includes('fit') || qLower.includes('gym') || qLower.includes('workout') || qLower.includes('health') || qLower.includes('wellness') || qLower.includes('water') || qLower.includes('nutrition')) {
    category = 'health';
    emoji = '🥤';
    baseSourcingCost = 10.50;
    defaultProductName = `BioCell™ Molecular ${cleanKeyword} Infuser`;
  }
  
  // Calculate dynamic retail price (typical high markup dropshipping standard)
  const pricingMultiplier = 2.8 + (Math.random() * 1.2);
  const retailPrice = Math.round(baseSourcingCost * pricingMultiplier) - 0.01;
  const netMargin = retailPrice - baseSourcingCost;
  const marginPercent = Math.round((netMargin / retailPrice) * 100);
  
  // Resolve localized sub-regions based on country/region ISO code
  const subRegions = (() => {
    if (regionCode === 'IN') {
      return [
        { name: 'Maharashtra / Delhi', val: 96 },
        { name: 'Karnataka / Tamil Nadu', val: 84 },
        { name: 'Uttar Pradesh / Gujarat', val: 68 }
      ];
    } else if (regionCode === 'BR') {
      return [
        { name: 'São Paulo / Rio de Janeiro', val: 96 },
        { name: 'Minas Gerais / Paraná', val: 84 },
        { name: 'Rio Grande do Sul / Bahia', val: 68 }
      ];
    } else if (regionCode === 'ID') {
      return [
        { name: 'Jakarta / West Java', val: 96 },
        { name: 'East Java / Central Java', val: 84 },
        { name: 'Banten / North Sumatra', val: 68 }
      ];
    } else if (regionCode === 'DE') {
      return [
        { name: 'North Rhine-Westphalia / Bavaria', val: 96 },
        { name: 'Baden-Württemberg / Hesse', val: 84 },
        { name: 'Berlin / Saxony', val: 68 }
      ];
    } else if (regionCode === 'JP') {
      return [
        { name: 'Tokyo / Osaka', val: 96 },
        { name: 'Kanagawa / Aichi', val: 84 },
        { name: 'Hokkaido / Fukuoka', val: 68 }
      ];
    } else if (regionCode === 'GB') {
      return [
        { name: 'Greater London / West Midlands', val: 96 },
        { name: 'Greater Manchester / West Yorkshire', val: 84 },
        { name: 'Glasgow / Edinburgh', val: 68 }
      ];
    } else if (regionCode === 'CA') {
      return [
        { name: 'Ontario / Quebec', val: 96 },
        { name: 'British Columbia / Alberta', val: 84 },
        { name: 'Manitoba / Nova Scotia', val: 68 }
      ];
    } else if (regionCode === 'AU') {
      return [
        { name: 'New South Wales / Victoria', val: 96 },
        { name: 'Queensland / Western Australia', val: 84 },
        { name: 'South Australia / Tasmania', val: 68 }
      ];
    }
    return [
      { name: 'California / Texas', val: 96 },
      { name: 'New York / Florida', val: 84 },
      { name: 'Illinois / Ohio', val: 68 }
    ];
  })();

  return {
    id: index || Math.random(),
    trendKeyword: cleanKeyword,
    searchVolume: searchVolume || '50,000+ daily searches',
    description: description || `Daily Google trends breakout signals detected. Social media consumer purchase intent is surging.`,
    imageUrl: picture || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500',
    productName: defaultProductName,
    category,
    emoji,
    heatScore: Math.floor(86 + Math.random() * 14),
    growth: `+${Math.floor(140 + Math.random() * 320)}%`,
    saturation: Math.random() > 0.65 ? 'Moderate' : 'Low',
    sourcingCost: baseSourcingCost,
    retailPrice,
    marginPercent,
    bestSupplier: {
      name: `Shenzhen ${cleanKeyword.split(' ')[0] || 'Global'} Dropship Co.`,
      rating: `${(4.7 + Math.random() * 0.29).toFixed(1)} ⭐ (Premium Gold Verified)`,
      shipping: '5-8 days (YunExpress Dedicated Line)',
      affiliateLink: `https://s.click.aliexpress.com/e/CortexTrend_${cleanKeyword.split(' ')[0] || 'Drop'}`
    },
    adHooks: [
      `🔥 TikTok Hook: "If you love ${category === 'pets' ? 'dogs' : category === 'beauty' ? 'glow routines' : 'home upgrades'}, stop scrolling right now... look at this! 😱👇"`,
      `💡 Pain Point: Traditional alternatives cost up to $150. Ours provides complete automation for under $50.`
    ],
    competitors: [
      { store: `${cleanKeyword.split(' ')[0] || 'Trend'}Boutique.com`, revenue: `$14,200/mo`, ads: 9 },
      { store: `Hyper${cleanKeyword.split(' ')[0] || 'Express'}.shop`, revenue: `$7,800/mo`, ads: 4 }
    ],
    subRegions
  };
};

/* ─── Static Mock Fallbacks when XML scraping is blocked or empty ─── */
const getFallbackProducts = (regionCode = 'US') => {
  if (regionCode === 'IN') {
    return [
      mapTrendToProduct('Smart Cricket Training Sensor', '100K+ searches', 1, null, 'IoT-enabled bat sensor that tracks swing speeds and angles in real-time. Extremely popular among cricket academies and youth leagues in Delhi and Mumbai.', regionCode),
      mapTrendToProduct('Alkaline Mineral Hydration Bottle', '50K+ searches', 2, null, 'Direct filtration bottle infusing active minerals into drinking water. Surging demand in major metropolitan corporate offices.', regionCode),
      mapTrendToProduct('Traditional USB Rechargeable LED Diyas', '50K+ searches', 3, null, 'Eco-friendly flameless LED diyas with beautiful traditional designs. Surging interest in home decor categories before festive seasons.', regionCode),
      mapTrendToProduct('Anti-Dust High-Speed Ceiling Fan Regulator', '200K+ searches', 4, null, 'Smart smart-home connected fan speed regulator with power-saving monitoring. A summer utility necessity experiencing massive search breakouts.', regionCode)
    ];
  } else if (regionCode === 'BR') {
    return [
      mapTrendToProduct('Samba Fit High-Tension Resistance Bands', '100K+ searches', 1, null, 'Premium heavy-duty latex bands designed for glute and leg training. Social media fitness influencers in São Paulo are fueling the craze.', regionCode),
      mapTrendToProduct('Ultra-Hydrating Acai Glow Skin Cream', '50K+ searches', 2, null, 'Antioxidant-rich organic skin repair cream made from sustainable Amazonian acai extracts. Trending heavily in Rio skincare reels.', regionCode),
      mapTrendToProduct('Heavy-Duty Spiral Beach Umbrella Anchor', '50K+ searches', 3, null, 'High-strength windproof screw anchor for secure sand setup. Essential seaside travel accessory surging in search volume before holiday seasons.', regionCode),
      mapTrendToProduct('Double-Walled Thermal Chimarrao Mate Cup', '200K+ searches', 4, null, 'Vacuum-insulated stainless steel mate cup with built-in straw filter. Modern upgrade to traditional southern Brazilian drinking aesthetics.', regionCode)
    ];
  } else if (regionCode === 'ID') {
    return [
      mapTrendToProduct('Traditional Batik Pattern Smart Tech Sleeve', '100K+ searches', 1, null, 'Shockproof laptop and tablet sleeve featuring elegant modern Batik patterns. A major breakout category among Jakarta corporate workers.', regionCode),
      mapTrendToProduct('Anti-Humidity Wardrobe Dehumidifier Cup', '50K+ searches', 2, null, 'Rechargeable quiet dehumidifier with color-changing indicators. High utility breakout product essential for tropical monsoon seasons.', regionCode),
      mapTrendToProduct('Portable USB Electric Travel Rice Cooker', '50K+ searches', 3, null, 'Compact single-portion non-stick heating lunchbox. Viral TikTok sensation among college students and office workers.', regionCode),
      mapTrendToProduct('All-in-One Southeast Asia Smart Travel Plug', '200K+ searches', 4, null, 'Universal plug adapter with multiple USB-C fast charging slots. Surging travel category search breakout.', regionCode)
    ];
  } else if (regionCode === 'DE') {
    return [
      mapTrendToProduct('Auto-Bahn Certified Smart Magnetic Phone Mount', '100K+ searches', 1, null, 'Heavy-duty dashboard phone mount that handles high speeds and vibrations. Best-selling car interior category in Frankfurt and Munich.', regionCode),
      mapTrendToProduct('Eco-Friendly Premium Kitchen Compost Bin', '50K+ searches', 2, null, 'Sleek odor-locking kitchen container with active carbon filters. Perfectly aligned with sustainable German household waste sorting standards.', regionCode),
      mapTrendToProduct('Ergonomic Under-Desk Anti-Fatigue Mat', '50K+ searches', 3, null, 'Cushioned high-density standing mat. Popular office health accessory experiencing breakouts in modern Berlin tech companies.', regionCode),
      mapTrendToProduct('USB Rechargeable Heated Shoe Insoles', '200K+ searches', 4, null, 'Intelligent temperature-controlled winter feet warmers. Winter seasonal breakout search term.', regionCode)
    ];
  } else if (regionCode === 'JP') {
    return [
      mapTrendToProduct('Self-Heating Electric Bento Box', '100K+ searches', 1, null, 'Sleek, spill-proof lunchbox that warms up food plug-free. Surging lunch-aesthetic trend in Tokyo and Osaka office cultures.', regionCode),
      mapTrendToProduct('Handheld Nano Mist Humidifier Spray', '50K+ searches', 2, null, 'Pocket-sized facial mister that keeps skin hydrated in dry winter air. Highly trending across Japanese beauty sub-sectors.', regionCode),
      mapTrendToProduct('Wearable Quiet Bladeless Neck Cooling Fan', '50K+ searches', 3, null, 'Hands-free cooling collar with dual turbine fans. Essential summer breakout product trending heavily on commuter trains.', regionCode),
      mapTrendToProduct('Orthopedic Tatami Memory Foam Cushion', '200K+ searches', 4, null, 'Posture-correcting floor seat cushion for gaming and working. Surging home-aesthetic product category.', regionCode)
    ];
  } else if (regionCode === 'GB') {
    return [
      mapTrendToProduct('Double-Layer Windproof Inverted Umbrella', '100K+ searches', 1, null, 'Durable reverse-folding umbrella that keeps water locked inside. Essential British rainy-day breakout category.', regionCode),
      mapTrendToProduct('Ultra-Soft Fleece Heated Lounge Hoodie', '50K+ searches', 2, null, 'Oversized wearable electric heated blanket. Surging search interest during colder UK energy-saving months.', regionCode),
      mapTrendToProduct('Smart Radiator Thermostat Valve', '50K+ searches', 3, null, 'App-controlled smart valve that monitors heating efficiency. Highly searched smart home upgrade in London.', regionCode),
      mapTrendToProduct('Temperature-Controlled Smart Mug', '200K+ searches', 4, null, 'Vacuum-insulated desktop mug that keeps English breakfast tea at the exact perfect degree. Surging premium office gift.', regionCode)
    ];
  } else if (regionCode === 'CA') {
    return [
      mapTrendToProduct('12V Smart Heated Car Seat Cover', '100K+ searches', 1, null, 'Rapid-heating plush velvet cushion that plugs into the accessory socket. Massive winter search volume breakout across all provinces.', regionCode),
      mapTrendToProduct('Anti-Slip Warm Waterproof Winter Dog Boots', '50K+ searches', 2, null, 'Adjustable reflective fleece-lined boots to protect pet paws from ice and road salt. Highly trending pet care item.', regionCode),
      mapTrendToProduct('Organic Maple-Infused Lip Conditioning Butter', '50K+ searches', 3, null, 'All-natural dry winter lip healer made from local plant oils. Breakout self-care and beauty search term.', regionCode),
      mapTrendToProduct('Rechargeable LED Headlamp Winter Beanie', '200K+ searches', 4, null, 'Warm knit hat with an integrated ultra-bright removable headlight. Best-selling utility gear trending for outdoor winter walks.', regionCode)
    ];
  } else if (regionCode === 'AU') {
    return [
      mapTrendToProduct('UPF 50+ Wide-Brim Breathable Outdoor Hat', '100K+ searches', 1, null, 'Ultra-light sun protection hat with ventilation mesh. High-volume category breakout ahead of Australian summer months.', regionCode),
      mapTrendToProduct('Sand-Free Microfiber Fast-Dry Beach Towel', '50K+ searches', 2, null, 'Compact, lightweight towel that repels beach sand. Extremely popular beach aesthetic item on social media.', regionCode),
      mapTrendToProduct('Silent Rechargeable Tabletop Fly-Repeller Fan', '50K+ searches', 3, null, 'Flameless soft-blade insect repelling fan for outdoor barbecues and dining. Surging summer household utility item.', regionCode),
      mapTrendToProduct('Eco-Friendly Saltwater Surfboard Wax Kit', '200K+ searches', 4, null, 'All-natural coldwater surf wax with a wax comb and bag. Breakout product in beach sports categories.', regionCode)
    ];
  }
  return [
    mapTrendToProduct('Glowing Anti-Lost Pet Collar', '100K+ searches', 1, null, 'High-visibility LED and Bluetooth tracking collar with smartphone sync. TikTok is currently overflowing with nighttime pet walk aesthetics.', regionCode),
    mapTrendToProduct('Facial Contouring Massage Roller', '50K+ searches', 2, null, 'Low-voltage micro-current roller that stimulates facial muscles and contours skin. Popularized by morning routine beauty reels.', regionCode),
    mapTrendToProduct('Cozy Golden Sunset Atmosphere Projector', '50K+ searches', 3, null, 'Compact optical projection lamp casting a realistic warm sunset glow. Essential room aesthetic upgrade for content creators.', regionCode),
    mapTrendToProduct('Hydrogen Hydration Cell Infusing Bottle', '200K+ searches', 4, null, 'Electrolysis bottle infusing active molecular hydrogen into drinking water. Trending heavily in wellness and recovery channels.', regionCode)
  ];
};

const STATIC_PRODUCTS = getFallbackProducts('US');

const RADAR_POOL = [
  "Scanned 1,240 TikTok Ad posts with tag #dropshipping",
  "High breakout velocity detected: 'Hydrogen water recovery' (+410%)",
  "Synced API product pricing for 'LED Smart Pet Collars'",
  "AliExpress scraper synced: Yiwu beauty supplier stock updated",
  "Google Trends breakout signal identified in 'Wellness & Hydration'",
  "Facebook Ad library analyzer matched 42 winning ads in 'Pet Care'",
  "Amazon bestseller index flagged 'Micro-Current contour device' as #3",
  "Reddit commercial sentiment analyzer reports 89% net positive on 'Aesthetic Room Lamps'",
  "Shopify active merchant auditor flags 5,800+ sunset lamps sold this week",
  "YunExpress logs suggest a 12% rise in dedicated air transit to United Kingdom"
];

/* ═══════════════════════════════════════════
   🔐 PREMIUM ENTERPRISE LOGIN GATE
   ═══════════════════════════════════════════ */
const CortexLoginGate = ({ onLogin }) => {
  const [activeTab, setActiveTab] = useState('login'); // login | signup
  
  // Login states
  const [loginId, setLoginId] = useState('');
  const [loginKey, setLoginKey] = useState('');
  const [showLoginKey, setShowLoginKey] = useState(false);
  
  // Signup states
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupId, setSignupId] = useState('');
  const [signupKey, setSignupKey] = useState('');
  const [signupPlan, setSignupPlan] = useState('free');
  const [showSignupKey, setShowSignupKey] = useState(false);
  
  const [usersDb, setUsersDb] = useState(() => {
    const saved = localStorage.getItem('cortex_users_db');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return [
      { username: 'ENTREPRENEUR', email: 'admin@cortex.ai', passkey: 'PASSIVEINCOME', tier: 'enterprise' }
    ];
  });

  const [checkoutPlan, setCheckoutPlan] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusText, setStatusText] = useState('ENTERPRISE DECRYPTOR IDLE');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!loginId || !loginKey) return;
    
    setIsProcessing(true);
    setStatusText('COMPILING ACCESS PRIVILEGES...');
    playSynthSound('click');

    setTimeout(() => {
      const match = usersDb.find(
        u => u.username.toUpperCase().trim() === loginId.toUpperCase().trim() && 
        u.passkey === loginKey
      );

      if (match) {
        setStatusText('DECRYPTION SUCCESSFUL. WELCOME OPERATOR!');
        playSynthSound('success');
        setTimeout(() => {
          onLogin({ username: match.username, tier: match.tier, email: match.email });
        }, 800);
      } else {
        setIsProcessing(false);
        setStatusText('DECRYPTION REFUSED: CORRUPTED PASSKEY');
        playSynthSound('glitch');
      }
    }, 1200);
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    if (!signupName || !signupEmail || !signupId || !signupKey) return;
    
    playSynthSound('click');
    const duplicate = usersDb.some(u => u.username.toUpperCase().trim() === signupId.toUpperCase().trim());
    if (duplicate) {
      playSynthSound('glitch');
      alert("Operator ID already registered! Choose another custom ID.");
      return;
    }

    const newUser = {
      username: signupId.trim(),
      email: signupEmail.trim(),
      passkey: signupKey,
      tier: signupPlan
    };

    const updatedDb = [...usersDb, newUser];
    setUsersDb(updatedDb);
    localStorage.setItem('cortex_users_db', JSON.stringify(updatedDb));

    if (signupPlan !== 'free') {
      setCheckoutPlan(signupPlan);
    } else {
      setIsProcessing(true);
      setStatusText('REGISTERING NEW CORE OPERATOR...');
      setTimeout(() => {
        setStatusText('ACCOUNT ACTIVE! ROUTING TO PANEL...');
        playSynthSound('success');
        setTimeout(() => {
          onLogin({ username: newUser.username, tier: newUser.tier, email: newUser.email });
        }, 800);
      }, 1000);
    }
  };

  const handleSignupPaymentSuccess = (tier) => {
    setCheckoutPlan(null);
    setIsProcessing(true);
    setStatusText('COMPILING ACCESS PRIVILEGES...');
    playSynthSound('success');
    
    const newlyAddedUser = usersDb[usersDb.length - 1];
    setTimeout(() => {
      onLogin({ username: newlyAddedUser.username, tier: newlyAddedUser.tier, email: newlyAddedUser.email });
    }, 800);
  };

  const triggerDemoLogin = (tier) => {
    setIsProcessing(true);
    setStatusText(`INITIALIZING DEMO CORE: ${tier.toUpperCase()} SUITE...`);
    playSynthSound('click');
    setTimeout(() => {
      setStatusText('ACCESS GRANTED!');
      playSynthSound('success');
      setTimeout(() => {
        onLogin({ username: 'Demo_Founder', tier });
      }, 800);
    }, 1200);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6 relative bg-[#06040b] cyber-grid overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik0wIDBoMjB2MjBIMHoiIGZpbGw9Im5vbmUiLz4KPHBhdGggZD0iTTAgMGgyMHYxSDB6IiBmaWxsPSJyZ2JhKDEzOSwgOTIsIDI0NiwgMC4wMykiLz4KPHBhdGggZD0iTTAgMGgxdjIwSDB6IiBmaWxsPSJyZ2JhKDEzOSwgOTIsIDI0NiwgMC4wMykiLz4KPC9zdmc+')] opacity-20 pointer-events-none" />
      <div className="absolute top-[-10%] left-[-15%] w-[45%] h-[45%] bg-royal/10 rounded-full blur-[150px] pulse-slow" />
      <div className="absolute bottom-[-10%] right-[-15%] w-[35%] h-[35%] bg-emerald/5 rounded-full blur-[120px] pulse-slow" />
      
      <AnimatePresence>
        {checkoutPlan && (
          <CortexCheckoutPortal
            selectedTier={checkoutPlan}
            onClose={() => setCheckoutPlan(null)}
            onPurchaseSuccess={handleSignupPaymentSuccess}
          />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-[440px] relative z-10"
      >
        <div style={{
          background: C.surface, border: `1px solid ${C.border}`,
          borderRadius: 24, padding: '36px 32px', backdropFilter: 'blur(20px)'
        }}>
          {/* Top Logo and Tagline */}
          <div className="flex flex-col items-center mb-6">
            <div style={{
              width: 52, height: 52, borderRadius: 14,
              background: 'linear-gradient(135deg, #8b5cf6, #34d399)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 20px rgba(139, 92, 246, 0.45)', marginBottom: 14
            }}>
              <Zap size={24} color="#fff" />
            </div>
            <h1 style={{ fontSize: 24, fontWeight: 900, color: C.white, letterSpacing: '-0.02em', margin: 0 }}>
              CORTEX<span className="text-purple">TREND</span> AI
            </h1>
            <span style={{ fontSize: 10, color: C.textMuted, fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.3em', marginTop: 4 }}>
              Autonomous Sourcing Decryptor
            </span>
          </div>

          {/* Status Display panel */}
          <div style={{
            background: 'rgba(0, 0, 0, 0.2)', border: `1px solid ${C.border}`,
            padding: '10px 14px', borderRadius: 10, display: 'flex', alignItems: 'center', gap: 10,
            fontSize: 10, color: C.purple, fontFamily: 'monospace', textTransform: 'uppercase', marginBottom: 20
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.purple, boxShadow: `0 0 8px ${C.purple}`, display: 'inline-block' }} className="pulse-slow" />
            <span>{statusText}</span>
          </div>

          {/* Dual TABS Switcher */}
          <div style={{
            display: 'flex', background: 'rgba(0,0,0,0.3)', borderRadius: 12,
            border: `1px solid ${C.border}`, padding: 4, marginBottom: 20
          }}>
            <button
              type="button" onClick={() => { playSynthSound('click'); setActiveTab('login'); }}
              style={{
                flex: 1, padding: '8px 0', border: 'none', borderRadius: 8,
                background: activeTab === 'login' ? 'rgba(167, 139, 250, 0.12)' : 'transparent',
                color: activeTab === 'login' ? C.white : C.textMuted,
                fontSize: 12, fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s'
              }}
            >
              Sign In
            </button>
            <button
              type="button" onClick={() => { playSynthSound('click'); setActiveTab('signup'); }}
              style={{
                flex: 1, padding: '8px 0', border: 'none', borderRadius: 8,
                background: activeTab === 'signup' ? 'rgba(167, 139, 250, 0.12)' : 'transparent',
                color: activeTab === 'signup' ? C.white : C.textMuted,
                fontSize: 12, fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s'
              }}
            >
              Create Account
            </button>
          </div>

          {activeTab === 'login' ? (
            /* 📥 SIGN IN FORM */
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label style={{ fontSize: 9, color: C.textMuted, textTransform: 'uppercase', display: 'block', marginBottom: 5 }}>Operator Username</label>
                <input
                  type="text" value={loginId} onChange={(e) => setLoginId(e.target.value)}
                  placeholder="ENTREPRENEUR"
                  style={{
                    width: '100%', padding: '10px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.03)',
                    border: `1px solid ${C.border}`, color: C.white, fontSize: 12, outline: 'none'
                  }}
                  required
                />
              </div>

              <div>
                <label style={{ fontSize: 9, color: C.textMuted, textTransform: 'uppercase', display: 'block', marginBottom: 5 }}>Secure Passkey</label>
                <div className="relative">
                  <input
                    type={showLoginKey ? 'text' : 'password'} value={loginKey} onChange={(e) => setLoginKey(e.target.value)}
                    placeholder="PASSIVEINCOME"
                    style={{
                      width: '100%', padding: '10px 12px 10px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.03)',
                      border: `1px solid ${C.border}`, color: C.white, fontSize: 12, outline: 'none'
                    }}
                    required
                  />
                  <button
                    type="button" onClick={() => setShowLoginKey(!showLoginKey)}
                    style={{ position: 'absolute', right: 12, top: 11, border: 'none', background: 'transparent', color: C.textMuted, cursor: 'pointer' }}
                  >
                    <Key size={13} />
                  </button>
                </div>
              </div>

              <button
                type="submit" disabled={isProcessing}
                style={{
                  width: '100%', padding: '11px 14px', borderRadius: 8, border: 'none',
                  background: 'linear-gradient(135deg, #8b5cf6, #34d399)', color: '#fff',
                  fontSize: 12, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em',
                  cursor: 'pointer', display: 'flex', items: 'center', justifyContent: 'center', gap: 6, marginTop: 12
                }}
              >
                Sign In & Connect <ArrowRight size={14} />
              </button>
            </form>
          ) : (
            /* 📤 SIGN UP / CREATE ACCOUNT FORM */
            <form onSubmit={handleSignupSubmit} className="space-y-3">
              <div>
                <label style={{ fontSize: 9, color: C.textMuted, textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>Full Name</label>
                <input
                  type="text" value={signupName} onChange={(e) => setSignupName(e.target.value)}
                  placeholder="John Doe"
                  style={{
                    width: '100%', padding: '9px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.03)',
                    border: `1px solid ${C.border}`, color: C.white, fontSize: 12, outline: 'none'
                  }}
                  required
                />
              </div>

              <div>
                <label style={{ fontSize: 9, color: C.textMuted, textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>Business Email</label>
                <input
                  type="email" value={signupEmail} onChange={(e) => setSignupEmail(e.target.value)}
                  placeholder="john@business.com"
                  style={{
                    width: '100%', padding: '9px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.03)',
                    border: `1px solid ${C.border}`, color: C.white, fontSize: 12, outline: 'none'
                  }}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label style={{ fontSize: 9, color: C.textMuted, textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>Custom Username</label>
                  <input
                    type="text" value={signupId} onChange={(e) => setSignupId(e.target.value)}
                    placeholder="EcomKing"
                    style={{
                      width: '100%', padding: '9px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.03)',
                      border: `1px solid ${C.border}`, color: C.white, fontSize: 12, outline: 'none'
                    }}
                    required
                  />
                </div>
                <div>
                  <label style={{ fontSize: 9, color: C.textMuted, textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>Passkey</label>
                  <div className="relative">
                    <input
                      type={showSignupKey ? 'text' : 'password'} value={signupKey} onChange={(e) => setSignupKey(e.target.value)}
                      placeholder="MySecureKey"
                      style={{
                        width: '100%', padding: '9px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.03)',
                        border: `1px solid ${C.border}`, color: C.white, fontSize: 12, outline: 'none'
                      }}
                      required
                    />
                    <button
                      type="button" onClick={() => setShowSignupKey(!showSignupKey)}
                      style={{ position: 'absolute', right: 10, top: 10, border: 'none', background: 'transparent', color: C.textMuted, cursor: 'pointer' }}
                    >
                      <Key size={12} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Pricing tier selection */}
              <div>
                <label style={{ fontSize: 9, color: C.textMuted, textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>Select Subscription Plan</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'free', label: 'Free ($0)' },
                    { id: 'pro',  label: 'Pro ($29)' },
                    { id: 'enterprise', label: 'VIP ($79)' }
                  ].map(p => (
                    <button
                      key={p.id} type="button" onClick={() => { playSynthSound('click'); setSignupPlan(p.id); }}
                      style={{
                        padding: '6px 2px', borderRadius: 6, fontSize: 10, fontWeight: 700,
                        border: `1px solid ${signupPlan === p.id ? C.purple : C.border}`,
                        background: signupPlan === p.id ? 'rgba(167, 139, 250, 0.12)' : 'transparent',
                        color: signupPlan === p.id ? C.white : C.textMuted, cursor: 'pointer', transition: 'all 0.2s'
                      }}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                style={{
                  width: '100%', padding: '11px 14px', borderRadius: 8, border: 'none',
                  background: 'linear-gradient(135deg, #a78bfa, #8b5cf6)', color: '#fff',
                  fontSize: 12, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em',
                  cursor: 'pointer', display: 'flex', items: 'center', justifyContent: 'center', gap: 6, marginTop: 10
                }}
              >
                Register & Pay <CreditCard size={13} />
              </button>
            </form>
          )}

          {/* Quick Demo Bypass Row */}
          <div style={{ marginTop: 24, paddingTop: 18, borderTop: `1px solid ${C.border}`, textAlign: 'center' }}>
            <span style={{ fontSize: 9, color: C.textMuted, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: 10 }}>Friction-Free Demo Bypass</span>
            <div className="flex gap-2 justify-center">
              <button
                onClick={() => triggerDemoLogin('free')}
                style={{ padding: '6px 10px', borderRadius: 6, border: `1px solid ${C.border}`, background: 'transparent', color: C.textMuted, fontSize: 9, fontWeight: 700, cursor: 'pointer' }}
              >
                Free Demo
              </button>
              <button
                onClick={() => triggerDemoLogin('pro')}
                style={{ padding: '6px 10px', borderRadius: 6, border: `1px solid ${C.border}`, background: 'rgba(52,211,153,0.05)', color: C.emerald, fontSize: 9, fontWeight: 700, cursor: 'pointer' }}
              >
                Pro Demo
              </button>
              <button
                onClick={() => triggerDemoLogin('enterprise')}
                style={{ padding: '6px 10px', borderRadius: 6, border: `1px solid ${C.border}`, background: 'rgba(251,191,36,0.05)', color: C.gold, fontSize: 9, fontWeight: 700, cursor: 'pointer' }}
              >
                VIP Demo
              </button>
            </div>
            <span style={{ fontSize: 8, color: C.textMuted, display: 'block', marginTop: 8 }}>
              Default Operator: <span className="text-white font-mono">ENTREPRENEUR</span> / <span className="text-white font-mono">PASSIVEINCOME</span>
            </span>
          </div>

        </div>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   💳 STRIPE BILLING CHECKOUT GATE OVERLAY
   ═══════════════════════════════════════════ */
const CortexCheckoutPortal = ({ selectedTier, onClose, onPurchaseSuccess }) => {
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processStep, setProcessStep] = useState(0);

  const price = selectedTier === 'pro' ? 29 : 79;

  const handleCardNumberChange = (e) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length > 16) val = val.slice(0, 16);
    // Format as xxxx xxxx xxxx xxxx
    const formatted = val.match(/.{1,4}/g)?.join(' ') || val;
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length > 4) val = val.slice(0, 4);
    const formatted = val.length >= 3 ? `${val.slice(0, 2)}/${val.slice(2)}` : val;
    setCardExpiry(formatted);
  };

  const handleCvvChange = (e) => {
    const val = e.target.value.replace(/\D/g, '');
    if (val.length <= 3) setCardCvv(val);
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!cardName || cardNumber.length < 19 || cardExpiry.length < 5 || cardCvv.length < 3) {
      playSynthSound('glitch');
      alert("Invalid payment credentials! Please review fields.");
      return;
    }

    setIsProcessing(true);
    playSynthSound('click');
    
    // Animate billing processing steps
    setTimeout(() => {
      setProcessStep(1); // Routing Stripe tokens
      setTimeout(() => {
        setProcessStep(2); // Ingesting SaaS subscription bounds
        setTimeout(() => {
          playSynthSound('success');
          onPurchaseSuccess(selectedTier);
        }, 1200);
      }, 1000);
    }, 1000);
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(5, 3, 12, 0.85)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 999999, padding: 20, backdropFilter: 'blur(8px)'
    }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        style={{
          width: '100%', maxWidth: 440, background: C.card,
          border: `1px solid ${C.borderHover}`, borderRadius: 24,
          padding: 30, backdropFilter: 'blur(20px)', position: 'relative'
        }}
      >
        <button
          onClick={onClose} disabled={isProcessing}
          style={{ position: 'absolute', right: 20, top: 20, border: 'none', background: 'transparent', color: C.textMuted, cursor: 'pointer' }}
        >
          <X size={18} />
        </button>

        {!isProcessing ? (
          <form onSubmit={handleCheckoutSubmit} className="space-y-4">
            <div className="text-center mb-6">
              <div style={{
                width: 48, height: 48, borderRadius: '50%',
                background: 'rgba(52, 211, 153, 0.08)', border: `1px solid ${C.emerald}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px auto'
              }}>
                <CreditCard size={20} color={C.emerald} />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 900, color: C.white, margin: 0 }}>Secure Stripe Checkout Gateway</h3>
              <span style={{ fontSize: 11, color: C.textMuted, marginTop: 4, display: 'block' }}>
                Upgrading to <span className="text-white font-bold capitalize">{selectedTier} Plan</span> for <span className="text-emerald font-bold">${price}/mo</span>
              </span>
            </div>

            <div>
              <label style={{ fontSize: 9, color: C.textMuted, textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>Cardholder Name</label>
              <input
                type="text" value={cardName} onChange={(e) => setCardName(e.target.value)}
                placeholder="John Doe"
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.03)',
                  border: `1px solid ${C.border}`, color: C.white, fontSize: 12, outline: 'none'
                }}
                required
              />
            </div>

            <div>
              <label style={{ fontSize: 9, color: C.textMuted, textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>Credit Card Number</label>
              <input
                type="text" value={cardNumber} onChange={handleCardNumberChange}
                placeholder="4242 4242 4242 4242"
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.03)',
                  border: `1px solid ${C.border}`, color: C.white, fontSize: 12, outline: 'none'
                }}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label style={{ fontSize: 9, color: C.textMuted, textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>Expiration (MM/YY)</label>
                <input
                  type="text" value={cardExpiry} onChange={handleExpiryChange}
                  placeholder="12/28"
                  style={{
                    width: '100%', padding: '10px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.03)',
                    border: `1px solid ${C.border}`, color: C.white, fontSize: 12, outline: 'none'
                  }}
                  required
                />
              </div>
              <div>
                <label style={{ fontSize: 9, color: C.textMuted, textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>CVC Code</label>
                <input
                  type="password" value={cardCvv} onChange={handleCvvChange}
                  placeholder="***"
                  style={{
                    width: '100%', padding: '10px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.03)',
                    border: `1px solid ${C.border}`, color: C.white, fontSize: 12, outline: 'none'
                  }}
                  required
                />
              </div>
            </div>

            <div style={{
              background: 'rgba(52,211,153,0.03)', border: `1px solid rgba(52,211,153,0.15)`,
              padding: '10px 12px', borderRadius: 8, display: 'flex', gap: 8, alignItems: 'center', fontSize: 10, color: C.emerald
            }}>
              <Lock size={12} />
              <span>AES-256 Stripe Banking Encryption Activated. Simulated Checkout.</span>
            </div>

            <button
              type="submit"
              style={{
                width: '100%', padding: '11px', borderRadius: 8, border: 'none',
                background: 'linear-gradient(135deg, #8b5cf6, #34d399)', color: '#fff',
                fontSize: 12, fontWeight: 900, cursor: 'pointer', textTransform: 'uppercase'
              }}
            >
              Complete Payment & Upgrade
            </button>
          </form>
        ) : (
          <div className="text-center py-10 space-y-6">
            <div style={{
              width: 52, height: 52, borderRadius: '50%',
              border: `3px solid rgba(139,92,246,0.15)`, borderTopColor: C.purple,
              animation: 'spin 1s linear infinite', margin: '0 auto'
            }} />
            <div className="space-y-2">
              <h4 style={{ fontSize: 16, fontWeight: 800, color: C.white, margin: 0 }} className="animate-pulse">
                {processStep === 0 && 'Securing Bank Decryption Protocol...'}
                {processStep === 1 && 'Ingesting Stripe API Tokens...'}
                {processStep === 2 && 'Upgrading Account Permissions...'}
              </h4>
              <p style={{ fontSize: 11, color: C.textMuted, margin: 0 }}>Please do not close this modal or refresh the tab.</p>
            </div>
          </div>
        )}

      </motion.div>
    </div>
  );
};

/* ═══════════════════════════════════════════
   👑 MAIN ENTERPRISE DASHBOARD
   ═══════════════════════════════════════════ */
export default function App() {
  /* ─── State Management ─── */
  const [session, setSession] = useState(null);
  const [activeView, setActiveView] = useState('products'); // products | radar | calculator | wizard | auditor | logistics | sponsors | developer
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  
  const [activeRegion, setActiveRegion] = useState('US');
  const [activeCategory, setActiveCategory] = useState('all');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState('Just now');
  
  // Scraper feeds and XML parsing
  const [dynamicProducts, setDynamicProducts] = useState(STATIC_PRODUCTS);
  const [rawXmlLogs, setRawXmlLogs] = useState([]);
  
  // Real-time logs ticker
  const [radarLogs, setRadarLogs] = useState([
    "[System] Autoscanning 124 global daily Google trends feeds...",
    "[TikTok Scraper] Analysed 14,212 ads under tag #dropshipping",
    "[Google Scraper] High search breakout detected: 'Hydrogen water recovery'",
    "[Shopify API] Real-time product sales data synced for 'Micro-Current Facial'"
  ]);

  // Sourcing simulators
  const [sourcingId, setSourcingId] = useState(null);
  const [sourcingLoading, setSourcingLoading] = useState(false);
  const [sourcingResult, setSourcingResult] = useState(null);

  const [adCopyId, setAdCopyId] = useState(null);
  const [adCopyLoading, setAdCopyLoading] = useState(false);
  const [adCopyResult, setAdCopyResult] = useState(null);

  const [spyId, setSpyId] = useState(null);
  const [spyLoading, setSpyLoading] = useState(false);
  const [spyResult, setSpyResult] = useState(null);

  // Stripe checkout state
  const [checkoutTier, setCheckoutTier] = useState(null);

  // Advanced margin forecaster metrics
  const [unitsSold, setUnitsSold] = useState(30);
  const [retailPriceInput, setRetailPriceInput] = useState(49.99);
  const [productCostInput, setProductCostInput] = useState(12.50);
  const [adSpendInput, setAdSpendInput] = useState(400); // Daily Ad Spend
  const [convRateInput, setConvRateInput] = useState(2.2); // Conversion Rate %
  const [visitorsInput, setVisitorsInput] = useState(5000); // Daily Visitors

  // Short-form ad creator wizard
  const [wizardStep, setWizardStep] = useState(1);
  const [nicheInput, setNicheInput] = useState('pets');
  const [vibeInput, setVibeInput] = useState('playful');
  const [wizardLoading, setWizardLoading] = useState(false);
  const [wizardResult, setWizardResult] = useState(null);

  // Competitor auditor
  const [competitorUrl, setCompetitorUrl] = useState('');
  const [auditLoading, setAuditLoading] = useState(false);
  const [auditResult, setAuditResult] = useState(null);

  // Logistics weight optimizer
  const [packageWeight, setPackageWeight] = useState(350);
  const [shippingDestination, setShippingDestination] = useState('US');

  // Developer paid API tokens state
  const [developerKeys, setDeveloperKeys] = useState([]);
  const [walletBalance, setWalletBalance] = useState(45.00);
  const [apiLogs, setApiLogs] = useState([
    `[${new Date().toLocaleTimeString()}] Dev API initialized. Balance check OK.`
  ]);

  /* ─── Fetch Google Trends XML client-side ─── */
  const fetchGoogleTrends = async (regionCode) => {
    setIsRefreshing(true);
    setRawXmlLogs(prev => [`[${new Date().toLocaleTimeString()}] Fetching Daily RSS Feed for geo: ${regionCode}...`, ...prev]);
    
    // Free CORS proxy wrapping the Google trends Daily RSS endpoint
    const trendsUrl = `https://trends.google.com/trends/trendingsearches/daily/rss?geo=${regionCode}`;
    const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(trendsUrl)}`;
    
    try {
      const res = await fetch(proxyUrl);
      if (!res.ok) throw new Error("CORS Proxy Response Error");
      const json = await res.json();
      
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(json.contents, "text/xml");
      const items = Array.from(xmlDoc.getElementsByTagName("item"));
      
      setRawXmlLogs(prev => [`[${new Date().toLocaleTimeString()}] XML Decrypted: Resolved ${items.length} breakout search terms.`, ...prev]);
      
      if (items.length > 0) {
        const parsedItems = items.slice(0, 10).map((item, idx) => {
          const title = item.getElementsByTagName("title")[0]?.textContent || "Trending Keyword";
          let approxTraffic = "50,000+ searches";
          let pictureUrl = null;
          let description = "Google search breakouts identified dynamically in the region.";
          
          Array.from(item.children).forEach(child => {
            if (child.localName === 'approx_traffic') {
              approxTraffic = child.textContent;
            } else if (child.localName === 'picture') {
              pictureUrl = child.textContent;
            } else if (child.localName === 'description') {
              description = child.textContent;
            }
          });
          
          return mapTrendToProduct(title, approxTraffic, idx + 10, pictureUrl, description, regionCode);
        });
        
        setDynamicProducts(parsedItems);
      } else {
        setDynamicProducts(getFallbackProducts(regionCode));
        setRawXmlLogs(prev => [`[${new Date().toLocaleTimeString()}] Empty feed nodes returned. Loaded default physical datasets.`, ...prev]);
      }
    } catch (err) {
      setRawXmlLogs(prev => [`[${new Date().toLocaleTimeString()}] XML scrape error (CORS proxy fallback). Active local indices loaded.`, ...prev]);
      setDynamicProducts(getFallbackProducts(regionCode));
    } finally {
      setIsRefreshing(false);
      setLastUpdated(new Date().toLocaleTimeString());
    }
  };

  /* ─── Sync feeds on init & region changes ─── */
  useEffect(() => {
    if (session) {
      fetchGoogleTrends(activeRegion);
    }
  }, [activeRegion, session]);

  /* ─── Load Session from Local Storage ─── */
  useEffect(() => {
    const saved = localStorage.getItem('cortex_session');
    if (saved) {
      try {
        setSession(JSON.parse(saved));
      } catch (e) {
        localStorage.removeItem('cortex_session');
      }
    }
  }, []);

  /* ─── Scraper Ticker Auto-scroll ─── */
  useEffect(() => {
    const interval = setInterval(() => {
      const randomLog = RADAR_POOL[Math.floor(Math.random() * RADAR_POOL.length)];
      const formattedLog = `[${new Date().toLocaleTimeString()}] ${randomLog}`;
      setRadarLogs(prev => [formattedLog, ...prev.slice(0, 4)]);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  /* ─── Purchase Success Stripe Hook ─── */
  const handleUpgradeSuccess = (tier) => {
    const updatedSession = { ...session, tier };
    setSession(updatedSession);
    localStorage.setItem('cortex_session', JSON.stringify(updatedSession));
    setCheckoutTier(null);
  };

  /* ─── Upgrade triggering checkout ─── */
  const handleUpgradeTrigger = (tier) => {
    playSynthSound('click');
    setCheckoutTier(tier);
  };

  const handleLogout = () => {
    playSynthSound('hover');
    setSession(null);
    localStorage.removeItem('cortex_session');
  };

  const handleLoginSuccess = (profile) => {
    setSession(profile);
    localStorage.setItem('cortex_session', JSON.stringify(profile));
  };

  /* ─── Store Spy Simulator ─── */
  const triggerCompetitorSpy = (product) => {
    playSynthSound('click');
    setSpyResult(null);
    setSpyId(product.id);
    setSpyLoading(true);

    setTimeout(() => {
      setSpyLoading(false);
      setSpyResult(product.competitors);
      playSynthSound('success');
    }, 1200);
  };

  /* ─── Sourcing Search Simulator ─── */
  const triggerSourcingSearch = (product) => {
    playSynthSound('click');
    setSourcingResult(null);
    setSourcingId(product.id);
    setSourcingLoading(true);

    setTimeout(() => {
      setSourcingLoading(false);
      setSourcingResult(product.bestSupplier);
      playSynthSound('success');
    }, 1000);
  };

  /* ─── Ad Angle Generator Simulator ─── */
  const triggerAdGenerator = (product) => {
    playSynthSound('click');
    setAdCopyResult(null);
    setAdCopyId(product.id);
    setAdCopyLoading(true);

    setTimeout(() => {
      setAdCopyLoading(false);
      setAdCopyResult(product.adHooks);
      playSynthSound('success');
    }, 850);
  };

  /* ─── Brand Co-founder wizard generator ─── */
  const generateBrandConcept = () => {
    playSynthSound('click');
    setWizardLoading(true);
    setWizardStep(3);

    setTimeout(() => {
      const names = {
        pets: {
          playful: { name: "BarkVibe 🐕", slogan: "Make your dog walks aesthetic & glow!", targeting: "Interests: Dog parents, TikTok pet aesthetic, BarkBox. Age: 18-35" },
          premium: { name: "AeroPaw 👑", slogan: "Premium technical gear for the modern canine lifestyle.", targeting: "Interests: Luxury pet supplies, organic dog food, designer collars. Age: 25-50" }
        },
        beauty: {
          playful: { name: "GlowBurst 💖", slogan: "Radiant high-contour beauty in 5 minutes!", targeting: "Interests: Beauty hacks, GRWM TikTok, Sephora cosmetics. Age: 16-30" },
          premium: { name: "Lumina Skin Care 👑", slogan: "Clinical facial conturing right at your desk.", targeting: "Interests: Luxury skincare, anti-aging, dermatologist products. Age: 28-60" }
        }
      };

      const selected = names[nicheInput]?.[vibeInput] || names.pets.playful;

      setWizardLoading(false);
      setWizardResult({
        name: selected.name,
        slogan: selected.slogan,
        targeting: selected.targeting,
        niche: nicheInput.charAt(0).toUpperCase() + nicheInput.slice(1),
        vibe: vibeInput.charAt(0).toUpperCase() + vibeInput.slice(1),
        adScript: `🎬 short-form TikTok Video script:\n[Hook - 0-3s]: "Wait! If you own a ${nicheInput === 'pets' ? 'dog' : 'skincare kit'}, stop scrolling! 😱 Look at this massive gamechanger."\n\n[Body - 3-15s]: Show product in high aesthetic use with smooth transition background. "Everyone on my FYP is obsessed. It contour-styles and syncs directly in seconds."\n\n[CTA - 15-30s]: "Grab 50% off during their launch sale this week only! Link in bio. 🛍️"`
      });
      setWizardStep(4);
      playSynthSound('success');
    }, 2000);
  };

  /* ─── Competitor Shopify Auditor Simulation ─── */
  const runCompetitorAudit = (e) => {
    e.preventDefault();
    if (!competitorUrl) return;
    
    playSynthSound('click');
    setAuditLoading(true);
    setAuditResult(null);

    setTimeout(() => {
      setAuditLoading(false);
      setAuditResult({
        theme: "Shopify Sense (Modified Premium v3.2)",
        speedScore: "88/100 (Highly Optimized)",
        techStack: ["Klaviyo Email marketing", "Loox Product Reviews", "Judge.me", "Cart Abandonment protector", "AliReviews XML Importer"],
        hotSellingScore: "Very High 🔥",
        recommendations: [
          "✓ Ingest sticky Add-to-Cart bottom bar to boost checkout velocity",
          "✓ Re-compress background hero JPEG to lift speed score above 90+",
          "✓ Embed YunExpress live tracking widget inside order status page"
        ]
      });
      playSynthSound('success');
    }, 1800);
  };

  /* ─── Supply-Chain logistics Optimizer calculations ─── */
  const getLogisticsOptions = () => {
    const wKg = packageWeight / 1000;
    
    // YunExpress
    const yunCost = 3.50 + (wKg * 12.00);
    // CNE Express
    const cneCost = 3.10 + (wKg * 13.50);
    // DHL Specials
    const dhlCost = 14.00 + (wKg * 22.00);

    return [
      { name: 'YunExpress Dedicated Line', cost: yunCost.toFixed(2), transit: '5-8 days', rating: '★★★★★', bestFor: 'Best for standard orders' },
      { name: 'CNE Global Express Lite', cost: cneCost.toFixed(2), transit: '6-9 days', rating: '★★★★☆', bestFor: 'Budget friendly alternative' },
      { name: 'DHL Special Air Courier', cost: dhlCost.toFixed(2), transit: '2-4 days', rating: '★★★★★', bestFor: 'High ticket/Express speed' }
    ];
  };

  /* ─── Developer Paid API Key Generator ─── */
  const handleCreateApiKey = () => {
    playSynthSound('click');
    const newKey = `cx_live_${Math.random().toString(36).substring(2, 8)}${Math.random().toString(36).substring(2, 8)}`;
    setDeveloperKeys(prev => [newKey, ...prev]);
    setApiLogs(prev => [
      `[${new Date().toLocaleTimeString()}] Created API Key ${newKey}. Billed: $0.00.`,
      ...prev
    ]);
  };

  const handleTestApiCall = (key) => {
    if (walletBalance <= 0.05) {
      playSynthSound('glitch');
      alert("API Wallet Balance depleted! Purchase API credits in your billing console.");
      return;
    }
    
    playSynthSound('success');
    setWalletBalance(prev => prev - 0.05);
    setApiLogs(prev => [
      `[${new Date().toLocaleTimeString()}] Fetch trends geo US using key ${key.substring(0, 14)}... HTTP 200 OK. Cost: -$0.05.`,
      ...prev
    ]);
  };

  /* ─── Advanced Margin calculations ─── */
  const totalRevenue = unitsSold * retailPriceInput * 30;
  const totalProductCost = unitsSold * productCostInput * 30;
  const estimatedOrders = unitsSold * 30;
  
  // ROAS & Conversion metrics
  const cpaCost = adSpendInput / (visitorsInput * (convRateInput / 100)); // Cost per Acquisition
  const totalAdCost = adSpendInput * 30;
  const netMonthlyProfit = totalRevenue - totalProductCost - totalAdCost;
  const computedROAS = (totalRevenue / (totalAdCost || 1)).toFixed(2);

  const getBusinessStatusBadge = () => {
    if (netMonthlyProfit <= 0) return { label: '⚠️ Breakeven Danger', sub: 'Ad spend or Sourcing costs are draining margins. Lower CAC immediately!', color: C.rose };
    if (netMonthlyProfit > 0 && netMonthlyProfit < 2000) return { label: '🌱 Profitable Starter', sub: 'Strong proof of concept. Refine ad targeting to scale.', color: C.purple };
    if (netMonthlyProfit >= 2000 && netMonthlyProfit < 8000) return { label: '🚀 Scaling brand', sub: 'Healthy positive cash flows. Ready for private custom branding.', color: C.emerald };
    return { label: '👑 Automated Empire', sub: 'Fully scaling autonomous dropship margins! Reinvest in fresh categories.', color: C.gold };
  };

  const businessStatus = getBusinessStatusBadge();

  if (!session) {
    return <CortexLoginGate onLogin={handleLoginSuccess} />;
  }

  // Filter dynamic products by selected category
  const filteredProducts = dynamicProducts.filter(p => {
    return activeCategory === 'all' || p.category === activeCategory;
  });

  // Prepare Ticker Tape items based on Google Trends breakout products
  const tickerItems = dynamicProducts.map(p => ({
    emoji: p.emoji,
    keyword: p.trendKeyword,
    growth: p.growth
  }));
  const doubledTickerItems = [...tickerItems, ...tickerItems, ...tickerItems];

  return (
    <div style={{
      minHeight: '100vh',
      background: C.bgGradient,
      fontFamily: "'Outfit', 'Plus Jakarta Sans', system-ui, sans-serif",
      color: C.text,
      display: 'flex',
      overflowX: 'hidden'
    }}>

      {/* 💳 checkout gate modal */}
      <AnimatePresence>
        {checkoutTier && (
          <CortexCheckoutPortal
            selectedTier={checkoutTier}
            onClose={() => setCheckoutTier(null)}
            onPurchaseSuccess={handleUpgradeSuccess}
          />
        )}
      </AnimatePresence>
      
      {/* 🌌 Left Sidebar Navigation (Desktop only) */}
      <aside style={{
        width: 275, flexShrink: 0, borderRight: `1px solid ${C.border}`,
        background: 'rgba(9, 5, 20, 0.75)', padding: '24px', display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between', zIndex: 40, backdropFilter: 'blur(20px)'
      }} className="hidden lg:flex">
        
        <div className="space-y-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: 'linear-gradient(135deg, #8b5cf6, #34d399)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 10px rgba(139, 92, 246, 0.3)'
            }}>
              <Zap size={16} color="#fff" />
            </div>
            <div>
              <span style={{ fontSize: 14, fontWeight: 900, color: C.white }}>CORTEX TREND</span>
              <div style={{ fontSize: 8, color: C.emerald, fontWeight: 700, background: C.emeraldLt, padding: '1px 5px', borderRadius: 4, display: 'inline-block', marginTop: 1 }}>MONETIZED V7</div>
            </div>
          </div>

          {/* User profile card */}
          <div style={{
            background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14,
            padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 10
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'rgba(167, 139, 250, 0.15)', border: `1px solid ${C.border}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <User size={16} color={C.purple} />
            </div>
            <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: C.white }}>{session.username}</div>
              {session.tier === 'free' && <span style={{ fontSize: 8, fontWeight: 800, color: C.textMuted, background: 'rgba(255,255,255,0.06)', padding: '2px 6px', borderRadius: 4, display: 'inline-block', marginTop: 2 }}>FREE DEMO</span>}
              {session.tier === 'pro' && <span style={{ fontSize: 8, fontWeight: 800, color: C.emerald, background: C.emeraldLt, border: `1px solid rgba(52,211,153,0.2)`, padding: '2px 6px', borderRadius: 4, display: 'inline-block', marginTop: 2 }}>PRO PLAN</span>}
              {session.tier === 'enterprise' && <span style={{ fontSize: 8, fontWeight: 800, color: C.gold, background: C.goldLt, border: `1px solid rgba(251,191,36,0.25)`, padding: '2px 6px', borderRadius: 4, display: 'inline-block', marginTop: 2 }}>👑 ENTERPRISE</span>}
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-2">
            {[
              { id: 'products',   label: 'Sourced Real Trends', icon: <ShoppingBag size={15} />, locked: false },
              { id: 'radar',      label: 'Scraper Monitor HUD', icon: <Flame size={15} />, locked: false },
              { id: 'calculator', label: 'Advanced Forecaster', icon: <Sliders size={15} />, locked: session.tier === 'free' },
              { id: 'wizard',     label: 'Video Script Studio', icon: <Megaphone size={15} />, locked: session.tier === 'free' },
              { id: 'auditor',    label: 'Store Auditor', icon: <Search size={15} />, locked: session.tier === 'free' || session.tier === 'pro' },
              { id: 'logistics',  label: 'Supply Chain Shipping', icon: <Truck size={15} />, locked: session.tier === 'free' || session.tier === 'pro' },
              { id: 'sponsors',   label: 'Affiliate Partners Hub', icon: <DollarSign size={15} />, locked: false },
              { id: 'developer',  label: 'Paid Developer API', icon: <Cpu size={15} />, locked: session.tier !== 'enterprise' }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => { playSynthSound('hover'); setActiveView(item.id); }}
                style={{
                  width: '100%', padding: '10px 14px', borderRadius: 10, border: 'none',
                  background: activeView === item.id ? 'rgba(167, 139, 250, 0.1)' : 'transparent',
                  color: activeView === item.id ? C.white : C.textMuted,
                  fontSize: 12, fontWeight: 700, cursor: 'pointer', display: 'flex',
                  alignItems: 'center', justifyContent: 'space-between', transition: 'all 0.2s', textAlign: 'left'
                }}
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span className="truncate max-w-[150px]">{item.label}</span>
                </div>
                {item.locked && <Lock size={11} color={C.gold} />}
              </button>
            ))}
          </nav>
        </div>

        {/* Upgrade / Subscription Panel in Footer */}
        <div className="space-y-4 pt-6 border-t border-[rgba(255,255,255,0.05)]">
          {session.tier !== 'enterprise' ? (
            <div style={{
              background: 'rgba(251, 191, 36, 0.03)', border: `1px solid rgba(251,191,36,0.25)`,
              borderRadius: 14, padding: '12px 14px', textAlign: 'center'
            }}>
              <span style={{ fontSize: 9, color: C.gold, fontWeight: 800, letterSpacing: '0.05em', display: 'block', marginBottom: 4 }}>SaaS Billing Terminal</span>
              <p style={{ fontSize: 10, color: C.textMuted, lineHeight: 1.3, margin: '0 0 10px 0' }}>Unlock store spy, margins calculator, and developer API credits.</p>
              {session.tier === 'free' && (
                <button
                  onClick={() => handleUpgradeTrigger('pro')}
                  style={{
                    width: '100%', padding: '6px 10px', background: C.emerald, color: C.bg, border: 'none',
                    borderRadius: 6, fontSize: 10, fontWeight: 900, cursor: 'pointer'
                  }}
                >
                  Upgrade to Pro ($29)
                </button>
              )}
              {session.tier === 'pro' && (
                <button
                  onClick={() => handleUpgradeTrigger('enterprise')}
                  style={{
                    width: '100%', padding: '6px 10px', background: C.gold, color: C.bg, border: 'none',
                    borderRadius: 6, fontSize: 10, fontWeight: 900, cursor: 'pointer'
                  }}
                >
                  Upgrade to Enterprise ($79)
                </button>
              )}
            </div>
          ) : (
            <div style={{
              background: 'rgba(52, 211, 153, 0.03)', border: `1px solid rgba(52, 211, 153, 0.2)`,
              borderRadius: 14, padding: '12px 14px', textAlign: 'center'
            }}>
              <span style={{ fontSize: 9, color: C.emerald, fontWeight: 800, letterSpacing: '0.05em', display: 'block' }}>👑 VIP Enterprise Suite</span>
              <span style={{ fontSize: 10, color: C.textMuted, display: 'block', marginTop: 2 }}>Unlimited Access Engaged</span>
            </div>
          )}

          <button
            onClick={handleLogout}
            style={{
              width: '100%', padding: '8px 12px', background: 'transparent', border: `1px solid ${C.border}`,
              borderRadius: 10, color: C.textMuted, fontSize: 11, fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s'
            }}
          >
            Disconnect Core
          </button>
        </div>
      </aside>

      {/* 📱 Mobile Slide-Out Drawer Panel Overlay */}
      <AnimatePresence>
        {isMobileDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setIsMobileDrawerOpen(false)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 99999, backdropFilter: 'blur(4px)' }}
            className="lg:hidden"
          >
            <motion.div
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'absolute', top: 0, bottom: 0, left: 0, width: 280,
                background: C.bgGradient, borderRight: `1px solid ${C.border}`,
                padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
              }}
            >
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap size={16} className="text-purple animate-pulse" />
                    <span style={{ fontSize: 13, fontWeight: 900 }}>CORTEX TREND</span>
                  </div>
                  <button onClick={() => setIsMobileDrawerOpen(false)} style={{ border: 'none', background: 'transparent', color: C.white, cursor: 'pointer' }}>
                    <X size={18} />
                  </button>
                </div>

                {/* User profile */}
                <div style={{
                  background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14,
                  padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10
                }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(167, 139, 250, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <User size={14} color={C.purple} />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 800, color: C.white }}>{session.username}</div>
                    {session.tier === 'free' && <span style={{ fontSize: 7, fontWeight: 800, color: C.textMuted }}>FREE DEMO</span>}
                    {session.tier === 'pro' && <span style={{ fontSize: 7, fontWeight: 800, color: C.emerald }}>PRO PLAN</span>}
                    {session.tier === 'enterprise' && <span style={{ fontSize: 7, fontWeight: 800, color: C.gold }}>👑 ENTERPRISE</span>}
                  </div>
                </div>

                {/* Navigation links */}
                <nav className="flex flex-col gap-2">
                  {[
                    { id: 'products',   label: 'Sourced Real Trends', icon: <ShoppingBag size={14} />, locked: false },
                    { id: 'radar',      label: 'Scraper Monitor HUD', icon: <Flame size={14} />, locked: false },
                    { id: 'calculator', label: 'Advanced Forecaster', icon: <Sliders size={14} />, locked: session.tier === 'free' },
                    { id: 'wizard',     label: 'Video Script Studio', icon: <Megaphone size={14} />, locked: session.tier === 'free' },
                    { id: 'auditor',    label: 'Store Auditor', icon: <Search size={14} />, locked: session.tier === 'free' || session.tier === 'pro' },
                    { id: 'logistics',  label: 'Supply Chain Shipping', icon: <Truck size={14} />, locked: session.tier === 'free' || session.tier === 'pro' },
                    { id: 'sponsors',   label: 'Affiliate Partners Hub', icon: <DollarSign size={14} />, locked: false },
                    { id: 'developer',  label: 'Paid Developer API', icon: <Cpu size={14} />, locked: session.tier !== 'enterprise' }
                  ].map(item => (
                    <button
                      key={item.id}
                      onClick={() => { playSynthSound('hover'); setActiveView(item.id); setIsMobileDrawerOpen(false); }}
                      style={{
                        width: '100%', padding: '10px 14px', borderRadius: 10, border: 'none',
                        background: activeView === item.id ? 'rgba(167, 139, 250, 0.1)' : 'transparent',
                        color: activeView === item.id ? C.white : C.textMuted,
                        fontSize: 12, fontWeight: 700, cursor: 'pointer', display: 'flex',
                        alignItems: 'center', justifyContent: 'space-between', transition: 'all 0.2s', textAlign: 'left'
                      }}
                    >
                      <div className="flex items-center gap-3">
                        {item.icon}
                        <span>{item.label}</span>
                      </div>
                      {item.locked && <Lock size={10} color={C.gold} />}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Drawer footer upgrades */}
              <div className="space-y-3 pt-6 border-t border-[rgba(255,255,255,0.05)]">
                {session.tier !== 'enterprise' ? (
                  <div style={{
                    background: 'rgba(251, 191, 36, 0.03)', border: `1px solid rgba(251,191,36,0.25)`,
                    borderRadius: 12, padding: '10px 12px', textAlign: 'center'
                  }}>
                    {session.tier === 'free' ? (
                      <button
                        onClick={() => handleUpgradeTrigger('pro')}
                        style={{ width: '100%', padding: '5px 8px', background: C.emerald, color: C.bg, border: 'none', borderRadius: 6, fontSize: 9, fontWeight: 900, cursor: 'pointer' }}
                      >
                        Upgrade to Pro ($29)
                      </button>
                    ) : (
                      <button
                        onClick={() => handleUpgradeTrigger('enterprise')}
                        style={{ width: '100%', padding: '5px 8px', background: C.gold, color: C.bg, border: 'none', borderRadius: 6, fontSize: 9, fontWeight: 900, cursor: 'pointer' }}
                      >
                        Upgrade to Enterprise ($79)
                      </button>
                    )}
                  </div>
                ) : (
                  <div style={{ background: 'rgba(52, 211, 153, 0.03)', border: `1px solid rgba(52, 211, 153, 0.2)`, borderRadius: 12, padding: '10px', textCenter: 'center' }}>
                    <span style={{ fontSize: 9, color: C.emerald, fontWeight: 800, display: 'block', textAlign: 'center' }}>👑 VIP ENTERPRISE</span>
                  </div>
                )}

                <button
                  onClick={() => { setIsMobileDrawerOpen(false); handleLogout(); }}
                  style={{
                    width: '100%', padding: '8px 12px', background: 'transparent', border: `1px solid ${C.border}`,
                    borderRadius: 10, color: C.textMuted, fontSize: 10, fontWeight: 700, cursor: 'pointer'
                  }}
                >
                  Disconnect Core
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🚀 Main Interface workspace */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, position: 'relative' }}>
        
        {/* ⚡ Real-Time Google Trends Header Ticker Tape */}
        <div style={{
          background: 'rgba(9, 5, 20, 0.95)',
          borderBottom: `1px solid ${C.border}`,
          padding: '8px 0',
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          zIndex: 30,
          backdropFilter: 'blur(10px)'
        }}>
          {/* Ticker side accent badge */}
          <div style={{
            position: 'absolute', left: 0, top: 0, bottom: 0,
            background: 'linear-gradient(90deg, #090514 85%, transparent 100%)',
            paddingLeft: 24, paddingRight: 20, display: 'flex', alignItems: 'center',
            zIndex: 35, fontSize: 9, fontWeight: 900, color: C.purple, letterSpacing: '0.05em',
            fontFamily: 'monospace'
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.emerald, marginRight: 6 }} className="pulse-slow" />
            LIVE BREAKOUT RADAR:
          </div>

          {/* Scrolling tape container */}
          <div style={{
            display: 'flex',
            whiteSpace: 'nowrap',
            paddingLeft: 160 // prevent overlap with badge
          }}>
            <div style={{
              display: 'flex',
              gap: 40,
              animation: 'ticker-scroll 45s linear infinite'
            }} className="ticker-content">
              {doubledTickerItems.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 700 }}>
                  <span>{item.emoji}</span>
                  <span style={{ color: C.white }}>{item.keyword}</span>
                  <span style={{ color: C.emerald }}>{item.growth}</span>
                  <span style={{ color: 'rgba(255,255,255,0.15)', marginLeft: 10 }}>|</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Header HUD with Mobile Burger toggle */}
        <header style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '20px 24px', borderBottom: `1px solid ${C.border}`, background: 'rgba(9, 5, 20, 0.45)', backdropFilter: 'blur(10px)'
        }}>
          <div className="flex items-center gap-3">
            <button
              onClick={() => { playSynthSound('hover'); setIsMobileDrawerOpen(true); }}
              style={{ border: 'none', background: 'transparent', color: C.white, cursor: 'pointer' }}
              className="lg:hidden"
            >
              <Menu size={20} />
            </button>
            <div className="flex flex-col">
              <span style={{ fontSize: 13, color: C.purple, fontWeight: 850, letterSpacing: '0.05em' }}>
                {activeView === 'products' && '📦 REAL TRENDS OPPORTUNITIES'}
                {activeView === 'radar' && '⚡ DECRYPTOR HUD & HEATMAP'}
                {activeView === 'calculator' && '💰 ADVANCED MARGINS FORECASTER'}
                {activeView === 'wizard' && '🎬 AI VIDEO AD SCRIPT STUDIO'}
                {activeView === 'auditor' && '🔎 competitor shopify store auditor'}
                {activeView === 'logistics' && '🚚 logistics supply-chain carrier'}
                {activeView === 'sponsors' && '💵 AFFILIATE PARTNER BANNER COMMISSION'}
                {activeView === 'developer' && '💻 PAID DEVELOPER API ACCESS'}
              </span>
              <span style={{ fontSize: 9, color: C.textMuted, marginTop: 1 }} className="font-mono">
                System: Decrypted Standalone Storefront // Plan: {session.tier.toUpperCase()} TIER
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }} className="no-export">
            <button
              onClick={() => fetchGoogleTrends(activeRegion)}
              disabled={isRefreshing}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '6px 12px', borderRadius: 50, border: `1px solid ${C.border}`,
                background: C.surface, color: C.text, fontSize: 10, fontWeight: 700,
                cursor: 'pointer', transition: 'all 0.3s'
              }}
              className="hover:translate-y-[-1px] transition-transform"
            >
              <RefreshCw size={11} className={isRefreshing ? 'spin' : ''} />
              {isRefreshing ? 'Re-scanning feeds...' : 'Sync Scrapers'}
            </button>
          </div>
        </header>

        {/* 🌌 Workspace container panel (Modular Views) */}
        <div style={{ padding: '24px', flex: 1, overflowY: 'auto' }} className="custom-scrollbar">

          {/* VIEW A: REAL OPPORTUNITIES FROM TRENDS */}
          {activeView === 'products' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              
              {/* Quick Subscription Plan Control Center for easy review */}
              <div style={{
                background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.08), rgba(52, 211, 153, 0.03))',
                border: `1px solid ${C.border}`, borderRadius: 16, padding: '16px 20px',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12
              }}>
                <div>
                  <span style={{ fontSize: 9, color: C.purple, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Commercial SaaS Pricing Center (Checkout Simulator)
                  </span>
                  <div style={{ fontSize: 13, fontWeight: 800, color: C.white, marginTop: 2 }}>
                    Active Plan: <span style={{ color: session.tier === 'free' ? C.textMuted : session.tier === 'pro' ? C.emerald : C.gold }}>
                      {session.tier.toUpperCase()} TIER
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {session.tier !== 'free' && (
                    <button
                      onClick={() => handleUpgrade('free')}
                      style={{ padding: '6px 12px', borderRadius: 8, border: `1px solid ${C.border}`, background: 'transparent', color: C.textMuted, fontSize: 10, fontWeight: 700, cursor: 'pointer' }}
                    >
                      Downgrade to Free
                    </button>
                  )}
                  {session.tier !== 'pro' && (
                    <button
                      onClick={() => handleUpgradeTrigger('pro')}
                      style={{ padding: '6px 12px', borderRadius: 8, border: 'none', background: C.emerald, color: C.bg, fontSize: 10, fontWeight: 850, cursor: 'pointer' }}
                    >
                      Buy Pro Plan ($29/mo)
                    </button>
                  )}
                  {session.tier !== 'enterprise' && (
                    <button
                      onClick={() => handleUpgradeTrigger('enterprise')}
                      style={{ padding: '6px 12px', borderRadius: 8, border: 'none', background: C.gold, color: C.bg, fontSize: 10, fontWeight: 850, cursor: 'pointer' }}
                    >
                      Buy Enterprise Plan ($79/mo)
                    </button>
                  )}
                </div>
              </div>

              {/* Regional selection bar plus Category tab filters */}
              <div className="space-y-4">
                
                {/* 1. Country target filters */}
                <div style={{ borderBottom: `1px solid ${C.border}`, paddingBottom: 12 }}>
                  <span style={{ fontSize: 10, color: C.textMuted, textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.03em', display: 'block', marginBottom: 8 }}>
                    📍 Sourcing Region (Pulls Real Daily Google Trends XML Feed via CORS proxy)
                  </span>
                  <div className="flex gap-2 flex-wrap">
                    {REGIONS.map(reg => {
                      const isLocked = reg.id !== 'US' && session.tier === 'free';
                      return (
                        <button
                          key={reg.id}
                          onClick={() => {
                            if (isLocked) {
                              playSynthSound('glitch');
                              alert("PRO PLAN REQUIRED: Sourcing regions (UK, CA, AU) are locked under Free Plan. Purchase Pro Plan above to unlock!");
                              return;
                            }
                            playSynthSound('click');
                            setActiveRegion(reg.id);
                          }}
                          style={{
                            padding: '6px 12px', borderRadius: 8, fontSize: 11, fontWeight: 700,
                            border: `1px solid ${activeRegion === reg.id ? C.purple : C.border}`,
                            background: activeRegion === reg.id ? 'rgba(167, 139, 250, 0.12)' : C.surface,
                            color: activeRegion === reg.id ? C.white : C.textMuted,
                            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, transition: 'all 0.2s'
                          }}
                        >
                          <span>{reg.flag}</span>
                          <span>{reg.label}</span>
                          {isLocked && <Lock size={9} color={C.gold} />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Niche category tab bar */}
                <div className="flex justify-between items-center flex-wrap gap-3">
                  <div className="flex gap-2 flex-wrap">
                    {[
                      { id: 'all', label: 'All Sourced Niches' },
                      { id: 'pets', label: 'Pet Products' },
                      { id: 'beauty', label: 'Beauty & Contour' },
                      { id: 'home', label: 'Home Aesthetics' },
                      { id: 'health', label: 'Fitness & Hydration' }
                    ].map(n => (
                      <button
                        key={n.id}
                        onClick={() => { playSynthSound('hover'); setActiveCategory(n.id); }}
                        style={{
                          padding: '5px 10px', borderRadius: 8, fontSize: 11, fontWeight: 700,
                          border: `1px solid ${activeCategory === n.id ? C.purple : C.border}`,
                          background: activeCategory === n.id ? 'rgba(167, 139, 250, 0.08)' : 'transparent',
                          color: activeCategory === n.id ? C.white : C.textMuted,
                          cursor: 'pointer', transition: 'all 0.2s'
                        }}
                      >
                        {n.label}
                      </button>
                    ))}
                  </div>
                  <span style={{ fontSize: 10, color: C.emerald, fontWeight: 800, fontFamily: 'monospace' }}>
                    {filteredProducts.length} Live Opportunities Decoded
                  </span>
                </div>

              </div>

              {/* Product Opportunities Cards Grid */}
              <div className="grid gap-6" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
                {filteredProducts.map((p, index) => {
                  return (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.04 }}
                      style={{
                        background: C.card, border: `1px solid ${C.border}`,
                        borderRadius: 20, padding: 20, display: 'flex', flexDirection: 'column',
                        justifyContent: 'space-between', position: 'relative', overflow: 'hidden'
                      }}
                      className="hover:border-purple/30 transition-colors"
                    >
                      <div>
                        {/* Header Details */}
                        <div className="flex justify-between items-start mb-3">
                          <span style={{ fontSize: 24 }}>{p.emoji}</span>
                          <div className="text-right">
                            <span style={{
                              fontSize: 9, color: C.rose, fontWeight: 900,
                              background: 'rgba(248, 113, 113, 0.06)', border: `1px solid rgba(248, 113, 113, 0.2)`,
                              padding: '2px 6px', borderRadius: 4
                            }}>
                              🔥 HEAT: {p.heatScore}%
                            </span>
                            <div style={{ fontSize: 14, fontWeight: 800, color: C.white, marginTop: 4 }}>{p.growth}</div>
                            <span style={{ fontSize: 8, color: C.textMuted }}>Breakout Velocity</span>
                          </div>
                        </div>

                        {/* Title & Info */}
                        <h3 style={{ fontSize: 14, fontWeight: 850, color: C.white, margin: '0 0 2px 0', lineHeight: 1.3 }}>{p.productName}</h3>
                        
                        {/* Region & Saturation Badges */}
                        <div className="flex gap-2 flex-wrap mt-2 mb-3">
                          <span style={{ fontSize: 9, color: C.purple, fontWeight: 700, background: 'rgba(167,139,250,0.06)', padding: '1px 6px', border: `1px solid rgba(167,139,250,0.15)`, borderRadius: 4 }} className="font-mono">
                            Trend: {p.trendKeyword}
                          </span>
                          <span style={{
                            fontSize: 9, fontWeight: 700, padding: '1px 6px', borderRadius: 4, border: '1px solid',
                            borderColor: p.saturation === 'Low' ? 'rgba(52,211,153,0.3)' : 'rgba(251,191,36,0.3)',
                            background: p.saturation === 'Low' ? C.emeraldLt : C.goldLt,
                            color: p.saturation === 'Low' ? C.emerald : C.gold
                          }}>
                            Saturation: {p.saturation}
                          </span>
                        </div>

                        <p style={{ fontSize: 11, color: C.textMuted, lineHeight: 1.5, margin: '0 0 12px 0' }}>{p.description}</p>

                        {/* Financial Matrix */}
                        <div style={{
                          background: 'rgba(0,0,0,0.25)', border: `1px solid ${C.border}`,
                          borderRadius: 12, padding: '10px 12px', marginBottom: 14,
                          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, textAlign: 'center'
                        }}>
                          <div>
                            <div style={{ fontSize: 9, color: C.textMuted }}>Supplier Cost</div>
                            <div style={{ fontSize: 12, fontWeight: 800, color: C.white }}>${p.sourcingCost.toFixed(2)}</div>
                          </div>
                          <div>
                            <div style={{ fontSize: 9, color: C.textMuted }}>Suggested Retail</div>
                            <div style={{ fontSize: 12, fontWeight: 800, color: C.emerald }}>${p.retailPrice.toFixed(2)}</div>
                          </div>
                          <div>
                            <div style={{ fontSize: 9, color: C.textMuted }}>Markup Margin</div>
                            <div style={{ fontSize: 12, fontWeight: 800, color: C.gold }}>{p.marginPercent}%</div>
                          </div>
                        </div>
                      </div>

                      {/* Diagnostic Spy/Sourcing Controls */}
                      <div className="space-y-2">
                        <div className="flex gap-2">
                          <button
                            onClick={() => triggerSourcingSearch(p)}
                            style={{
                              flex: 1, padding: '7px 8px', borderRadius: 8, fontSize: 10, fontWeight: 700,
                              border: `1px solid ${C.border}`, background: 'rgba(255,255,255,0.03)',
                              color: C.white, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3
                            }}
                          >
                            <Search size={11} /> Suppliers
                          </button>

                          <button
                            onClick={() => triggerAdGenerator(p)}
                            style={{
                              flex: 1, padding: '7px 8px', borderRadius: 8, fontSize: 10, fontWeight: 700,
                              border: `1px solid ${C.border}`, background: 'rgba(255,255,255,0.03)',
                              color: C.white, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3
                            }}
                          >
                            <Megaphone size={11} /> Ad Copy
                          </button>
                        </div>

                        {/* Competitor Store Spy trigger (Free Locked) */}
                        <button
                          onClick={() => {
                            if (session.tier === 'free') {
                              playSynthSound('glitch');
                              alert("PRO FEATURE LOCKED: Store Spy tool is restricted under Free Plan. Purchase Pro Plan above to unlock!");
                              return;
                            }
                            triggerCompetitorSpy(p);
                          }}
                          style={{
                            width: '100%', padding: '8px 10px', borderRadius: 8, fontSize: 10, fontWeight: 800,
                            border: `1px solid ${session.tier === 'free' ? C.border : 'rgba(52,211,153,0.3)'}`,
                            background: session.tier === 'free' ? 'rgba(0,0,0,0.1)' : 'rgba(52,211,153,0.04)',
                            color: session.tier === 'free' ? C.textMuted : C.emerald, cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4
                          }}
                        >
                          <Zap size={11} /> {session.tier === 'free' ? '🔒 Spy Competitors (Pro)' : '⚡ Spy Competitor Stores'}
                        </button>

                        {/* Suppliers simulation */}
                        <AnimatePresence>
                          {sourcingId === p.id && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                              style={{ background: 'rgba(52, 211, 153, 0.04)', border: `1px solid rgba(52, 211, 153, 0.15)`, borderRadius: 10, padding: 10, overflow: 'hidden', fontSize: 10 }}
                            >
                              {sourcingLoading ? (
                                <div className="flex items-center gap-2 text-emerald">
                                  <RefreshCw size={11} className="spin" /> Syncing AliExpress Logistics...
                                </div>
                              ) : sourcingResult ? (
                                <div>
                                  <div style={{ color: C.emerald, fontWeight: 800, marginBottom: 2 }}>✓ BEST SUPPLIER DISCOVERED</div>
                                  <div style={{ color: C.white, fontWeight: 700 }}>{sourcingResult.name}</div>
                                  <div className="flex justify-between text-white/50 mt-1">
                                    <span>Rating: {sourcingResult.rating}</span>
                                    <span>Transit: {sourcingResult.shipping}</span>
                                  </div>
                                  
                                  {/* Monetized Affiliate sourcing button wrapper */}
                                  <button
                                    onClick={() => {
                                      playSynthSound('success');
                                      alert(`Redirecting via Affiliate Portal Link:\n${sourcingResult.affiliateLink}\n\nSite Owner earns up to 8% commission on your sourcing volumes!`);
                                    }}
                                    style={{
                                      width: '100%', marginTop: 8, padding: '6px 8px', borderRadius: 6, border: 'none',
                                      background: 'linear-gradient(135deg, #fbbf24, #34d399)', color: C.bg, fontSize: 9, fontWeight: 900,
                                      cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3
                                    }}
                                  >
                                    <DollarSign size={10} /> Buy wholesale (Affiliate Link)
                                  </button>
                                </div>
                              ) : null}
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Ad copies simulation */}
                        <AnimatePresence>
                          {adCopyId === p.id && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                              style={{ background: 'rgba(167, 139, 250, 0.04)', border: `1px solid rgba(167, 139, 250, 0.15)`, borderRadius: 10, padding: 10, overflow: 'hidden', fontSize: 10 }}
                            >
                              {adCopyLoading ? (
                                <div className="flex items-center gap-2 text-purple">
                                  <RefreshCw size={11} className="spin" /> Generating hooks...
                                </div>
                              ) : adCopyResult ? (
                                <div className="space-y-2">
                                  <div style={{ color: C.purple, fontWeight: 800 }}>★ CONVERTING TEXT COPYS</div>
                                  {adCopyResult.map((hook, idx) => (
                                    <div key={idx} style={{ background: 'rgba(255,255,255,0.03)', padding: 6, borderRadius: 6, borderLeft: `2px solid ${C.purple}` }}>{hook}</div>
                                  ))}
                                </div>
                              ) : null}
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Competitor Shopify Spy simulation (PRO ONLY) */}
                        <AnimatePresence>
                          {spyId === p.id && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                              style={{ background: 'rgba(52, 211, 153, 0.05)', border: `1px solid rgba(52, 211, 153, 0.25)`, borderRadius: 10, padding: 12, overflow: 'hidden', fontSize: 10 }}
                            >
                              {spyLoading ? (
                                <div className="flex items-center gap-2 text-emerald">
                                  <RefreshCw size={11} className="spin" /> Scraping Shopify API metrics...
                                </div>
                              ) : spyResult ? (
                                <div className="space-y-2">
                                  <div style={{ color: C.emerald, fontWeight: 800 }}>✓ ACTIVE COMPETITORS DISCOVERED</div>
                                  {spyResult.map((comp, idx) => (
                                    <div key={idx} className="flex justify-between items-center bg-black/30 p-2 rounded border border-[rgba(255,255,255,0.03)]">
                                      <div>
                                        <div style={{ color: C.white, fontWeight: 700 }}>{comp.store}</div>
                                        <span style={{ fontSize: 8, color: C.textMuted }}>Running: {comp.ads} ads</span>
                                      </div>
                                      <span style={{ color: C.gold, fontWeight: 800 }}>{comp.revenue}</span>
                                    </div>
                                  ))}
                                </div>
                              ) : null}
                            </motion.div>
                          )}
                        </AnimatePresence>

                      </div>

                    </motion.div>
                  );
                })}
              </div>

            </motion.div>
          )}

          {/* VIEW B: SCRAPER RADAR MONITOR & HEATMAP */}
          {activeView === 'radar' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* XML logs terminal */}
                <div style={{
                  background: 'rgba(9, 5, 20, 0.8)', border: `1px solid ${C.border}`, borderRadius: 20,
                  padding: '24px', backdropFilter: 'blur(16px)', fontFamily: 'monospace'
                }}>
                  <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.06)] pb-3 mb-4">
                    <div className="flex items-center gap-2">
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: C.emerald, boxShadow: `0 0 10px ${C.emerald}`, display: 'inline-block' }} />
                      <span style={{ fontSize: 11, fontWeight: 800, color: C.white }}>XML DECRYPTOR LOG UPLINK</span>
                    </div>
                    <span style={{ fontSize: 9, color: C.emerald, fontWeight: 700 }}>Scrapers Active</span>
                  </div>

                  <div className="space-y-3 max-h-[300px] overflow-y-auto custom-scrollbar text-xs">
                    {rawXmlLogs.length === 0 ? (
                      <div className="text-white/40 italic">Waiting for operator geo synchronization toggle...</div>
                    ) : (
                      rawXmlLogs.map((log, index) => (
                        <div key={index} className="flex gap-2 items-start">
                          <span className="text-purple">▶</span>
                          <span style={{ color: index === 0 ? C.emerald : C.textMuted }}>{log}</span>
                        </div>
                      ))
                    )}
                    {radarLogs.map((log, index) => (
                      <div key={log + index} className="flex gap-2 items-start">
                        <span className="text-purple/50">▶</span>
                        <span className="text-white/40">{log}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Heatmap geolocation selector */}
                <div style={{
                  background: C.surface, border: `1px solid ${C.border}`, borderRadius: 20,
                  padding: '24px', backdropFilter: 'blur(16px)'
                }}>
                  <div className="flex items-center gap-2 border-b border-[rgba(255,255,255,0.06)] pb-3 mb-4">
                    <Map size={16} className="text-purple" />
                    <span style={{ fontSize: 12, fontWeight: 800, color: C.white }}>GEOGRAPHIC INTEREST SCORING</span>
                  </div>
                  
                  <span style={{ fontSize: 10, color: C.textMuted, display: 'block', marginBottom: 12 }}>
                    Assists dropshippers in configuring paid geolocations for target region.
                  </span>

                  <div className="space-y-4">
                    {dynamicProducts.slice(0, 3).map((prod, idx) => (
                      <div key={idx} style={{ background: 'rgba(0,0,0,0.15)', padding: 12, borderRadius: 12, border: `1px solid ${C.border}` }}>
                        <div className="flex justify-between items-center mb-2">
                          <span style={{ fontSize: 11, fontWeight: 800, color: C.white }}>{prod.trendKeyword}</span>
                          <span style={{ fontSize: 9, color: C.emerald, fontWeight: 700 }}>Breakout Priority</span>
                        </div>
                        <div className="space-y-2">
                          {prod.subRegions.map((reg, rIdx) => (
                            <div key={rIdx}>
                              <div className="flex justify-between text-[10px] text-white/50 mb-1">
                                <span>{reg.name}</span>
                                <span>{reg.val}% interest</span>
                              </div>
                              <div style={{ width: '100%', height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 99 }}>
                                <div style={{ width: `${reg.val}%`, height: '100%', background: rIdx === 0 ? C.purple : rIdx === 1 ? C.emerald : C.gold, borderRadius: 99 }} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Informative Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: "Active RSS Sources", val: "124 Google Daily Feeds", color: C.purple },
                  { label: "Daily search Indices", val: "4.8M Data Points", color: C.emerald },
                  { label: "CORS Proxy latency", val: "120ms - Cloudflare Wrapper", color: C.gold }
                ].map(stat => (
                  <div key={stat.label} style={{ background: C.surface, border: `1px solid ${C.border}`, padding: '16px 20px', borderRadius: 16 }}>
                    <div style={{ fontSize: 10, color: C.textMuted, textTransform: 'uppercase' }}>{stat.label}</div>
                    <div style={{ fontSize: 15, fontWeight: 800, color: stat.color, marginTop: 4 }}>{stat.val}</div>
                  </div>
                ))}
              </div>

            </motion.div>
          )}

          {/* VIEW C: ADVANCED CAC & ROAS FORECASTER */}
          {activeView === 'calculator' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              {session.tier === 'free' ? (
                <div style={{
                  background: C.surface, border: `1px solid ${C.border}`, borderRadius: 24,
                  padding: '48px 32px', textAlign: 'center', maxWidth: 500, margin: '40px auto'
                }}>
                  <div style={{
                    width: 56, height: 56, borderRadius: '50%', background: 'rgba(251,191,36,0.06)',
                    border: `1px solid rgba(251,191,36,0.25)`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 18px auto'
                  }}>
                    <Lock size={24} color={C.gold} />
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 800, color: C.white, margin: '0 0 6px 0' }}>Pro Feature Locked</h3>
                  <p style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.5, margin: '0 0 24px 0' }}>
                    The Advanced CAC, ROAS & Margins Forecaster requires Pro Plan access. Purchase Pro upgrade inside Stripe checkout!
                  </p>
                  <button
                    onClick={() => handleUpgradeTrigger('pro')}
                    style={{
                      padding: '10px 20px', background: C.emerald, color: C.bg, border: 'none',
                      borderRadius: 8, fontSize: 11, fontWeight: 900, cursor: 'pointer'
                    }}
                  >
                    Upgrade to Pro ($29/mo)
                  </button>
                </div>
              ) : (
                <div style={{
                  background: C.surface, border: `1px solid ${C.border}`, borderRadius: 24,
                  padding: '28px 30px', maxWidth: 740, margin: '0 auto', backdropFilter: 'blur(16px)'
                }}>
                  <div className="flex items-center gap-2 mb-6">
                    <Sliders size={18} color={C.emerald} />
                    <span style={{ fontSize: 12, color: C.emerald, fontWeight: 800, letterSpacing: '0.05em' }}>PASSIVE INCOME FORECASTER</span>
                  </div>
                  
                  <h2 style={{ fontSize: 20, fontWeight: 900, color: C.white, margin: 0 }}>💰 E-Com Sourcing, CAC & ROAS Calculator</h2>
                  <p style={{ fontSize: 12, color: C.textMuted, margin: '2px 0 24px 0' }}>Simulate orders, acquisition costs, average order value, and ad spends in real-time.</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* Left Inputs column */}
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between fontSize-13 mb-1 text-xs text-white/80">
                          <span>Units Sold / Day</span>
                          <span style={{ color: C.purple, fontWeight: 800 }}>{unitsSold} orders</span>
                        </div>
                        <input
                          type="range" min="5" max="150" value={unitsSold}
                          onChange={(e) => { playSynthSound('hover'); setUnitsSold(parseInt(e.target.value)); }}
                          className="w-full" style={{ accentColor: C.purple }}
                        />
                      </div>

                      <div>
                        <div className="flex justify-between fontSize-13 mb-1 text-xs text-white/80">
                          <span>Suggested Retail Price ($)</span>
                          <span style={{ color: C.emerald, fontWeight: 800 }}>${retailPriceInput}</span>
                        </div>
                        <input
                          type="range" min="10" max="150" step="5" value={retailPriceInput}
                          onChange={(e) => { playSynthSound('hover'); setRetailPriceInput(parseFloat(e.target.value)); }}
                          className="w-full" style={{ accentColor: C.emerald }}
                        />
                      </div>

                      <div>
                        <div className="flex justify-between fontSize-13 mb-1 text-xs text-white/80">
                          <span>Supplier Sourcing Cost ($)</span>
                          <span style={{ color: C.gold, fontWeight: 800 }}>${productCostInput}</span>
                        </div>
                        <input
                          type="range" min="2" max="50" step="0.5" value={productCostInput}
                          onChange={(e) => { playSynthSound('hover'); setProductCostInput(parseFloat(e.target.value)); }}
                          className="w-full" style={{ accentColor: C.gold }}
                        />
                      </div>
                    </div>

                    {/* Right Inputs Column */}
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between fontSize-13 mb-1 text-xs text-white/80">
                          <span>Daily Ad Spend ($)</span>
                          <span style={{ color: C.purple, fontWeight: 800 }}>${adSpendInput}</span>
                        </div>
                        <input
                          type="range" min="50" max="1200" step="25" value={adSpendInput}
                          onChange={(e) => { playSynthSound('hover'); setAdSpendInput(parseInt(e.target.value)); }}
                          className="w-full" style={{ accentColor: C.purple }}
                        />
                      </div>

                      <div>
                        <div className="flex justify-between fontSize-13 mb-1 text-xs text-white/80">
                          <span>Store Traffic (Daily Visitors)</span>
                          <span style={{ color: C.emerald, fontWeight: 800 }}>{visitorsInput.toLocaleString()}</span>
                        </div>
                        <input
                          type="range" min="1000" max="25000" step="500" value={visitorsInput}
                          onChange={(e) => { playSynthSound('hover'); setVisitorsInput(parseInt(e.target.value)); }}
                          className="w-full" style={{ accentColor: C.emerald }}
                        />
                      </div>

                      <div>
                        <div className="flex justify-between fontSize-13 mb-1 text-xs text-white/80">
                          <span>Target Conversion Rate (%)</span>
                          <span style={{ color: C.gold, fontWeight: 800 }}>{convRateInput}%</span>
                        </div>
                        <input
                          type="range" min="0.5" max="8.0" step="0.1" value={convRateInput}
                          onChange={(e) => { playSynthSound('hover'); setConvRateInput(parseFloat(e.target.value)); }}
                          className="w-full" style={{ accentColor: C.gold }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Outputs Panel */}
                  <div style={{
                    background: 'rgba(0,0,0,0.25)', border: `1px solid ${C.border}`,
                    borderRadius: 16, padding: 18, marginBottom: 16
                  }}>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center mb-4">
                      <div>
                        <div style={{ fontSize: 9, color: C.textMuted }}>Monthly Revenue</div>
                        <div style={{ fontSize: 15, fontWeight: 900, color: C.white }}>${totalRevenue.toLocaleString()}</div>
                      </div>
                      <div className="border-l border-[rgba(255,255,255,0.06)]">
                        <div style={{ fontSize: 9, color: C.textMuted }}>Product COGS</div>
                        <div style={{ fontSize: 15, fontWeight: 900, color: C.white }}>${totalProductCost.toLocaleString()}</div>
                      </div>
                      <div className="border-l border-[rgba(255,255,255,0.06)]">
                        <div style={{ fontSize: 9, color: C.textMuted }}>Net CPA (CAC)</div>
                        <div style={{ fontSize: 15, fontWeight: 900, color: C.emerald }}>${cpaCost.toFixed(2)}</div>
                      </div>
                      <div className="border-l border-[rgba(255,255,255,0.06)]">
                        <div style={{ fontSize: 9, color: C.textMuted }}>Resulting ROAS</div>
                        <div style={{ fontSize: 15, fontWeight: 900, color: C.gold }}>{computedROAS}x</div>
                      </div>
                    </div>

                    <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 34, height: 34, borderRadius: 8, background: businessStatus.color + '20',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                      }}>
                        <Briefcase size={16} color={businessStatus.color} />
                      </div>
                      <div>
                        <div style={{ fontSize: 11, fontWeight: 800, color: businessStatus.color }}>
                          {businessStatus.label} (Net Profit: ${netMonthlyProfit.toLocaleString()}/mo)
                        </div>
                        <div style={{ fontSize: 10, color: C.textMuted }}>{businessStatus.sub}</div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      if (session.tier !== 'enterprise') {
                        playSynthSound('glitch');
                        alert("ENTERPRISE FEATURE REQUIRED: Bulk Sourcing Strategy exports are locked under Pro. Buy Enterprise subscription to unlock!");
                        return;
                      }
                      playSynthSound('success');
                      alert(`Sourcing margin blueprint generated for: ${session.username}. PDF download triggered!`);
                    }}
                    style={{
                      width: '100%', padding: '11px', border: 'none', borderRadius: 10,
                      background: session.tier === 'enterprise' ? C.gold : 'rgba(255,255,255,0.03)',
                      color: session.tier === 'enterprise' ? C.bg : C.textMuted, fontSize: 11, fontWeight: 850,
                      cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4
                    }}
                  >
                    <Lock size={12} style={{ display: session.tier === 'enterprise' ? 'none' : 'inline' }} />
                    {session.tier === 'enterprise' ? '★ EXPORT COMPLETE FINANCIAL STRATEGY' : '🔒 Export Financial Strategy (Enterprise Plan)'}
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {/* VIEW D: WIZARD SHORT VIDEO AD SCRIPT GENERATOR */}
          {activeView === 'wizard' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              {session.tier === 'free' ? (
                <div style={{
                  background: C.surface, border: `1px solid ${C.border}`, borderRadius: 24,
                  padding: '48px 32px', textAlign: 'center', maxWidth: 500, margin: '40px auto'
                }}>
                  <div style={{
                    width: 56, height: 56, borderRadius: '50%', background: 'rgba(251,191,36,0.06)',
                    border: `1px solid rgba(251,191,36,0.25)`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 18px auto'
                  }}>
                    <Lock size={24} color={C.gold} />
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 800, color: C.white, margin: '0 0 6px 0' }}>Pro Feature Locked</h3>
                  <p style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.5, margin: '0 0 24px 0' }}>
                    The AI Short-form Video Ad Script Generator requires Pro Plan access. Purchase Pro upgrade inside Stripe checkout!
                  </p>
                  <button
                    onClick={() => handleUpgradeTrigger('pro')}
                    style={{
                      padding: '10px 20px', background: C.emerald, color: C.bg, border: 'none',
                      borderRadius: 8, fontSize: 11, fontWeight: 900, cursor: 'pointer'
                    }}
                  >
                    Upgrade to Pro ($29/mo)
                  </button>
                </div>
              ) : (
                <div style={{
                  background: C.surface, border: `1px solid ${C.border}`, borderRadius: 24,
                  padding: '28px 30px', maxWidth: 640, margin: '0 auto', backdropFilter: 'blur(16px)'
                }}>
                  <div className="flex items-center gap-2 mb-6">
                    <Megaphone size={18} color={C.purple} />
                    <span style={{ fontSize: 12, color: C.purple, fontWeight: 800, letterSpacing: '0.05em' }}>AI AD SCRIPT GENERATOR</span>
                  </div>

                  <h2 style={{ fontSize: 20, fontWeight: 900, color: C.white, margin: 0 }}>🧙 AI Niche & Video Script Creator</h2>
                  <p style={{ fontSize: 12, color: C.textMuted, margin: '2px 0 24px 0' }}>Generate high-converting TikTok/Reels video hooks and scripts keyed to active trends.</p>

                  <div style={{ position: 'relative', minHeight: 200 }}>
                    {wizardStep === 1 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <span style={{ fontSize: 11, color: C.white, fontWeight: 700 }}>Step 1: Choose Your Active Target Niche</span>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
                          {[
                            { id: 'pets', label: 'Pet Gadgets', emoji: '🐕' },
                            { id: 'beauty', label: 'Beauty & Contour', emoji: '💅' }
                          ].map(n => (
                            <button
                              key={n.id} onClick={() => { playSynthSound('click'); setNicheInput(n.id); }}
                              style={{
                                padding: '14px', borderRadius: 12, textAlign: 'left', cursor: 'pointer',
                                background: nicheInput === n.id ? 'rgba(167, 139, 250, 0.12)' : 'rgba(255,255,255,0.03)',
                                border: `1px solid ${nicheInput === n.id ? C.purple : C.border}`,
                                color: C.white, fontSize: 12, fontWeight: 700, transition: 'all 0.2s'
                              }}
                            >
                              <span style={{ marginRight: 6 }}>{n.emoji}</span> {n.label}
                            </button>
                          ))}
                        </div>
                        <button
                          onClick={() => setWizardStep(2)}
                          style={{
                            alignSelf: 'flex-end', marginTop: 10, padding: '8px 16px', borderRadius: 8,
                            background: C.purple, border: 'none', color: C.bg, fontSize: 11, fontWeight: 950,
                            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4
                          }}
                        >
                          Next Step <ChevronRight size={14} />
                        </button>
                      </motion.div>
                    )}

                    {wizardStep === 2 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <span style={{ fontSize: 11, color: C.white, fontWeight: 700 }}>Step 2: Choose Brand/Script Vibe</span>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
                          {[
                            { id: 'playful', label: 'Playful & Bold', desc: 'Aesthetic, Gen-Z hook, music-friendly' },
                            { id: 'premium', label: 'Premium & Luxury', desc: 'Minimalist, luxury appeal' }
                          ].map(v => (
                            <button
                              key={v.id} onClick={() => { playSynthSound('click'); setVibeInput(v.id); }}
                              style={{
                                padding: '10px 12px', borderRadius: 12, textAlign: 'left', cursor: 'pointer',
                                background: vibeInput === v.id ? 'rgba(167, 139, 250, 0.12)' : 'rgba(255,255,255,0.03)',
                                border: `1px solid ${vibeInput === v.id ? C.purple : C.border}`,
                                color: C.white, fontSize: 12, fontWeight: 700, transition: 'all 0.2s'
                              }}
                            >
                              <div style={{ fontSize: 11, fontWeight: 800 }}>{v.label}</div>
                              <div style={{ fontSize: 9, color: C.textMuted, marginTop: 2, fontWeight: 400 }}>{v.desc}</div>
                            </button>
                          ))}
                        </div>
                        <div style={{ display: 'flex', justify: 'space-between', marginTop: 10 }}>
                          <button
                            onClick={() => setWizardStep(1)}
                            style={{ padding: '8px 14px', borderRadius: 8, background: 'transparent', border: `1px solid ${C.border}`, color: C.textMuted, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}
                          >
                            Back
                          </button>
                          <button
                            onClick={generateBrandConcept}
                            style={{
                              padding: '8px 16px', borderRadius: 8,
                              background: 'linear-gradient(135deg, #8b5cf6, #34d399)', border: 'none',
                              color: C.white, fontSize: 11, fontWeight: 900,
                              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6
                            }}
                          >
                            <Sparkles size={12} /> Generate Video Script
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {wizardStep === 3 && (
                      <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 200, textAlign: 'center' }}
                      >
                        <div style={{
                          width: 44, height: 44, borderRadius: '50%',
                          border: `3px solid rgba(139,92,246,0.15)`, borderTopColor: C.purple,
                          animation: 'spin 1s linear infinite', marginBottom: 16
                        }} />
                        <span style={{ fontSize: 12, color: C.purple, fontWeight: 800, display: 'block' }}>
                          Cortex Intelligence compiling scripts...
                        </span>
                      </motion.div>
                    )}

                    {wizardStep === 4 && wizardResult && (
                      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="space-y-4">
                        <div style={{
                          background: 'rgba(0, 0, 0, 0.25)', border: `1px solid ${C.border}`,
                          borderRadius: 14, padding: 18
                        }}>
                          <div className="flex justify-between items-start border-b border-[rgba(255,255,255,0.06)] pb-2 mb-3">
                            <div>
                              <h4 style={{ fontSize: 15, fontWeight: 900, color: C.white, margin: 0 }}>{wizardResult.name}</h4>
                              <span style={{ fontSize: 10, color: C.emerald, fontWeight: 700 }}>Slogan: "{wizardResult.slogan}"</span>
                            </div>
                            <span style={{ fontSize: 8, color: C.purple, fontWeight: 800, background: 'rgba(167,139,250,0.08)', padding: '2px 6px', borderRadius: 4 }}>
                              Niche: {wizardResult.niche} / {wizardResult.vibe}
                            </span>
                          </div>

                          <div className="space-y-2 text-xs text-white/80">
                            <div>
                              <span style={{ fontWeight: 800, color: C.gold }}>🎯 PAID AD AUDIENCE TARGETING:</span>
                              <p style={{ margin: '2px 0 0 0', color: C.textMuted }}>{wizardResult.targeting}</p>
                            </div>
                            <div className="mt-3">
                              <span style={{ fontWeight: 800, color: C.emerald }}>🎬 30s SHORT-FORM SCRIPT (TikTok/Reels/Shorts):</span>
                              <pre style={{
                                background: 'rgba(0,0,0,0.3)', padding: 12, borderRadius: 8, border: `1px solid ${C.border}`,
                                overflowX: 'auto', whiteSpace: 'pre-wrap', fontFamily: 'monospace', fontSize: 10, marginTop: 6
                              }}>{wizardResult.adScript}</pre>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => setWizardStep(1)}
                            style={{ flex: 1, padding: '8px 10px', borderRadius: 8, background: 'transparent', border: `1px solid ${C.border}`, color: C.textMuted, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}
                          >
                            Create Brand Concept
                          </button>
                          <button
                            onClick={() => {
                              playSynthSound('success');
                              navigator.clipboard.writeText(`${wizardResult.name}\n${wizardResult.slogan}\n\nTargeting: ${wizardResult.targeting}\n\nScript: ${wizardResult.adScript}`);
                              alert("Video script & brand details copied to clipboard!");
                            }}
                            style={{
                              flex: 1.3, padding: '8px 10px', borderRadius: 8,
                              background: C.emerald, border: 'none', color: C.bg, fontSize: 11, fontWeight: 900,
                              cursor: 'pointer', display: 'flex', alignItems: 'center', justify: 'center', gap: 3
                            }}
                          >
                            <Clipboard size={12} /> COPY SCRIPT & AUDIENCES
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </div>

                </div>
              )}
            </motion.div>
          )}

          {/* VIEW E: SHOPIFY COMPETITOR STORE AUDITOR (ENTERPRISE LOCKED) */}
          {activeView === 'auditor' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              {session.tier !== 'enterprise' ? (
                <div style={{
                  background: C.surface, border: `1px solid ${C.border}`, borderRadius: 24,
                  padding: '48px 32px', textAlign: 'center', maxWidth: 500, margin: '40px auto'
                }}>
                  <div style={{
                    width: 56, height: 56, borderRadius: '50%', background: 'rgba(251,191,36,0.06)',
                    border: `1px solid rgba(251,191,36,0.25)`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 18px auto'
                  }}>
                    <Lock size={24} color={C.gold} />
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 800, color: C.white, margin: '0 0 6px 0' }}>Enterprise Feature Locked</h3>
                  <p style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.5, margin: '0 0 24px 0' }}>
                    The Competitor Shopify Store Auditor requires VIP Enterprise access. Purchase Enterprise subscription in Stripe checkout!
                  </p>
                  <button
                    onClick={() => handleUpgradeTrigger('enterprise')}
                    style={{
                      padding: '10px 20px', background: C.gold, color: C.bg, border: 'none',
                      borderRadius: 8, fontSize: 11, fontWeight: 900, cursor: 'pointer'
                    }}
                  >
                    Upgrade to Enterprise ($79/mo)
                  </button>
                </div>
              ) : (
                <div style={{
                  background: C.surface, border: `1px solid ${C.border}`, borderRadius: 24,
                  padding: '28px 30px', maxWidth: 640, margin: '0 auto', backdropFilter: 'blur(16px)'
                }}>
                  <div className="flex items-center gap-2 mb-6">
                    <Search size={18} color={C.purple} />
                    <span style={{ fontSize: 12, color: C.purple, fontWeight: 800, letterSpacing: '0.05em' }}>COMPETITOR AUDITOR</span>
                  </div>

                  <h2 style={{ fontSize: 20, fontWeight: 900, color: C.white, margin: 0 }}>🔎 Competitor Shopify Store Auditor</h2>
                  <p style={{ fontSize: 12, color: C.textMuted, margin: '2px 0 24px 0' }}>Audit any dropship competitor's Shopify link to detect their theme, speed and tech apps.</p>

                  <form onSubmit={runCompetitorAudit} className="space-y-4 mb-6">
                    <div>
                      <label style={{ fontSize: 9, color: C.textMuted, textTransform: 'uppercase', display: 'block', marginBottom: 5 }}>Competitor Store URL</label>
                      <div className="flex gap-2">
                        <input
                          type="text" value={competitorUrl} onChange={(e) => setCompetitorUrl(e.target.value)}
                          placeholder="https://competitor-trending-store.myshopify.com"
                          style={{
                            flex: 1, padding: '11px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.03)',
                            border: `1px solid ${C.border}`, color: C.white, fontSize: 13, outline: 'none'
                          }}
                          required
                        />
                        <button
                          type="submit" disabled={auditLoading}
                          style={{
                            padding: '11px 20px', borderRadius: 10, border: 'none',
                            background: 'linear-gradient(135deg, #8b5cf6, #34d399)', color: '#fff',
                            fontSize: 12, fontWeight: 800, cursor: 'pointer', display: 'flex', items: 'center', gap: 6
                          }}
                        >
                          {auditLoading ? <RefreshCw size={14} className="spin" /> : 'Audit Store'}
                        </button>
                      </div>
                    </div>
                  </form>

                  {/* Audit results */}
                  <AnimatePresence>
                    {auditResult && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                        style={{ background: 'rgba(0,0,0,0.25)', border: `1px solid ${C.border}`, borderRadius: 16, padding: 18, overflow: 'hidden' }}
                      >
                        <div className="flex justify-between items-center border-b border-[rgba(255,255,255,0.06)] pb-2 mb-3">
                          <span style={{ fontSize: 11, fontWeight: 800, color: C.emerald }}>✓ SHOPPING MERCHANT AUDIT SUCCESSFUL</span>
                          <span style={{ fontSize: 12, fontWeight: 900, color: C.white }}>Speed Score: <span className="text-emerald">{auditResult.speedScore}</span></span>
                        </div>

                        <div className="space-y-3 text-xs text-white/80">
                          <div>
                            <span style={{ color: C.textMuted, fontSize: 9 }}>Detected Store Theme:</span>
                            <div style={{ color: C.white, fontWeight: 700, fontSize: 12, marginTop: 1 }}>{auditResult.theme}</div>
                          </div>

                          <div>
                            <span style={{ color: C.textMuted, fontSize: 9 }}>Active App tech Stack:</span>
                            <div className="flex gap-2 flex-wrap mt-1">
                              {auditResult.techStack.map((app, idx) => (
                                <span key={idx} style={{ background: 'rgba(167,139,250,0.08)', border: `1px solid ${C.border}`, padding: '2px 8px', borderRadius: 4, fontSize: 10 }}>{app}</span>
                              ))}
                            </div>
                          </div>

                          <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 10 }} className="space-y-1">
                            <span style={{ color: C.gold, fontWeight: 800, fontSize: 10 }}>🛠️ GROWTH RECOMMENDATIONS FOR NEW OWNERS:</span>
                            {auditResult.recommendations.map((rec, idx) => (
                              <div key={idx} style={{ color: C.textMuted, fontSize: 11 }}>{rec}</div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          )}

          {/* VIEW F: SUPPLY-CHAIN SHIPPING & CARRIER CALCULATOR (ENTERPRISE LOCKED) */}
          {activeView === 'logistics' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              {session.tier !== 'enterprise' ? (
                <div style={{
                  background: C.surface, border: `1px solid ${C.border}`, borderRadius: 24,
                  padding: '48px 32px', textAlign: 'center', maxWidth: 500, margin: '40px auto'
                }}>
                  <div style={{
                    width: 56, height: 56, borderRadius: '50%', background: 'rgba(251,191,36,0.06)',
                    border: `1px solid rgba(251,191,36,0.25)`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 18px auto'
                  }}>
                    <Lock size={24} color={C.gold} />
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 800, color: C.white, margin: '0 0 6px 0' }}>Enterprise Feature Locked</h3>
                  <p style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.5, margin: '0 0 24px 0' }}>
                    The Supply-Chain Logistics & Shipping Line Optimizer requires VIP Enterprise access. Purchase Enterprise subscription in Stripe checkout!
                  </p>
                  <button
                    onClick={() => handleUpgradeTrigger('enterprise')}
                    style={{
                      padding: '10px 20px', background: C.gold, color: C.bg, border: 'none',
                      borderRadius: 8, fontSize: 11, fontWeight: 900, cursor: 'pointer'
                    }}
                  >
                    Upgrade to Enterprise ($79/mo)
                  </button>
                </div>
              ) : (
                <div style={{
                  background: C.surface, border: `1px solid ${C.border}`, borderRadius: 24,
                  padding: '28px 30px', maxWidth: 640, margin: '0 auto', backdropFilter: 'blur(16px)'
                }}>
                  <div className="flex items-center gap-2 mb-6">
                    <Truck size={18} color={C.emerald} />
                    <span style={{ fontSize: 12, color: C.emerald, fontWeight: 800, letterSpacing: '0.05em' }}>SUPPLY CHAIN SHIPPING</span>
                  </div>

                  <h2 style={{ fontSize: 20, fontWeight: 900, color: C.white, margin: 0 }}>🚚 Supply-Chain Shipping & Logistics Optimizer</h2>
                  <p style={{ fontSize: 12, color: C.textMuted, margin: '2px 0 24px 0' }}>Input package weight and destination to calculate air transit times and supplier shipping costs.</p>

                  <div className="space-y-4 mb-6">
                    <div>
                      <div className="flex justify-between text-xs text-white/80 mb-2">
                        <span>Package Gross Weight (grams)</span>
                        <span style={{ color: C.purple, fontWeight: 800 }}>{packageWeight}g</span>
                      </div>
                      <input
                        type="range" min="50" max="2500" step="50" value={packageWeight}
                        onChange={(e) => { playSynthSound('hover'); setPackageWeight(parseInt(e.target.value)); }}
                        className="w-full" style={{ accentColor: C.purple }}
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: 9, color: C.textMuted, textTransform: 'uppercase', display: 'block', marginBottom: 5 }}>Destination Geographic Region</label>
                      <select
                        value={shippingDestination} onChange={(e) => { playSynthSound('click'); setShippingDestination(e.target.value); }}
                        style={{
                          width: '100%', padding: '11px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.03)',
                          border: `1px solid ${C.border}`, color: C.white, fontSize: 13, outline: 'none'
                        }}
                      >
                        <option value="US">🇺🇸 United States (Oceania Dedicated Air)</option>
                        <option value="GB">🇬🇧 United Kingdom (Europe Royal Express)</option>
                        <option value="CA">🇨🇦 Canada (North-American Border line)</option>
                        <option value="AU">🇦🇺 Australia (Pacific Fast Packet)</option>
                        <option value="IN">🇮🇳 India (South Asia Express Packet)</option>
                        <option value="BR">🇧🇷 Brazil (South American Express)</option>
                        <option value="ID">🇮🇩 Indonesia (Southeast Asian Direct)</option>
                        <option value="DE">🇩🇪 Germany (Central European Line)</option>
                        <option value="JP">🇯🇵 Japan (East Asia Express Router)</option>
                      </select>
                    </div>
                  </div>

                  {/* Shipping results grid */}
                  <div className="space-y-3">
                    <span style={{ fontSize: 10, color: C.gold, fontWeight: 800 }}>✓ SUGGESTED dropshipping SHIPPING CARRIERS:</span>
                    {getLogisticsOptions().map((opt, idx) => (
                      <div key={idx} style={{
                        background: 'rgba(0,0,0,0.25)', border: `1px solid ${C.border}`,
                        borderRadius: 14, padding: '14px 16px', display: 'flex', justify: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10
                      }}>
                        <div>
                          <div style={{ color: C.white, fontWeight: 800, fontSize: 12 }}>{opt.name}</div>
                          <span style={{ fontSize: 9, color: C.textMuted }}>{opt.bestFor} // Rating: <span className="text-gold">{opt.rating}</span></span>
                        </div>
                        <div className="text-right">
                          <div style={{ color: C.emerald, fontWeight: 900, fontSize: 13 }}>${opt.cost} USD</div>
                          <span style={{ fontSize: 9, color: C.white/70 }}>Transit: {opt.transit}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              )}
            </motion.div>
          )}

          {/* VIEW G: SPONSORS & RECURRING COMMISSION CENTER [Monetization Feature] */}
          {activeView === 'sponsors' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-4xl mx-auto">
              <div style={{
                background: C.surface, border: `1px solid ${C.border}`, borderRadius: 24, padding: '28px 30px'
              }}>
                <div className="flex items-center gap-2 mb-4">
                  <DollarSign size={18} color={C.gold} />
                  <span style={{ fontSize: 12, color: C.gold, fontWeight: 800, letterSpacing: '0.05em' }}>AFFILIATE REVENUE HUB</span>
                </div>
                <h2 style={{ fontSize: 20, fontWeight: 900, color: C.white, margin: 0 }}>🤝 Dropshipping Affiliate Sponsors Partnerships</h2>
                <p style={{ fontSize: 12, color: C.textMuted, margin: '2px 0 20px 0' }}>
                  Generate recurring, passive monthly payouts. Copy these custom partner commission links and display them on your dashboard.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      name: "Shopify $1/mo VIP Trial Offer",
                      desc: "New business owners and dropshippers get Shopify custom storefront setup for only $1 for their first month.",
                      commission: "$150 flat referral payout per active storefront synced.",
                      mockLink: "https://shopify.pxf.io/c/CortexTrendLiveBonus",
                      color: C.emerald
                    },
                    {
                      name: "Zendrop Automated Sourcing VIP",
                      desc: "Automated dropship product fulfillment, custom box branding, and US local shipping integration.",
                      commission: "30% recurring monthly lifetime commission on all Pro memberships.",
                      mockLink: "https://zendrop.sjv.io/CortexSourcingVVIP",
                      color: C.purple
                    },
                    {
                      name: "AutoDS Global Scraper Tool",
                      desc: "Complete dropshipping auto-ordering, tracking updates, and wholesale 1-click importing suite.",
                      commission: "25% recurring monthly affiliate payout on active accounts.",
                      mockLink: "https://autods.sjv.io/CortexScraperRadar",
                      color: C.gold
                    },
                    {
                      name: "PageFly landing Page Builder",
                      desc: "The #1 visual drag-and-drop landing page editor to create conversion-optimized product pages.",
                      commission: "35% lifetime recurring commission on all active builder plan signups.",
                      mockLink: "https://pagefly.sjv.io/CortexLandingBuilder",
                      color: C.rose
                    }
                  ].map((spon, idx) => (
                    <div key={idx} style={{
                      background: 'rgba(0,0,0,0.25)', border: `1px solid ${C.border}`, borderRadius: 16, padding: 18,
                      display: 'flex', flexDirection: 'column', justify: 'space-between'
                    }} className="hover:border-purple/20 transition-all">
                      <div className="space-y-2">
                        <span style={{ fontSize: 13, fontWeight: 900, color: C.white }}>{spon.name}</span>
                        <p style={{ fontSize: 11, color: C.textMuted, lineHeight: 1.4 }}>{spon.desc}</p>
                        <div style={{
                          fontSize: 10, color: spon.color, fontWeight: 800, background: spon.color + '10',
                          padding: '4px 8px', borderRadius: 6, display: 'inline-block'
                        }}>
                          Payout: {spon.commission}
                        </div>
                      </div>

                      <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 12, marginTop: 14 }}>
                        <span style={{ fontSize: 9, color: C.textMuted, display: 'block', marginBottom: 4 }}>Partner Custom Affiliate Link:</span>
                        <div className="flex gap-2 items-center bg-black/40 p-2 rounded border border-[rgba(255,255,255,0.03)] font-mono text-[9px] text-white/80 overflow-hidden text-ellipsis whitespace-nowrap">
                          {spon.mockLink}
                          <button
                            onClick={() => {
                              playSynthSound('success');
                              navigator.clipboard.writeText(spon.mockLink);
                              alert("Affiliate referral link copied!");
                            }}
                            style={{ marginLeft: 'auto', border: 'none', background: 'transparent', color: C.purple, cursor: 'pointer' }}
                          >
                            <Clipboard size={10} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* VIEW H: DEVELOPER PAID API PORTAL & LIMITS [Monetization Feature] */}
          {activeView === 'developer' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-4xl mx-auto">
              <div style={{
                background: C.surface, border: `1px solid ${C.border}`, borderRadius: 24, padding: '28px 30px'
              }}>
                <div className="flex items-center gap-2 mb-4">
                  <Cpu size={18} color={C.emerald} />
                  <span style={{ fontSize: 12, color: C.emerald, fontWeight: 800, letterSpacing: '0.05em' }}>DEVELOPER API PAYWALL</span>
                </div>
                <h2 style={{ fontSize: 20, fontWeight: 900, color: C.white, margin: 0 }}>💻 Paid Developer API Keys Console</h2>
                <p style={{ fontSize: 12, color: C.textMuted, margin: '2px 0 20px 0' }}>
                  Monetize your parsed real-time daily Google trends endpoints. Developers purchase keys and are billed $0.05 per 1,000 scraping requests.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div style={{ background: 'rgba(0,0,0,0.2)', border: `1px solid ${C.border}`, padding: 16, borderRadius: 14 }}>
                    <span style={{ fontSize: 9, color: C.textMuted, uppercase: true }}>API Wallet Balance</span>
                    <div style={{ fontSize: 20, fontWeight: 900, color: C.emerald, marginTop: 4 }}>${walletBalance.toFixed(2)}</div>
                    <span style={{ fontSize: 9, color: C.textMuted, display: 'block', marginTop: 2 }}>Estimated 900,000 calls left</span>
                  </div>
                  <div style={{ background: 'rgba(0,0,0,0.2)', border: `1px solid ${C.border}`, padding: 16, borderRadius: 14 }}>
                    <span style={{ fontSize: 9, color: C.textMuted, uppercase: true }}>API Access Price</span>
                    <div style={{ fontSize: 18, fontWeight: 900, color: C.white, marginTop: 4 }}>$0.05 / 1K requests</div>
                    <span style={{ fontSize: 9, color: C.textMuted, display: 'block', marginTop: 2 }}>Flat-rate monthly bandwidth</span>
                  </div>
                  <div style={{ background: 'rgba(0,0,0,0.2)', border: `1px solid ${C.border}`, padding: 16, borderRadius: 14 }}>
                    <span style={{ fontSize: 9, color: C.textMuted, uppercase: true }}>Monthly bandwidth Quota</span>
                    <div style={{ fontSize: 18, fontWeight: 900, color: C.gold, marginTop: 4 }}>1,420 / 10K queries</div>
                    <span style={{ fontSize: 9, color: C.textMuted, display: 'block', marginTop: 2 }}>Resets in 12 days</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span style={{ fontSize: 11, fontWeight: 800, color: C.white }}>Active API Access Credentials</span>
                    <button
                      onClick={handleCreateApiKey}
                      style={{
                        padding: '6px 12px', borderRadius: 8, border: 'none', background: C.purple,
                        color: C.bg, fontSize: 10, fontWeight: 900, cursor: 'pointer'
                      }}
                    >
                      + Create Paid API Key
                    </button>
                  </div>

                  <div className="space-y-2">
                    {developerKeys.length === 0 ? (
                      <div style={{ background: 'rgba(0,0,0,0.15)', border: `1px solid ${C.border}`, padding: 14, borderRadius: 12, textCenter: 'center', fontSize: 11, color: C.textMuted, textAlign: 'center' }}>
                        No developer keys active. Click button above to simulate key creation.
                      </div>
                    ) : (
                      developerKeys.map((key, idx) => (
                        <div key={idx} style={{
                          background: 'rgba(0,0,0,0.25)', border: `1px solid ${C.border}`, borderRadius: 14, padding: '12px 16px',
                          display: 'flex', justify: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10
                        }}>
                          <div className="font-mono text-xs text-white/80">{key}</div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => {
                                playSynthSound('hover');
                                navigator.clipboard.writeText(key);
                                alert("API Key copied!");
                              }}
                              style={{ padding: '4px 8px', borderRadius: 6, border: `1px solid ${C.border}`, background: 'transparent', color: C.textMuted, fontSize: 9, cursor: 'pointer' }}
                            >
                              Copy Key
                            </button>
                            <button
                              onClick={() => handleTestApiCall(key)}
                              style={{ padding: '4px 8px', borderRadius: 6, border: 'none', background: C.emerald, color: C.bg, fontSize: 9, fontWeight: 800, cursor: 'pointer' }}
                            >
                              Test query (-$0.05)
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Dev API Call logs */}
                  <div style={{ background: 'rgba(9, 5, 20, 0.8)', border: `1px solid ${C.border}`, padding: 16, borderRadius: 16, fontFamily: 'monospace', fontSize: 10 }}>
                    <div style={{ color: C.emerald, fontWeight: 800, borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: 6, marginBottom: 8 }}>
                      DEVELOPER METRICS & TRAFFIC ACCESS LOGS
                    </div>
                    <div className="space-y-2 max-h-[140px] overflow-y-auto custom-scrollbar">
                      {apiLogs.map((log, index) => (
                        <div key={index} className="flex gap-2">
                          <span className="text-emerald">✓</span>
                          <span className="text-white/60">{log}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            </motion.div>
          )}

        </div>

      </div>

      <style>{`
        .spin {
          animation: spin 1.2s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .ticker-content {
          display: flex;
          animation: ticker-scroll 45s linear infinite;
        }
        @keyframes ticker-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
      `}</style>
    </div>
  );
}

/**
 * Product images live in public/images. They are resolved against Vite's base
 * URL so the site also works from a sub-folder (npm run build -- --base=/shop/).
 */
const BASE = import.meta.env?.BASE_URL ?? '/';
const img = (file) => `${BASE}images/${file}`;

export const DEMOS = {
  headphones: {
    id: 'headphones',
    slug: '/',
    navLabel: 'ANC Headphones',
    productName: 'AURELE Studio One',
    badgeText: 'Studio One • Batch 04 Open',
    headlinePrefix: 'Sculpted',
    headlineAccent: 'silence,',
    headlineSuffix: 'pure acoustics.',
    description:
      'Precision-milled from aerospace aluminum and Grade-5 titanium, AURELE Studio One pairs 45mm beryllium drivers with adaptive 48 dB noise cancellation.',
    finishes: [
      {
        id: 'obsidian',
        name: 'Obsidian Gold',
        subtitle: 'Anodized Matte Black & Champagne PVD',
        swatch: '#18181b',
        price: 549,
        image: img('headphones-obsidian.webp'),
        badge: 'Flagship',
      },
      {
        id: 'titanium',
        name: 'Raw Titanium',
        subtitle: 'Brushed Grade-5 Titanium & Alabaster',
        swatch: '#d4d4d8',
        price: 599,
        image: img('headphones-titanium.webp'),
        badge: 'Limited',
      },
      {
        id: 'bronze',
        name: 'Warm Bronze',
        subtitle: 'Bead-Blasted Bronze & Espresso Lambskin',
        swatch: '#574233',
        price: 549,
        image: img('headphones-bronze.webp'),
        badge: 'Studio',
      },
    ],
    showcaseTitlePrefix: 'Every millimeter',
    showcaseTitleAccent: 'engineered',
    showcaseTitleSuffix: 'for resonance.',
    sectionCopy: {
      features: { prefix: 'Engineered for', accent: 'studio-grade', suffix: 'silence.' },
      owners: { prefix: 'Heard by', accent: 'working', suffix: 'professionals.' },
      editionsSuffix: 'listening setup.',
      faqIntro: 'Questions from listeners',
    },
    showcaseImage: img('headphones-obsidian.webp'),
    pressLogos: [
      'SONIC QUARTERLY',
      'THE LISTENING ROOM',
      'FORM & FUNCTION',
      'NOCTURNE MAGAZINE',
      'AUDIO ATLAS',
      'MERIDIAN REVIEW',
      'FIDELITY NOTES',
    ],
    specsTitle: 'Studio One',
    specsIntro:
      'Every acoustic tolerance, wireless codec, and mechanical dimension measured in our Zurich anechoic chamber.',
    specs: [
      { label: 'Transducer', value: '45mm Custom Beryllium Dynamic Driver' },
      { label: 'Frequency Response', value: '4 Hz – 48,000 Hz (Wired Lossless)' },
      { label: 'Active Noise Cancellation', value: 'Adaptive 8-Mic Hybrid ANC (-48 dB)' },
      { label: 'Wireless Codecs', value: 'Hi-Res Lossless, AAC, SBC, LE Audio' },
      { label: 'Connectivity', value: 'Bluetooth 5.4 Multipoint, USB-C DAC, 3.5mm' },
      { label: 'Battery Life', value: 'Up to 60 hrs (ANC On) / 78 hrs (ANC Off)' },
      { label: 'Materials', value: 'CNC Aluminum, Grade-5 Titanium, Lambskin' },
      { label: 'Weight', value: '312 g (11.0 oz)' },
    ],
    journalAccent: 'acoustic',
    journalPosts: [
      {
        slug: 'beryllium-acoustics',
        category: 'Acoustic Engineering',
        date: 'Nov 14, 2026',
        readTime: '5 min read',
        title: 'Why Beryllium Still Rules Reference Headphone Drivers',
        excerpt:
          'Exploring stiffness-to-weight ratios, breakup modes, and how we damped our 45mm transducer for effortless transient response.',
        image: img('headphones-titanium.webp'),
      },
      {
        slug: 'cnc-titanium-craft',
        category: 'Industrial Design',
        date: 'Oct 28, 2026',
        readTime: '4 min read',
        title: 'Inside the 5-Axis Milling Process of Studio One',
        excerpt:
          'From a solid billet of aerospace aluminum and Grade-5 titanium to a 312-gram acoustic instrument with zero visible screws.',
        image: img('headphones-bronze.webp'),
      },
      {
        slug: 'silence-as-a-material',
        category: 'Philosophy',
        date: 'Oct 09, 2026',
        readTime: '6 min read',
        title: 'Designing Silence: How 8 Microphones Sculpt Calm',
        excerpt:
          'Why aggressive noise cancellation often fatigues the ear—and how our adaptive phase-matching preserves natural room air.',
        image: img('headphones-obsidian.webp'),
      },
    ],
    hotspots: [
      {
        id: 'driver',
        label: '45mm Beryllium Driver',
        detail:
          'Custom ultra-stiff beryllium diaphragm engineered for zero-distortion sub-bass and crystalline highs up to 48 kHz.',
      },
      {
        id: 'chassis',
        label: 'CNC Aerospace Aluminum',
        detail:
          'Five-axis milled monoblock earcup shell with micro-bead-blasted matte finish and zero visible fasteners.',
      },
      {
        id: 'cushion',
        label: 'Acoustic Lambskin Cushions',
        detail:
          'Magnetically detachable memory-foam pads wrapped in perforated full-grain lambskin for 12-hour studio comfort.',
      },
    ],
    bentoFeatures: [
      {
        eyebrow: 'Acoustic Architecture',
        title: 'Adaptive Hybrid ANC',
        metric: '-48 dB',
        description:
          'Eight studio-grade MEMS microphones sample ambient noise 38,000 times per second to sculpt pure silence.',
        span: 'md:col-span-2',
      },
      {
        eyebrow: 'Endurance',
        title: '60-Hour Battery',
        metric: '60h',
        description:
          'Full week of listening on a single USB-C charge. 10 minutes yields 8 hours of playback.',
        span: 'md:col-span-1',
      },
      {
        eyebrow: 'Spatial Audio',
        title: 'Head-Tracked 3D Stage',
        metric: '360°',
        description:
          'Low-latency IMU sensors anchor the soundstage in physical space as you turn your head.',
        span: 'md:col-span-1',
      },
      {
        eyebrow: 'Lossless Pipeline',
        title: '24-bit / 192 kHz DAC',
        metric: 'USB-C',
        description:
          'Direct digital USB-C audio bypasses wireless compression for bit-perfect studio monitoring.',
        span: 'md:col-span-2',
      },
    ],
    editions: [
      {
        id: 'studio-one',
        name: 'Studio One',
        tagline: 'Pure flagship wireless acoustics',
        price: 549,
        features: [
          'AURELE Studio One Headphones',
          'Braided USB-C to USB-C Lossless Cable',
          '3.5mm Gold-Plated Studio Cable',
          'Magnetic Hard-Shell Travel Case',
          '2-Year Global Hardware Warranty',
        ],
        highlighted: false,
      },
      {
        id: 'studio-one-titanium',
        name: 'Studio One — Titanium Edition',
        tagline: 'Machined Grade-5 Titanium & Desk Dock',
        price: 699,
        badge: 'Most Popular',
        features: [
          'Everything in Studio One',
          'Grade-5 Brushed Titanium Chassis',
          'Solid Anodized Aluminum Desk Stand',
          'Extra Pair of Suede Acoustic Pads',
          '3-Year Concierge Replacement Care',
        ],
        highlighted: true,
      },
      {
        id: 'atelier-bundle',
        name: 'Atelier Collector Set',
        tagline: 'Numbered edition with balanced DAC',
        price: 899,
        features: [
          'Individually Numbered Titanium Unit',
          'AURELE Pocket Balanced Tube DAC',
          'Full-Grain Leather Flight Trunk',
          'Custom Engraved Monogram Plate',
          'Lifetime Priority Acoustic Servicing',
        ],
        highlighted: false,
      },
    ],
    testimonials: [
      {
        quote:
          'The first wireless headphone that genuinely replaces my open-back studio monitors when traveling. Effortless clarity.',
        author: 'Julian Vance',
        role: 'Mastering Engineer, London',
        rating: 5,
      },
      {
        quote:
          'Machined like a mechanical watch. The clamping force and lambskin cushions disappear after five minutes.',
        author: 'Elena Rostova',
        role: 'Industrial Designer, Zurich',
        rating: 5,
      },
      {
        quote:
          'Active noise cancellation without the pressurized cabin feeling. AURELE nailed the acoustic transparency mode.',
        author: 'Marcus Chen',
        role: 'Film Composer, Los Angeles',
        rating: 5,
      },
    ],
    faqs: [
      {
        q: 'Does AURELE Studio One support true lossless audio?',
        a: 'Yes. Connect via the included braided USB-C cable for direct 24-bit/192 kHz digital audio using the built-in reference DAC, or stream wirelessly with our hi-res lossless codec.',
      },
      {
        q: 'Are the ear cushions and battery replaceable?',
        a: 'Every Studio One is built for longevity. The lambskin ear cushions attach magnetically and swap in seconds, and our modular battery service replaces cells without discarding the chassis.',
      },
      {
        q: 'How does the 30-day studio trial work?',
        a: 'Listen to AURELE Studio One in your own environment for 30 days. If it does not transform your listening, return it with prepaid insured shipping for a full refund.',
      },
    ],
  },

  'smart-ring': {
    id: 'smart-ring',
    slug: '/smart-ring',
    navLabel: 'Smart Ring',
    productName: 'AURELE Ring One',
    badgeText: 'Ring One • Gen-2 Titanium',
    headlinePrefix: 'Invisible',
    headlineAccent: 'biometrics,',
    headlineSuffix: 'pure titanium.',
    description:
      'Forged from Grade-5 PVD titanium at just 2.4mm thin, AURELE Ring One tracks HRV, sleep architecture, and readiness 24/7 with zero screens.',
    finishes: [
      {
        id: 'obsidian-ring',
        name: 'Obsidian PVD',
        subtitle: 'DLC Scratch-Proof Black & Gold Rim',
        swatch: '#18181b',
        price: 349,
        image: img('ring-obsidian.webp'),
        badge: 'Flagship',
      },
      {
        id: 'champagne-ring',
        name: 'Brushed Gold',
        subtitle: '18K Champagne PVD Titanium',
        swatch: '#d4af37',
        price: 399,
        image: img('ring-gold.webp'),
        badge: 'Atelier',
      },
      {
        id: 'raw-ring',
        name: 'Raw Titanium',
        subtitle: 'Satin-Blasted Grade-5 Titanium',
        swatch: '#a1a1aa',
        price: 349,
        image: img('ring-titanium.webp'),
        badge: 'Essential',
      },
    ],
    showcaseTitlePrefix: 'Medical-grade',
    showcaseTitleAccent: 'sensors',
    showcaseTitleSuffix: 'in 3.2 grams.',
    sectionCopy: {
      features: { prefix: 'Insight you', accent: 'barely', suffix: 'feel.' },
      owners: { prefix: 'Worn by', accent: 'restless', suffix: 'sleepers.' },
      editionsSuffix: 'daily companion.',
      faqIntro: 'Wellness questions',
    },
    showcaseImage: img('ring-obsidian.webp'),
    pressLogos: [
      'WELLNESS INDEX',
      'RESTFUL METRICS',
      'FORM & FUNCTION',
      'NOCTURNE MAGAZINE',
      'MERIDIAN REVIEW',
      'ATELIER JOURNAL',
      'PULSE WEEKLY',
    ],
    specsTitle: 'Ring One',
    specsIntro:
      'Sensor accuracy, materials, and endurance figures validated across 10,000 hours of clinical-grade sleep and activity testing.',
    specs: [
      { label: 'Sensors', value: 'PPG Heart Rate, SpO₂, Skin Temperature, 3-Axis Accelerometer' },
      { label: 'Shell Material', value: 'Grade-5 Titanium with Ceramic Inner Coating' },
      { label: 'Sizes', value: 'US 6 – 13 (Free Sizing Kit Included)' },
      { label: 'Width / Thickness', value: '7.9 mm / 2.4 mm' },
      { label: 'Water Resistance', value: '100 m (10 ATM)' },
      { label: 'Battery Life', value: 'Up to 8 days per charge' },
      { label: 'Charging', value: 'Wireless Ceramic Dock, Full Charge in 80 min' },
      { label: 'Weight', value: '2.8 – 4.2 g depending on size' },
    ],
    journalAccent: 'wellness',
    journalPosts: [
      {
        slug: 'sleep-science',
        category: 'Health Science',
        date: 'Nov 18, 2026',
        readTime: '6 min read',
        title: 'Reading the Night: How Ring One Scores Your Sleep',
        excerpt:
          'Heart-rate variability, temperature drift, and micro-movement—the three signals behind a sleep score you can actually trust.',
        image: img('ring-gold.webp'),
      },
      {
        slug: 'titanium-at-2mm',
        category: 'Industrial Design',
        date: 'Nov 02, 2026',
        readTime: '4 min read',
        title: 'Fitting a Laboratory Inside 2.4 Millimeters',
        excerpt:
          'How we folded sensors, battery, and antenna into a seamless titanium band you forget you are wearing.',
        image: img('ring-titanium.webp'),
      },
      {
        slug: 'quiet-data',
        category: 'Philosophy',
        date: 'Oct 15, 2026',
        readTime: '5 min read',
        title: 'Quiet Data: Wellness Without the Notifications',
        excerpt:
          'Why Ring One has no screen and no buzzing—and why insight delivered once a morning beats alerts all day.',
        image: img('ring-obsidian.webp'),
      },
    ],
    hotspots: [
      {
        id: 'ppg',
        label: 'Dual-Wavelength PPG Array',
        detail:
          'Infrared and red optical sensors sample arterial pulse waves directly from the palmar digital arteries for clinical-grade HRV.',
      },
      {
        id: 'temp',
        label: 'NTC Skin Thermistor',
        detail:
          'Detects 0.05°C overnight temperature shifts to surface recovery trends, strain, and circadian rhythm alignment.',
      },
      {
        id: 'shell',
        label: 'Aerospace Titanium Shell',
        detail:
          'Diamond-like carbon (DLC) coating rated to 100m water resistance and resistant to barbell knurling and daily wear.',
      },
    ],
    bentoFeatures: [
      {
        eyebrow: 'Sleep & Recovery',
        title: '98.4% Clinical Accuracy',
        metric: '250 Hz',
        description:
          'Continuous arterial pulse wave sampling captures REM, deep sleep, and resting heart rate variability without a bulky wrist strap.',
        span: 'md:col-span-2',
      },
      {
        eyebrow: 'Endurance',
        title: '8-Day Battery',
        metric: '8d',
        description:
          'Wireless inductive dock recharges Ring One from 0 to 100% in just 45 minutes.',
        span: 'md:col-span-1',
      },
      {
        eyebrow: 'Water Resistance',
        title: '100m Submersible',
        metric: '10 ATM',
        description:
          'Built for open-water swimming, cold plunges, and sauna sessions up to 85°C.',
        span: 'md:col-span-1',
      },
      {
        eyebrow: 'Zero Subscription',
        title: 'Lifetime Insights Included',
        metric: '$0/mo',
        description:
          'Your biometric data belongs to you. Full readiness analytics on any modern smartphone, with no monthly paywall.',
        span: 'md:col-span-2',
      },
    ],
    editions: [
      {
        id: 'ring-essential',
        name: 'Ring One — Essential',
        tagline: 'Core titanium biometric instrument',
        price: 349,
        features: [
          'AURELE Ring One (Sizes 6–13)',
          'Complimentary Home Sizing Kit',
          'Machined Aluminum USB-C Charge Puck',
          'Lifetime App Membership ($0/mo)',
          '2-Year Hardware Warranty',
        ],
        highlighted: false,
      },
      {
        id: 'ring-atelier',
        name: 'Ring One — Atelier Gold',
        tagline: '18K Champagne PVD & Travel Vault',
        price: 399,
        badge: 'Most Popular',
        features: [
          'Everything in Essential',
          '18K Champagne PVD Titanium Finish',
          'Portable 30-Day Battery Charge Case',
          'Priority Sizing Kit Express Dispatch',
          '3-Year Accidental Replacement Care',
        ],
        highlighted: true,
      },
      {
        id: 'ring-duo',
        name: 'Atelier Duo Set',
        tagline: 'Two matched rings for partners',
        price: 649,
        features: [
          'Two Custom-Sized Ring One Units',
          'Dual Wireless Charging Valet Dock',
          'Two Home Sizing Kits Included',
          'Shared Readiness & Sleep Sync',
          '3-Year Concierge Care for Both',
        ],
        highlighted: false,
      },
    ],
    testimonials: [
      {
        quote:
          'Finally ditched my bulky fitness watch. I wear my mechanical watch on my wrist and Ring One tracks everything silently.',
        author: 'Soren Lindqvist',
        role: 'Architect, Copenhagen',
        rating: 5,
      },
      {
        quote:
          'Zero subscription fee sealed it for me, and the DLC black finish still looks brand new after four months of kettlebells.',
        author: 'Maya Lin',
        role: 'Triathlete, San Francisco',
        rating: 5,
      },
      {
        quote:
          'The overnight temperature and HRV readiness score predicted my cold two days before I felt any symptoms.',
        author: 'Dr. Henrik Weber',
        role: 'Sports Physician, Munich',
        rating: 5,
      },
    ],
    faqs: [
      {
        q: 'How do I choose my exact ring size?',
        a: 'Every order ships a complimentary precision sizing kit first. Wear the test sizer for 24 hours, confirm your size in one click, and your titanium Ring One ships immediately.',
      },
      {
        q: 'Is there a monthly subscription fee?',
        a: 'No. Unlike other smart rings, AURELE Ring One includes full sleep, HRV, readiness, and raw trend exports for life with zero recurring fees.',
      },
      {
        q: 'Can I wear it while lifting weights or swimming?',
        a: 'Yes. The Grade-5 titanium shell with DLC coating is 10 ATM (100m) water-resistant and engineered to resist daily abrasion.',
      },
    ],
  },

  smartwatch: {
    id: 'smartwatch',
    slug: '/smartwatch',
    navLabel: 'Smartwatch',
    productName: 'AURELE Chrono S',
    badgeText: 'Chrono S • Sapphire Crystal',
    headlinePrefix: 'Horology',
    headlineAccent: 'meets',
    headlineSuffix: 'calm intelligence.',
    description:
      'A 41mm Grade-5 titanium timepiece with domed sapphire crystal, 14-day LTPO AMOLED autonomy, and discreet haptic telemetry.',
    finishes: [
      {
        id: 'chrono-obsidian',
        name: 'Titanium Noir',
        subtitle: 'Brushed Grade-5 Titanium & FKM Strap',
        swatch: '#27272a',
        price: 649,
        image: img('watch-noir.webp'),
        badge: 'Flagship',
      },
      {
        id: 'chrono-silver',
        name: 'Raw Silver',
        subtitle: 'Satin Titanium & Saddle Leather',
        swatch: '#e4e4e7',
        price: 649,
        image: img('watch-silver.webp'),
        badge: 'Classic',
      },
      {
        id: 'chrono-gold',
        name: 'Champagne Bezel',
        subtitle: 'PVD Gold Bezel & Milanese Mesh',
        swatch: '#d4af37',
        price: 729,
        image: img('watch-gold.webp'),
        badge: 'Limited',
      },
    ],
    showcaseTitlePrefix: 'Crafted like a',
    showcaseTitleAccent: 'mechanical',
    showcaseTitleSuffix: 'chronograph.',
    sectionCopy: {
      features: { prefix: 'Crafted like', accent: 'fine', suffix: 'horology.' },
      owners: { prefix: 'On the wrists of', accent: 'discerning', suffix: 'collectors.' },
      editionsSuffix: 'timepiece.',
      faqIntro: 'Questions from collectors',
    },
    showcaseImage: img('watch-noir.webp'),
    pressLogos: [
      'HOROLOGY TODAY',
      'THE DIAL REPORT',
      'FORM & FUNCTION',
      'NOCTURNE MAGAZINE',
      'MERIDIAN REVIEW',
      'ATELIER JOURNAL',
      'WRIST & CRAFT',
    ],
    specsTitle: 'Chrono S',
    specsIntro:
      'Case dimensions, display, sensors, and endurance measured against the tolerances of traditional fine horology.',
    specs: [
      { label: 'Case', value: '40 mm Grade-5 Titanium, 10.2 mm Thick' },
      { label: 'Display', value: '1.3" Always-On Sapphire-Covered AMOLED' },
      { label: 'Sensors', value: 'Optical HR, ECG, SpO₂, Barometric Altimeter' },
      { label: 'Navigation', value: 'Dual-Frequency GPS, Galileo, GLONASS' },
      { label: 'Water Resistance', value: '50 m (5 ATM)' },
      { label: 'Battery Life', value: 'Up to 14 days (Smart Mode) / 45 days (Time Only)' },
      { label: 'Strap', value: 'Quick-Release 20 mm, FKM Rubber or Italian Leather' },
      { label: 'Weight', value: '38 g (case only)' },
    ],
    journalAccent: 'horology',
    journalPosts: [
      {
        slug: 'analog-soul',
        category: 'Design',
        date: 'Nov 20, 2026',
        readTime: '5 min read',
        title: 'An Analog Soul in a Digital Case',
        excerpt:
          'Why Chrono S borrows its dial geometry, hand proportions, and lug curvature from mid-century dress watches.',
        image: img('watch-noir.webp'),
      },
      {
        slug: 'fourteen-days',
        category: 'Engineering',
        date: 'Nov 04, 2026',
        readTime: '6 min read',
        title: 'The Engineering Behind a 14-Day Battery',
        excerpt:
          'Low-power co-processors, adaptive refresh, and the discipline of saying no to features that drain your wrist.',
        image: img('watch-gold.webp'),
      },
      {
        slug: 'sapphire-matters',
        category: 'Materials',
        date: 'Oct 21, 2026',
        readTime: '4 min read',
        title: 'Sapphire, Titanium, and the Case for Fewer Parts',
        excerpt:
          'How a single-piece titanium case and synthetic sapphire crystal make a smartwatch that ages like a timepiece.',
        image: img('watch-silver.webp'),
      },
    ],
    hotspots: [
      {
        id: 'sapphire',
        label: 'Domed Sapphire Crystal',
        detail:
          '2.2mm anti-reflective sapphire glass rated 9 on the Mohs scale—virtually impervious to scratches.',
      },
      {
        id: 'crown',
        label: 'Haptic Machined Crown',
        detail:
          'Precision-knurled rotary crown with linear resonant actuator delivering crisp mechanical detent clicks.',
      },
      {
        id: 'ecg',
        label: 'Dual-Frequency GPS & ECG',
        detail:
          'L1+L5 dual-band satellite tracking paired with single-lead ECG and continuous SpO2 monitoring.',
      },
    ],
    bentoFeatures: [
      {
        eyebrow: 'Display',
        title: '2,200-Nit LTPO AMOLED',
        metric: '1–60Hz',
        description:
          'Always-on sapphire dial drops to 1 Hz in ambient mode for crisp legibility in direct alpine sunlight.',
        span: 'md:col-span-2',
      },
      {
        eyebrow: 'Autonomy',
        title: '14-Day Battery',
        metric: '14d',
        description:
          'Leave the charger at home on two-week trips. Fast magnetic puck tops up 80% in 30 minutes.',
        span: 'md:col-span-1',
      },
      {
        eyebrow: 'Navigation',
        title: 'Dual-Band L1+L5 GPS',
        metric: '<1.5m',
        description:
          'Sub-two-meter route precision through dense urban canyons and mountain trails.',
        span: 'md:col-span-1',
      },
      {
        eyebrow: 'Acoustic Alerts',
        title: 'Zero-Noise Haptics',
        metric: 'Silent',
        description:
          'Curated tactile notifications ensure only urgent calls and calendar cues reach your wrist.',
        span: 'md:col-span-2',
      },
    ],
    editions: [
      {
        id: 'chrono-sport',
        name: 'Chrono S — Essential',
        tagline: 'Titanium case with FKM fluoroelastomer strap',
        price: 649,
        features: [
          '41mm Grade-5 Titanium Case',
          'Domed Anti-Reflective Sapphire',
          'Matte Black FKM Sport Strap',
          'Magnetic USB-C Charging Dock',
          '2-Year Global Warranty',
        ],
        highlighted: false,
      },
      {
        id: 'chrono-atelier',
        name: 'Chrono S — Atelier',
        tagline: 'Includes Titanium Link & Leather straps',
        price: 749,
        badge: 'Most Popular',
        features: [
          'Everything in Essential',
          'Quick-Release Titanium Link Bracelet',
          'Vegetable-Tanned Calfskin Strap',
          'Machined Desk Charging Stand',
          '3-Year Sapphire & Care Coverage',
        ],
        highlighted: true,
      },
      {
        id: 'chrono-collector',
        name: 'Chrono S — Gold PVD',
        tagline: 'Numbered Champagne Gold bezel edition',
        price: 899,
        features: [
          'Champagne Gold PVD Titanium Bezel',
          'All Three Quick-Release Straps',
          'Leather Watch Roll & Valet Tray',
          'Custom Caseback Engraving',
          'Lifetime Battery Servicing',
        ],
        highlighted: false,
      },
    ],
    testimonials: [
      {
        quote:
          'The only smartwatch I can wear with a tailored suit without feeling like I strapped a smartphone to my wrist.',
        author: 'Olivier Laurent',
        role: 'Creative Director, Paris',
        rating: 5,
      },
      {
        quote:
          '14 days of real battery life and dual-band GPS that actually locks in 3 seconds. Remarkable engineering.',
        author: 'Kieran Patel',
        role: 'Trail Runner, Vancouver',
        rating: 5,
      },
      {
        quote:
          'The haptic crown feels indistinguishable from a fine mechanical winding stem.',
        author: 'Nadia Al-Mansoor',
        role: 'Watch Collector, Geneva',
        rating: 5,
      },
    ],
    faqs: [
      {
        q: 'Which phones does Chrono S work with?',
        a: 'The AURELE Companion app works with all current smartphones, with full notifications, health sync, and export to the major health platforms.',
      },
      {
        q: 'Can I use standard 20mm watch straps?',
        a: 'Yes. Chrono S uses universal 20mm quick-release spring bars so you can swap in any third-party leather, NATO, or metal bracelet.',
      },
      {
        q: 'Is it safe for swimming and diving?',
        a: 'Chrono S is rated to 5 ATM (50 meters), making it ideal for lap swimming, showering, and open-water sports.',
      },
    ],
  },

  speaker: {
    id: 'speaker',
    slug: '/speaker',
    navLabel: 'Home Speaker',
    productName: 'AURELE Orbit',
    badgeText: 'Orbit • 360° Room Acoustics',
    headlinePrefix: 'Architectural',
    headlineAccent: 'sound,',
    headlineSuffix: 'zero clutter.',
    description:
      'A sculptural acoustic sphere wrapped in Danish acoustic wool and poised on a machined tripod stand, delivering 320W of room-calibrated 360° sound.',
    finishes: [
      {
        id: 'monolith-charcoal',
        name: 'Charcoal & Gold',
        subtitle: 'Acoustic Merino Wool & Brushed Gold Ring',
        swatch: '#1c1917',
        price: 899,
        image: img('speaker-charcoal.webp'),
        badge: 'Flagship',
      },
      {
        id: 'monolith-stone',
        name: 'Warm Limestone',
        subtitle: 'Heather Grey Wool & Raw Aluminum',
        swatch: '#d6d3d1',
        price: 899,
        image: img('speaker-stone.webp'),
        badge: 'Architectural',
      },
      {
        id: 'monolith-bronze',
        name: 'Smoked Bronze',
        subtitle: 'Espresso Wool & Anodized Bronze',
        swatch: '#78350f',
        price: 949,
        image: img('speaker-bronze.webp'),
        badge: 'Limited',
      },
    ],
    showcaseTitlePrefix: 'Omnidirectional',
    showcaseTitleAccent: 'acoustics',
    showcaseTitleSuffix: 'for any room.',
    sectionCopy: {
      features: { prefix: 'Sound that', accent: 'shapes', suffix: 'the room.' },
      owners: { prefix: 'Living in', accent: 'beautiful', suffix: 'homes.' },
      editionsSuffix: 'listening room.',
      faqIntro: 'Questions about your space',
    },
    showcaseImage: img('speaker-charcoal.webp'),
    pressLogos: [
      'SONIC QUARTERLY',
      'THE LISTENING ROOM',
      'INTERIORS & OBJECTS',
      'NOCTURNE MAGAZINE',
      'MERIDIAN REVIEW',
      'AUDIO ATLAS',
      'HOME FORM',
    ],
    specsTitle: 'Orbit',
    specsIntro:
      'Driver complement, room-correction, connectivity, and enclosure details measured in our reference listening rooms.',
    specs: [
      { label: 'Drivers', value: '6.5" Down-Firing Woofer, Dual Midrange Cones, 360° Waveguide Tweeter' },
      { label: 'Amplification', value: '320 W Class-D, Tri-Amplified' },
      { label: 'Frequency Response', value: '28 Hz – 24,000 Hz (±3 dB)' },
      { label: 'Room Correction', value: 'Automatic 6-Mic Acoustic Calibration' },
      { label: 'Connectivity', value: 'Wi-Fi 6, Multi-Room Casting, Bluetooth 5.3, HDMI eARC' },
      { label: 'Voice', value: 'Far-Field 6-Mic Array with Hardware Mute' },
      { label: 'Enclosure', value: 'Spherical Cast Aluminum Core, Merino Wool Wrap, Brass Touch Crown, Tripod Stand' },
      { label: 'Dimensions / Weight', value: 'Ø 24 cm sphere, 58 cm on stand / 5.8 kg' },
    ],
    journalAccent: 'listening',
    journalPosts: [
      {
        slug: 'room-is-instrument',
        category: 'Acoustic Engineering',
        date: 'Nov 16, 2026',
        readTime: '6 min read',
        title: 'Your Room Is the Final Instrument',
        excerpt:
          'How Orbit maps reflections in under a minute and reshapes its output for the space it actually lives in.',
        image: img('speaker-stone.webp'),
      },
      {
        slug: 'speaker-as-object',
        category: 'Industrial Design',
        date: 'Oct 30, 2026',
        readTime: '4 min read',
        title: 'Designing a Speaker You Want to See',
        excerpt:
          'Cast aluminum, acoustic wool, and a sphere-on-tripod silhouette inspired by mid-century lighting rather than consumer electronics.',
        image: img('speaker-bronze.webp'),
      },
      {
        slug: 'privacy-by-hardware',
        category: 'Privacy',
        date: 'Oct 12, 2026',
        readTime: '5 min read',
        title: 'Privacy You Can Feel: The Hardware Mute Switch',
        excerpt:
          'Why we cut the microphone circuit physically, and what on-device voice processing means for your home.',
        image: img('speaker-charcoal.webp'),
      },
    ],
    hotspots: [
      {
        id: 'touch-ring',
        label: 'Milled Brass Touch Crown',
        detail:
          'Capacitive 360° top dial lets you glide a finger for tactile volume control, track skip, and ambient presets.',
      },
      {
        id: 'woofer',
        label: '6.5" Down-Firing Subwoofer',
        detail:
          'Long-throw neodymium woofer decoupled from the floor by a machined tripod stand for tight, room-filling 28 Hz bass.',
      },
      {
        id: 'room-eq',
        label: 'Active Room Calibration',
        detail:
          'Four boundary-sensing microphones continuously map wall reflections and adjust DSP crossover in real time.',
      },
    ],
    bentoFeatures: [
      {
        eyebrow: 'Amplification',
        title: '320W Class-D Tri-Amp',
        metric: '320W',
        description:
          'Dedicated amplifiers drive the 6.5" woofer, dual midrange cones, and 360° waveguide tweeter.',
        span: 'md:col-span-2',
      },
      {
        eyebrow: 'Frequency Floor',
        title: 'Deep Sub-Bass',
        metric: '28 Hz',
        description:
          'Effortless low-end authority without needing a separate floor subwoofer.',
        span: 'md:col-span-1',
      },
      {
        eyebrow: 'Connectivity',
        title: 'Multi-Room & Wi-Fi 6',
        metric: '24/192',
        description:
          'Multi-room lossless streaming from every major music app, plus HDMI eARC for your TV.',
        span: 'md:col-span-1',
      },
      {
        eyebrow: 'Acoustic Calibration',
        title: 'Spatial Room Mapping',
        metric: '360°',
        description:
          'Place Orbit in a corner, on a credenza, or center-room—DSP adapts instantly.',
        span: 'md:col-span-2',
      },
    ],
    editions: [
      {
        id: 'monolith-single',
        name: 'Orbit — Single Unit',
        tagline: 'Complete 360° architectural speaker',
        price: 899,
        features: [
          'AURELE Orbit Speaker',
          'Braided Fabric Power Cord (3m)',
          'Automatic Room-Calibration Mic Array',
          'Multi-Room Casting & Hi-Res Streaming',
          '3-Year Acoustic Warranty',
        ],
        highlighted: false,
      },
      {
        id: 'monolith-stereo',
        name: 'Orbit — Stereo Pair',
        tagline: 'True wireless left/right audiophile stage',
        price: 1699,
        badge: 'Most Popular',
        features: [
          'Two Matched AURELE Orbit Units',
          'Ultra-Low-Latency UWB Stereo Link',
          'HDMI eARC TV & Vinyl Preamp Input',
          'Priority White-Glove Delivery',
          '5-Year Extended Care',
        ],
        highlighted: true,
      },
      {
        id: 'monolith-floor',
        name: 'Orbit — Gallery Stand Set',
        tagline: 'Includes a floor-height machined tripod stand',
        price: 1249,
        features: [
          'AURELE Orbit Speaker',
          'Concealed-Cable Aluminum Floor Stand',
          'Custom Acoustic Isolation Spikes',
          'Bespoke Wool Finish Selection',
          '5-Year Extended Care',
        ],
        highlighted: false,
      },
    ],
    testimonials: [
      {
        quote:
          'Looks like a gallery sculpture and fills our 600 sq ft loft with effortless, holographic sound.',
        author: 'claire_m',
        role: 'Interior Architect, Milan',
        rating: 5,
      },
      {
        quote:
          'Paired two Orbits via UWB stereo—completely replaced my bulky tower speakers and amp rack.',
        author: 'David Park',
        role: 'Record Producer, Seoul',
        rating: 5,
      },
      {
        quote:
          'The room calibration genuinely works. Even tucked beside a bookcase, vocals stay dead-center and crisp.',
        author: 'Hannah Brooks',
        role: 'Hi-Fi Reviewer, Austin',
        rating: 5,
      },
    ],
    faqs: [
      {
        q: 'Can I pair two Orbit speakers for true stereo?',
        a: 'Yes. Two Orbit units link over dedicated Ultra-Wideband (UWB) wireless for zero-drift left/right stereo imaging.',
      },
      {
        q: 'Does it support a turntable or TV?',
        a: 'Yes, the rear recessed I/O panel includes HDMI eARC for TVs plus a combined optical/3.5mm line-in for phono preamps.',
      },
      {
        q: 'Is the acoustic wool cover replaceable?',
        a: 'Yes, the magnetic acoustic wool wrap can be swapped in seconds if you redesign your interior.',
      },
    ],
  },

  ebike: {
    id: 'ebike',
    slug: '/ebike',
    navLabel: 'E-Bike',
    productName: 'AURELE Veloce',
    badgeText: 'Veloce • 13.8 kg Carbon Urban',
    headlinePrefix: 'Effortless',
    headlineAccent: 'velocity,',
    headlineSuffix: 'pure carbon.',
    description:
      'A 13.8 kg monocoque carbon urban e-bike with invisible downtube battery, carbon belt drive, and intuitive torque-sensing assist.',
    finishes: [
      {
        id: 'veloce-stealth',
        name: 'Stealth Carbon',
        subtitle: 'Raw Unidirectional Carbon & Gold Hub',
        swatch: '#18181b',
        price: 2890,
        image: img('ebike-stealth.webp'),
        badge: 'Flagship',
      },
      {
        id: 'veloce-titanium',
        name: 'Liquid Titanium',
        subtitle: 'Satin Silver Carbon & Matte Black',
        swatch: '#d4d4d8',
        price: 2990,
        image: img('ebike-titanium.webp'),
        badge: 'Atelier',
      },
      {
        id: 'veloce-sand',
        name: 'Warm Sandstone',
        subtitle: 'Architectural Matte Sand & Bronze',
        swatch: '#a89f91',
        price: 2890,
        image: img('ebike-sand.webp'),
        badge: 'Urban',
      },
    ],
    showcaseTitlePrefix: 'Zero chains,',
    showcaseTitleAccent: 'zero clutter,',
    showcaseTitleSuffix: '110 km range.',
    sectionCopy: {
      features: { prefix: 'Built for', accent: 'everyday', suffix: 'velocity.' },
      owners: { prefix: 'Ridden by', accent: 'urban', suffix: 'commuters.' },
      editionsSuffix: 'ride.',
      faqIntro: 'Questions from riders',
    },
    showcaseImage: img('ebike-stealth.webp'),
    pressLogos: [
      'URBAN CYCLE',
      'THE OPEN ROAD',
      'FORM & FUNCTION',
      'NOCTURNE MAGAZINE',
      'MERIDIAN REVIEW',
      'VELO ATLAS',
      'CITY MOTION',
    ],
    specsTitle: 'Veloce',
    specsIntro:
      'Frame geometry, drivetrain, motor, and range figures validated over 20,000 km of real-world city and alpine riding.',
    specs: [
      { label: 'Frame', value: 'Hand-Laid Monocoque Carbon, Integrated Battery' },
      { label: 'Motor', value: '250 W Rear Hub, 65 Nm Torque, Torque-Sensing Assist' },
      { label: 'Battery', value: '360 Wh Integrated Li-ion, 80% in 90 min' },
      { label: 'Range', value: 'Up to 110 km (Eco Mode)' },
      { label: 'Drivetrain', value: 'Carbon Belt Drive, 2-Speed Automatic Hub' },
      { label: 'Brakes', value: 'Hydraulic Disc, 180 mm Rotors' },
      { label: 'Smart Features', value: 'Integrated Lights, GPS Tracking, App Lock' },
      { label: 'Weight', value: '13.8 kg (including battery)' },
    ],
    journalAccent: 'riding',
    journalPosts: [
      {
        slug: 'belt-not-chain',
        category: 'Engineering',
        date: 'Nov 22, 2026',
        readTime: '5 min read',
        title: 'Why Veloce Runs on a Carbon Belt, Not a Chain',
        excerpt:
          'Silent, grease-free, and good for 30,000 km—the case for belt drive on a premium city e-bike.',
        image: img('ebike-titanium.webp'),
      },
      {
        slug: 'invisible-battery',
        category: 'Industrial Design',
        date: 'Nov 06, 2026',
        readTime: '4 min read',
        title: 'Hiding 360 Wh Inside a Classic Silhouette',
        excerpt:
          'How a monocoque carbon down tube hides the battery completely and charges through a magnetic frame port.',
        image: img('ebike-sand.webp'),
      },
      {
        slug: 'city-rhythm',
        category: 'Urban Mobility',
        date: 'Oct 19, 2026',
        readTime: '6 min read',
        title: 'Riding the City’s Rhythm: Tuning Torque-Sensing Assist',
        excerpt:
          'Why natural pedal feel beats raw power, and how we tuned assist curves on cobblestones and climbs.',
        image: img('ebike-stealth.webp'),
      },
    ],
    hotspots: [
      {
        id: 'frame',
        label: 'Aerospace Carbon Frame',
        detail:
          'Hand-laid monocoque carbon frame weighs just 13.8 kg complete—light enough to carry up stairs with one hand.',
      },
      {
        id: 'belt',
        label: 'Carbon Belt Drive',
        detail:
          'Grease-free, whisper-quiet carbon belt rated for 30,000 km with zero chain maintenance or derailments.',
      },
      {
        id: 'hub',
        label: 'Torque-Sensing Rear Hub',
        detail:
          '250W/350W brushless hub samples pedal force 1,000 times per second for natural, telepathic acceleration.',
      },
    ],
    bentoFeatures: [
      {
        eyebrow: 'Featherweight',
        title: 'Total Bike Weight',
        metric: '13.8 kg',
        description:
          'Up to 40% lighter than conventional aluminum e-bikes, riding like a pure road bike even with assist off.',
        span: 'md:col-span-2',
      },
      {
        eyebrow: 'Range',
        title: 'City Endurance',
        metric: '110 km',
        description:
          'Integrated 360Wh premium cell pack charges to 80% in 90 minutes via magnetic frame port.',
        span: 'md:col-span-1',
      },
      {
        eyebrow: 'Security',
        title: 'GPS + Cellular Lock',
        metric: '4G LTE',
        description:
          'Built-in motion alarm, motor immobilization, and live GPS tracking directly in the AURELE app.',
        span: 'md:col-span-1',
      },
      {
        eyebrow: 'Cockpit',
        title: 'Integrated Halo Lighting',
        metric: '600 lm',
        description:
          'Flush-mounted StVZO front beam and seatpost brake lightbar turn on automatically at dusk.',
        span: 'md:col-span-2',
      },
    ],
    editions: [
      {
        id: 'veloce-single',
        name: 'Veloce — Single Speed',
        tagline: 'Ultra-light urban commuter',
        price: 2890,
        features: [
          'Aerospace-Grade Carbon Monocoque Frame',
          'Silent Carbon Belt Drive',
          'Hydraulic Disc Brakes',
          'Integrated 600lm Halo Lights',
          '2-Year Frame & Battery Warranty',
        ],
        highlighted: false,
      },
      {
        id: 'veloce-pro',
        name: 'Veloce — Atelier Pro',
        tagline: 'Automatic 2-speed hub & theft protection',
        price: 3390,
        badge: 'Most Popular',
        features: [
          'Everything in Single Speed',
          'Automatic 2-Speed Rear Hub',
          '4G GPS Anti-Theft + 2-Year Data',
          'Custom Carbon Fenders & Kickstand',
          '5-Year Frame & Concierge Service',
        ],
        highlighted: true,
      },
      {
        id: 'veloce-tour',
        name: 'Veloce — Grand Tour',
        tagline: 'Includes range extender & leather pannier',
        price: 3790,
        features: [
          'Everything in Atelier Pro',
          'Bottle-Cage Range Extender (+60 km)',
          'Waterproof Full-Grain Pannier',
          'White-Glove Ready-to-Ride Delivery',
          '5-Year Concierge Service',
        ],
        highlighted: false,
      },
    ],
    testimonials: [
      {
        quote:
          'At 13.8 kg I carry it up two flights to my apartment effortlessly. Nobody even realizes it is an e-bike.',
        author: 'Lucas Meyer',
        role: 'Product Designer, Berlin',
        rating: 5,
      },
      {
        quote:
          'The torque sensor is pure magic—hills flatten out without that jerky moped feeling other e-bikes have.',
        author: 'Amélie Dubois',
        role: 'Urban Planner, Lyon',
        rating: 5,
      },
      {
        quote:
          'Zero chain grease on my trousers, silent belt drive, and the integrated lights look incredible at night.',
        author: 'Tomoko Sato',
        role: 'Creative Lead, Tokyo',
        rating: 5,
      },
    ],
    faqs: [
      {
        q: 'What happens if the battery runs out mid-ride?',
        a: 'At 13.8 kg with a zero-drag freewheel hub, Veloce rides smoothly just like a lightweight non-electric road bike.',
      },
      {
        q: 'How is the bike delivered?',
        a: 'Veloce arrives 95% pre-assembled in a protective flight box—just attach the pedals and straighten the stem with the included torque tool in 5 minutes.',
      },
      {
        q: 'Is the battery removable for apartment charging?',
        a: 'The 360Wh battery is sleekly integrated for stiffness and weatherproofing, and can be charged directly via the magnetic port or topped up anywhere with the optional Range Extender.',
      },
    ],
  },
};

export const DEMO_LIST = Object.values(DEMOS);

/**
 * Build a route for a demo's inner page.
 * Headphones (slug "/") -> "/specs"; other demos -> "/smart-ring/specs".
 */
export const getDemoPath = (demo, subPath = '') => {
  if (!subPath) return demo.slug;
  return demo.slug === '/' ? `/${subPath}` : `${demo.slug}/${subPath}`;
};

/** Resolve the active demo from any pathname (home or inner page). */
export const getDemoFromPath = (pathname = '/') =>
  DEMO_LIST.find(
    (d) =>
      d.slug !== '/' &&
      (pathname === d.slug || pathname.startsWith(`${d.slug}/`))
  ) || DEMOS.headphones;

/**
 * Product images come in two kinds:
 *  - photos (.jpg)              → shown edge-to-edge (object-cover)
 *  - transparent renders (.webp/.png, e.g. the 3D watch renders)
 *                               → shown whole on a soft studio backdrop
 */
export const isCutoutImage = (src = '') => /\.(webp|png)$/i.test(src);

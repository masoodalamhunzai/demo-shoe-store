/* ==========================================================================
   SOLEVERSE — Product Catalog & Editorial Data (32 Footwear Products)
   All prices stored in integer minor currency units (USD cents) for accuracy.
   ========================================================================== */
(function (window) {
  'use strict';

  const Soleverse = (window.Soleverse = window.Soleverse || {});

  const IMG = (id, w = 900) =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

  const PRODUCTS = [
    {
      id: 'sv-001',
      name: 'AeroPulse Carbon Pro',
      slug: 'aeropulse-carbon-pro',
      brand: 'Aether Run',
      category: 'Running Shoes',
      collection: 'Running Collection',
      isSports: true,
      gender: 'Men',
      description:
        'Engineered with a full-length responsiveness plate and dual-density nitrogen foam, the AeroPulse Carbon Pro propels marathon and tempo runners with effortless energy return and featherlight breathability.',
      priceCents: 18500,
      originalPriceCents: 22000,
      discount: 16,
      images: [
        IMG('photo-1542291026-7eec264c27ff'),
        IMG('photo-1606107557195-0e29a4b5b4aa'),
        IMG('photo-1608231387042-66d1773070a5'),
        IMG('photo-1460353581641-37baddab0fa2')
      ],
      colors: [
        { name: 'Crimson', hex: '#C82333', imageIndex: 0 },
        { name: 'Volt', hex: '#84CC16', imageIndex: 1 },
        { name: 'White', hex: '#F4F4F0', imageIndex: 2 }
      ],
      sizes: ['8', '8.5', '9', '9.5', '10', '10.5', '11', '12'],
      stock: 18,
      rating: 4.9,
      reviewCount: 142,
      featured: true,
      newArrival: true,
      bestSeller: true,
      specs: {
        upper: 'Engineered Mono-Mesh with welded TPU cage',
        midsole: 'Dual-density NitroFoam + Carbon composite plate',
        outsole: 'High-abrasion Continental-grade blown rubber',
        drop: '8 mm heel-to-toe offset',
        weight: '224g (US Men 9)'
      }
    },
    {
      id: 'sv-002',
      name: 'Milano Minimalist Low',
      slug: 'milano-minimalist-low',
      brand: 'SOLEVERSE Atelier',
      category: 'Sneakers',
      collection: 'Urban Sneakers',
      isSports: false,
      gender: 'Men',
      description:
        'Hand-stitched from full-grain Italian calfskin atop a Margom-inspired cupsole. Designed for pared-back sophistication from creative studios to evening dinners.',
      priceCents: 19500,
      originalPriceCents: 19500,
      discount: 0,
      images: [
        IMG('photo-1549298916-b41d501d3772'),
        IMG('photo-1600185365483-26d7a4cc7519'),
        IMG('photo-1525966222134-fcfa99b8ae77'),
        IMG('photo-1560769629-975ec94e6a86')
      ],
      colors: [
        { name: 'Tan', hex: '#B07D52', imageIndex: 0 },
        { name: 'White', hex: '#F8F8F6', imageIndex: 2 },
        { name: 'Black', hex: '#1C1C1C', imageIndex: 1 }
      ],
      sizes: ['7.5', '8', '8.5', '9', '9.5', '10', '11', '12', '13'],
      stock: 24,
      rating: 4.8,
      reviewCount: 98,
      featured: true,
      newArrival: false,
      bestSeller: true,
      specs: {
        upper: 'Full-grain LWG Gold-certified Italian leather',
        midsole: 'Molded OrthoLite memory cushioning footbed',
        outsole: 'Stitched vulcanized natural rubber cupsole',
        drop: 'Flat court profile',
        weight: '360g (US Men 9)'
      }
    },
    {
      id: 'sv-003',
      name: 'CloudDrift Air Knit',
      slug: 'clouddrift-air-knit',
      brand: 'SOLEVERSE Performance',
      category: 'Sneakers',
      collection: 'Everyday Comfort',
      isSports: false,
      gender: 'Women',
      description:
        'Sculpted featherweight sneaker blending adaptive 3D knit comfort with subtle pastel geometry. Cushioned for 15,000-step city days without fatigue.',
      priceCents: 13800,
      originalPriceCents: 16500,
      discount: 16,
      images: [
        IMG('photo-1595950653106-6c9ebd614d3a'),
        IMG('photo-1560769629-975ec94e6a86'),
        IMG('photo-1551107696-a4b0c5a0d9a2'),
        IMG('photo-1515955656352-a1fa3ffcd111')
      ],
      colors: [
        { name: 'Ivory', hex: '#F3EFEA', imageIndex: 0 },
        { name: 'White', hex: '#FFFFFF', imageIndex: 1 },
        { name: 'Coral', hex: '#E57373', imageIndex: 3 }
      ],
      sizes: ['6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10'],
      stock: 22,
      rating: 4.9,
      reviewCount: 215,
      featured: true,
      newArrival: true,
      bestSeller: true,
      specs: {
        upper: 'Recycled 3D adaptive breathable knit',
        midsole: 'CloudEVA plush rebound foam',
        outsole: 'Flex-groove non-marking rubber pods',
        drop: '6 mm ergonomic comfort drop',
        weight: '210g (US Women 7.5)'
      }
    },
    {
      id: 'sv-004',
      name: 'Vortex Street Retro 90',
      slug: 'vortex-street-retro-90',
      brand: 'SOLEVERSE Atelier',
      category: 'Sneakers',
      collection: 'Urban Sneakers',
      isSports: false,
      gender: 'Unisex',
      description:
        'Inspired by 1990s court archives, reconstructed with nubuck overlays, perforated toe boxes, and contemporary EVA shock absorption.',
      priceCents: 14900,
      originalPriceCents: 17500,
      discount: 15,
      images: [
        IMG('photo-1600185365483-26d7a4cc7519'),
        IMG('photo-1552346154-21d32810aba3'),
        IMG('photo-1512374382149-233c42b6a83b'),
        IMG('photo-1579338559194-a162d19bf842')
      ],
      colors: [
        { name: 'Black', hex: '#1B1B1B', imageIndex: 0 },
        { name: 'White', hex: '#F6F6F4', imageIndex: 1 },
        { name: 'Grey', hex: '#8D9093', imageIndex: 3 }
      ],
      sizes: ['6', '7', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12'],
      stock: 15,
      rating: 4.7,
      reviewCount: 84,
      featured: false,
      newArrival: true,
      bestSeller: false,
      specs: {
        upper: 'Brushed suede & tumbled leather panels',
        midsole: 'Encapsulated heel air-wedge EVA',
        outsole: 'Herringbone pivot rubber outsole',
        drop: '4 mm street court profile',
        weight: '385g (US 9)'
      }
    },
    {
      id: 'sv-005',
      name: 'Kinetic Volt Runner',
      slug: 'kinetic-volt-runner',
      brand: 'Aether Run',
      category: 'Running Shoes',
      collection: 'Running Collection',
      isSports: true,
      gender: 'Men',
      description:
        'Built for daily mileage and interval sprints. Features locked-in midfoot cabling and high-energy forefoot propulsion.',
      priceCents: 14200,
      originalPriceCents: 14200,
      discount: 0,
      images: [
        IMG('photo-1606107557195-0e29a4b5b4aa'),
        IMG('photo-1608231387042-66d1773070a5'),
        IMG('photo-1542291026-7eec264c27ff')
      ],
      colors: [
        { name: 'Volt', hex: '#7CCF35', imageIndex: 0 },
        { name: 'White', hex: '#F4F4F2', imageIndex: 1 }
      ],
      sizes: ['8', '8.5', '9', '9.5', '10', '10.5', '11', '12', '13'],
      stock: 30,
      rating: 4.8,
      reviewCount: 119,
      featured: false,
      newArrival: false,
      bestSeller: true,
      specs: {
        upper: 'Seamless WarpKnit ventilation upper',
        midsole: 'KineticFoam responsive midsole',
        outsole: 'Zonal carbon-rubber traction pads',
        drop: '10 mm neutral trainer offset',
        weight: '248g (US Men 9)'
      }
    },
    {
      id: 'sv-006',
      name: 'Stratos Glide Trainer',
      slug: 'stratos-glide-trainer',
      brand: 'SOLEVERSE Performance',
      category: 'Running Shoes',
      collection: 'Running Collection',
      isSports: true,
      gender: 'Women',
      description:
        'Ultra-clean monochrome trainer engineered for studio HIIT, treadmill intervals, and smooth road runs with plush collar padding.',
      priceCents: 12800,
      originalPriceCents: 16000,
      discount: 20,
      images: [
        IMG('photo-1608231387042-66d1773070a5'),
        IMG('photo-1595950653106-6c9ebd614d3a'),
        IMG('photo-1584735175315-9d5df23860e6')
      ],
      colors: [
        { name: 'White', hex: '#FFFFFF', imageIndex: 0 },
        { name: 'Ivory', hex: '#EDEAE2', imageIndex: 1 },
        { name: 'Black', hex: '#1E1E1E', imageIndex: 2 }
      ],
      sizes: ['6', '6.5', '7', '7.5', '8', '8.5', '9', '10'],
      stock: 19,
      rating: 4.7,
      reviewCount: 91,
      featured: true,
      newArrival: true,
      bestSeller: false,
      specs: {
        upper: 'Micro-perforated technical mesh',
        midsole: 'GlideCore lightweight shock-absorbing foam',
        outsole: 'Multi-directional flex rubber',
        drop: '8 mm balanced platform',
        weight: '218g (US Women 7.5)'
      }
    },
    {
      id: 'sv-007',
      name: 'Nordic Pure Court',
      slug: 'nordic-pure-court',
      brand: 'Nordic Stride',
      category: 'Casual Shoes',
      collection: 'Everyday Comfort',
      isSports: false,
      gender: 'Unisex',
      description:
        'Scandinavian minimalist silhouette crafted with organic cotton lining and buttery soft matte leather that molds effortlessly to your foot.',
      priceCents: 15500,
      originalPriceCents: 15500,
      discount: 0,
      images: [
        IMG('photo-1525966222134-fcfa99b8ae77'),
        IMG('photo-1560769629-975ec94e6a86'),
        IMG('photo-1600185365926-3a2ce3cdb9eb')
      ],
      colors: [
        { name: 'White', hex: '#F9F9F7', imageIndex: 0 },
        { name: 'Ivory', hex: '#ECE7DC', imageIndex: 1 },
        { name: 'Grey', hex: '#A5A7A9', imageIndex: 2 }
      ],
      sizes: ['6', '7', '7.5', '8', '8.5', '9', '9.5', '10', '11', '12'],
      stock: 27,
      rating: 4.8,
      reviewCount: 164,
      featured: true,
      newArrival: false,
      bestSeller: true,
      specs: {
        upper: 'Matte pebble-grain leather',
        midsole: 'Natural cork & recycled foam insole',
        outsole: 'Low-profile eco-rubber cupsole',
        drop: 'Zero-drop casual comfort',
        weight: '330g (US 9)'
      }
    },
    {
      id: 'sv-008',
      name: 'Apex Flight High XI',
      slug: 'apex-flight-high-xi',
      brand: 'CourtCraft',
      category: 'Basketball Shoes',
      collection: 'Running Collection',
      isSports: true,
      gender: 'Men',
      description:
        'Command the hardwood with ankle-locking collar architecture, lateral outrigger stability, and explosive forefoot bounce.',
      priceCents: 16800,
      originalPriceCents: 21000,
      discount: 20,
      images: [
        IMG('photo-1552346154-21d32810aba3'),
        IMG('photo-1512374382149-233c42b6a83b'),
        IMG('photo-1579338559194-a162d19bf842'),
        IMG('photo-1556906781-9a412961c28c')
      ],
      colors: [
        { name: 'White', hex: '#F5F5F5', imageIndex: 0 },
        { name: 'Black', hex: '#171717', imageIndex: 1 },
        { name: 'Burgundy', hex: '#7F1D1D', imageIndex: 3 }
      ],
      sizes: ['8.5', '9', '9.5', '10', '10.5', '11', '12', '13'],
      stock: 12,
      rating: 4.9,
      reviewCount: 137,
      featured: true,
      newArrival: true,
      bestSeller: true,
      specs: {
        upper: 'Reinforced ballistic mesh & synthetic leather wrap',
        midsole: 'Full-length BounceAir court cushion + TPU shank',
        outsole: 'Radial court-grip herringbone rubber',
        drop: '6 mm court stability stance',
        weight: '412g (US Men 10)'
      }
    },
    {
      id: 'sv-009',
      name: 'Mayfair Wholecut Oxford',
      slug: 'mayfair-wholecut-oxford',
      brand: 'Maison Milano',
      category: 'Formal Shoes',
      collection: 'Premium Leather Collection',
      isSports: false,
      gender: 'Men',
      description:
        'Cut from a single flawless piece of hand-burnished calfskin with Goodyear-welted construction for decades of black-tie and boardroom elegance.',
      priceCents: 26500,
      originalPriceCents: 31000,
      discount: 15,
      images: [
        IMG('photo-1614252235316-8c857d38b5f4'),
        IMG('photo-1533867617858-e7b97e060509'),
        IMG('photo-1549298916-b41d501d3772')
      ],
      colors: [
        { name: 'Tan', hex: '#8E5431', imageIndex: 0 },
        { name: 'Black', hex: '#181818', imageIndex: 1 }
      ],
      sizes: ['8', '8.5', '9', '9.5', '10', '10.5', '11', '12'],
      stock: 9,
      rating: 4.9,
      reviewCount: 73,
      featured: true,
      newArrival: false,
      bestSeller: true,
      specs: {
        upper: 'Hand-patinated French box calfskin',
        midsole: 'Cork-filled leather footbed that molds to wearer',
        outsole: 'Goodyear-welted oak-bark leather with rubber heel tap',
        drop: '22 mm stacked leather dress heel',
        weight: '465g (US Men 9)'
      }
    },
    {
      id: 'sv-010',
      name: 'Brera Penny Loafer',
      slug: 'brera-penny-loafer',
      brand: 'Maison Milano',
      category: 'Formal Shoes',
      collection: 'Premium Leather Collection',
      isSports: false,
      gender: 'Men',
      description:
        'Unlined Blake-stitched penny loafer offering glove-like flexibility from day one. Equally refined with tailored suiting or rolled linen trousers.',
      priceCents: 22500,
      originalPriceCents: 22500,
      discount: 0,
      images: [
        IMG('photo-1533867617858-e7b97e060509'),
        IMG('photo-1614252235316-8c857d38b5f4')
      ],
      colors: [
        { name: 'Black', hex: '#191919', imageIndex: 0 },
        { name: 'Tan', hex: '#9A603A', imageIndex: 1 }
      ],
      sizes: ['7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12'],
      stock: 14,
      rating: 4.8,
      reviewCount: 62,
      featured: false,
      newArrival: true,
      bestSeller: false,
      specs: {
        upper: 'Supple full-grain Tuscan calf leather',
        midsole: 'Cushioned vegetable-tanned leather sockliner',
        outsole: 'Blake-stitched leather & anti-slip TPU insert',
        drop: '18 mm classic loafer heel',
        weight: '390g (US Men 9)'
      }
    },
    {
      id: 'sv-011',
      name: 'Siena Sculpted Heel Loafer',
      slug: 'siena-sculpted-heel-loafer',
      brand: 'Maison Milano',
      category: 'Formal Shoes',
      collection: 'Premium Leather Collection',
      isSports: false,
      gender: 'Women',
      description:
        'Architectural block-heel formal silhouette with brushed gold horsebit detail and plush forefoot cushioning for effortless all-day poise.',
      priceCents: 21000,
      originalPriceCents: 25000,
      discount: 16,
      images: [
        IMG('photo-1543163521-1bf539c55dd2'),
        IMG('photo-1533867617858-e7b97e060509')
      ],
      colors: [
        { name: 'Navy', hex: '#1E3A5F', imageIndex: 0 },
        { name: 'Black', hex: '#171717', imageIndex: 1 }
      ],
      sizes: ['6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5'],
      stock: 11,
      rating: 4.8,
      reviewCount: 54,
      featured: false,
      newArrival: true,
      bestSeller: false,
      specs: {
        upper: 'Smooth Nappa leather with gold-tone hardware',
        midsole: 'Dual-layer memory foam arch cushion',
        outsole: 'Buffed leather sole with grip forepart',
        drop: '45 mm architectural block heel',
        weight: '310g (US Women 7.5)'
      }
    },
    {
      id: 'sv-012',
      name: 'Highland Chelsea Boot',
      slug: 'highland-chelsea-boot',
      brand: 'Nordic Stride',
      category: 'Boots',
      collection: 'Premium Leather Collection',
      isSports: false,
      gender: 'Men',
      description:
        'Weather-resistant waxed leather Chelsea boot with commando lug traction and elastic gussets built for autumn streets and weekend escapes.',
      priceCents: 23500,
      originalPriceCents: 28000,
      discount: 16,
      images: [
        IMG('photo-1605812860427-4024433a70fd'),
        IMG('photo-1520639888713-7851133b1ed0')
      ],
      colors: [
        { name: 'Tan', hex: '#7D4E2D', imageIndex: 0 },
        { name: 'Black', hex: '#1A1A1A', imageIndex: 1 }
      ],
      sizes: ['8', '8.5', '9', '9.5', '10', '10.5', '11', '12'],
      stock: 16,
      rating: 4.9,
      reviewCount: 89,
      featured: true,
      newArrival: false,
      bestSeller: true,
      specs: {
        upper: 'Hydro-repellent waxed pull-up leather',
        midsole: 'Shock-absorbing cork & EVA storm welt',
        outsole: 'Deep-lug all-weather Vibram-style rubber',
        drop: '14 mm boot heel',
        weight: '540g (US Men 9)'
      }
    },
    {
      id: 'sv-013',
      name: 'kodiak Ridge Lace Boot',
      slug: 'kodiak-ridge-lace-boot',
      brand: 'Nordic Stride',
      category: 'Boots',
      collection: 'Premium Leather Collection',
      isSports: false,
      gender: 'Women',
      description:
        'Refined Nordic combat-inspired ankle boot featuring shearling-soft collar lining, speed hooks, and featherlight lugged EVA-rubber hybrid soles.',
      priceCents: 21500,
      originalPriceCents: 21500,
      discount: 0,
      images: [
        IMG('photo-1520639888713-7851133b1ed0'),
        IMG('photo-1605812860427-4024433a70fd')
      ],
      colors: [
        { name: 'Black', hex: '#1D1D1D', imageIndex: 0 },
        { name: 'Tan', hex: '#8B5A2B', imageIndex: 1 }
      ],
      sizes: ['6', '6.5', '7', '7.5', '8', '8.5', '9', '10'],
      stock: 13,
      rating: 4.7,
      reviewCount: 48,
      featured: false,
      newArrival: true,
      bestSeller: false,
      specs: {
        upper: 'Weatherproof tumbled calfskin leather',
        midsole: 'Thermal-insulated OrthoLite comfort bed',
        outsole: 'Lightweight storm-grip lug rubber',
        drop: '16 mm stacked lug heel',
        weight: '450g (US Women 7.5)'
      }
    },
    {
      id: 'sv-014',
      name: 'Riviera Leather Slide Sandal',
      slug: 'riviera-leather-slide-sandal',
      brand: 'SOLEVERSE Atelier',
      category: 'Sandals',
      collection: 'Everyday Comfort',
      isSports: false,
      gender: 'Women',
      description:
        'Resort-ready crossover strap sandal shaped over an anatomically contoured suede footbed for sun-drenched boardwalks and warm evenings.',
      priceCents: 11500,
      originalPriceCents: 14000,
      discount: 18,
      images: [
        IMG('photo-1603487742131-4160ec999306'),
        IMG('photo-1562183241-b937e95585b6')
      ],
      colors: [
        { name: 'Tan', hex: '#C18C5D', imageIndex: 0 },
        { name: 'Ivory', hex: '#EFECE6', imageIndex: 1 }
      ],
      sizes: ['6', '6.5', '7', '7.5', '8', '8.5', '9', '10'],
      stock: 25,
      rating: 4.6,
      reviewCount: 67,
      featured: false,
      newArrival: false,
      bestSeller: false,
      specs: {
        upper: 'Vegetable-tanned crossover leather straps',
        midsole: 'Anatomical cork-latex arch support footbed',
        outsole: 'Flexible crepe-textured EVA traction sole',
        drop: '4 mm contoured cradle',
        weight: '195g (US Women 7.5)'
      }
    },
    {
      id: 'sv-015',
      name: 'Amalfi Contoured Strap Sandal',
      slug: 'amalfi-contoured-strap-sandal',
      brand: 'Nordic Stride',
      category: 'Sandals',
      collection: 'Everyday Comfort',
      isSports: false,
      gender: 'Men',
      description:
        'Two-strap adjustable buckle sandal crafted with oiled nubuck and molded arch geometry that improves with every mile walked.',
      priceCents: 11000,
      originalPriceCents: 11000,
      discount: 0,
      images: [
        IMG('photo-1562183241-b937e95585b6'),
        IMG('photo-1603487742131-4160ec999306')
      ],
      colors: [
        { name: 'Black', hex: '#202020', imageIndex: 0 },
        { name: 'Olive', hex: '#556B2F', imageIndex: 1 }
      ],
      sizes: ['8', '9', '10', '11', '12', '13'],
      stock: 20,
      rating: 4.7,
      reviewCount: 53,
      featured: false,
      newArrival: false,
      bestSeller: false,
      specs: {
        upper: 'Oiled water-resistant nubuck with matte buckles',
        midsole: 'Suede-lined natural cork footbed',
        outsole: 'Lightweight shock-absorbing EVA',
        drop: 'Zero-drop anatomical bed',
        weight: '240g (US Men 9)'
      }
    },
    {
      id: 'sv-016',
      name: 'Junior Nova Velcro Runner',
      slug: 'junior-nova-velcro-runner',
      brand: 'SOLEVERSE Performance',
      category: 'Kids\' Footwear',
      collection: 'Everyday Comfort',
      isSports: true,
      gender: 'Kids',
      description:
        'Built for playground sprints and easy mornings with quick-lock hook-and-loop straps, reinforced scuff toe caps, and washable breathable mesh.',
      priceCents: 6800,
      originalPriceCents: 8500,
      discount: 20,
      images: [
        IMG('photo-1514989940723-e8e51635b782'),
        IMG('photo-1515955656352-a1fa3ffcd111')
      ],
      colors: [
        { name: 'Navy', hex: '#1E3A8A', imageIndex: 0 },
        { name: 'Coral', hex: '#F43F5E', imageIndex: 1 }
      ],
      sizes: ['1Y', '2Y', '3Y', '4Y', '5Y', '6Y'],
      stock: 34,
      rating: 4.9,
      reviewCount: 112,
      featured: false,
      newArrival: true,
      bestSeller: true,
      specs: {
        upper: 'Machine-washable ripstop mesh + TPU toe bumper',
        midsole: 'SoftFlex growing-foot EVA cushion',
        outsole: 'Non-marking gym-safe rubber grip',
        drop: '4 mm natural kid stride',
        weight: '155g (US Kids 3Y)'
      }
    },
    {
      id: 'sv-017',
      name: 'MiniMetro Court Low',
      slug: 'minimetro-court-low',
      brand: 'SOLEVERSE Atelier',
      category: 'Kids\' Footwear',
      collection: 'Urban Sneakers',
      isSports: false,
      gender: 'Kids',
      description:
        'Iconic SOLEVERSE court heritage scaled down for young trendsetters with elastic no-tie laces and cushioned ankle support.',
      priceCents: 7200,
      originalPriceCents: 7200,
      discount: 0,
      images: [
        IMG('photo-1560769629-975ec94e6a86'),
        IMG('photo-1514989940723-e8e51635b782')
      ],
      colors: [
        { name: 'White', hex: '#FFFFFF', imageIndex: 0 },
        { name: 'Navy', hex: '#1D3557', imageIndex: 1 }
      ],
      sizes: ['1Y', '2Y', '3Y', '4Y', '5Y', '6Y'],
      stock: 28,
      rating: 4.8,
      reviewCount: 76,
      featured: false,
      newArrival: false,
      bestSeller: false,
      specs: {
        upper: 'Easy-wipe vegan leather with perforations',
        midsole: 'Plush antimicrobial foam insole',
        outsole: 'Durable cup rubber sole',
        drop: 'Flat stable platform',
        weight: '175g (US Kids 3Y)'
      }
    },
    {
      id: 'sv-018',
      name: 'Comet Hopper High Kids',
      slug: 'comet-hopper-high-kids',
      brand: 'CourtCraft',
      category: 'Kids\' Footwear',
      collection: 'Urban Sneakers',
      isSports: true,
      gender: 'Kids',
      description:
        'High-top court energy designed for active kids, featuring padded ankle collars, pull tabs for quick slip-on, and grippy court soles.',
      priceCents: 7800,
      originalPriceCents: 9800,
      discount: 20,
      images: [
        IMG('photo-1575537302964-96cd47c06b1b'),
        IMG('photo-1514989940723-e8e51635b782')
      ],
      colors: [
        { name: 'Crimson', hex: '#DC2626', imageIndex: 0 },
        { name: 'Black', hex: '#18181B', imageIndex: 1 }
      ],
      sizes: ['2Y', '3Y', '4Y', '5Y', '6Y'],
      stock: 19,
      rating: 4.8,
      reviewCount: 64,
      featured: false,
      newArrival: true,
      bestSeller: false,
      specs: {
        upper: 'Synthetic leather & breathable mesh collar',
        midsole: 'Shock-absorbing court foam',
        outsole: 'Pivot-circle non-marking rubber',
        drop: '5 mm kid court stance',
        weight: '205g (US Kids 4Y)'
      }
    },
    {
      id: 'sv-019',
      name: 'Tempo Max Cushion 3',
      slug: 'tempo-max-cushion-3',
      brand: 'Aether Run',
      category: 'Running Shoes',
      collection: 'Running Collection',
      isSports: true,
      gender: 'Women',
      description:
        'Maximum-stack recovery and long-run trainer with rocker geometry that glides smoothly from heel strike through toe-off.',
      priceCents: 16500,
      originalPriceCents: 19500,
      discount: 15,
      images: [
        IMG('photo-1515955656352-a1fa3ffcd111'),
        IMG('photo-1595341888016-a392ef81b7de'),
        IMG('photo-1608231387042-66d1773070a5')
      ],
      colors: [
        { name: 'Coral', hex: '#FB7185', imageIndex: 0 },
        { name: 'White', hex: '#F8FAFC', imageIndex: 1 }
      ],
      sizes: ['6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10'],
      stock: 21,
      rating: 4.9,
      reviewCount: 158,
      featured: true,
      newArrival: false,
      bestSeller: true,
      specs: {
        upper: ' Jacquard engineered breathable mesh',
        midsole: '38mm MaxCloud supercritical EVA stack',
        outsole: 'Early-stage meta-rocker rubber geometry',
        drop: '5 mm smooth rocker offset',
        weight: '232g (US Women 7.5)'
      }
    },
    {
      id: 'sv-020',
      name: 'Zenith Trail GTX',
      slug: 'zenith-trail-gtx',
      brand: 'Aether Run',
      category: 'Running Shoes',
      collection: 'Running Collection',
      isSports: true,
      gender: 'Unisex',
      description:
        'All-terrain waterproof trail runner armed with 5mm multi-directional lugs, rock-plate protection, and locked-down technical lacing.',
      priceCents: 17500,
      originalPriceCents: 17500,
      discount: 0,
      images: [
        IMG('photo-1539185441755-769473a23570'),
        IMG('photo-1460353581641-37baddab0fa2')
      ],
      colors: [
        { name: 'Olive', hex: '#4D5D3B', imageIndex: 0 },
        { name: 'Grey', hex: '#6B7280', imageIndex: 1 }
      ],
      sizes: ['7', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12'],
      stock: 17,
      rating: 4.8,
      reviewCount: 93,
      featured: false,
      newArrival: true,
      bestSeller: false,
      specs: {
        upper: 'Waterproof breathable membrane + ripstop mesh',
        midsole: 'TrailShield flexible forefoot rock plate + EVA',
        outsole: '5mm aggressive mud-shedding traction lugs',
        drop: '6 mm trail agility drop',
        weight: '286g (US 9)'
      }
    },
    {
      id: 'sv-021',
      name: 'Harbor Suede Slip-On',
      slug: 'harbor-suede-slip-on',
      brand: 'Nordic Stride',
      category: 'Casual Shoes',
      collection: 'Everyday Comfort',
      isSports: false,
      gender: 'Men',
      description:
        'Travel-friendly water-repellent suede slip-on designed for airport lounges, coastal weekends, and sockless summer comfort.',
      priceCents: 11800,
      originalPriceCents: 14800,
      discount: 20,
      images: [
        IMG('photo-1491553895911-0055eca6402d'),
        IMG('photo-1525966222134-fcfa99b8ae77')
      ],
      colors: [
        { name: 'Black', hex: '#1F1F1F', imageIndex: 0 },
        { name: 'Grey', hex: '#7C8084', imageIndex: 1 }
      ],
      sizes: ['8', '8.5', '9', '9.5', '10', '10.5', '11', '12'],
      stock: 26,
      rating: 4.6,
      reviewCount: 105,
      featured: false,
      newArrival: false,
      bestSeller: true,
      specs: {
        upper: 'Scotchgard-treated Italian suede',
        midsole: 'Microfiber-topped bamboo charcoal footbed',
        outsole: 'Siped boat-inspired non-slip rubber',
        drop: 'Flat slip-on profile',
        weight: '295g (US Men 9)'
      }
    },
    {
      id: 'sv-022',
      name: 'Verona Knit Mule',
      slug: 'verona-knit-mule',
      brand: 'SOLEVERSE Atelier',
      category: 'Casual Shoes',
      collection: 'Everyday Comfort',
      isSports: false,
      gender: 'Women',
      description:
        'Breathable zero-waste knit flat with a sculpted almond toe and machine-washable cushioned insole for effortless weekday polish.',
      priceCents: 12400,
      originalPriceCents: 12400,
      discount: 0,
      images: [
        IMG('photo-1551107696-a4b0c5a0d9a2'),
        IMG('photo-1595950653106-6c9ebd614d3a')
      ],
      colors: [
        { name: 'Ivory', hex: '#EAE5DC', imageIndex: 0 },
        { name: 'Black', hex: '#1A1A1A', imageIndex: 1 }
      ],
      sizes: ['6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10'],
      stock: 23,
      rating: 4.7,
      reviewCount: 82,
      featured: false,
      newArrival: false,
      bestSeller: false,
      specs: {
        upper: '100% recycled bottle precision-knit yarn',
        midsole: 'Removable washable cloud foam insole',
        outsole: 'Recycled carbon-free rubber sole',
        drop: '8 mm subtle comfort heel',
        weight: '180g (US Women 7.5)'
      }
    },
    {
      id: 'sv-023',
      name: 'Courtline Pro Low',
      slug: 'courtline-pro-low',
      brand: 'CourtCraft',
      category: 'Basketball Shoes',
      collection: 'Urban Sneakers',
      isSports: true,
      gender: 'Unisex',
      description:
        'Low-cut guard shoe built for razor-sharp cuts, instant court feel, and high-energy crossover stability indoors or outdoors.',
      priceCents: 14500,
      originalPriceCents: 18500,
      discount: 22,
      images: [
        IMG('photo-1579338559194-a162d19bf842'),
        IMG('photo-1552346154-21d32810aba3')
      ],
      colors: [
        { name: 'Grey', hex: '#71717A', imageIndex: 0 },
        { name: 'White', hex: '#F4F4F5', imageIndex: 1 }
      ],
      sizes: ['7', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12', '13'],
      stock: 14,
      rating: 4.8,
      reviewCount: 77,
      featured: false,
      newArrival: false,
      bestSeller: false,
      specs: {
        upper: 'Engineered woven court mesh with TPU containment',
        midsole: 'Low-to-ground ProZoom court foam',
        outsole: 'Outdoor-durable XDR multi-court rubber',
        drop: '5 mm guard court offset',
        weight: '368g (US 9.5)'
      }
    },
    {
      id: 'sv-024',
      name: 'Oslo Monochrome Sneaker',
      slug: 'oslo-monochrome-sneaker',
      brand: 'Nordic Stride',
      category: 'Sneakers',
      collection: 'Urban Sneakers',
      isSports: false,
      gender: 'Men',
      description:
        'Tonal obsidian sneaker combining matte nubuck and waxed cotton laces for an understated architectural presence.',
      priceCents: 16200,
      originalPriceCents: 16200,
      discount: 0,
      images: [
        IMG('photo-1584735175315-9d5df23860e6'),
        IMG('photo-1491553895911-0055eca6402d')
      ],
      colors: [
        { name: 'Black', hex: '#141414', imageIndex: 0 },
        { name: 'Navy', hex: '#1E293B', imageIndex: 1 }
      ],
      sizes: ['8', '8.5', '9', '9.5', '10', '10.5', '11', '12'],
      stock: 20,
      rating: 4.7,
      reviewCount: 68,
      featured: false,
      newArrival: false,
      bestSeller: false,
      specs: {
        upper: 'Water-resistant matte nubuck leather',
        midsole: 'Tonal stitched EVA comfort cupsole',
        outsole: 'Micro-ripple urban grip rubber',
        drop: 'Flat architectural stance',
        weight: '355g (US Men 9)'
      }
    },
    {
      id: 'sv-025',
      name: 'Aura Platform Court',
      slug: 'aura-platform-court',
      brand: 'SOLEVERSE Atelier',
      category: 'Sneakers',
      collection: 'Urban Sneakers',
      isSports: false,
      gender: 'Women',
      description:
        'Subtly elevated 34mm platform cupsole crafted in supple ivory calfskin with champagne gold foil branding on the heel tab.',
      priceCents: 15800,
      originalPriceCents: 19800,
      discount: 20,
      images: [
        IMG('photo-1600185365926-3a2ce3cdb9eb'),
        IMG('photo-1595341888016-a392ef81b7de')
      ],
      colors: [
        { name: 'Ivory', hex: '#F3EFE6', imageIndex: 0 },
        { name: 'White', hex: '#FFFFFF', imageIndex: 1 }
      ],
      sizes: ['6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10'],
      stock: 16,
      rating: 4.9,
      reviewCount: 129,
      featured: true,
      newArrival: true,
      bestSeller: true,
      specs: {
        upper: 'Buttery tumbled Nappa leather + gold foil heel',
        midsole: 'Hollowed featherlight 34mm platform EVA',
        outsole: 'Durable court traction rubber',
        drop: 'Zero-pitch elevated platform',
        weight: '325g (US Women 7.5)'
      }
    },
    {
      id: 'sv-026',
      name: 'Velocity Cross-Trainer X',
      slug: 'velocity-cross-trainer-x',
      brand: 'SOLEVERSE Performance',
      category: 'Running Shoes',
      collection: 'Running Collection',
      isSports: true,
      gender: 'Men',
      description:
        'Versatile gym-to-street performance shoe combining a wide stable heel for lifting with forefoot flex grooves for box jumps and sprints.',
      priceCents: 12900,
      originalPriceCents: 17500,
      discount: 26,
      images: [
        IMG('photo-1460353581641-37baddab0fa2'),
        IMG('photo-1587563871167-1ee9c731aefb')
      ],
      colors: [
        { name: 'Grey', hex: '#64748B', imageIndex: 0 },
        { name: 'Black', hex: '#171717', imageIndex: 1 }
      ],
      sizes: ['8', '8.5', '9', '9.5', '10', '10.5', '11', '12', '13'],
      stock: 8,
      rating: 4.7,
      reviewCount: 95,
      featured: false,
      newArrival: false,
      bestSeller: false,
      specs: {
        upper: 'Abrasion-resistant ballistic knit + rope guard',
        midsole: 'Dual-durometer firm heel / responsive forefoot',
        outsole: '360-degree turf & gym floor rubber wrap',
        drop: '4 mm training stability drop',
        weight: '298g (US Men 9)'
      }
    },
    {
      id: 'sv-027',
      name: 'Solstice Canvas Espadrille',
      slug: 'solstice-canvas-espadrille',
      brand: 'Nordic Stride',
      category: 'Casual Shoes',
      collection: 'Everyday Comfort',
      isSports: false,
      gender: 'Women',
      description:
        'Washed organic linen-canvas casual shoe wrapped with braided natural jute and sealed with a full rubber outsole for urban durability.',
      priceCents: 8900,
      originalPriceCents: 11900,
      discount: 25,
      images: [
        IMG('photo-1595341888016-a392ef81b7de'),
        IMG('photo-1525966222134-fcfa99b8ae77')
      ],
      colors: [
        { name: 'Ivory', hex: '#F4F1EA', imageIndex: 0 },
        { name: 'Olive', hex: '#6B7B5C', imageIndex: 1 }
      ],
      sizes: ['6', '6.5', '7', '7.5', '8', '8.5', '9', '10'],
      stock: 29,
      rating: 4.5,
      reviewCount: 58,
      featured: false,
      newArrival: false,
      bestSeller: false,
      specs: {
        upper: '12oz organic washed linen-cotton canvas',
        midsole: 'Braided Spanish jute + cushioned EVA core',
        outsole: 'Water-sealed natural crepe rubber',
        drop: 'Flat summer casual profile',
        weight: '215g (US Women 7.5)'
      }
    },
    {
      id: 'sv-028',
      name: 'Savile Double Monk Strap',
      slug: 'savile-double-monk-strap',
      brand: 'Maison Milano',
      category: 'Formal Shoes',
      collection: 'Premium Leather Collection',
      isSports: false,
      gender: 'Men',
      description:
        'Distinguished chisel-toe double monk strap finished with solid brass buckles and hand-burnished toe caps.',
      priceCents: 24800,
      originalPriceCents: 24800,
      discount: 0,
      images: [
        IMG('photo-1614252235316-8c857d38b5f4'),
        IMG('photo-1533867617858-e7b97e060509')
      ],
      colors: [
        { name: 'Burgundy', hex: '#651C24', imageIndex: 0 },
        { name: 'Black', hex: '#161616', imageIndex: 1 }
      ],
      sizes: ['8', '8.5', '9', '9.5', '10', '10.5', '11', '12'],
      stock: 7,
      rating: 4.9,
      reviewCount: 44,
      featured: false,
      newArrival: false,
      bestSeller: false,
      specs: {
        upper: 'Antiqued full-grain museum calf leather',
        midsole: 'Full leather lining with cork arch bed',
        outsole: 'Channeled leather outsole with gentleman’s corner',
        drop: '20 mm stacked heel',
        weight: '470g (US Men 9)'
      }
    },
    {
      id: 'sv-029',
      name: 'skyline Dunk Heritage',
      slug: 'skyline-dunk-heritage',
      brand: 'CourtCraft',
      category: 'Basketball Shoes',
      collection: 'Urban Sneakers',
      isSports: true,
      gender: 'Unisex',
      description:
        'Color-blocked hardwood icon reimagined with tumbled leather overlays, vintage cream midsoles, and plush padded tongues.',
      priceCents: 13900,
      originalPriceCents: 16500,
      discount: 16,
      images: [
        IMG('photo-1556906781-9a412961c28c'),
        IMG('photo-1512374382149-233c42b6a83b')
      ],
      colors: [
        { name: 'Crimson', hex: '#B91C1C', imageIndex: 0 },
        { name: 'Black', hex: '#181818', imageIndex: 1 }
      ],
      sizes: ['6', '7', '8', '8.5', '9', '9.5', '10', '11', '12'],
      stock: 15,
      rating: 4.8,
      reviewCount: 146,
      featured: false,
      newArrival: true,
      bestSeller: true,
      specs: {
        upper: 'Full-grain color-blocked court leather',
        midsole: 'EVA wedge cushion with stitched cupsole',
        outsole: 'Classic concentric pivot rubber',
        drop: '4 mm heritage court sole',
        weight: '395g (US 9)'
      }
    },
    {
      id: 'sv-030',
      name: 'nomad Desert Chukka',
      slug: 'nomad-desert-chukka',
      brand: 'Nordic Stride',
      category: 'Boots',
      collection: 'Premium Leather Collection',
      isSports: false,
      gender: 'Men',
      description:
        'Two-eyelet unlined suede chukka boot set on genuine plantation crepe soles for relaxed smart-casual versatility.',
      priceCents: 17800,
      originalPriceCents: 21500,
      discount: 17,
      images: [
        IMG('photo-1603808033192-082d6919d3e1'),
        IMG('photo-1605812860427-4024433a70fd')
      ],
      colors: [
        { name: 'Tan', hex: '#B6895B', imageIndex: 0 },
        { name: 'Olive', hex: '#5D6648', imageIndex: 1 }
      ],
      sizes: ['8', '8.5', '9', '9.5', '10', '10.5', '11', '12'],
      stock: 14,
      rating: 4.7,
      reviewCount: 61,
      featured: false,
      newArrival: false,
      bestSeller: false,
      specs: {
        upper: 'English Stead-tannery water-repellent suede',
        midsole: 'Vegetable-tanned leather insole',
        outsole: 'Natural plantation crepe rubber',
        drop: '12 mm desert boot heel',
        weight: '430g (US Men 9)'
      }
    },
    {
      id: 'sv-031',
      name: 'PulseFlow Knit Slip Trainer',
      slug: 'pulseflow-knit-slip-trainer',
      brand: 'SOLEVERSE Performance',
      category: 'Casual Shoes',
      collection: 'Everyday Comfort',
      isSports: true,
      gender: 'Unisex',
      description:
        'Laceless sock-fit commuter sneaker combining athletic rebound cushioning with clean monochrome tailoring.',
      priceCents: 11900,
      originalPriceCents: 15900,
      discount: 25,
      images: [
        IMG('photo-1587563871167-1ee9c731aefb'),
        IMG('photo-1511556532299-8f662fc26c06')
      ],
      colors: [
        { name: 'White', hex: '#F3F4F6', imageIndex: 0 },
        { name: 'Grey', hex: '#9CA3AF', imageIndex: 1 }
      ],
      sizes: ['6', '7', '8', '8.5', '9', '9.5', '10', '11', '12'],
      stock: 22,
      rating: 4.6,
      reviewCount: 88,
      featured: false,
      newArrival: false,
      bestSeller: false,
      specs: {
        upper: '4-way stretch compression rib knit',
        midsole: 'FeatherBounce EVA pod platform',
        outsole: 'High-wear heel & toe rubber zones',
        drop: '7 mm commuter comfort drop',
        weight: '225g (US 9)'
      }
    },
    {
      id: 'sv-032',
      name: 'prism Runner 2090',
      slug: 'prism-runner-2090',
      brand: 'SOLEVERSE Atelier',
      category: 'Sneakers',
      collection: 'Urban Sneakers',
      isSports: false,
      gender: 'Unisex',
      description:
        'Futuristic sculpted midsole geometry paired with translucent ripstop panels and reflective heel piping.',
      priceCents: 17200,
      originalPriceCents: 21500,
      discount: 20,
      images: [
        IMG('photo-1511556532299-8f662fc26c06'),
        IMG('photo-1600185365483-26d7a4cc7519')
      ],
      colors: [
        { name: 'Grey', hex: '#94A3B8', imageIndex: 0 },
        { name: 'Black', hex: '#171717', imageIndex: 1 }
      ],
      sizes: ['6', '7', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12'],
      stock: 10,
      rating: 4.8,
      reviewCount: 104,
      featured: true,
      newArrival: true,
      bestSeller: false,
      specs: {
        upper: 'Translucent ripstop mesh & suede mudguard',
        midsole: 'Sculpted dual-density PrismEVA wave unit',
        outsole: 'Segmented high-traction translucent rubber',
        drop: '8 mm progressive stance',
        weight: '342g (US 9)'
      }
    }
  ];

  // Normalize capitalized product titles cleanly
  PRODUCTS.forEach((p) => {
    p.name = p.name.charAt(0).toUpperCase() + p.name.slice(1);
  });

  const DEFAULT_REVIEWS = [
    {
      author: 'Marcus Vance',
      rating: 5,
      date: '2026-11-18',
      title: 'Unmatched craftsmanship right out of the box',
      body: 'Zero break-in time required. The cushioning balance and material finish feel on par with luxury European houses twice the price.'
    },
    {
      author: 'Elena Rostova',
      rating: 5,
      date: '2026-10-29',
      title: 'My daily go-to pair for 12-hour days',
      body: 'True to size with generous toe-box comfort while keeping a sleek silhouette. Already ordered a second colorway.'
    },
    {
      author: 'Devon Brooks',
      rating: 4,
      date: '2026-10-04',
      title: 'Clean aesthetic & rock-solid grip',
      body: 'Packaging, dust bag, and stitching details were spotless. Runs accurate to standard US sizing.'
    }
  ];

  const TESTIMONIALS = [
    {
      name: 'Sophia Laurent',
      initials: 'SL',
      rating: 5,
      quote:
        'The CloudDrift Air Knit completely changed my daily commute. Effortless arch support and a silhouette sleek enough to wear straight into client meetings.',
      product: 'CloudDrift Air Knit — Ivory'
    },
    {
      name: 'Daniel Sterling',
      initials: 'DS',
      rating: 5,
      quote:
        'I wore the Milano Minimalist Low across three days in Tokyo without a single hotspot. The full-grain calfskin ages beautifully.',
      product: 'Milano Minimalist Low — Tan'
    },
    {
      name: 'Amara Okafor',
      initials: 'AO',
      rating: 5,
      quote:
        'Shaved four minutes off my half-marathon PR in the AeroPulse Carbon Pro. Snappy propulsion without feeling harsh on recovery miles.',
      product: 'AeroPulse Carbon Pro — Crimson'
    }
  ];

  const COUPONS = {
    WELCOME10: {
      code: 'WELCOME10',
      type: 'percent',
      value: 10,
      minSubtotalCents: 0,
      description: '10% off your order'
    },
    STEP20: {
      code: 'STEP20',
      type: 'percent',
      value: 20,
      minSubtotalCents: 15000, // Eligible orders $150.00+
      description: '20% off orders $150+'
    },
    FREESHIP: {
      code: 'FREESHIP',
      type: 'freeship',
      value: 0,
      minSubtotalCents: 0,
      description: 'Complimentary Standard Shipping'
    }
  };

  // Currency & formatting utilities (integer cents -> USD string)
  const formatCurrency = (cents) => {
    const safeCents = Number.isFinite(cents) ? Math.round(cents) : 0;
    const sign = safeCents < 0 ? '-' : '';
    const abs = Math.abs(safeCents);
    const dollars = Math.floor(abs / 100);
    const rem = String(abs % 100).padStart(2, '0');
    return `${sign}$${dollars.toLocaleString('en-US')}.${rem}`;
  };

  const escapeHtml = (str) => {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  Soleverse.data = {
    PRODUCTS,
    DEFAULT_REVIEWS,
    TESTIMONIALS,
    COUPONS,
    FALLBACK_IMAGE: 'assets/images/products/fallback-shoe.svg',
    getProductById(id) {
      return PRODUCTS.find((p) => p.id === id) || null;
    },
    getProductBySlug(slug) {
      return PRODUCTS.find((p) => p.slug === slug) || null;
    }
  };

  Soleverse.utils = {
    formatCurrency,
    escapeHtml
  };
})(window);

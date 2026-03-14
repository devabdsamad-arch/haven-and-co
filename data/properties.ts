export type Property = {
  id:          string
  name:        string
  location:    string
  city:        string
  country:     string
  price:       string
  priceRaw:    number        // for sorting / filtering
  beds:        number
  baths:       number
  sqft:        number
  type:        'Villa' | 'Penthouse' | 'Manor' | 'Estate' | 'Chalet'
  status:      'For Sale' | 'For Rent' | 'New Build'
  featured:    boolean
  description: string
  image:       string        // hero / card image
  gallery:     string[]      // additional photos for single property page
  amenities:   string[]
}

const properties: Property[] = [
  {
    id:       'obsidian-villa',
    name:     'The Obsidian Villa',
    location: 'Lahore, Pakistan',
    city:     'Lahore',
    country:  'Pakistan',
    price:    'PKR 450M',
    priceRaw: 450000000,
    beds:     5,
    baths:    6,
    sqft:     8200,
    type:     'Villa',
    status:   'For Sale',
    featured: true,
    description:
      'A masterclass in contemporary architecture, The Obsidian Villa stands as a monument to restraint and precision. Floor-to-ceiling obsidian glass panels frame panoramic views across the city, while the interiors — conceived by a Geneva-based atelier — move between raw concrete, aged walnut, and hand-hammered bronze. The infinity pool extends the horizon seamlessly into the landscape beyond.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBWcGaS2fYEaJicGXycvOWjN_ZkXzmUO3XDC1SYA0W3x_QGcWBLm3XCg0EZtYn7jXXsZ57nT_hYNtHuXt50n9SSm2rlqwFgUE49R3OxxCGhK35K7mN3c8ef5FmGotVmzxWOKZpkHOK7lkpcUUyeR5NbDPTRieYi2x3n1WFDX2BxcKdw-1vcQ3tb_Ut5BE-iPl84e9Bb0o38apmhNBAMcc9EO16es-27LXfiWqdylAaD6OHSfBpA5K3AIw2Uta009Z_SNta98sn__sg',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
    ],
    amenities: ['Infinity Pool', 'Home Cinema', 'Wine Cellar', 'Staff Quarters', 'Smart Home', 'Private Gym', 'Rooftop Terrace', '4-Car Garage'],
  },
  {
    id:       'lakeside-manor',
    name:     'Lakeside Manor',
    location: 'Geneva, Switzerland',
    city:     'Geneva',
    country:  'Switzerland',
    price:    'PKR 820M',
    priceRaw: 820000000,
    beds:     7,
    baths:    8,
    sqft:     12400,
    type:     'Manor',
    status:   'For Sale',
    featured: true,
    description:
      'Set on the shores of Lake Geneva with direct water access, Lakeside Manor is a rare 19th-century estate meticulously restored by one of Europe\'s most celebrated preservation architects. Original parquet floors, soaring plasterwork ceilings, and hand-painted murals coexist with discreetly integrated modern infrastructure. The grounds extend to four hectares of formal gardens, a private boathouse, and a climate-controlled orangery.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAhStT9p1OUzsGB3fAkEzwDsEcR-YoEPxtyLDv3w6PmwrZZLM2cogC0i28qcmQgVzVjAEDx-zwzyc961p6wEx1WlvMALDgDq3Id0wDFmU7xamvL8_mChPDMavvn9QVj8Ca8gM3LwOkAvvJVMXuieULF7DJz3DRzJd35Ht1uKTuaLQvvsBeixvrSRm0F3yKT20lwVUKeTKcfRNfqEa1cKP61bhoGpsWJ5GSNwiPEjA3G4PceymvkwtzRSju5Ny76qoYwJ3FbgRhHNew',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=1200&q=80',
    ],
    amenities: ['Private Boathouse', 'Formal Gardens', 'Orangery', 'Wine Cellar', 'Guest Cottage', 'Heated Pool', 'Staff Quarters', 'Helipad'],
  },
  {
    id:       'ivory-penthouse',
    name:     'Ivory Penthouse',
    location: 'Dubai, UAE',
    city:     'Dubai',
    country:  'UAE',
    price:    'PKR 310M',
    priceRaw: 310000000,
    beds:     4,
    baths:    5,
    sqft:     6800,
    type:     'Penthouse',
    status:   'For Sale',
    featured: true,
    description:
      'Occupying the entire crown of one of Downtown Dubai\'s most architecturally distinguished towers, the Ivory Penthouse redefines what sky-high living can mean. Interiors by a Milan-based studio dissolve the boundary between inside and outside through a palette of bleached limestone, ivory linen, and burnished gold. The wraparound terrace surveys the full arc of the Dubai skyline from Burj Khalifa to the Gulf.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDr4qBLcZkyo13wb3HfYta0doH-zWgSsb7tNbIJ5yHLNuWi8czB17cfzGK-PXayIWwQrzLubpD26I58F4S8kBR_aP4Qv6sr4WhvYbVor36wN3wQGWrsVM26Znk9zH9qSs9YGbWzQwFm8oCn4LhyXGIPRuUi6bEsbbrG-o_OzBThMgg4Kv31dUqHCbs6NRU5RDQLo-RLDEb1YAWvTCBbxujAMNguMN9Hu4KkgW4oe3kgwWp7DivYaQiRgmhVeyVUF4HIpvimJTaSde4',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80',
    ],
    amenities: ['Wraparound Terrace', 'Private Pool', 'Home Automation', 'Concierge', 'Spa Suite', 'Chef\'s Kitchen', 'Private Elevator', 'Panoramic Views'],
  },
  {
    id:       'amalfi-estate',
    name:     'Villa Serena',
    location: 'Amalfi Coast, Italy',
    city:     'Amalfi',
    country:  'Italy',
    price:    'PKR 1.1B',
    priceRaw: 1100000000,
    beds:     6,
    baths:    7,
    sqft:     9800,
    type:     'Villa',
    status:   'For Sale',
    featured: false,
    description:
      'Carved into the cliffs above Positano, Villa Serena has been in one family for three generations before coming to market for the first time. Cascading terraces of lemon groves and bougainvillea lead down to a private sea-access pool. The interiors retain the soul of the original 18th-century construction — majolica-tiled floors, barrel-vaulted ceilings, arched loggias — while accommodating every modern comfort with complete discretion.',
    image:
      'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=1200&q=80',
    ],
    amenities: ['Sea-Access Pool', 'Private Beach', 'Lemon Groves', 'Wine Cellar', 'Boat Mooring', 'Roof Terrace', 'Historic Cellars', 'Caretaker\'s Lodge'],
  },
  {
    id:       'london-townhouse',
    name:     'Chester Square Residence',
    location: 'London, United Kingdom',
    city:     'London',
    country:  'United Kingdom',
    price:    'PKR 680M',
    priceRaw: 680000000,
    beds:     5,
    baths:    5,
    sqft:     7100,
    type:     'Estate',
    status:   'For Sale',
    featured: false,
    description:
      'A landmark stucco-fronted townhouse on one of Belgravia\'s most coveted private gardens squares. The property has been comprehensively redesigned by a RIBA award-winning practice, retaining its Grade II* listed façade and principal room proportions while introducing a lateral extension, lower-ground leisure suite, and a double-height glass pavilion opening onto the private garden.',
    image:
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=1200&q=80',
    ],
    amenities: ['Private Garden', 'Lower-Ground Spa', 'Glass Pavilion', 'Cinema Room', 'Wine Cellar', 'Staff Flat', 'Gated Parking', 'Garden Square Access'],
  },
  {
    id:       'tokyo-penthouse',
    name:     'Azabu Penthouse',
    location: 'Tokyo, Japan',
    city:     'Tokyo',
    country:  'Japan',
    price:    'PKR 540M',
    priceRaw: 540000000,
    beds:     3,
    baths:    4,
    sqft:     5400,
    type:     'Penthouse',
    status:   'For Sale',
    featured: false,
    description:
      'Rising above the rooftops of Minato\'s most exclusive neighbourhood, the Azabu Penthouse distills the Japanese philosophy of ma — considered negative space — into a residential experience of extraordinary calm. Interiors by a Tokyo-based architect reference traditional Sukiya-zukuri construction through sliding shoji screens, hand-plastered walls, and a bespoke garden terrace planted by one of Japan\'s most celebrated landscape studios.',
    image:
      'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=1200&q=80',
    ],
    amenities: ['Garden Terrace', 'Tea Room', 'Meditation Garden', 'Concierge', 'Private Lift', 'Smart Home', 'City Views', 'Zen Bath'],
  },
  {
    id:       'cote-dazur-villa',
    name:     'Villa Cap Ferrat',
    location: 'Côte d\'Azur, France',
    city:     'Côte d\'Azur',
    country:  'France',
    price:    'PKR 940M',
    priceRaw: 940000000,
    beds:     8,
    baths:    9,
    sqft:     14200,
    type:     'Villa',
    status:   'For Sale',
    featured: false,
    description:
      'On the most exclusive peninsula in the Mediterranean, Villa Cap Ferrat commands 180-degree sea views from its elevated position above Saint-Jean-Cap-Ferrat. The estate encompasses the main residence, two guest pavilions, a full wellness complex, a 25-metre infinity pool, and private sea access via a gated cliff path. Redesigned by a Cannes-based atelier, the interiors are an exercise in Riviera classicism — terracotta, limestone, and antique fabrics sourced from Lyon\'s finest mills.',
    image:
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?w=1200&q=80',
    ],
    amenities: ['25m Infinity Pool', 'Guest Pavilions', 'Wellness Complex', 'Private Sea Access', 'Helipad', 'Wine Cave', 'Caretaker\'s Lodge', 'Boathouse'],
  },
  {
    id:       'new-york-penthouse',
    name:     'The Hudson Penthouse',
    location: 'New York, USA',
    city:     'New York',
    country:  'USA',
    price:    'PKR 760M',
    priceRaw: 760000000,
    beds:     4,
    baths:    5,
    sqft:     7600,
    type:     'Penthouse',
    status:   'For Sale',
    featured: false,
    description:
      'Spanning the full top floor of a landmarked Tribeca building, The Hudson Penthouse is one of downtown Manhattan\'s most significant residential offerings. Original cast-iron columns and exposed brick — hallmarks of the building\'s 1890s industrial heritage — anchor a 6,000-square-foot loft reimagined by a Pritzker Prize-winning architect. Three private terraces frame views of the Hudson River, the Brooklyn Bridge, and the Statue of Liberty.',
    image:
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=1200&q=80',
    ],
    amenities: ['3 Private Terraces', 'Hudson River Views', 'Industrial Heritage', 'Concierge', 'Private Garage', 'Wine Room', 'Chef\'s Kitchen', 'Home Office'],
  },
  {
    id:       'sydney-waterfront',
    name:     'Harbour Crown Estate',
    location: 'Sydney, Australia',
    city:     'Sydney',
    country:  'Australia',
    price:    'PKR 590M',
    priceRaw: 590000000,
    beds:     5,
    baths:    6,
    sqft:     8900,
    type:     'Estate',
    status:   'For Sale',
    featured: false,
    description:
      'Poised on the waterfront in Point Piper — Sydney\'s most exclusive enclave — Harbour Crown Estate delivers unobstructed views of the Opera House, the Harbour Bridge, and the open Pacific. The residence was purpose-built by one of Australia\'s most respected architectural practices as a private commission. Its interiors explore a dialogue between the Pacific landscape and the precision of Japanese craft, executed in sandstone, pale timber, and woven natural stone.',
    image:
      'https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?w=1200&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80',
    ],
    amenities: ['Harbour Views', 'Private Jetty', 'Infinity Pool', 'Boathouse', 'Tennis Court', 'Guest Cottage', 'Wine Cellar', 'Outdoor Kitchen'],
  },
]

export default properties

// ── Helpers ───────────────────────────────────────────────────────────────────

export const featuredProperties = properties.filter(p => p.featured)

export const allCities    = [...new Set(properties.map(p => p.city))]
export const allTypes     = [...new Set(properties.map(p => p.type))] as Property['type'][]
export const allStatuses  = [...new Set(properties.map(p => p.status))] as Property['status'][]

export function getPropertyById(id: string): Property | undefined {
  return properties.find(p => p.id === id)
}

export function getSimilarProperties(id: string, count = 3): Property[] {
  const current = getPropertyById(id)
  if (!current) return []
  return properties
    .filter(p => p.id !== id && (p.city === current.city || p.type === current.type))
    .slice(0, count)
}
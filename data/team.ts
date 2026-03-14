export type TeamMember = {
  id:          string
  name:        string
  title:       string
  location:    string
  bio:         string
  image:       string
  specialisms: string[]
  email:       string
}

const team: TeamMember[] = [
  {
    id:       'eleanor-ashworth',
    name:     'Eleanor Ashworth',
    title:    'Founding Partner',
    location: 'London',
    bio:      'With over two decades advising ultra-high-net-worth clients across four continents, Eleanor founded Haven & Co on the belief that the finest properties deserve an agency of equal distinction. She holds an MA in Architectural History from the Courtauld Institute.',
    image:    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80',
    specialisms: ['Off-Market Acquisitions', 'Historic Estates', 'Europe'],
    email:    'eleanor@havenandco.com',
  },
  {
    id:       'james-blackwood',
    name:     'James Blackwood',
    title:    'Senior Partner — Middle East',
    location: 'Dubai',
    bio:      'James leads Haven & Co\'s Middle Eastern operations from Dubai, having orchestrated some of the region\'s most significant private residential transactions. His network spans royal families, sovereign wealth funds, and the Gulf\'s most influential developers.',
    image:    'https://lh3.googleusercontent.com/aida-public/AB6AXuAVk2ugK7heOXI4q8K25JxOykur_mbAmbQ4M3HDKdcQowFNiVTaArcluUKHSKI0piTpLzBlvYnKi7vIDTHABcFHHNC7RuFMqEgb99uMl-qcz7aWyMekblbUh1Ea71LFfeRZk6VPKk0FJ3k1ljJPuX2_jE_gsFTMs_eZhgRIRMO0aAfzn6IWrd3FDiQxUiAKI67YfpmOfA8yt64bu40W2fSAe0fyP9KEb6BOeaK5w3XEoC8UxZG0u1CSHvDbanAyD9GuFxzJwpep6fU',
    specialisms: ['Penthouse Acquisitions', 'New Developments', 'Middle East'],
    email:    'james@havenandco.com',
  },
  {
    id:       'sophia-chen',
    name:     'Sophia Chen',
    title:    'Partner — Asia Pacific',
    location: 'Tokyo',
    bio:      'Sophia brings rare fluency in both the cultural nuances and legal frameworks governing luxury residential acquisition across Japan, Singapore, and Australia. A graduate of Tokyo University and LSE, she has advised collectors and institutions with equal facility.',
    image:    'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80',
    specialisms: ['Japan', 'Singapore', 'Cultural Advisory'],
    email:    'sophia@havenandco.com',
  },
  {
    id:       'raphael-moreau',
    name:     'Raphaël Moreau',
    title:    'Partner — Continental Europe',
    location: 'Geneva',
    bio:      'Based between Geneva and Paris, Raphaël specialises in the historic estates and Riviera villas that define Continental European luxury. His background in conservation architecture gives him an unmatched eye for structural integrity, provenance, and hidden potential.',
    image:    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
    specialisms: ['French Riviera', 'Historic Chateaux', 'Conservation'],
    email:    'raphael@havenandco.com',
  },
  {
    id:       'isabella-romano',
    name:     'Isabella Romano',
    title:    'Head of Client Relations',
    location: 'London',
    bio:      'Isabella orchestrates the client experience across every Haven & Co engagement, ensuring that discretion, responsiveness, and exceptional service are constants regardless of geography or transaction scale. She previously held senior roles at Sotheby\'s and Christie\'s.',
    image:    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80',
    specialisms: ['Client Experience', 'Private Sales', 'Global Coordination'],
    email:    'isabella@havenandco.com',
  },
  {
    id:       'marcus-sullivan',
    name:     'Marcus Sullivan',
    title:    'Head of New Developments',
    location: 'New York',
    bio:      'Marcus leads Haven & Co\'s relationships with the world\'s most significant residential developers, curating an off-plan portfolio that spans New York, Miami, London, and the emerging luxury markets of Southeast Asia. He holds an MBA from Wharton.',
    image:    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80',
    specialisms: ['New Developments', 'Off-Plan', 'Americas'],
    email:    'marcus@havenandco.com',
  },
]

export default team
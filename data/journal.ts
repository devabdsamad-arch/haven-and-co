export type JournalPost = {
  id:       string
  category: string
  date:     string
  title:    string
  excerpt:  string
  image:    string
  readTime: string
}

const journalPosts: JournalPost[] = [
  {
    id:       'architecture-of-restraint',
    category: 'Design',
    date:     'March 2025',
    title:    'The Architecture of Restraint: Why Less Defines Luxury in 2025',
    excerpt:  'The most coveted residences of the moment share a defining quality — they do not shout. As the global ultra-prime market matures, the architects and developers setting the agenda have abandoned spectacle in favour of something far more difficult to achieve: perfect quietude.',
    image:    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    readTime: '6 min read',
  },
  {
    id:       'waterfront-estates-guide',
    category: 'Markets',
    date:     'February 2025',
    title:    "Waterfront Estates: A Buyer's Guide to the World's Most Coveted Coastlines",
    excerpt:  'From the limestone cliffs of the Amalfi Coast to the sheltered coves of the Côte d\'Azur, waterfront property has always commanded a premium. But not all water is created equal. Understanding what drives value — and what undermines it — requires a level of intelligence that goes well beyond the view.',
    image:    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
    readTime: '8 min read',
  },
  {
    id:       'private-view-tokyo',
    category: 'Locations',
    date:     'January 2025',
    title:    "Private View: How Tokyo Became the World's Most Discreet Luxury Market",
    excerpt:  'For decades, Tokyo\'s ultra-prime residential market remained largely invisible to international buyers — not because the properties were unremarkable, but because the culture of discretion surrounding them was near-impenetrable. That is beginning to change, and Haven & Co has a front-row seat.',
    image:    'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
    readTime: '7 min read',
  },
  {
    id:       'art-of-acquisition',
    category: 'Advisory',
    date:     'December 2024',
    title:    'The Art of Acquisition: Navigating Off-Market Property at the Ultra-Prime Level',
    excerpt:  'The most extraordinary properties rarely appear on any public listing. They trade between parties whose agents have spent years building the kind of trust that allows a conversation to happen before a decision is made. This is the world Haven & Co was built to navigate.',
    image:    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    readTime: '5 min read',
  },
  {
    id:       'riviera-rising',
    category: 'Markets',
    date:     'November 2024',
    title:    "Riviera Rising: Cap Ferrat and the Return of the Grand Villa",
    excerpt:  'After a decade in which the apartment towers of Monaco dominated Côte d\'Azur investment, the pendulum has swung. Grand villas on the Cap — with their gardens, their gates, and their sense of another era — are commanding prices not seen since the early 2000s.',
    image:    'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80',
    readTime: '6 min read',
  },
  {
    id:       'material-world',
    category: 'Design',
    date:     'October 2024',
    title:    'Material World: The Stones, Woods, and Textiles Defining Luxury Interiors',
    excerpt:  'Calacatta Borghini marble. Shou Sugi Ban timber. Handwoven linen from a 300-year-old Belgian mill. The materials chosen for a home at this level are never accidental — they are a language, and learning to read them reveals everything about a property\'s ambition and integrity.',
    image:    'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
    readTime: '7 min read',
  },
]

export default journalPosts

export const featuredPosts = journalPosts.slice(0, 3)
import { Review } from '../types';

export const initialReviews: Review[] = [
  {
    id: 'rev-1',
    bookId: 'bk-01',
    reviewerName: 'Hannah Bergstrom',
    reviewerLocation: 'Copenhagen, DK',
    rating: 5,
    title: 'Like stepping into a lantern-lit observatory at dusk',
    comment:
      'I finished The Glass Observatory over a single rainy weekend and spent the next morning sitting quietly with the final paragraph. Elena Vance writes atmosphere better than almost anyone working today. (Sample demo review)',
    date: '2025-02-14',
    verifiedPurchase: true,
    helpfulCount: 34,
  },
  {
    id: 'rev-2',
    bookId: 'bk-01',
    reviewerName: 'David Park',
    reviewerLocation: 'Toronto, CA',
    rating: 5,
    title: 'The clothbound hardcover feels like an heirloom',
    comment:
      'Beyond the lyrical story, the Bookora edition paper stock and sewn binding are extraordinary. Every chapter opens smoothly and stays flat on the table beside tea. (Sample demo review)',
    date: '2025-01-29',
    verifiedPurchase: true,
    helpfulCount: 19,
  },
  {
    id: 'rev-3',
    bookId: 'bk-02',
    reviewerName: 'Sofia Rossi',
    reviewerLocation: 'Milan, IT',
    rating: 5,
    title: 'Atmospheric dark academia perfection',
    comment:
      'Julian Thorne turns library provenance notes into genuine late-night suspense. I missed my train stop twice reading chapter twelve. (Sample demo review)',
    date: '2025-02-02',
    verifiedPurchase: true,
    helpfulCount: 28,
  },
  {
    id: 'rev-4',
    bookId: 'bk-03',
    reviewerName: 'Claire Bennett',
    reviewerLocation: 'Austin, US',
    rating: 5,
    title: 'Instant summer comfort in hardcover form',
    comment:
      'I could practically smell the lemon trees and warm limestone steps. Sharp banter, deeply lovable characters, and zero rushed conflict. (Sample demo review)',
    date: '2025-01-18',
    verifiedPurchase: true,
    helpfulCount: 41,
  },
  {
    id: 'rev-5',
    bookId: 'bk-04',
    reviewerName: 'Liam O’Connor',
    reviewerLocation: 'Dublin, IE',
    rating: 4,
    title: 'Refreshingly calm approach to creative work',
    comment:
      'No shouty productivity hacks—just grounded, architectural metaphors that genuinely shifted how I block my morning hours. (Sample demo review)',
    date: '2025-01-09',
    verifiedPurchase: true,
    helpfulCount: 15,
  },
  {
    id: 'rev-6',
    bookId: 'bk-05',
    reviewerName: 'Mei-Ling Zhou',
    reviewerLocation: 'Singapore, SG',
    rating: 5,
    title: 'Poetic sci-fi with a warm beating heart',
    comment:
      'Marcus Chen gives us dunes that sing and lighthouses built on hope rather than ruin. Easily my favorite speculative read of the year. (Sample demo review)',
    date: '2025-02-11',
    verifiedPurchase: true,
    helpfulCount: 22,
  },
  {
    id: 'rev-7',
    bookId: 'bk-06',
    reviewerName: 'Arthur Pendelton',
    reviewerLocation: 'Bath, UK',
    rating: 5,
    title: 'A triumph of botanical storytelling',
    comment:
      'Gorgeous historical vignettes paired with archival detail. I ordered a second copy immediately as a gift for my mother’s garden studio. (Sample demo review)',
    date: '2025-01-25',
    verifiedPurchase: true,
    helpfulCount: 17,
  },
  {
    id: 'rev-8',
    bookId: 'bk-09',
    reviewerName: 'Yuki Tanaka',
    reviewerLocation: 'Osaka, JP',
    rating: 5,
    title: 'Warm, glowing folklore fantasy',
    comment:
      'Reading Lanterns of Kanazawa felt like walking along the canal at twilight with roasted green tea in hand. Utterly enchanting. (Sample demo review)',
    date: '2025-02-07',
    verifiedPurchase: true,
    helpfulCount: 26,
  },
];

export const TESTIMONIALS = [
  {
    id: 't-1',
    quote:
      'BOOKORA feels like stumbling into your favorite Parisian corner bookshop on a Sunday morning—only delivered straight to your door wrapped in cream tissue.',
    name: 'Isabel Lindholm',
    role: 'Architect & Monthly Member',
    location: 'Stockholm',
    favoriteBook: 'The Glass Observatory',
  },
  {
    id: 't-2',
    quote:
      'Their editorial mood collections rescued me from months of scrolling generic bestseller lists. Every single staff pick has landed gently on my permanent shelf.',
    name: 'Samuel Adeyemi',
    role: 'Documentary Filmmaker',
    location: 'London',
    favoriteBook: 'The Quiet Architect',
  },
  {
    id: 't-3',
    quote:
      'I gifted three books from The Romance Edit and Under $15 shelves—the paper quality, thoughtful curation, and effortless layout make browsing a genuine pleasure.',
    name: 'Nora Kowalski',
    role: 'Independent Ceramicist',
    location: 'Vienna',
    favoriteBook: 'Salt & Sunlight',
  },
];

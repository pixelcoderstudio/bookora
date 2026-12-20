export type BookCategory =
  | 'Fiction'
  | 'Romance'
  | 'Mystery'
  | 'Fantasy'
  | 'Science Fiction'
  | 'Business'
  | 'Self-Development'
  | 'Biography'
  | 'History'
  | "Children's Books"
  | 'Education';

export type BookFormat = 'Hardcover' | 'Paperback' | 'Signed Edition' | 'Audiobook';

export type CoverStyle =
  | 'art-frame'
  | 'cloth-border'
  | 'arch-window'
  | 'editorial-stripe'
  | 'split-duotone'
  | 'botanical-plate';

export type CoverMotif =
  | 'sunburst'
  | 'compass'
  | 'crescent'
  | 'arch'
  | 'wave'
  | 'leaf'
  | 'diamond'
  | 'spiral'
  | 'star'
  | 'lines'
  | 'eye'
  | 'feather';

export interface Book {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  authorId: string;
  authorName: string;
  category: BookCategory;
  tags: string[];
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  bestseller?: boolean;
  bestsellerRank?: number;
  newArrival?: boolean;
  featured?: boolean;
  editorsPick?: boolean;
  inStock: boolean;
  language: string;
  publisher: string;
  publicationYear: number;
  pages: number;
  isbn: string;
  formats: BookFormat[];
  description: string;
  excerpt: string;
  moods: string[];
  coverImage?: string;
  palette: {
    bg: string;
    accent: string;
    text: string;
    secondary: string;
  };
  coverStyle: CoverStyle;
  motif: CoverMotif;
  editionLabel?: string;
}

export interface Author {
  id: string;
  slug: string;
  name: string;
  location: string;
  primaryGenre: BookCategory;
  genres: BookCategory[];
  bio: string;
  longBio: string;
  quote: string;
  portraitUrl: string;
  awards: string[];
  socialHandle: string;
  featured?: boolean;
  bornYear: number;
}

export interface Collection {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  curatorNote: string;
  bgColor: string;
  textColor: string;
  accentColor: string;
  moodTag?: string;
  heroImage?: string;
  featuredBookIds: string[];
  badge: string;
}

export interface Review {
  id: string;
  bookId: string;
  reviewerName: string;
  reviewerLocation: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
  helpfulCount: number;
  isUserSubmitted?: boolean;
}

export type ArticleCategory =
  | 'Reading Recommendations'
  | 'Author Interviews'
  | 'Book Reviews'
  | 'Reading Habits'
  | 'Literary Discoveries';

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: ArticleCategory;
  authorName: string;
  authorRole: string;
  publishedDate: string;
  readTime: string;
  imageUrl: string;
  featured?: boolean;
  tags: string[];
}

export interface CartItem {
  bookId: string;
  format: BookFormat;
  quantity: number;
  unitPrice: number;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault?: boolean;
}

export interface OrderItemSnapshot {
  bookId: string;
  title: string;
  authorName: string;
  format: BookFormat;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  date: string;
  status: 'Confirmed (Demo)' | 'Preparing (Demo)' | 'Shipped (Demo)' | 'Delivered (Demo)';
  items: OrderItemSnapshot[];
  subtotal: number;
  shipping: number;
  discount: number;
  couponCode?: string;
  total: number;
  deliveryMethod: string;
  paymentMethod: string;
  shippingAddress: Omit<Address, 'id' | 'label' | 'isDefault'>;
  customerEmail: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  memberSince: string;
  favoriteGenres: BookCategory[];
  newsletterOptIn: boolean;
  readingGoal: number;
  booksReadThisYear: number;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'info' | 'warning';
}

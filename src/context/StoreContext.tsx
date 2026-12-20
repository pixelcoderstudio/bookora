import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Address,
  Book,
  BookFormat,
  CartItem,
  Order,
  Review,
  ToastMessage,
  UserProfile,
} from '../types';
import { books, FORMAT_PRICE_DELTA, getBookById } from '../data/books';
import { initialReviews } from '../data/reviews';

export const AVAILABLE_COUPONS: Record<
  string,
  { label: string; type: 'percent' | 'freeship'; value: number }
> = {
  BOOKORA15: { label: '15% off your order (Demo)', type: 'percent', value: 15 },
  CHAPTER10: { label: '10% off your order (Demo)', type: 'percent', value: 10 },
  FREESHIP: { label: 'Free Standard Shipping (Demo)', type: 'freeship', value: 0 },
};

const DEFAULT_PROFILE: UserProfile = {
  fullName: 'Evelyn Sinclair',
  email: 'evelyn.sinclair@example.com',
  phone: '+1 (555) 239-4810',
  memberSince: 'March 2024',
  favoriteGenres: ['Fiction', 'Mystery', 'History'],
  newsletterOptIn: true,
  readingGoal: 24,
  booksReadThisYear: 9,
};

const DEFAULT_ADDRESSES: Address[] = [
  {
    id: 'addr-1',
    label: 'Home (Demo)',
    fullName: 'Evelyn Sinclair',
    street: '418 Linden Courtyard, Apt 3B',
    city: 'Portland',
    state: 'OR',
    postalCode: '97205',
    country: 'United States',
    isDefault: true,
  },
  {
    id: 'addr-2',
    label: 'Studio (Demo)',
    fullName: 'Evelyn Sinclair',
    street: '82 Harbor Lane, Suite 204',
    city: 'Seattle',
    state: 'WA',
    postalCode: '98101',
    country: 'United States',
    isDefault: false,
  },
];

const DEFAULT_ORDERS: Order[] = [
  {
    id: 'BKR-84210',
    date: 'February 04, 2025',
    status: 'Delivered (Demo)',
    items: [
      {
        bookId: 'bk-01',
        title: 'The Glass Observatory',
        authorName: 'Elena Vance',
        format: 'Hardcover',
        quantity: 1,
        unitPrice: 24.0,
      },
      {
        bookId: 'bk-03',
        title: 'Salt & Sunlight',
        authorName: 'Camille Moreau',
        format: 'Paperback',
        quantity: 1,
        unitPrice: 14.0,
      },
    ],
    subtotal: 38.0,
    shipping: 4.95,
    discount: 0,
    total: 42.95,
    deliveryMethod: 'Standard Courier (4–6 days)',
    paymentMethod: 'Demo Card ending in 4242',
    shippingAddress: {
      fullName: 'Evelyn Sinclair',
      street: '418 Linden Courtyard, Apt 3B',
      city: 'Portland',
      state: 'OR',
      postalCode: '97205',
      country: 'United States',
    },
    customerEmail: 'evelyn.sinclair@example.com',
  },
];

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function getFormatPrice(book: Book, format: BookFormat): number {
  const delta = FORMAT_PRICE_DELTA[format] ?? 0;
  return Math.max(8, Number((book.price + delta).toFixed(2)));
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  reviews: Review[];
  orders: Order[];
  addresses: Address[];
  profile: UserProfile;
  couponCode: string;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  quickViewBook: Book | null;
  toasts: ToastMessage[];
  cartCount: number;
  wishlistCount: number;
  cartSubtotal: number;
  cartShipping: number;
  cartDiscount: number;
  cartTotal: number;
  setIsCartOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  setQuickViewBook: (book: Book | null) => void;
  addToCart: (bookId: string, format?: BookFormat, quantity?: number, openDrawer?: boolean) => void;
  removeFromCart: (bookId: string, format: BookFormat) => void;
  updateCartQuantity: (bookId: string, format: BookFormat, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  toggleWishlist: (bookId: string) => void;
  isInWishlist: (bookId: string) => boolean;
  moveWishlistToCart: (bookId: string) => void;
  addReview: (review: Omit<Review, 'id' | 'date' | 'verifiedPurchase' | 'helpfulCount' | 'isUserSubmitted'>) => void;
  markReviewHelpful: (reviewId: string) => void;
  placeOrder: (orderData: Omit<Order, 'id' | 'date' | 'status'>) => Order;
  updateProfile: (updates: Partial<UserProfile>) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  subscribeNewsletter: (email: string) => boolean;
  addToast: (title: string, description?: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
  resetDemoData: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const KEYS = {
  cart: 'bookora_cart_v1',
  wishlist: 'bookora_wishlist_v1',
  reviews: 'bookora_reviews_v1',
  orders: 'bookora_orders_v1',
  addresses: 'bookora_addresses_v1',
  profile: 'bookora_profile_v1',
  coupon: 'bookora_coupon_v1',
  subscribers: 'bookora_subscribers_v1',
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() =>
    safeRead<CartItem[]>(KEYS.cart, [
      { bookId: 'bk-01', format: 'Hardcover', quantity: 1, unitPrice: 24.0 },
    ])
  );
  const [wishlist, setWishlist] = useState<string[]>(() =>
    safeRead<string[]>(KEYS.wishlist, ['bk-02', 'bk-06'])
  );
  const [reviews, setReviews] = useState<Review[]>(() =>
    safeRead<Review[]>(KEYS.reviews, initialReviews)
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    safeRead<Order[]>(KEYS.orders, DEFAULT_ORDERS)
  );
  const [addresses, setAddresses] = useState<Address[]>(() =>
    safeRead<Address[]>(KEYS.addresses, DEFAULT_ADDRESSES)
  );
  const [profile, setProfile] = useState<UserProfile>(() =>
    safeRead<UserProfile>(KEYS.profile, DEFAULT_PROFILE)
  );
  const [couponCode, setCouponCode] = useState<string>(() =>
    safeRead<string>(KEYS.coupon, '')
  );
  const [subscribers, setSubscribers] = useState<string[]>(() =>
    safeRead<string[]>(KEYS.subscribers, [])
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewBook, setQuickViewBook] = useState<Book | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.cart, JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.wishlist, JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.reviews, JSON.stringify(reviews));
    } catch {}
  }, [reviews]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.orders, JSON.stringify(orders));
    } catch {}
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.addresses, JSON.stringify(addresses));
    } catch {}
  }, [addresses]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.profile, JSON.stringify(profile));
    } catch {}
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.coupon, JSON.stringify(couponCode));
    } catch {}
  }, [couponCode]);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.subscribers, JSON.stringify(subscribers));
    } catch {}
  }, [subscribers]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (title: string, description?: string, type: ToastMessage['type'] = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, description, type }]);
      setTimeout(() => dismissToast(id), 3600);
    },
    [dismissToast]
  );

  const addToCart = useCallback(
    (bookId: string, format?: BookFormat, quantity = 1, openDrawer = false) => {
      const book = getBookById(bookId);
      if (!book) return;
      if (!book.inStock) {
        addToast('Currently out of stock', `${book.title} is awaiting its next printing.`, 'warning');
        return;
      }
      const chosenFormat = format || book.formats[0] || 'Hardcover';
      const unitPrice = getFormatPrice(book, chosenFormat);

      setCart((prev) => {
        const idx = prev.findIndex((item) => item.bookId === bookId && item.format === chosenFormat);
        if (idx > -1) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: Math.min(20, updated[idx].quantity + quantity),
          };
          return updated;
        }
        return [...prev, { bookId, format: chosenFormat, quantity, unitPrice }];
      });

      addToast('Added to bag', `${book.title} (${chosenFormat})`, 'success');
      if (openDrawer) setIsCartOpen(true);
    },
    [addToast]
  );

  const removeFromCart = useCallback(
    (bookId: string, format: BookFormat) => {
      const book = getBookById(bookId);
      setCart((prev) => prev.filter((i) => !(i.bookId === bookId && i.format === format)));
      if (book) {
        addToast('Removed from bag', book.title, 'info');
      }
    },
    [addToast]
  );

  const updateCartQuantity = useCallback(
    (bookId: string, format: BookFormat, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(bookId, format);
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.bookId === bookId && item.format === format
            ? { ...item, quantity: Math.min(20, quantity) }
            : item
        )
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setCouponCode('');
  }, []);

  const applyCoupon = useCallback(
    (rawCode: string) => {
      const code = rawCode.trim().toUpperCase();
      if (AVAILABLE_COUPONS[code]) {
        setCouponCode(code);
        addToast(`Coupon ${code} applied`, AVAILABLE_COUPONS[code].label, 'success');
        return true;
      }
      addToast('Invalid demo coupon', 'Try BOOKORA15, CHAPTER10, or FREESHIP.', 'warning');
      return false;
    },
    [addToast]
  );

  const removeCoupon = useCallback(() => {
    setCouponCode('');
    addToast('Coupon removed', undefined, 'info');
  }, [addToast]);

  const toggleWishlist = useCallback(
    (bookId: string) => {
      const book = getBookById(bookId);
      setWishlist((prev) => {
        const exists = prev.includes(bookId);
        if (exists) {
          addToast('Removed from wishlist', book?.title, 'info');
          return prev.filter((id) => id !== bookId);
        }
        addToast('Saved to wishlist', book?.title, 'success');
        return [bookId, ...prev];
      });
    },
    [addToast]
  );

  const isInWishlist = useCallback((bookId: string) => wishlist.includes(bookId), [wishlist]);

  const moveWishlistToCart = useCallback(
    (bookId: string) => {
      const book = getBookById(bookId);
      if (!book) return;
      addToCart(bookId, book.formats[0], 1, false);
      setWishlist((prev) => prev.filter((id) => id !== bookId));
    },
    [addToCart]
  );

  const addReview = useCallback(
    (
      newReview: Omit<
        Review,
        'id' | 'date' | 'verifiedPurchase' | 'helpfulCount' | 'isUserSubmitted'
      >
    ) => {
      const review: Review = {
        ...newReview,
        id: `rev-u-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        verifiedPurchase: false,
        helpfulCount: 0,
        isUserSubmitted: true,
      };
      setReviews((prev) => [review, ...prev]);
      addToast('Thank you for reviewing!', 'Your demo review has been saved locally.', 'success');
    },
    [addToast]
  );

  const markReviewHelpful = useCallback((reviewId: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, helpfulCount: r.helpfulCount + 1 } : r))
    );
  }, []);

  const placeOrder = useCallback(
    (orderData: Omit<Order, 'id' | 'date' | 'status'>): Order => {
      const id = `BKR-${Math.floor(10000 + Math.random() * 90000)}`;
      const date = new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: '2-digit',
        year: 'numeric',
      });
      const order: Order = {
        ...orderData,
        id,
        date,
        status: 'Confirmed (Demo)',
      };
      setOrders((prev) => [order, ...prev]);
      setCart([]);
      setCouponCode('');
      addToast('Demo order placed!', `Confirmation #${id}`, 'success');
      return order;
    },
    [addToast]
  );

  const updateProfile = useCallback(
    (updates: Partial<UserProfile>) => {
      setProfile((prev) => ({ ...prev, ...updates }));
      addToast('Profile updated', 'Changes saved to browser storage.', 'success');
    },
    [addToast]
  );

  const addAddress = useCallback(
    (address: Omit<Address, 'id'>) => {
      const newAddr: Address = { ...address, id: `addr-${Date.now()}` };
      setAddresses((prev) => {
        if (newAddr.isDefault) {
          return [newAddr, ...prev.map((a) => ({ ...a, isDefault: false }))];
        }
        return [...prev, newAddr];
      });
      addToast('Address saved', newAddr.label, 'success');
    },
    [addToast]
  );

  const removeAddress = useCallback(
    (id: string) => {
      setAddresses((prev) => prev.filter((a) => a.id !== id));
      addToast('Address removed', undefined, 'info');
    },
    [addToast]
  );

  const setDefaultAddress = useCallback((id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  }, []);

  const subscribeNewsletter = useCallback(
    (email: string) => {
      const trimmed = email.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        addToast('Invalid email', 'Please enter a valid email address.', 'warning');
        return false;
      }
      if (subscribers.includes(trimmed)) {
        addToast('Already subscribed', 'Thank you for being part of BOOKORA.', 'info');
        return true;
      }
      setSubscribers((prev) => [...prev, trimmed]);
      addToast('Welcome to BOOKORA!', 'Your reading letter subscription is saved (demo).', 'success');
      return true;
    },
    [subscribers, addToast]
  );

  const resetDemoData = useCallback(() => {
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
    setCart([{ bookId: 'bk-01', format: 'Hardcover', quantity: 1, unitPrice: 24.0 }]);
    setWishlist(['bk-02', 'bk-06']);
    setReviews(initialReviews);
    setOrders(DEFAULT_ORDERS);
    setAddresses(DEFAULT_ADDRESSES);
    setProfile(DEFAULT_PROFILE);
    setCouponCode('');
    setSubscribers([]);
    addToast('Demo state reset', 'All localStorage data restored to default.', 'info');
  }, [addToast]);

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const wishlistCount = wishlist.length;
  const cartSubtotal = Number(
    cart.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0).toFixed(2)
  );

  const activeCoupon = couponCode ? AVAILABLE_COUPONS[couponCode] : null;
  const baseShipping = cartSubtotal === 0 || cartSubtotal >= 55 ? 0 : 4.95;
  const cartShipping = activeCoupon?.type === 'freeship' ? 0 : baseShipping;
  const cartDiscount =
    activeCoupon?.type === 'percent'
      ? Number(((cartSubtotal * activeCoupon.value) / 100).toFixed(2))
      : 0;
  const cartTotal = Number(Math.max(0, cartSubtotal - cartDiscount + cartShipping).toFixed(2));

  // Verify initial cart items still exist
  useEffect(() => {
    const valid = cart.filter((item) => books.some((b) => b.id === item.bookId));
    if (valid.length !== cart.length) setCart(valid);
  }, []);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        reviews,
        orders,
        addresses,
        profile,
        couponCode,
        isCartOpen,
        isSearchOpen,
        quickViewBook,
        toasts,
        cartCount,
        wishlistCount,
        cartSubtotal,
        cartShipping,
        cartDiscount,
        cartTotal,
        setIsCartOpen,
        setIsSearchOpen,
        setQuickViewBook,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        applyCoupon,
        removeCoupon,
        toggleWishlist,
        isInWishlist,
        moveWishlistToCart,
        addReview,
        markReviewHelpful,
        placeOrder,
        updateProfile,
        addAddress,
        removeAddress,
        setDefaultAddress,
        subscribeNewsletter,
        addToast,
        dismissToast,
        resetDemoData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
};

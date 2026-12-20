import { Collection } from '../types';

export const collections: Collection[] = [
  {
    id: 'col-romance',
    slug: 'the-romance-edit',
    title: 'The Romance Edit',
    subtitle: 'Slow-burn letters, coastal summers & quiet courage',
    description:
      'Sun-drenched love stories built on sharp dialogue, unhurried tenderness, and places you will wish you could book a ferry to tomorrow.',
    curatorNote:
      'Chosen for evenings with chilled white wine, open windows, and a longing for generous endings.',
    bgColor: '#F3DAD6',
    textColor: '#24211F',
    accentColor: '#F07862',
    moodTag: 'Lost in Romance',
    heroImage: '/images/cover-salt-sunlight.jpg',
    featuredBookIds: ['bk-03', 'bk-07', 'bk-19', 'bk-28', 'bk-40'],
    badge: 'Curated Romance',
  },
  {
    id: 'col-dark-academia',
    slug: 'dark-academia',
    title: 'Dark Academia',
    subtitle: 'Rainy quadrangles, wax seals & hidden manuscripts',
    description:
      'Atmospheric mysteries and literary page-turners unfolding inside locked Oxford cellars, Viennese conservatories, and midnight bookshops.',
    curatorNote:
      'Best read beneath a brass desk lamp while rain patters steadily against the glass.',
    bgColor: '#24211F',
    textColor: '#FAF7F0',
    accentColor: '#E9B94F',
    moodTag: 'Mystery After Dark',
    heroImage: '/images/cover-velvet-archive.jpg',
    featuredBookIds: ['bk-02', 'bk-11', 'bk-17', 'bk-21', 'bk-29', 'bk-41'],
    badge: 'After Dark',
  },
  {
    id: 'col-life-changing',
    slug: 'books-that-change-your-life',
    title: 'Books That Change Your Life',
    subtitle: 'Calm craft, enduring habits & sharper thinking',
    description:
      'Thoughtful nonfiction devoid of loud hype—guides on creative rhythm, commonplace notebooks, humane leadership, and designing serene days.',
    curatorNote:
      'We keep a pencil beside every book on this shelf. Expect plenty of underlined margins.',
    bgColor: '#E9B94F',
    textColor: '#24211F',
    accentColor: '#254D3D',
    moodTag: 'Mind & Motivation',
    heroImage: '/images/cover-quiet-architect.jpg',
    featuredBookIds: ['bk-04', 'bk-10', 'bk-13', 'bk-18', 'bk-24', 'bk-26', 'bk-31', 'bk-37'],
    badge: 'Essential Nonfiction',
  },
  {
    id: 'col-fantasy',
    slug: 'fantasy-worlds',
    title: 'Fantasy Worlds',
    subtitle: 'Paper spirits, clockwork orchards & singing dunes',
    description:
      'Painterly speculative fiction and folklore fantasy brimming with wonder, craftsmanship, and unforgettable invented landscapes.',
    curatorNote:
      'Where botanical magic meets astronomical longing—escape far beyond ordinary maps.',
    bgColor: '#254D3D',
    textColor: '#FAF7F0',
    accentColor: '#F3DAD6',
    moodTag: 'Dream Beyond Reality',
    heroImage: '/images/cover-paper-meridian.jpg',
    featuredBookIds: ['bk-05', 'bk-09', 'bk-15', 'bk-16', 'bk-27', 'bk-30', 'bk-36', 'bk-42'],
    badge: 'Imaginative',
  },
  {
    id: 'col-weekend',
    slug: 'weekend-reads',
    title: 'Weekend Reads',
    subtitle: 'Crisp, transporting books finished in two quiet mornings',
    description:
      'Tightly paced novels, cozy mysteries, and alpine journeys sized perfectly for a Saturday train ride or a blanket-fort Sunday.',
    curatorNote:
      'Every edition here comes in under 320 pages—zero filler, pure narrative glow.',
    bgColor: '#F07862',
    textColor: '#FAF7F0',
    accentColor: '#FAF7F0',
    moodTag: 'Stories of Adventure',
    heroImage: '/images/cover-wild-ridge.jpg',
    featuredBookIds: ['bk-07', 'bk-08', 'bk-14', 'bk-17', 'bk-18', 'bk-34', 'bk-36', 'bk-39'],
    badge: 'Quick Escapes',
  },
  {
    id: 'col-under-15',
    slug: 'under-15',
    title: 'Under $15',
    subtitle: 'Pocket paperbacks & timeless stories at friendly prices',
    description:
      'Build your bedside stack generously without stretching the budget. Every volume here is priced under $15 with our signature packing wrap.',
    curatorNote:
      'Ideal for tucking into a canvas tote, gifting a friend, or sampling a brand-new genre.',
    bgColor: '#E6DBC9',
    textColor: '#24211F',
    accentColor: '#F07862',
    featuredBookIds: ['bk-14', 'bk-17', 'bk-18', 'bk-19', 'bk-25', 'bk-28', 'bk-34', 'bk-36', 'bk-39', 'bk-41'],
    badge: 'Value Shelf',
  },
  {
    id: 'col-editors',
    slug: 'editors-favorites',
    title: "Editor's Favorites",
    subtitle: 'The clothbound editions our booksellers press into every hand',
    description:
      'Our personal canon of the year: books we stayed up past 2 a.m. finishing, reread twice, and placed on the centerpiece table by the front window.',
    curatorNote:
      'Updated seasonally by the independent editorial desk at BOOKORA.',
    bgColor: '#2B3A42',
    textColor: '#FAF7F0',
    accentColor: '#E9B94F',
    heroImage: '/images/cover-glass-observatory.jpg',
    featuredBookIds: ['bk-01', 'bk-02', 'bk-03', 'bk-06', 'bk-09', 'bk-12', 'bk-42'],
    badge: 'Staff Canon',
  },
  {
    id: 'col-new',
    slug: 'new-and-noteworthy',
    title: 'New & Noteworthy',
    subtitle: 'Fresh arrivals direct from our favorite independent presses',
    description:
      'First printings, debut voices, and richly illustrated hardcovers arriving on our oak tables this month.',
    curatorNote:
      'Free bookplate sticker included on selected hardcover first editions.',
    bgColor: '#5C4438',
    textColor: '#FAF7F0',
    accentColor: '#F3DAD6',
    heroImage: '/images/cover-northern-flora.jpg',
    featuredBookIds: ['bk-08', 'bk-09', 'bk-12', 'bk-15', 'bk-21', 'bk-23', 'bk-25', 'bk-27', 'bk-31', 'bk-40', 'bk-42'],
    badge: 'Just Landed',
  },
];

export const MOOD_CARDS = [
  {
    title: 'Lost in Romance',
    subtitle: 'Letters, longing & sunlit steps',
    bgColor: '#F3DAD6',
    textColor: '#24211F',
    collectionSlug: 'the-romance-edit',
    coverPreview: '/images/cover-salt-sunlight.jpg',
    bookCount: 5,
  },
  {
    title: 'Mystery After Dark',
    subtitle: 'Archives, shadows & twists',
    bgColor: '#24211F',
    textColor: '#FAF7F0',
    collectionSlug: 'dark-academia',
    coverPreview: '/images/cover-velvet-archive.jpg',
    bookCount: 6,
  },
  {
    title: 'Dream Beyond Reality',
    subtitle: 'Folklore, stars & distant dunes',
    bgColor: '#254D3D',
    textColor: '#FAF7F0',
    collectionSlug: 'fantasy-worlds',
    coverPreview: '/images/cover-paper-meridian.jpg',
    bookCount: 8,
  },
  {
    title: 'Mind & Motivation',
    subtitle: 'Calm craft & creative clarity',
    bgColor: '#E9B94F',
    textColor: '#24211F',
    collectionSlug: 'books-that-change-your-life',
    coverPreview: '/images/cover-quiet-architect.jpg',
    bookCount: 8,
  },
  {
    title: 'Stories of Adventure',
    subtitle: 'Alpine ridges & open seas',
    bgColor: '#F07862',
    textColor: '#FAF7F0',
    collectionSlug: 'weekend-reads',
    coverPreview: '/images/cover-wild-ridge.jpg',
    bookCount: 8,
  },
];

export const getCollectionBySlug = (slug: string) =>
  collections.find((c) => c.slug === slug);

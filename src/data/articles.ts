import { Article, ArticleCategory } from '../types';

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  'Reading Recommendations',
  'Author Interviews',
  'Book Reviews',
  'Reading Habits',
  'Literary Discoveries',
];

export const articles: Article[] = [
  {
    id: 'art-01',
    slug: 'art-of-slow-sunday-reading',
    title: 'The Quiet Architecture of a Slow Sunday Reading Ritual',
    excerpt:
      'How clearing ninety uninterrupted morning minutes—with ceramic warmth, natural light, and no notifications—transforms every chapter into sanctuary.',
    content: [
      'We often speak about reading as a race against tall bedside stacks and annual targets. Yet the books that linger deepest inside memory rarely arrive during hurried commutes between calendar blocks. They reveal themselves on quiet mornings when sunlight moves unhurried across wooden floorboards.',
      'Begin by choosing a single physical chair that belongs strictly to stories—never to email or newsfeeds. Keep a sharpened cedar pencil and a stack of small cream page flags beside it. Even a folded postcard doubles nicely as a bookmark that gently ages alongside the chapter.',
      'When your phone rests in another room, reading stamina returns far faster than expected. Within twenty minutes, the frantic cadence of short-form scrolling quiets, replaced by the steadier rhythm of paragraphs written to breathe.',
    ],
    category: 'Reading Habits',
    authorName: 'Fiona Hart',
    authorRole: 'Contributing Essayist',
    publishedDate: 'February 18, 2025',
    readTime: '6 min read',
    imageUrl: '/images/editorial-reading-desk.jpg',
    featured: true,
    tags: ['Slow Reading', 'Morning Rituals', 'Focus'],
  },
  {
    id: 'art-02',
    slug: 'in-conversation-with-elena-vance',
    title: 'Brass Lenses & Fog: Inside the Writing Room of Elena Vance',
    excerpt:
      'The author of The Glass Observatory speaks about Scottish winter weather, archival notebooks, and why every fictional room needs a window.',
    content: [
      'Elena Vance writes every first draft inside an attic study overlooking rooftops in Edinburgh, surrounded by nineteenth-century star charts and three mismatched brass desk lamps.',
      '“People ask whether I outline tightly,” she laughs over chamomile tea. “Usually I begin with a weather report and a single forgotten object—like an unopened envelope tucked behind an observatory clock.”',
      'For Vance, atmospheric fiction never treats place as mere backdrop. The fog rolling across the loch shapes what characters confess, what they withhold, and how softly they return home.',
    ],
    category: 'Author Interviews',
    authorName: 'Margot Laurent',
    authorRole: 'Senior Editor',
    publishedDate: 'February 12, 2025',
    readTime: '8 min read',
    imageUrl:
      'https://images.pexels.com/photos/29963167/pexels-photo-29963167.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    tags: ['Interview', 'Fiction', 'Process'],
  },
  {
    id: 'art-03',
    slug: 'eight-atmospheric-mysteries-after-dark',
    title: 'Eight Atmospheric Mysteries Built for Rainy Autumn Evenings',
    excerpt:
      'From candlelit Oxford archives to mist-covered Tuscan villas, these literary whodunits trade loud chases for unforgettable ambiance.',
    content: [
      'The finest rainy-day mysteries invite readers to linger inside wood-paneled libraries long after the culprit steps out of shadow. They savor tea cups, marbled endpapers, and unreliable scholars.',
      'Start with Julian Thorne’s The Velvet Archive for crisp Oxford intrigue, then wander south to Elena Vance’s The Cypress Secret where art restoration uncovers centuries-old fresco lies.',
      'Pair any of these editions with early dusk, woolen socks, and a warm mug—you may find yourself pausing merely to prolong the final fifty pages.',
    ],
    category: 'Reading Recommendations',
    authorName: 'Arthur Reid',
    authorRole: 'Curator, Mystery Shelf',
    publishedDate: 'February 05, 2025',
    readTime: '5 min read',
    imageUrl:
      'https://images.pexels.com/photos/14678802/pexels-photo-14678802.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    tags: ['Dark Academia', 'Mystery', 'Curated List'],
  },
  {
    id: 'art-04',
    slug: 'inside-bookora-flagship-shelves',
    title: 'Designing a Bookstore That Feels Like a Calm Living Room',
    excerpt:
      'A behind-the-scenes look at warm oak shelving, linen-bound tables, and why white space matters just as much as the books themselves.',
    content: [
      'Too many retail bookstores overwhelm visitors with fluorescent aisles and towering discount bins. At BOOKORA, we took the opposite path: fewer stacks, generous light, and thoughtful editorial groupings.',
      'Every oak table invites unhurried discovery—arranged not strictly by alphabet, but by reading mood, season, and quiet conversation between neighboring titles.',
    ],
    category: 'Literary Discoveries',
    authorName: 'BOOKORA Editorial',
    authorRole: 'House Journal',
    publishedDate: 'January 29, 2025',
    readTime: '4 min read',
    imageUrl: '/images/editorial-bookshop.jpg',
    tags: ['Design', 'Architecture', 'Bookshops'],
  },
  {
    id: 'art-05',
    slug: 'review-atlas-of-vanishing-gardens',
    title: 'Review: Mateo Silva’s Luminous Atlas of Vanishing Gardens',
    excerpt:
      'A breathtaking tour through lost palm houses, herbarium trunks, and the dreamers who preserved rare blooms across turbulent centuries.',
    content: [
      'Mateo Silva accomplishes something rare in cultural history: scholarly depth paired with prose gentle enough to read aloud on a porch swing.',
      'Each chapter reconstructs a vanished sanctuary from surviving letters and pressed leaves, reminding us that gardens are living libraries written in soil and patience.',
    ],
    category: 'Book Reviews',
    authorName: 'Nadia Al-Mansoor',
    authorRole: 'Guest Critic',
    publishedDate: 'January 22, 2025',
    readTime: '6 min read',
    imageUrl:
      'https://images.pexels.com/photos/10008304/pexels-photo-10008304.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    tags: ['History', 'Botany', 'Review'],
  },
  {
    id: 'art-06',
    slug: 'how-to-keep-a-commonplace-book',
    title: 'How to Begin a Lifelong Commonplace Notebook in Ten Minutes',
    excerpt:
      'Forget rigid templates. Here is the timeless humanist method for collecting unforgettable lines, recipes, quotes, and wandering thoughts.',
    content: [
      'Long before digital bookmarking apps existed, Renaissance scholars, poets, and botanists carried thick linen notebooks into which they copied striking sentences alongside reflections.',
      'Choose unlined cream paper that welcomes ink warmly. Write down the date, the author’s name, and one line explaining why the sentence made you pause.',
    ],
    category: 'Reading Habits',
    authorName: 'Fiona Hart',
    authorRole: 'Contributing Essayist',
    publishedDate: 'January 17, 2025',
    readTime: '5 min read',
    imageUrl:
      'https://images.pexels.com/photos/28921759/pexels-photo-28921759.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    tags: ['Notebooks', 'Journaling', 'Habits'],
  },
  {
    id: 'art-07',
    slug: 'six-novels-set-by-the-mediterranean',
    title: 'Six Novels Saturated with Salt Air & Mediterranean Sunlight',
    excerpt:
      'Pack your imagination for Lisbon trams, Amalfi lemon terraces, and late ferries across pale turquoise water.',
    content: [
      'When grey winter lingers too long, Mediterranean fiction serves as an immediate window east—warming the afternoon with citrus groves, terracotta walls, and unhurried dinners.',
      'Camille Moreau’s Salt & Sunlight anchors our summer table alongside Lisbon by Candlelight and Nadia Al-Mansoor’s sunlit architectural biographies.',
    ],
    category: 'Reading Recommendations',
    authorName: 'Camille Moreau',
    authorRole: 'Guest Curator',
    publishedDate: 'January 12, 2025',
    readTime: '5 min read',
    imageUrl:
      'https://images.pexels.com/photos/20092855/pexels-photo-20092855.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    tags: ['Travel', 'Summer', 'Romance'],
  },
  {
    id: 'art-08',
    slug: 'marcus-chen-on-hopeful-sci-fi',
    title: 'Why Speculative Fiction Needs More Craftspeople & Less Ruin',
    excerpt:
      'Marcus Chen reflects on oceanography, desert lighthouses, and imagining distant futures filled with human tenderness.',
    content: [
      'For decades, science fiction equated seriousness with bleakness. Marcus Chen gently turns that premise on its head inside The Paper Meridian and Velvet Tides.',
      '“Imagining how humans repair, map, and care for fragile worlds demands far sharper imagination than merely watching them crumble,” Chen notes.',
    ],
    category: 'Author Interviews',
    authorName: 'Margot Laurent',
    authorRole: 'Senior Editor',
    publishedDate: 'January 06, 2025',
    readTime: '7 min read',
    imageUrl:
      'https://images.pexels.com/photos/8263075/pexels-photo-8263075.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    tags: ['Sci-Fi', 'Interview', 'Hope'],
  },
  {
    id: 'art-09',
    slug: 'forgotten-women-bookbinders-of-europe',
    title: 'The Quiet Legacy of Nineteenth-Century Women Bookbinders',
    excerpt:
      'Rediscovering the guild craftspeople who brought marbled endpapers, gold-leaf tooling, and delicate linen spines into fine press publishing.',
    content: [
      'Inside historic auction catalogs, clothbound spines often credit only the press proprietor. Yet ledger sheets reveal bustling studios where women artisans mastered intricate blind-stamping and silk headband sewing.',
      'Today’s independent press revival owes much of its tactile beauty directly to their quiet mastery.',
    ],
    category: 'Literary Discoveries',
    authorName: 'Mateo Silva',
    authorRole: 'History Contributor',
    publishedDate: 'December 28, 2024',
    readTime: '7 min read',
    imageUrl:
      'https://images.pexels.com/photos/36322081/pexels-photo-36322081.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    tags: ['Craft', 'Bookbinding', 'History'],
  },
  {
    id: 'art-10',
    slug: 'review-lanterns-of-kanazawa',
    title: 'Review: Lanterns of Kanazawa Shimmers Like Gold Leaf at Dusk',
    excerpt:
      'Sora Takahashi’s folklore fantasy captures seasonal quietude, cedar smoke, and unforgettable paper spirits.',
    content: [
      'Few fantasy debuts trust silence as deeply as Lanterns of Kanazawa. Rather than racing between battles, Sora Takahashi lets tea steep and rain gather along moss roofs.',
      'By the final lantern festival, readers feel they have walked every bridge of Kanazawa themselves.',
    ],
    category: 'Book Reviews',
    authorName: 'Clara Lindqvist',
    authorRole: 'Guest Reviewer',
    publishedDate: 'December 19, 2024',
    readTime: '5 min read',
    imageUrl:
      'https://images.pexels.com/photos/7095568/pexels-photo-7095568.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    tags: ['Fantasy', 'Folklore', 'Review'],
  },
  {
    id: 'art-11',
    slug: 'building-a-reading-habit-without-burnout',
    title: 'Why Abandoning a Book Early Can Make You a Better Reader',
    excerpt:
      'Permission to set down chapters that do not sing right now—making generous space for the stories waiting quietly behind them.',
    content: [
      'A reading life stretches across decades, yet guilt often keeps us trapped inside books we stopped enjoying on page sixty.',
      'Think of your nightstand not as an obligation checklist, but as an open dinner table. Come back next winter if a voice did not match today’s weather.',
    ],
    category: 'Reading Habits',
    authorName: 'Amara Okafor',
    authorRole: 'Essayist',
    publishedDate: 'December 11, 2024',
    readTime: '4 min read',
    imageUrl:
      'https://images.pexels.com/photos/35433674/pexels-photo-35433674.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    tags: ['Mindset', 'Reading Tips'],
  },
  {
    id: 'art-12',
    slug: 'cozy-independent-bookshops-amsterdam-kyoto',
    title: 'Postcards from Five Quiet Neighborhood Bookshops Worldwide',
    excerpt:
      'Timber staircases in Amsterdam, arched courtyard shelves in Lisbon, and tucked-away poetry rooms in Kyoto.',
    content: [
      'Independent bookshops share a subtle international language: creaking floors, handwritten staff recommendation cards, and the comforting rustle of unhurried discovery.',
      'Here are five unforgettable rooms where hours disappear effortlessly beside warm coffee.',
    ],
    category: 'Literary Discoveries',
    authorName: 'BOOKORA Editorial',
    authorRole: 'Travel Dispatch',
    publishedDate: 'December 04, 2024',
    readTime: '6 min read',
    imageUrl:
      'https://images.pexels.com/photos/32445696/pexels-photo-32445696.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    tags: ['Travel', 'Bookshops'],
  },
  {
    id: 'art-13',
    slug: 'under-15-paperbacks-worth-gifting',
    title: 'Ten Pocket Paperbacks Under $15 That Punch Far Above Their Price',
    excerpt:
      'Thoughtful hostess gifts, train-ride companions, and luminous short novels priced kindly for generous sharing.',
    content: [
      'Gifting a book requires no grand occasion—only noticing a friend’s favorite season or weekend mood.',
      'From Fox & the Bakery Clock to Cabin Above the Treeline, every pocket edition on this list arrives ready to slip into a tote.',
    ],
    category: 'Reading Recommendations',
    authorName: 'Arthur Reid',
    authorRole: 'Staff Curator',
    publishedDate: 'November 27, 2024',
    readTime: '4 min read',
    imageUrl:
      'https://images.pexels.com/photos/7837258/pexels-photo-7837258.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    tags: ['Gifts', 'Value', 'Paperbacks'],
  },
  {
    id: 'art-14',
    slug: 'review-the-quiet-architect',
    title: 'Review: The Quiet Architect Offers Permission to Slow Down',
    excerpt:
      'Amara Okafor distills design wisdom into calm, actionable pages for overworked creatives and founders.',
    content: [
      'Rather than offering another rigid morning routine stopwatch, The Quiet Architect examines how light, margins, and empty afternoons protect original thought.',
      'It is the rare business-adjacent book that feels genuinely restorative to read before sleep.',
    ],
    category: 'Book Reviews',
    authorName: 'Devon Brooks',
    authorRole: 'Contributor',
    publishedDate: 'November 18, 2024',
    readTime: '5 min read',
    imageUrl:
      'https://images.pexels.com/photos/6787056/pexels-photo-6787056.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    tags: ['Nonfiction', 'Design', 'Review'],
  },
  {
    id: 'art-15',
    slug: 'clara-lindqvist-on-writing-for-curious-kids',
    title: 'Clara Lindqvist on Drawing Foxes, Warmth & Read-Aloud Magic',
    excerpt:
      'The Swedish printmaker-turned-author explains why children deserve gentle humor and timeless visual craft.',
    content: [
      '“Children spot condescension instantly,” Clara Lindqvist smiles from her Gothenburg print studio. “Write with real curiosity about bakery clocks and muddy boots, and grown-ups will love reading it aloud ten times over.”',
      'Her newest story, The Winter Teacup, brings woodblock softness to every page.',
    ],
    category: 'Author Interviews',
    authorName: 'Margot Laurent',
    authorRole: 'Senior Editor',
    publishedDate: 'November 10, 2024',
    readTime: '6 min read',
    imageUrl:
      'https://images.pexels.com/photos/4305634/pexels-photo-4305634.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    tags: ['Children’s Books', 'Interview'],
  },
];

export const getArticleBySlug = (slug: string) =>
  articles.find((a) => a.slug === slug);

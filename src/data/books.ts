// The Ed Stauffer Legacy Editions — catalogue data.
//
// Synopses are the client's official copy: do not edit them. Hooks are drafts
// awaiting approval. Anything marked TODO is waiting on the client and must
// render as "coming soon" or be hidden — never invented.

export const GENRES = ["Crime & Detective", "Thriller", "Supernatural", "Western", "Holiday", "Comedy"] as const;
export type Genre = (typeof GENRES)[number];

export type BookStatus = "available" | "forthcoming";

export interface Praise {
  quote: string;
  source: string;
}

export interface BuyLinks {
  amazon?: string;
  bn?: string;
  bookshop?: string;
  other?: { label: string; url: string };
}

export interface Book {
  slug: string;
  title: string;
  subtitle?: string;
  genre: Genre;
  tags: string[];
  setting?: string;
  hook: string;
  /** One entry per paragraph. */
  synopsis: string[];
  /** One entry per paragraph. */
  excerpt?: string[];
  /** One entry per paragraph. */
  editorsNote?: string[];
  themes: string[];
  contentNotes: string[];
  praise: Praise[];
  formats: string[];
  isbn?: string;
  pages?: number;
  buyLinks: BuyLinks;
  cover: string;
  featured?: boolean;
  status: BookStatus;
  order: number;
}

// TODO (all titles): buy links, ISBNs, formats, page counts, excerpts,
// editor's notes, themes and praise — awaiting the client.
const pending = {
  themes: [],
  praise: [],
  formats: [],
  buyLinks: {},
} satisfies Partial<Book>;

export const books: Book[] = [
  {
    ...pending,
    slug: "cory-two-trees",
    title: "Cory Two Trees",
    genre: "Crime & Detective",
    tags: ["crime", "detective"],
    buyLinks: {
  other: {
    label: "BUY NOW!",
    url: "https://shop.ingramspark.com/b/084?params=9GqFuQm1V4y1GgsHU4PNexJtdPQy0t9hth92uyFeo3l",
  },
},
    // setting: TODO
    hook: "One missing girl. Four deaths. A deputy who won't stop until he connects them.", // DRAFT — client to approve
    synopsis: [
      "Assigned to investigate a runaway missing girl, Deputy Two Trees stumbles upon a dead fetus, a murdered state trooper, and a female victim killed by a hit-and-run driver. During his investigation of the missing girl he is almost killed. Through skill and hard work he ties all four deaths together.",
    ],
    contentNotes: ["violence", "death of an infant"],
    cover: "/images/covers/cory-two-trees.jpg",
    status: "available",
    order: 1,
  },
  {
    ...pending,
    slug: "the-disappearing-money",
    title: "The Disappearing Money",
    genre: "Crime & Detective",
    tags: ["crime", "mystery"],
    buyLinks: {
  other: {
    label: "BUY NOW!",
    url: "https://shop.ingramspark.com/b/084?params=WBPh4oKvGNKUdVq4Qu2dWO96vnlFojU9T6K0bYcnAAj",
  },
},
    setting: "Colorado mountains",
    hook: "A fortune vanished from a plane crash. He found it — then it vanished again.", // DRAFT — client to approve
    synopsis: [
      "In the Colorado mountains, a large sum of money disappeared from a crashed plane. Years later the money has not been found and there are no suspects. Detective Marcus Rothman, a passenger on the plane, takes his girlfriend for a week's vacation to the Colorado mountains where the plane crashed, and they do a little searching. By pure luck they find one of several suitcases of money. Before they can turn it in, it disappears. Can he find the missing money, and who took it?",
    ],
    contentNotes: [],
    cover: "/images/covers/the-disappearing-money.jpg",
    status: "available",
    order: 2,
  },
  {
    ...pending,
    slug: "your-soul-to-keep",
    title: "Your Soul to Keep",
    genre: "Supernatural",
    tags: ["supernatural", "dark fantasy"],
     buyLinks: {
  other: {
    label: "BUY NOW!",
    url: "https://shop.ingramspark.com/b/084?params=EpmLh5o2ERG6YUjQFj2HtEPanlsjgTXwFVNR6AfxLD9",
  },
},
    setting: "Across the world, across millennia",
    hook: "A reaper who has never questioned his master begins to question everything.", // DRAFT — client to approve
    synopsis: [
      "Good and evil have always existed, and the battle between Heaven and Hell has been waged since before humankind's earliest memories. Agents of this unending war move hidden across the world, searching for and claiming souls to fill their ranks. They scour battlefields, haunt dark alleys, and appear at the bedsides of the dying. They dwell among the oblivious masses — and anyone could be an agent.",
      "Hellerman is one of these shadows, a reaper who descends upon the dying to procure souls for his master. For millennia, he has walked the earth unquestioning, moving from remote villages to sprawling modern metropolises. But when a chance encounter shows him what it truly means to be cared for, his unyielding loyalty cracks. Now, a new battle begins — this time inside his own soul — and the outcome will alter the destiny of both worlds.",
    ],
    contentNotes: [],
    cover: "/images/covers/your-soul-to-keep.jpg",
    status: "available",
    order: 3,
  },
  {
    ...pending,
    slug: "the-butchers-helper",
    title: "The Butcher's Helper",
    genre: "Western",
    tags: ["western", "frontier justice"],
      buyLinks: {
  other: {
    label: "BUY NOW!",
    url: "https://shop.ingramspark.com/b/084?params=XU8KGRieMqNyzLs05PhQFZ9EIkT3pe5TvTwLTHQkrPm",
  },
},
    setting: "Crooked Creek, Wyoming",
    hook: "Mistaken for a gunfighter, he's left for dead — and the town's crooked lawmen aren't finished.", // DRAFT — client to approve
    synopsis: [
      "Gabriel Jennings travels to Crooked Creek, Wyoming, where he is severely beaten by corrupt deputies who mistake him for a gunfighter. While recovering under the care of local butcher Quang Lee and his daughter Mai, he becomes entangled in the town's fight against lawless lawmen.",
    ],
    contentNotes: ["violence"],
    cover: "/images/covers/the-butchers-helper.jpg",
    status: "available",
    order: 4,
  },
  {
    ...pending,
    slug: "below-zero-interrupted",
    title: "Below Zero Interrupted",
    genre: "Thriller",
    tags: ["thriller", "survival"],
     buyLinks: {
  other: {
    label: "BUY NOW!",
    url: "https://shop.ingramspark.com/b/084?params=o4pvMdLunP5WYw20gtU1tA7dYEMZfGQkOUBVMjIJO28",
  },
},
    setting: "Remote Alaska",
    hook: "He came to the Alaskan wilderness for solitude. The snow brought uninvited guests.", // DRAFT — client to approve
    synopsis: [
      "Author Jason Carver moved to a secluded cabin in Alaska, miles from anywhere, intent on writing. When it got cold and snowed, he began having second thoughts when uninvited guests dropped in. Not only could he not leave, but he also had to learn to deal with and solve the problems his guests brought.",
    ],
    contentNotes: [],
    cover: "/images/covers/below-zero-interrupted.jpg",
    status: "available",
    order: 5,
  },
  {
    ...pending,
    slug: "the-magician",
    title: "The Magician",
    subtitle: "A Thriller",
    genre: "Thriller",
    tags: ["thriller", "action"],
     buyLinks: {
  other: {
    label: "BUY NOW!",
    url: "https://shop.ingramspark.com/b/084?params=d8dJJQJtfSWKks6yBWp4osEjBcMPxGVuUSlynYJeCNm",
  },
},
    // setting: TODO
    hook: "A retired government assassin built a quiet life. His past just found it.", // DRAFT — client to approve
    synopsis: [
      "Ben Knight is a paid government assassin who always excelled at his job. On an assignment gone badly, he almost loses his life, which makes him reassess his career of choice. Ben leaves it all behind. He quits his job and decides to live a \"normal\" life — if only he can figure out what that means.",
      "With no skills or interests outside his extensive government training, Ben lives a bored and listless life until he meets Ellen. She's on the run from her abusive husband with her young daughter, Marianne. Ben feels connected to Ellen, and when she dies under unforeseen circumstances, he becomes Marianne's legal guardian.",
      "Soon, Ben becomes engaged to the woman he loves. He's a good father to Marianne, and life is perfect until a ghost from his past arrives and threatens the normalcy Ben has worked hard to achieve. To save himself and his family, Ben must become the killer he once was and use the well-honed skills of his previous profession.",
    ],
    contentNotes: ["violence", "domestic abuse"],
    cover: "/images/covers/the-magician.jpg",
    featured: true,
    status: "available",
    order: 6,
  },
  {
    ...pending,
    slug: "the-drowning",
    title: "The Drowning",
    subtitle: "A Hawaii Crime Thriller",
    genre: "Crime & Detective",
    tags: ["crime", "detective", "thriller"],
     buyLinks: {
  other: {
    label: "BUY NOW!",
    url: "https://shop.ingramspark.com/b/084?params=2GkXNlNQUOehoPCL7HhUICzmjJP0e9WYifsXOFvrHjm",
  },
},
    setting: "Honolulu, Hawaii",
    hook: "She named her attacker. He was already in the morgue.", // DRAFT — client to approve
    synopsis: [
      "A honeymooning couple in Honolulu stops a woman from being murdered in the ocean. The woman, Danni, tells authorities she recognized her attacker. He is none other than Phillipe DeBain, and she believes he intended to kill her. Too bad DeBain turns up dead in the morgue, apparently beaten to death before his body was dumped.",
      "Four Hawaii detectives now deal with an assault, a murder, and the disappearance of a quarter-million dollars. First, how can investigators prove DeBain was Danni's attacker when he's now dead? Secondly, who would have wanted DeBain dead, and does it relate to his alleged attack on an innocent woman?",
    ],
    contentNotes: [],
    cover: "/images/covers/the-drowning.jpg",
    status: "available",
    order: 7,
  },
  {
    ...pending,
    slug: "spirits",
    title: "Spirits",
    genre: "Supernatural",
    tags: ["supernatural", "psychological"],
      buyLinks: {
  other: {
    label: "BUY NOW!",
    url: "https://shop.ingramspark.com/b/084?params=hbOnIUX1vQ6XPcfNuGWMYcW2gBcOd7q18Gh0vr0TJxw",
  },
},
    // setting: TODO
    hook: "His nightmares have a cause — and it isn't of this world.", // DRAFT — client to approve
    synopsis: [
      "Peter Frost's life is disrupted by nightmares. Searching for an answer to what is causing them, he employs both professional help and quacks. When he does find out why, the reason is not of this world. Will he be able to find help, or help himself?",
    ],
    contentNotes: [],
    cover: "/images/covers/spirits.jpg",
    status: "available",
    order: 8,
  },
  {
    ...pending,
    slug: "there-wont-be-a-christmas",
    // Title follows the cover. The client's list reads "There Won't Be
    // Christmas" — to be confirmed (flag in the Phase 3 summary).
    title: "There Won't Be a Christmas",
    genre: "Holiday",
    tags: ["holiday", "fable"],
    buyLinks: {
  other: {
    label: "BUY NOW!",
    url: "https://shop.ingramspark.com/b/084?params=7o40paC8uLRQnD1N380GcwQkVUwUp4CRyPAM7lEckZN",
  },
},
    setting: "The North Pole",
    hook: "This year, Santa Claus has decided to stay home.", // DRAFT — client to approve
    synopsis: [
      "For years, Santa Claus has visited thousands of people. What happens when he decides not to visit people on Christmas Eve? It doesn't look good. How can he be gotten into the Christmas spirit? Can a visit to his past and Christmas traditions convince him that he is needed and important? Will he go?",
    ],
    contentNotes: [],
    cover: "/images/covers/there-wont-be-a-christmas.jpg",
    status: "available",
    order: 9,
  },
  {
    ...pending,
    slug: "my-ex",
    title: "My Ex",
    genre: "Comedy",
    tags: ["comedy"],
    buyLinks: {
  other: {
    label: "BUY NOW!",
    url: "https://shop.ingramspark.com/b/084?params=RXNpfIO1MIhlCUzRSONfFVdzLsBaM4AIZ2sj9R7UGE5",
  },
},
    hook: "The judge gave him a divorce — and gave his ex-wife his condo.", // DRAFT — client to approve
    // Client's wording kept as supplied. "Unwilling to leave" attaches oddly
    // to the coworkers — to be confirmed (flag in the Phase 3 summary).
    synopsis: [
      "T.J., newly divorced, was ordered by the divorce judge to allow his ex-wife to live in his condo until she found a place of her own. Unwilling to leave, his two fellow workers attempt to help him devise a plan to convince her to move out. Their plans fail until they come up with an idea that affects him more than his ex-wife.",
    ],
    contentNotes: [],
    // When the real cover arrives, change `cover` and `status` — nothing else.
    cover: "/images/covers/forthcoming-parcel.png",
    status: "forthcoming",
    order: 10,
  },
];

export const FORTHCOMING_LABEL = "Forthcoming — The Final Legacy Edition";

/** Whether a book appears under a filter: its genre, or a matching tag
 *  (so The Drowning, tagged "thriller", also appears under Thriller). */
export function matchesGenre(book: Book, genre: Genre): boolean {
  const key = genre.split(" ")[0].toLowerCase();
  return book.genre === genre || book.tags.includes(key);
}

export const sortedBooks =[...books].sort((a, b) => a.order - b.order);

export function getBook(slug: string): Book | undefined {
  return books.find((book) => book.slug === slug);
}

export function getFeaturedBook(): Book {
  return books.find((book) => book.featured) ?? sortedBooks[0];
}

export function coverAlt(book: Book): string {
  return book.status === "forthcoming"
    ? `${book.title} by Ed Stauffer — cover to be revealed`
    : `Cover of ${book.title} by Ed Stauffer`;
}

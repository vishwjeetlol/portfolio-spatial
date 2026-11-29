// Source of truth for the catalog. Titles, descriptions and covers were extracted from the Amazon listings.
// >>> PASTE POTHI URLS BELOW: set `pothiUrl` to e.g. "https://pothi.com/pothi/book/..." — no UI changes needed. <<<
export interface Book {
  asin: string;
  slug: string;
  title: string;
  subtitle: string;
  isbn: string;
  /** one/two-sentence card summary */
  short: string;
  /** longer description from the retail listing */
  description: string;
  cover: string;
  /** Amazon International (amazon.com) */
  amazonUrl: string;
  /** Pothi.com URL. null/empty = "coming soon" state in the UI. */
  pothiUrl: string | null; // TODO: replace https://pothi.com with each book's own Pothi page
  accent: string;
  spine: string;
  tags: string[];
}

export const AUTHOR = 'Vishwjeet Chavan';

export const books: Book[] = [
  {
    "asin": "B0HT8GY43G",
    "slug": "age-of-spectacle",
    "title": "The Age of Spectacle",
    "subtitle": "Pop Music, Television, and the Image Economy (1975–2007)",
    "isbn": "9798146963976",
    "short": "How television — not MTV alone — dictated how pop music sounded, looked and got paid for, from tavern film jukeboxes to SoundScan.",
    "accent": "#E8B84A",
    "spine": "#16130d",
    "tags": [
      "Music history",
      "Television",
      "Media economics"
    ],
    "description": "Most histories of the music-video era begin at midnight on Long Island, when MTV hijacked Apollo 11 footage and cued up The Buggles. The Age of Spectacle tears up that American cable myth. Long before Warner-Amex leased a satellite transponder, audiences were already watching pop music—through 1940s tavern film jukeboxes, 1960s French Scopitones, BBC's Top of the Pops, Don Cornelius's Soul Train, Bombay Doordarshan's Chhayageet, and Australia's Countdown. Drawing on trade ledgers, broadcast logs, court filings, and studio mixes, Vishwjeet Chavan traces the thirty-year window when television dictated how popular music sounded, looked, and got paid for. Rather than treating music videos as disposable 1980s nostalgia, this book connects the recording console directly to the television screen and the corporate balance sheet—showing how Compact Disc profit margins bankrolled 35mm shoots, how SoundScan barcode scanners broke the major-label chart monopoly, and how hidden recoupment clauses left Diamond-selling superstars broke.",
    "cover": "/covers/B0HT8GY43G.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0HT8GY43G",
    "pothiUrl": "https://pothi.com"
  },
  {
    "asin": "B0HPP9L1Q6",
    "slug": "inside-is-not-an-exit",
    "title": "Inside Is Not an Exit",
    "subtitle": "A Critical and Cultural Reading of Bo Burnham's Inside and Inside Outtakes",
    "isbn": "9798166232656",
    "short": "The room is a performance, and the performance becomes a prison. A reading of confession, attention and whether leaving is the same as escaping.",
    "accent": "#5FD3C8",
    "spine": "#0b1018",
    "tags": [
      "Comedy",
      "Internet culture",
      "Performance"
    ],
    "description": "The room is a performance. The performance becomes a prison. But is leaving the same as escaping? In Inside , Bo Burnham turns a single room into a stage for an entire world: the internet, the attention economy, public confession, political satire, loneliness, and the uneasy relationship between a performer and the audience watching him. Inside Is Not an Exit offers a critical and cultural reading of Inside and Inside Outtakes , examining what happens when performance becomes inseparable from everyday life. Across its analysis, the book explores the room as a medium, the economics of online attention, satire and power, the performance of apology, the spectacle of grief, and the contradictions of making art about a world that never stops watching. Rather than treating Inside simply as a pandemic-era portrait of isolation, this book considers the tensions beneath its self-awareness.",
    "cover": "/covers/B0HPP9L1Q6.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0HPP9L1Q6",
    "pothiUrl": "https://pothi.com"
  },
  {
    "asin": "B0HSQQ56G2",
    "slug": "a-jazz-bar-inside-a-spaceship",
    "title": "A Jazz Bar Inside a Spaceship",
    "subtitle": "Peter Cat Recording Co., 2008–2026",
    "isbn": "9798145362732",
    "short": "How a Delhi band built a sound that is part jazz lounge, part Hindi film orchestra, part bedroom recording — and kept changing it.",
    "accent": "#E06A3B",
    "spine": "#120e0d",
    "tags": [
      "Indian indie",
      "Band history",
      "Critical listening"
    ],
    "description": "How did a Delhi band make a world that sounds at once like a jazz lounge, a Hindi film orchestra, and a bedroom recording? A Jazz Bar Inside a Spaceship follows Peter Cat Recording Co. from Suryakant Sawhney’s early San Francisco recordings and the band’s Gurgaon beginnings through Sinema, Wall of Want, Climax, Transmissions, Bismillah, Happy Holidays and BETA. Drawing on interviews, archival material, music videos, live performances and close listening, Vishwjeet Chavan traces the musical decisions and unlikely collaborations behind the group’s evolving sound. The book also follows the connected projects around the band—Lifafa, Begum, Jamblu and Pagal Haina—and situates their work within the changing landscape of Indian independent music. Its chapters move between Hindi-film orchestration, jazz, electronic production, wedding brass, lo-fi recording and the cultural life of Delhi. Part music history, part critical listening, A Jazz Bar Inside a Spaceship is a study of a band that built its own musical vocabulary—and kept changing it.",
    "cover": "/covers/B0HSQQ56G2.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0HSQQ56G2",
    "pothiUrl": "https://pothi.com"
  },
  {
    "asin": "B0HPPPSFNN",
    "slug": "to-pimp-a-butterfly",
    "title": "To Pimp a Butterfly",
    "subtitle": "A Critical and Cultural Reading: The Negus Edition",
    "isbn": "9798165629402",
    "short": "What does it mean to become a butterfly when the world has already decided what your wings are worth? Kendrick Lamar's album, song by song.",
    "accent": "#F08A24",
    "spine": "#0e0e0e",
    "tags": [
      "Hip-hop",
      "Race & identity",
      "Album study"
    ],
    "description": "What does it mean to become a butterfly when the world has already decided what your wings are worth? When Kendrick Lamar released To Pimp a Butterfly, he created more than an album. He built a world of contradictions — where wealth can become a prison, success can disguise exploitation, self-love can coexist with self-hatred, and the pursuit of freedom can lead straight back to the forces that deny it. To Pimp a Butterfly: A Critical and Cultural Reading journeys through the album's songs, tracing a transformation shaped by fame, race, guilt, identity, spirituality, and the weight of responsibility. From the seductive promises of \"Wesley's Theory\" to the devastating vulnerability of \"u,\" from the defiant hope of \"Alright\" to the unresolved questions of \"Mortal Man,\" each track becomes part of a larger struggle over what it means to be free. Part critical reading, part cultural exploration, this volume examines an album that refuses easy answers — and asks what happens when the butterfly finally has to face the world beyond its cocoon.",
    "cover": "/covers/B0HPPPSFNN.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0HPPPSFNN",
    "pothiUrl": "https://pothi.com"
  },
  {
    "asin": "B0HSV2CLTV",
    "slug": "can-we-get-much-higher",
    "title": "Can We Get Much Higher",
    "subtitle": "The Sonic Architecture, Cultural Spectacle, and Politics of Redemption",
    "isbn": "9798145356120",
    "short": "Why does My Beautiful Dark Twisted Fantasy sound so grand, and what does that grandeur conceal? Kanye West's 2010 album as music and cultural document.",
    "accent": "#D9A24F",
    "spine": "#2a0c10",
    "tags": [
      "Hip-hop",
      "Production analysis",
      "Cultural criticism"
    ],
    "description": "Why does My Beautiful Dark Twisted Fantasy sound so grand—and what does that grandeur conceal? In Can We Get Much Higher, Vishwjeet Chavan examines Kanye West’s 2010 album as both a musical construction and a cultural document. Moving track by track, the book explores its fairy-tale imagery, racialized anger, celebrity and power, masculinity, decadence, sampling, and orchestral scale. It considers how the album turns public disgrace into spectacle, and asks whether artistic achievement can stage redemption without resolving the contradictions behind it. Combining close listening, production analysis, sample histories, and ideas from cultural criticism and philosophy, this study follows the record from “Dark Fantasy” to “Who Will Survive in America.” It is an independent critical reading of a landmark hip-hop album and the cultural moment surrounding it. This book is not affiliated with or endorsed by Kanye West or the album’s rights holders.",
    "cover": "/covers/B0HSV2CLTV.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0HSV2CLTV",
    "pothiUrl": "https://pothi.com"
  }
];

export const getBook = (slug?: string) => books.find((b) => b.slug === slug);

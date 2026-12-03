// Years are first book publication. Page counts refer to the linked edition.
window.books = [
  {
    id: "taiwan-travelogue", title: "Taiwan Travelogue", author: "Yáng Shuāng-zǐ", translator: "Lin King",
    genre: "Historical fiction", year: 2020, pages: 320, color: "#a14335", available: true,
    edition: "https://academic.macmillan.com/academictrade/9781644453155/taiwantravelogue/",
    description: "In Japanese-ruled Taiwan in 1938, a visiting novelist travels and eats her way around the island with a Taiwanese interpreter. The closer the two women grow, the more their encounters reveal about who gets to tell the story of a place."
  },
  {
    id: "the-midnight-library", title: "The Midnight Library", author: "Matt Haig",
    genre: "Speculative fiction", year: 2020, pages: 304, color: "#26384d", available: true,
    edition: "https://canongate.co.uk/books/2471-the-midnight-library/",
    description: "Nora Seed finds a library whose books let her live out the paths she never took. Trying on different versions of her life makes her question what she thought she regretted."
  },
  {
    id: "yellowface", title: "Yellowface", author: "R. F. Kuang",
    genre: "Satire", year: 2023, pages: 336, color: "#a67a20", available: true,
    edition: "https://www.harperreach.com/products/yellowface-rebecca-f-kuang-9780008532819/",
    description: "After her novelist friend Athena Liu dies, June Hayward steals Athena’s unpublished manuscript and sells it as her own. As the book takes off, June’s attempts to defend the theft become more elaborate and less convincing."
  },
  {
    id: "normal-people", title: "Normal People", author: "Sally Rooney",
    genre: "Literary fiction", year: 2018, pages: 288, color: "#858049", available: true,
    edition: "https://www.theworks.co.uk/p/contemporary-fiction-books/normal-people/9780571334650.html",
    description: "Connell and Marianne begin a relationship in secret in their small Irish town. At Trinity College Dublin, their social positions reverse, but neither finds it any easier to say what they want from the other."
  },
  {
    id: "before-the-coffee-gets-cold", title: "Before the Coffee Gets Cold", author: "Toshikazu Kawaguchi", translator: "Geoffrey Trousselot",
    genre: "Speculative fiction", year: 2015, pages: 224, color: "#44747a", available: true,
    edition: "https://www.panmacmillan.com/authors/toshikazu-kawaguchi/before-the-coffee-gets-cold/9781035032280",
    description: "A small Tokyo café offers visitors a seat from which they can travel back in time. The rules are strict, including one that matters most: they must return before their coffee goes cold."
  },
  {
    id: "the-lost-bookshop", title: "The Lost Bookshop", author: "Evie Woods",
    genre: "Speculative fiction", year: 2023, pages: 448, color: "#2f514c", available: true,
    edition: "https://www.harperreach.com/products/the-lost-bookshop-bn-exclusive-evie-woods-9780008609214/",
    description: "A vanished Dublin bookshop connects Opaline, Martha and Henry across two timelines. Their searches for rare books, freedom and a place to belong draw them toward the same hidden address."
  },
  {
    id: "fruit-fly", title: "Fruit Fly", author: "Josh Silver",
    genre: "Satire", year: 2026, pages: 416, color: "#557d23", available: true,
    edition: "https://www.simonandschuster.co.uk/books/Fruit-Fly/Josh-Silver/9781836431480",
    description: "A novelist with writer’s block meets Leo, a young man struggling to survive, and decides his life could be her next bestseller. Josh Silver follows the bargain she makes with herself as she tries to turn another person’s pain into material."
  },
  {
    id: "never-let-me-go", title: "Never Let Me Go", author: "Kazuo Ishiguro",
    genre: "Speculative fiction", year: 2005, pages: 288, color: "#304779", available: true,
    edition: "https://www.faber.co.uk/product/9780571258093-never-let-me-go/",
    description: "Kathy remembers her childhood at an isolated English boarding school and the friendship she shared with Ruth and Tommy. The small peculiarities of their upbringing slowly reveal what the outside world expects of them."
  },
  {
    id: "almond", title: "Almond", author: "Won-pyung Sohn", translator: "Sandy Joosun Lee",
    genre: "Literary fiction", year: 2017, pages: 272, color: "#6d5d85", available: true,
    edition: "https://www.bookbrowse.com/more_info/index.cfm?book_number=4118",
    description: "Yunjae has trouble identifying emotions and learns to navigate other people’s reactions with his mother’s help. After a tragedy leaves him on his own, a volatile classmate named Gon challenges the rules he’s lived by."
  },
  {
    id: "a-thousand-splendid-suns", title: "A Thousand Splendid Suns", author: "Khaled Hosseini",
    genre: "Historical fiction", year: 2007, pages: 432, color: "#a77a48", available: true,
    edition: "https://www.bloomsbury.com/uk/thousand-splendid-suns-9781526604750/",
    description: "Mariam and Laila come of age in different generations of Afghanistan and end up married to the same man. In a household shaped by violence and a country at war, they become each other’s closest allies."
  },
  {
    id: "the-stationery-shop-of-tehran", title: "The Stationery Shop of Tehran", author: "Marjan Kamali",
    genre: "Historical fiction", year: 2019, pages: 320, color: "#a94f3b", available: true,
    edition: "https://www.simonandschuster.co.uk/books/The-Stationery-Shop-of-Tehran/Marjan-Kamali/9781471185014",
    description: "Roya and Bahman meet in a Tehran stationery shop in 1953, then lose each other during the upheaval around the coup. Decades later, Roya has the chance to ask what happened on the day he never arrived."
  },
  {
    id: "exciting-times", title: "Exciting Times", author: "Naoise Dolan",
    genre: "Literary fiction", year: 2020, pages: 288, color: "#ad5451", available: true,
    edition: "https://unishop.uow.edu.au/index.php/books/general-fiction/exciting-times-9781474613460.html",
    description: "Ava moves from Dublin to Hong Kong to teach English and falls into an arrangement with a British banker. Meeting Edith, a Hong Kong lawyer, forces her to reckon with how she uses money, class and language to keep people at a distance."
  },
  {
    id: "yesteryear", title: "Yesteryear", author: "Caro Claire Burke",
    genre: "Satire", year: 2026, pages: 400, color: "#526251", available: true,
    edition: "https://timesbookshop.co.uk/yesteryear-9780008742768/",
    description: "Natalie has made a career out of broadcasting her old-fashioned farm life. Then she wakes up in the past she’s been selling, without the comforts or the audience that made it possible."
  },
  {
    id: "the-unbearable-lightness-of-being", title: "The Unbearable Lightness of Being", author: "Milan Kundera", translator: "Michael Henry Heim",
    genre: "Literary fiction", year: 1984, pages: 320, color: "#81715b", available: true,
    edition: "https://guardianbookshop.com/the-unbearable-lightness-of-being-9780571135394/",
    description: "Against the Prague Spring and the Soviet invasion of Czechoslovakia, four people make different bargains with love, fidelity and freedom. Kundera moves between their relationships and the question of how much weight a single life can carry."
  },
  {
    id: "a-little-life", title: "A Little Life", author: "Hanya Yanagihara",
    genre: "Literary fiction", year: 2015, pages: 832, color: "#645d5b", available: true,
    edition: "https://www.penguinrandomhouse.com/books/239717/a-little-life-by-hanya-yanagihara/9780804172707/",
    description: "Four college friends move to New York and build lives around art, work and one another. Over the decades, their circle comes to revolve around Jude, a lawyer whose childhood abuse continues to shape what he can accept from the people closest to him."
  },
  {
    id: "anxious-people", title: "Anxious People", author: "Fredrik Backman", translator: "Neil Smith",
    genre: "Literary fiction", year: 2019, pages: 352, color: "#567176", available: true,
    edition: "https://www.simonandschuster.com/books/Anxious-People/Fredrik-Backman/9781501160844",
    description: "A failed bank robber interrupts an apartment viewing and takes a group of strangers hostage. As two police officers try to piece together what happened, each witness turns out to have a different reason for telling the story their way."
  },
  {
    id: "world-travel", title: "World Travel: An Irreverent Guide", author: "Anthony Bourdain & Laurie Woolever",
    genre: "Travel", year: 2021, pages: 480, color: "#426778", available: true,
    edition: "https://bookshop.org/p/books/world-travel-an-irreverent-guide-anthony-bourdain/cc41999bd5c08f48?ean=9780062802798",
    description: "Laurie Woolever brings together Bourdain’s words about places he knew through food and travel, with practical details and essays from people who knew him. It’s part guidebook and part a record of how he liked to travel."
  },
  {
    id: "the-picture-of-dorian-gray", title: "The Picture of Dorian Gray", author: "Oscar Wilde",
    genre: "Classics", year: 1891, pages: 256, color: "#8b4339", available: true,
    edition: "https://www.penguinrandomhouse.com/books/832170/the-picture-of-dorian-gray-by-oscar-wilde/",
    description: "Dorian Gray wishes that his portrait could age in his place. It does, bearing the marks of the life he leads while he keeps his youthful face and tries to keep the painting hidden."
  },
  {
    id: "the-great-gatsby", title: "The Great Gatsby", author: "F. Scott Fitzgerald",
    genre: "Classics", year: 1925, pages: 224, color: "#9c693c", available: true,
    edition: "https://fingerprintpublishing.com/public/uploads/setting/1692960940.pdf",
    description: "On Long Island in the summer of 1922, Nick Carraway is drawn into the parties and secrets of his neighbor Jay Gatsby, whose fortune is bound up with his determination to win back Daisy Buchanan."
  },
  {
    id: "the-importance-of-being-earnest", title: "The Importance of Being Earnest", author: "Oscar Wilde",
    genre: "Classics", year: 1899, pages: 120, color: "#a14337", available: true,
    edition: "https://fingerprintpublishing.com/public/uploads/setting/1692960940.pdf",
    description: "Jack and Algernon both pass themselves off as Ernest and run into trouble when the women they’re courting turn out to be rather attached to the name. Wilde’s comedy was first performed in 1895."
  }
];

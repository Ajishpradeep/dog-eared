"use strict";

const byId = (id) => document.getElementById(id);
const books = window.books.filter((book) => book.available);
const filters = byId("filters");
const search = byId("search");
const shelf = byId("books");
const detail = byId("detail");
const spread = byId("book-spread");
const pageStack = byId("page-stack");
const curl = new PageCurl(spread, byId("page-roll"));
const borrowButton = byId("borrow");
const libraryCard = byId("library-card");
const copyButton = byId("copy-message");
const copySeal = byId("copy-seal");
const checkoutCard = libraryCard.querySelector(".checkout-card");
const shelfCard = byId("shelf-card");
const titleArtwork = new Map();
const toast = byId("toast");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let genre = "All books";
let visibleBooks = [];
let openedBooks = [];
let currentIndex = 0;
let detailOpener;
let previousPick;
let turn;
let gesture;
let toastTimer;
let cardBook;
let lastBorrowMessage = -1;

const borrowMessages = [
  (title) => `Hey Ajish, can I borrow ${title} next time I see you? Coffee’s on me, of course.`,
  (title) => `Ajish, can I borrow ${title} or should I just steal it? Your call.`,
  (title) => `Hey Ajish, I think ${title} would look better on my shelf. Let's test that?`,
  (title) => `Lend me ${title}, Ajish, and I’ll introduce you to the hottest girl I know.`,
  (title) => `Ajish, can I borrow ${title}? If I hate it, you picked it. If I love it, I found it myself.`,
  (title) => `Hey Ajish, can I borrow ${title}? Feel free to say “good choice.” I’ll accept the compliment.`,
  (title) => `Ajish, can I borrow ${title}? In return, you can borrow anything from my shelf.`,
  (title) => `Hey Ajish, lend me ${title} and I’ll tell people you have great taste.`,
  (title) => `Ajish, can I borrow ${title}? You can ask me how far I’ve got exactly once, so use it wisely.`,
  (title) => `Hey Ajish, lend me ${title} and I’ll let you pick where we eat.`,
  (title) => `Ajish, can I borrow ${title}? I promise it will be my next read. This time I'll do it I swear`,
  (title) => `Ajish, can I borrow ${title}? Say yes and I’ll act like this wasn’t the entire reason I texted you.`,
  (title) => `Hey Ajish, bring ${title} next time? I’ll bring fries. You can have the long ones.`,
  (title) => `Hey Ajish, can I borrow ${title}? You can say “I told you so”. Once...`,
  (title) => `Ajish, can I have ${title}? Sorry, borrow. Nearly gave myself away there.`,
  (title) => `Hey Ajish, can I grab ${title} next time? I won’t underline anything embarrassing this time.`
];

function element(tag, className, label) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (label) node.textContent = label;
  return node;
}

function makeCover(book, eager = true, highPriority = false) {
  const cover = element("span", "cover");
  cover.style.setProperty("--book-color", book.color);
  cover.setAttribute("aria-hidden", "true");
  const fallback = element("span", "cover-text", book.title);
  fallback.append(element("small", "", book.author));
  const image = element("img");
  image.alt = "";
  image.draggable = false;
  image.decoding = "async";
  image.loading = eager ? "eager" : "lazy";
  if (highPriority) image.fetchPriority = "high";
  image.addEventListener("error", () => image.remove());
  image.src = `covers/${book.id}.webp`;
  cover.append(fallback, image);
  return cover;
}

function makeBook(book, index) {
  const button = element("button", "book");
  button.type = "button";
  button.addEventListener("click", () => openBook(book, button));
  const stage = element("span", "book-stage");
  stage.append(makeCover(book, index < 5, index < 2));
  const meta = element("span", "book-meta");
  meta.append(
    element("span", "book-title", book.title),
    element("span", "author", book.author)
  );
  button.append(stage, meta);
  return button;
}

const shelfItems = books.map((book, index) => ({
  book,
  button: makeBook(book, index),
  terms: [book.title, book.author, book.genre].map((value) => value.toLocaleLowerCase())
}));

function renderShelf() {
  const query = search.value.trim().toLocaleLowerCase();
  const matches = shelfItems.filter(({ book, terms }) => {
    return (genre === "All books" || book.genre === genre)
      && terms.some((term) => term.includes(query));
  });
  if (matches.length !== visibleBooks.length
      || matches.some(({ book }, index) => book !== visibleBooks[index])) {
    visibleBooks = matches.map(({ book }) => book);
    shelf.replaceChildren(...matches.map(({ button }) => button));
  }
  for (const chip of filters.children) {
    chip.setAttribute("aria-pressed", String(chip.textContent === genre));
  }
  shelf.hidden = !visibleBooks.length;
  byId("empty").hidden = Boolean(visibleBooks.length);
  byId("surprise").disabled = !visibleBooks.length;
}

function paintBook(page, book) {
  page.querySelector("[data-page-cover]").replaceChildren(makeCover(book));
  page.querySelector("[data-page-title]").textContent = book.title;
  page.querySelector("[data-page-author]").textContent = book.author;
  page.querySelector("[data-page-description]").textContent = book.description;
  const translator = page.querySelector("[data-page-translator]");
  translator.hidden = !book.translator;
  translator.textContent = book.translator ? `Translated by ${book.translator}` : "";
  const facts = Object.entries({ Genre: book.genre, "First published": book.year, "Edition pages": book.pages }).map(([key, value]) => {
    const fact = element("div");
    const entry = element("dd");
    if (key === "Edition pages") {
      const link = element("a", "", String(value));
      link.href = book.edition;
      link.target = "_blank";
      link.rel = "noopener";
      link.setAttribute("aria-label", `${value} pages, reference edition`);
      entry.append(link);
    } else {
      entry.textContent = String(value);
    }
    fact.append(element("dt", "", key), entry);
    return fact;
  });
  page.querySelector("[data-page-facts]").replaceChildren(...facts);
}

function renderPage() {
  const book = openedBooks[currentIndex];
  loadTitleArtwork(book);
  paintBook(spread, book);
  byId("page-controls").hidden = openedBooks.length < 2;
  byId("page-number").textContent = `${currentIndex + 1} / ${openedBooks.length}`;
  pageStack.classList.toggle("can-turn", openedBooks.length > 1);
  detail.scrollTop = 0;
}

function openBook(book, opener) {
  openedBooks = visibleBooks.slice();
  currentIndex = openedBooks.indexOf(book);
  detailOpener = opener;
  renderPage();
  detail.showModal();
  byId("close").focus();
}

function adjacentIndex(direction) {
  return (currentIndex + direction + openedBooks.length) % openedBooks.length;
}

function clearTurn() {
  if (!turn) return;
  cancelAnimationFrame(turn.frame);
  turn.underlay.remove();
  turn = undefined;
  curl.clear();
  pageStack.classList.remove("turning");
}

function startTurn(direction, fromTop) {
  clearTurn();
  const underlay = spread.cloneNode(true);
  underlay.removeAttribute("id");
  underlay.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
  underlay.classList.add("underlay");
  underlay.setAttribute("aria-hidden", "true");
  underlay.inert = true;
  const index = adjacentIndex(direction);
  paintBook(underlay, openedBooks[index]);
  pageStack.prepend(underlay);
  const { width, height } = pageStack.getBoundingClientRect();
  pageStack.classList.add("turning");
  turn = { index, direction, fromTop, underlay, width, height, pull: 0, lift: 0, frame: 0 };
}

function drawTurn(pull, lift) {
  turn.pull = pull;
  turn.lift = lift;
  curl.draw(turn.width, turn.height, turn.direction, turn.fromTop, pull, lift);
}

function animateTurn(commit) {
  const active = turn;
  const { width, pull, lift } = active;
  const end = commit ? width * 2.13 : 0;
  const duration = commit ? 375 : 180;
  const start = performance.now();
  function tick(now) {
    if (turn !== active) return;
    const t = Math.min(1, (now - start) / duration);
    const progress = 1 - (1 - t) ** (commit ? 2 : 3);
    const bend = commit ? Math.sin(Math.PI * t) * Math.min(width * .14, 92) : 0;
    drawTurn(pull + (end - pull) * progress, lift * (1 - progress) + bend);
    if (t < 1) {
      active.frame = requestAnimationFrame(tick);
    } else {
      clearTurn();
      if (commit) {
        currentIndex = active.index;
        renderPage();
      }
    }
  }
  active.frame = requestAnimationFrame(tick);
}

function flipPage(direction) {
  if (turn || openedBooks.length < 2) return;
  if (reducedMotion.matches) {
    currentIndex = adjacentIndex(direction);
    renderPage();
    return;
  }
  startTurn(direction, false);
  animateTurn(true);
}

function releaseGesture() {
  if (!gesture) return;
  gesture = undefined;
  if (turn && !turn.frame) animateTurn(false);
}

pageStack.addEventListener("pointerdown", (event) => {
  if (event.button !== 0 || !event.isPrimary || turn || openedBooks.length < 2 || event.target.closest("button, a")) return;
  const bounds = pageStack.getBoundingClientRect();
  gesture = { id: event.pointerId, x: event.clientX, y: event.clientY,
    fromTop: event.clientY - bounds.top < bounds.height * .4, horizontal: false };
  pageStack.setPointerCapture(event.pointerId);
});

pageStack.addEventListener("pointermove", (event) => {
  if (gesture?.id !== event.pointerId) return;
  const x = event.clientX - gesture.x;
  const y = event.clientY - gesture.y;
  if (!gesture.horizontal) {
    if (Math.abs(y) > 10 && Math.abs(y) >= Math.abs(x)) {
      releaseGesture();
      return;
    }
    if (Math.abs(x) < 10) return;
    gesture.horizontal = true;
  }
  if (reducedMotion.matches) return;
  const direction = x < 0 ? 1 : -1;
  if (!turn || turn.direction !== direction) startTurn(direction, gesture.fromTop);
  const pull = Math.min(turn.width * 1.6, Math.max(0, Math.abs(x) - 8) * 1.38);
  const lift = Math.min(turn.height * .65,
    Math.max(0, pull * .40 + y * (gesture.fromTop ? .7 : -.7)));
  drawTurn(pull, lift);
});

pageStack.addEventListener("pointerup", (event) => {
  if (gesture?.id !== event.pointerId) return;
  const x = event.clientX - gesture.x;
  const y = event.clientY - gesture.y;
  const threshold = Math.max(42, Math.min(112, pageStack.clientWidth * .17));
  if (Math.abs(x) < threshold || Math.abs(x) < Math.abs(y) * 1.15) {
    releaseGesture();
    return;
  }
  const direction = x < 0 ? 1 : -1;
  const fromTop = gesture.fromTop;
  gesture = undefined;
  if (!turn && reducedMotion.matches) {
    flipPage(direction);
    return;
  }
  if (!turn || turn.direction !== direction) startTurn(direction, fromTop);
  animateTurn(true);
});
pageStack.addEventListener("pointercancel", releaseGesture);
pageStack.addEventListener("lostpointercapture", releaseGesture);

async function copyText(value) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Embedded browsers can block the Clipboard API.
    }
  }
  const input = element("textarea");
  input.value = value;
  input.readOnly = true;
  input.style.position = "fixed";
  input.style.opacity = "0";
  const activeElement = document.activeElement;
  (libraryCard.open ? libraryCard : document.body).append(input);
  input.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  } finally {
    input.remove();
    activeElement?.focus();
  }
  return copied;
}

function announce(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.hidden = false;
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2200);
}

for (const option of ["All books", ...new Set(books.map((book) => book.genre))]) {
  const button = element("button", "filter", option);
  button.type = "button";
  button.addEventListener("click", () => {
    genre = option;
    renderShelf();
  });
  filters.append(button);
}
search.addEventListener("input", renderShelf);
byId("reset").addEventListener("click", () => {
  genre = "All books";
  search.value = "";
  renderShelf();
  search.focus();
});
byId("surprise").addEventListener("click", (event) => {
  const choices = visibleBooks.length > 1 ? visibleBooks.filter((book) => book !== previousPick) : visibleBooks;
  if (!choices.length) return;
  previousPick = choices[Math.floor(Math.random() * choices.length)];
  openBook(previousPick, event.currentTarget);
});
byId("share").addEventListener("click", async () => {
  const url = new URL("./", window.location.href).href;
  if (await copyText(url)) announce("Link copied");
  else window.prompt("Copy shelf link", url);
});

byId("previous").addEventListener("click", () => flipPage(-1));
byId("next").addEventListener("click", () => flipPage(1));
detail.addEventListener("keydown", (event) => {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  void flipPage(event.key === "ArrowLeft" ? -1 : 1);
});
shelfCard.addEventListener("click", () => {
  const flipped = shelfCard.getAttribute("aria-pressed") === "false";
  shelfCard.setAttribute("aria-pressed", String(flipped));
  shelfCard.setAttribute("aria-label", flipped
    ? "I could spoil the ending, you know. Ajish. Close the book."
    : "Open the book on the shelf");
});

function loadTitleArtwork(book) {
  if (!titleArtwork.has(book.id)) {
    const artwork = new Image();
    artwork.alt = "";
    artwork.decoding = "async";
    artwork.addEventListener("load", () => {
      if (artwork.parentNode?.id === "card-book-title") {
        artwork.parentNode.classList.add("has-lettering");
      }
    });
    artwork.src = `titles/${book.id}.webp`;
    titleArtwork.set(book.id, artwork);
  }
  return titleArtwork.get(book.id);
}

function paintCardTitle(book) {
  const title = byId("card-book-title");
  byId("card-title-text").textContent = book.title;
  const artwork = loadTitleArtwork(book);
  title.querySelector("img")?.remove();
  title.append(artwork);
  title.classList.toggle("has-lettering", artwork.complete && artwork.naturalWidth > 0);
}

async function closeLibraryCard() {
  if (libraryCard.classList.contains("is-closing")) return;
  if (!reducedMotion.matches) {
    const style = getComputedStyle(checkoutCard);
    const from = { transform: style.transform, opacity: style.opacity };
    libraryCard.classList.add("is-closing");
    if (typeof checkoutCard.animate === "function") {
      const motion = checkoutCard.animate(
        [
          from,
          { transform: "translate(0, -5px) rotate(-4deg)", opacity: 1, offset: .22 },
          { transform: "translate(10px, 32px) rotate(5deg) scale(.94)", opacity: 0 }
        ],
        { duration: 230, easing: "cubic-bezier(.45,.01,.75,.74)", fill: "forwards" }
      );
      try {
        await motion.finished;
      } catch {
        // Close if the animation is interrupted.
      }
      libraryCard.close();
      motion.cancel();
      return;
    }
  }
  libraryCard.close();
}

borrowButton.addEventListener("click", () => {
  clearTurn();
  cardBook = openedBooks[currentIndex];
  paintCardTitle(cardBook);
  byId("card-book-author").textContent = cardBook.author;
  copyButton.textContent = "Copy message";
  copySeal.hidden = true;
  libraryCard.classList.remove("is-closing");
  libraryCard.showModal();
  copyButton.focus();
});

copyButton.addEventListener("click", async () => {
  const book = cardBook;
  const offset = 1 + Math.floor(Math.random() * (borrowMessages.length - (lastBorrowMessage < 0 ? 0 : 1)));
  lastBorrowMessage = (lastBorrowMessage + offset) % borrowMessages.length;
  const message = borrowMessages[lastBorrowMessage](`“${book.title}”`);
  if (await copyText(message)) {
    if (!libraryCard.open || cardBook !== book) return;
    copyButton.textContent = "Copied";
    copySeal.hidden = false;
  } else {
    window.prompt("Copy message", message);
  }
});

byId("close-card").addEventListener("click", closeLibraryCard);
libraryCard.addEventListener("cancel", (event) => {
  event.preventDefault();
  void closeLibraryCard();
});
libraryCard.addEventListener("click", (event) => {
  if (event.target !== libraryCard) return;
  const pullingOut = checkoutCard.getAnimations?.().some((animation) =>
    animation.animationName === "deal-checkout-card" && animation.playState === "running"
  );
  if (!pullingOut) void closeLibraryCard();
});
libraryCard.addEventListener("close", () => {
  cardBook = undefined;
  borrowButton.focus();
});

byId("close").addEventListener("click", () => detail.close());
detail.addEventListener("click", (event) => {
  if (event.target === detail) detail.close();
});
detail.addEventListener("close", () => {
  gesture = undefined;
  clearTurn();
  detailOpener?.focus();
});

renderShelf();

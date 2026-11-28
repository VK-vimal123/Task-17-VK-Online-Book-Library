const BOOKS = [
  {
    id: 'pride-and-prejudice', title: 'Pride and Prejudice', author: 'Jane Austen',
    category: 'Classic Fiction', year: 1813, publisher: 'T. Egerton, London', language: 'English', added: '2026-08-14',
    summary: 'Elizabeth Bennet and Mr Darcy misjudge each other, then learn better.',
    description: 'With five daughters and no male heir, the Bennets have marriage on their minds. Elizabeth, the sharpest of the sisters, takes an instant dislike to the proud Mr Darcy. Austen follows both of them as first impressions give way to honest self-examination, in a comedy of manners that is as exact about money as it is about love.'
  },
  {
    id: 'jane-eyre', title: 'Jane Eyre', author: 'Charlotte Brontë',
    category: 'Classic Fiction', year: 1847, publisher: 'Smith, Elder & Co., London', language: 'English', added: '2026-11-19',
    summary: 'An orphaned governess insists on her own worth at Thornfield Hall.',
    description: 'Jane grows up unwanted, survives a harsh charity school and takes a post as governess at Thornfield Hall, where she falls in love with its restless master, Mr Rochester. A secret in the house forces her to choose between feeling and self-respect. Told in Jane’s own direct voice, it remains startlingly frank.'
  },
  {
    id: 'great-expectations', title: 'Great Expectations', author: 'Charles Dickens',
    category: 'Classic Fiction', year: 1861, publisher: 'Chapman & Hall, London', language: 'English', added: '2026-07-02',
    summary: 'A blacksmith’s apprentice comes into money and loses his bearings.',
    description: 'Young Pip meets an escaped convict on the marshes and, later, the jilted Miss Havisham in her stopped-clock house. When an unnamed benefactor pays for him to become a gentleman, Pip leaves the people who love him behind. Dickens writes a tense, funny and unusually self-critical story about class and gratitude.'
  },
  {
    id: 'hound-of-the-baskervilles', title: 'The Hound of the Baskervilles', author: 'Arthur Conan Doyle',
    category: 'Mystery', year: 1902, publisher: 'George Newnes, London', language: 'English', added: '2026-11-24',
    summary: 'Holmes and Watson test a family curse out on Dartmoor.',
    description: 'Sir Charles Baskerville is found dead near his Devon home, and beside him are the prints of an enormous hound. Sherlock Holmes sends Dr Watson to guard the new heir while the moor supplies fog, strange cries and plenty of suspects. It is the most atmospheric of all the Holmes cases.'
  },
  {
    id: 'the-moonstone', title: 'The Moonstone', author: 'Wilkie Collins',
    category: 'Mystery', year: 1868, publisher: 'Tinsley Brothers, London', language: 'English', added: '2026-06-11',
    summary: 'A sacred diamond vanishes overnight from an English country house.',
    description: 'Rachel Verinder receives a magnificent yellow diamond for her birthday and by morning it has gone. The story passes between several narrators, each knowing only part of the truth, while Sergeant Cuff examines a smear of paint and a household full of silences. Many later detective novels borrow its design.'
  },
  {
    id: 'mysterious-affair-at-styles', title: 'The Mysterious Affair at Styles', author: 'Agatha Christie',
    category: 'Mystery', year: 1920, publisher: 'John Lane, New York', language: 'English', added: '2026-10-08',
    summary: 'Hercule Poirot’s first case: a poisoning behind a locked door.',
    description: 'The wealthy mistress of Styles Court is poisoned, and nearly everyone under her roof had a reason to wish it. Captain Hastings calls on an old acquaintance, a retired Belgian detective with a very orderly mind. Christie’s debut already shows her gift for hiding the answer in plain view.'
  },
  {
    id: 'frankenstein', title: 'Frankenstein', author: 'Mary Shelley',
    category: 'Science Fiction', year: 1818, publisher: 'Lackington, Hughes, Harding, Mavor & Jones, London', language: 'English', added: '2026-10-29',
    summary: 'A young scientist creates a being and then refuses to care for it.',
    description: 'Victor Frankenstein discovers how to give life to dead matter and recoils from what he has made. Abandoned and shunned, the creature learns to speak, to read and finally to demand an answer from its maker. Shelley’s novel asks what a creator owes, and it has lost none of its force.'
  },
  {
    id: 'the-time-machine', title: 'The Time Machine', author: 'H. G. Wells',
    category: 'Science Fiction', year: 1895, publisher: 'William Heinemann, London', language: 'English', added: '2026-09-17',
    summary: 'A Victorian inventor travels to the year 802,701.',
    description: 'The Time Traveller arrives in a future of gentle, idle Eloi and the Morlocks who labour underground. What first looks like paradise turns out to be the end point of a divided society. Short, vivid and unsettling, it set the pattern for a century of time-travel stories.'
  },
  {
    id: 'twenty-thousand-leagues', title: 'Twenty Thousand Leagues Under the Seas', author: 'Jules Verne',
    category: 'Science Fiction', year: 1870, publisher: 'Pierre-Jules Hetzel, Paris', language: 'French', added: '2026-05-22',
    summary: 'Aboard the Nautilus with the brilliant, secretive Captain Nemo.',
    description: 'Hunting a reported sea monster, Professor Aronnax finds a submarine instead. As the guest and prisoner of Captain Nemo he sees coral forests, sunken ruins and the polar ice from below. Verne mixes careful science with wonder, and leaves Nemo’s grievance darkly open.'
  },
  {
    id: 'treasure-island', title: 'Treasure Island', author: 'Robert Louis Stevenson',
    category: 'Adventure', year: 1883, publisher: 'Cassell & Co., London', language: 'English', added: '2026-11-11',
    summary: 'A map, a mutiny and the unforgettable Long John Silver.',
    description: 'Jim Hawkins finds a map in a dead sailor’s chest and signs on as cabin boy for the voyage to recover the gold. The ship’s genial cook has plans of his own. Brisk and exciting, with a villain who is hard not to like, it shaped nearly every pirate story since.'
  },
  {
    id: 'huckleberry-finn', title: 'Adventures of Huckleberry Finn', author: 'Mark Twain',
    category: 'Adventure', year: 1884, publisher: 'Chatto & Windus, London', language: 'English', added: '2026-04-30',
    summary: 'A boy and a man seeking freedom drift down the Mississippi.',
    description: 'Huck fakes his death to escape his violent father and meets Jim, who has run away from slavery. Their raft journey brings feuds, swindlers and a crisis of conscience for Huck. Narrated in Huck’s own speech, the book is comic and sharply critical of the society along the banks.'
  },
  {
    id: 'count-of-monte-cristo', title: 'The Count of Monte Cristo', author: 'Alexandre Dumas',
    category: 'Adventure', year: 1844, publisher: 'Serialised in the Journal des Débats, Paris', language: 'French', added: '2026-09-03',
    summary: 'A wrongly imprisoned sailor returns, rich and patient, for revenge.',
    description: 'Betrayed on the eve of his wedding, Edmond Dantès spends years in the Château d’If, where a fellow prisoner educates him and reveals a hidden fortune. He escapes and reappears as the Count of Monte Cristo. Long, intricate and hugely satisfying, it also questions where justice should stop.'
  },
  {
    id: 'the-republic', title: 'The Republic', author: 'Plato',
    category: 'Philosophy', year: -375, yearLabel: 'c. 375 BC', publisher: 'Circulated in manuscript, Athens', language: 'Ancient Greek', added: '2026-03-18',
    summary: 'Socrates asks what justice is and whether it pays to be just.',
    description: 'A conversation about one word grows into a design for an ideal city, an account of the soul and the famous image of prisoners in a cave. Plato’s arguments about education, power and truth are still the starting point for debates they began more than two thousand years ago.'
  },
  {
    id: 'meditations', title: 'Meditations', author: 'Marcus Aurelius',
    category: 'Philosophy', year: 175, yearLabel: 'c. 170–180', publisher: 'Private notebooks, first printed in the 16th century', language: 'Greek', added: '2026-10-21',
    summary: 'A Roman emperor’s private notes on staying calm and fair.',
    description: 'Written for no audience, these notes show a ruler reminding himself to be patient, to do his duty and to accept what he cannot change. The entries are short and repetitive in the way real practice is, which makes this an easy book to open anywhere and return to often.'
  },
  {
    id: 'walden', title: 'Walden', author: 'Henry David Thoreau',
    category: 'Philosophy', year: 1854, publisher: 'Ticknor and Fields, Boston', language: 'English', added: '2026-07-27',
    summary: 'Two years in a cabin by a pond, and what they were for.',
    description: 'Thoreau built a small house near Walden Pond to find out how little he needed. He records his accounts, his bean field, the ice and the owls, and argues that most people spend their lives paying for things that do not help them live. Part nature journal, part challenge.'
  },
  {
    id: 'leaves-of-grass', title: 'Leaves of Grass', author: 'Walt Whitman',
    category: 'Poetry', year: 1855, publisher: 'Self-published, Brooklyn', language: 'English', added: '2026-06-29',
    summary: 'Expansive free verse about the self, the body and a young nation.',
    description: 'Whitman broke with rhyme and regular metre to write long, rolling lines that take in workers, rivers, cities and his own body with equal appetite. He revised and enlarged the collection for the rest of his life. Its openness changed what poetry in English could sound like.'
  },
  {
    id: 'gitanjali', title: 'Gitanjali', author: 'Rabindranath Tagore',
    category: 'Poetry', year: 1912, publisher: 'India Society, London (English version)', language: 'Bengali, with the author’s English prose versions', added: '2026-11-26',
    summary: 'Song offerings of devotion, longing and plain wonder.',
    description: 'Tagore’s own English renderings of his Bengali poems speak to the divine as a friend, a guest and a master musician. The language is simple and unhurried. The collection brought him wide international attention and was central to his Nobel Prize in Literature in 1913.'
  },
  {
    id: 'songs-of-innocence', title: 'Songs of Innocence and of Experience', author: 'William Blake',
    category: 'Poetry', year: 1794, publisher: 'Printed and hand-coloured by the author, London', language: 'English', added: '2026-08-31',
    summary: 'Paired poems showing the same world through trust and disillusion.',
    description: 'Blake sets lambs against tigers and nursery songs against bitter city scenes. The poems look simple, yet each pair complicates the other. He engraved, printed and coloured the pages himself, joining words and pictures into a single work.'
  }
];

const CATEGORIES = {
  'Classic Fiction': { color: '#6E3640', blurb: 'Novels of love, class and conscience' },
  'Mystery': { color: '#2E3F5C', blurb: 'Locked rooms and careful detectives' },
  'Science Fiction': { color: '#0F5C63', blurb: 'Early visions of science and the future' },
  'Adventure': { color: '#8A5A1F', blurb: 'Sea voyages, escapes and long journeys' },
  'Philosophy': { color: '#55504A', blurb: 'How to think, live and govern' },
  'Poetry': { color: '#1F4D3F', blurb: 'Verse to read slowly and aloud' }
};

const SHELF_IDS = [
  'treasure-island', 'jane-eyre', 'the-time-machine', 'meditations', 'gitanjali',
  'hound-of-the-baskervilles', 'walden', 'the-moonstone'
];
const SPINE_COLORS = ['#2F5D50', '#6E2F3A', '#B5572F', '#D9CDB0', '#C98A2E', '#22344F', '#8FA89B', '#3B3358'];
const SPOTLIGHT_ID = 'frankenstein';
const FEATURED_IDS = ['pride-and-prejudice', 'count-of-monte-cristo', 'gitanjali', 'the-moonstone'];

const STATUSES = { planned: 'Want to read', reading: 'Reading now', finished: 'Finished' };
const STORAGE_KEY = 'vkLibrary';

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);
const findBook = (id) => BOOKS.find((book) => book.id === id);
const coverPath = (book) => `assets/covers/${book.id}.svg`;
const yearText = (book) => book.yearLabel || String(book.year);
const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const byRecent = (a, b) => b.added.localeCompare(a.added);

const library = loadLibrary();
let activeTab = 'favorites';
let toastTimer;

function loadLibrary() {
  const empty = { favorites: [], reading: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return empty;

    const favorites = Array.isArray(saved.favorites) ? saved.favorites.filter(findBook) : [];
    const reading = Object.fromEntries(
      Object.entries(saved.reading || {}).filter(([id, status]) => findBook(id) && STATUSES[status])
    );
    return { favorites, reading };
  } catch (error) {
    return empty;
  }
}

function saveLibrary() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(library));
  } catch (error) {
    showToast('Your browser blocked saving. Changes will last until you close the page.');
  }
}

// Folds accents and case so that "bronte" finds "Brontë"
function normalise(text) {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

function matchesQuery(book, query, scope = 'all') {
  const fields = scope === 'all' ? [book.title, book.author] : [book[scope]];
  const haystack = normalise(fields.join(' '));
  return normalise(query).split(/\s+/).every((word) => haystack.includes(word));
}

function sortBooks(books, order) {
  const titleKey = (book) => book.title.replace(/^(the|a|an) /i, '');
  const surname = (book) => book.author.split(' ').pop();
  const compare = {
    'title-asc': (a, b) => titleKey(a).localeCompare(titleKey(b)),
    'title-desc': (a, b) => titleKey(b).localeCompare(titleKey(a)),
    'author-asc': (a, b) => surname(a).localeCompare(surname(b)),
    'year-asc': (a, b) => a.year - b.year,
    'recent': byRecent
  };
  return [...books].sort(compare[order]);
}

function favoriteState(book) {
  const saved = library.favorites.includes(book.id);
  return {
    saved,
    text: saved ? 'In favorites' : 'Add to favorites',
    label: `${saved ? 'Remove from' : 'Add to'} favorites: ${book.title}`
  };
}

function favoriteButton(book, extraClass = '') {
  const { saved, text, label } = favoriteState(book);
  return `
    <button type="button" class="fav-btn ${extraClass}" data-action="favorite" data-id="${book.id}"
      aria-pressed="${saved}" aria-label="${label}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3 4.6 13a4.9 4.9 0 0 1 6.9-6.9l.5.5.5-.5a4.9 4.9 0 0 1 6.9 6.9z"/></svg>
      <span>${text}</span>
    </button>`;
}

function coverLink(book) {
  return `
    <a class="cover" href="#book/${book.id}" tabindex="-1" aria-hidden="true">
      <img src="${coverPath(book)}" alt="" width="400" height="600" loading="lazy">
    </a>`;
}

function bookCard(book) {
  return `
    <article class="book-card">
      ${coverLink(book)}
      <p class="category-tag" style="--tag: ${CATEGORIES[book.category].color}">${book.category}</p>
      <h3><a href="#book/${book.id}">${book.title}</a></h3>
      <p class="author">${book.author}</p>
      <p class="summary">${book.summary}</p>
      <div class="card-actions">
        <a class="btn btn-outline" href="#book/${book.id}">View details</a>
        ${favoriteButton(book, 'icon-only')}
      </div>
    </article>`;
}

function renderHome() {
  $('#hero-shelf').innerHTML = SHELF_IDS.map((id, index) => {
    const book = findBook(id);
    const light = ['#D9CDB0', '#8FA89B', '#C98A2E'].includes(SPINE_COLORS[index]);
    return `
      <a class="spine ${light ? 'spine-light' : ''}" href="#book/${id}" style="--spine: ${SPINE_COLORS[index]}"
        data-caption="${book.title} by ${book.author}" aria-label="${book.title} by ${book.author}">
        <span>${book.title}</span>
      </a>`;
  }).join('') + `
    <a class="face-out" href="#book/pride-and-prejudice" data-caption="Pride and Prejudice by Jane Austen">
      <img src="${coverPath(findBook('pride-and-prejudice'))}" alt="Pride and Prejudice by Jane Austen" width="400" height="600">
    </a>`;

  $('#hero-note').textContent = `${BOOKS.length} books across ${Object.keys(CATEGORIES).length} categories.`;

  const spotlight = findBook(SPOTLIGHT_ID);
  $('#spotlight').innerHTML = `
    ${coverLink(spotlight)}
    <div>
      <p class="category-tag" style="--tag: ${CATEGORIES[spotlight.category].color}">${spotlight.category}</p>
      <h3><a href="#book/${spotlight.id}">${spotlight.title}</a></h3>
      <p class="author">${spotlight.author}, ${yearText(spotlight)}</p>
      <p class="spotlight-text">${spotlight.description}</p>
      <div class="card-actions">
        <a class="btn btn-primary" href="#book/${spotlight.id}">View details</a>
        ${favoriteButton(spotlight, 'icon-only')}
      </div>
    </div>`;

  $('#featured-grid').innerHTML = FEATURED_IDS.map(findBook).map(bookCard).join('');

  $('#category-list').innerHTML = Object.entries(CATEGORIES).map(([name, info]) => {
    const books = BOOKS.filter((book) => book.category === name);
    return `
      <li>
        <a href="#collection?category=${encodeURIComponent(name)}" style="--tag: ${info.color}">
          <span class="category-info">
            <strong>${name}</strong>
            <span>${info.blurb}</span>
            <small>${books.length} books</small>
          </span>
          <span class="category-covers" aria-hidden="true">
            ${books.slice(0, 3).map((book) => `<img src="${coverPath(book)}" alt="" width="400" height="600" loading="lazy">`).join('')}
          </span>
        </a>
      </li>`;
  }).join('');

  $('#recent-list').innerHTML = [...BOOKS].sort(byRecent).slice(0, 6).map((book) => `
    <li>
      ${coverLink(book)}
      <div>
        <h3><a href="#book/${book.id}">${book.title}</a></h3>
        <p class="author">${book.author}</p>
        <p class="added">${book.category}, added <time datetime="${book.added}">${dateFormat.format(new Date(book.added))}</time></p>
      </div>
      ${favoriteButton(book, 'icon-only')}
    </li>`).join('');
}

function renderSuggestions() {
  const query = $('#home-query').value.trim();
  const box = $('#suggestions');
  box.hidden = !query;
  if (!query) return;

  const matches = sortBooks(BOOKS.filter((book) => matchesQuery(book, query)), 'title-asc');
  if (!matches.length) {
    box.innerHTML = '<p>No books match that title or author. Try a shorter word.</p>';
    return;
  }

  const items = matches.slice(0, 4).map((book) => `
    <li><a href="#book/${book.id}">
      <img src="${coverPath(book)}" alt="" width="400" height="600">
      <span><strong>${book.title}</strong>${book.author}</span>
    </a></li>`).join('');
  const more = matches.length > 4
    ? `<a class="text-link" href="#collection?q=${encodeURIComponent(query)}">See all ${matches.length} results</a>`
    : '';
  box.innerHTML = `<ul>${items}</ul>${more}`;
}

function readFilters(params) {
  const category = params.get('category');
  $('#query').value = params.get('q') || '';
  $('#scope').value = params.get('scope') || 'all';
  $('#sort').value = params.get('sort') || 'title-asc';
  if (!$('#scope').value) $('#scope').value = 'all';
  if (!$('#sort').value) $('#sort').value = 'title-asc';

  $('#category-chips').innerHTML = ['All', ...Object.keys(CATEGORIES)].map((name) => {
    const selected = name === (CATEGORIES[category] ? category : 'All');
    return `<button type="button" class="chip" data-category="${name}" aria-pressed="${selected}">${name}</button>`;
  }).join('');
}

function currentFilters() {
  return {
    query: $('#query').value.trim(),
    scope: $('#scope').value,
    sort: $('#sort').value,
    category: $('.chip[aria-pressed="true"]').dataset.category
  };
}

// Keeps filters in the address bar so Back from a book page restores them
function storeFilters({ query, scope, sort, category }) {
  const params = new URLSearchParams();
  if (query) params.set('q', query);
  if (scope !== 'all') params.set('scope', scope);
  if (sort !== 'title-asc') params.set('sort', sort);
  if (category !== 'All') params.set('category', category);

  const search = params.toString();
  history.replaceState(null, '', `#collection${search ? `?${search}` : ''}`);
}

function renderCollection() {
  const filters = currentFilters();
  const { query, scope, sort, category } = filters;

  const results = sortBooks(BOOKS.filter((book) =>
    (category === 'All' || book.category === category) && (!query || matchesQuery(book, query, scope))
  ), sort);

  $('#book-grid').innerHTML = results.map(bookCard).join('');
  $('#result-count').textContent = `Showing ${results.length} of ${BOOKS.length} books`;
  $('#clear-filters').hidden = !query && category === 'All' && scope === 'all';
  $('#no-results').hidden = results.length > 0;

  if (!results.length) {
    const target = { all: 'title or author', title: 'title', author: 'author name' }[scope];
    const inCategory = category === 'All' ? '' : ` in ${category}`;
    $('#no-results-text').textContent = query
      ? `Nothing${inCategory} has a ${target} matching “${query}”. Check the spelling or clear your filters.`
      : `There are no books${inCategory} yet.`;
  }
  storeFilters(filters);
}

function clearFilters() {
  readFilters(new URLSearchParams({ sort: $('#sort').value }));
  renderCollection();
  $('#query').focus();
}

function renderBook(book) {
  if (!book) {
    $('#book-detail').innerHTML = `
      <div class="empty">
        <h1>We couldn’t find that book</h1>
        <p>The link may be out of date.</p>
        <a class="btn btn-primary" href="#collection">Browse the collection</a>
      </div>`;
    return;
  }

  const related = BOOKS.filter((other) => other.category === book.category && other.id !== book.id).slice(0, 4);

  $('#book-detail').innerHTML = `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="#collection">Collection</a>
      <span aria-hidden="true">/</span>
      <a href="#collection?category=${encodeURIComponent(book.category)}">${book.category}</a>
    </nav>

    <article class="detail">
      <div class="detail-cover">
        <img src="${coverPath(book)}" alt="Cover of ${book.title}" width="400" height="600">
      </div>
      <div class="detail-body">
        <h1>${book.title}</h1>
        <p class="detail-author">by ${book.author}</p>
        <p class="category-tag" style="--tag: ${CATEGORIES[book.category].color}">${book.category}</p>

        <div class="detail-actions">
          ${favoriteButton(book, 'btn btn-primary')}
          <div id="reading-control">${readingControl(book)}</div>
        </div>

        <h2>About this book</h2>
        <p class="description">${book.description}</p>

        <h2>Publication information</h2>
        <dl class="facts">
          <div><dt>First published</dt><dd>${yearText(book)}</dd></div>
          <div><dt>Original publication</dt><dd>${book.publisher}</dd></div>
          <div><dt>Original language</dt><dd>${book.language}</dd></div>
          <div><dt>Category</dt><dd>${book.category}</dd></div>
          <div><dt>Added to VK Library</dt><dd>${dateFormat.format(new Date(book.added))}</dd></div>
        </dl>
      </div>
    </article>

    <section class="related" aria-labelledby="related-title">
      <h2 id="related-title">More in ${book.category}</h2>
      <div class="book-grid">${related.map(bookCard).join('')}</div>
    </section>`;
}

function statusSelect(book) {
  const options = Object.entries(STATUSES).map(([value, label]) =>
    `<option value="${value}" ${library.reading[book.id] === value ? 'selected' : ''}>${label}</option>`
  ).join('');
  return `<select data-status="${book.id}" aria-label="Reading status for ${book.title}">${options}</select>`;
}

function readingControl(book) {
  if (!library.reading[book.id]) {
    return `<button type="button" class="btn btn-outline" data-action="add-reading" data-id="${book.id}">Add to reading list</button>`;
  }
  return `
    ${statusSelect(book)}
    <button type="button" class="text-link" data-action="remove-reading" data-id="${book.id}">Remove from reading list</button>`;
}

function libraryRow(book) {
  const isFavoriteTab = activeTab === 'favorites';
  const onList = Boolean(library.reading[book.id]);

  let controls;
  if (isFavoriteTab) {
    controls = `
      ${onList
        ? '<span class="on-list">On your reading list</span>'
        : `<button type="button" class="btn btn-outline" data-action="add-reading" data-id="${book.id}">Add to reading list</button>`}
      <button type="button" class="text-link remove" data-action="favorite" data-id="${book.id}">Remove from favorites</button>`;
  } else {
    controls = `
      ${statusSelect(book)}
      ${favoriteButton(book, 'icon-only')}
      <button type="button" class="text-link remove" data-action="remove-reading" data-id="${book.id}">Remove from list</button>`;
  }

  return `
    <li class="library-row">
      ${coverLink(book)}
      <div class="row-info">
        <h2><a href="#book/${book.id}">${book.title}</a></h2>
        <p class="author">${book.author}</p>
        <p class="summary">${book.summary}</p>
      </div>
      <div class="row-controls">${controls}</div>
    </li>`;
}

function renderLibrary() {
  const isFavoriteTab = activeTab === 'favorites';
  const ids = isFavoriteTab ? library.favorites : Object.keys(library.reading);
  const panel = $('#library-panel');

  $('#favorites-count').textContent = library.favorites.length;
  $('#reading-count').textContent = Object.keys(library.reading).length;
  $$('[role="tab"]').forEach((tab) => {
    const selected = tab.dataset.tab === activeTab;
    tab.setAttribute('aria-selected', selected);
    tab.tabIndex = selected ? 0 : -1;
  });
  panel.setAttribute('aria-labelledby', `tab-${activeTab}`);

  if (!ids.length) {
    panel.innerHTML = `
      <div class="empty">
        <h2>${isFavoriteTab ? 'No favorites yet' : 'Your reading list is empty'}</h2>
        <p>${isFavoriteTab
          ? 'Select the heart on any book to keep it here.'
          : 'Open a book and choose “Add to reading list” to plan your next read.'}</p>
        <a class="btn btn-primary" href="#collection">Browse the collection</a>
      </div>`;
    return;
  }

  panel.innerHTML = `<ul class="library-list">${[...ids].reverse().map(findBook).map(libraryRow).join('')}</ul>`;
}

function updateNavCount() {
  const total = new Set([...library.favorites, ...Object.keys(library.reading)]).size;
  $('#nav-count').textContent = total;
  $('#nav-count').hidden = total === 0;
}

function refreshFavoriteButtons(id) {
  const { saved, text, label } = favoriteState(findBook(id));
  $$(`.fav-btn[data-id="${id}"]`).forEach((button) => {
    button.setAttribute('aria-pressed', saved);
    button.setAttribute('aria-label', label);
    button.querySelector('span').textContent = text;
  });
}

function afterLibraryChange(id) {
  saveLibrary();
  updateNavCount();
  refreshFavoriteButtons(id);

  const detailControl = $('#reading-control');
  if (!$('#view-book').hidden && detailControl) {
    detailControl.innerHTML = readingControl(findBook(location.hash.split('/')[1]));
  }
  if (!$('#view-library').hidden) renderLibrary();
}

function toggleFavorite(id) {
  const index = library.favorites.indexOf(id);
  if (index === -1) {
    library.favorites.push(id);
  } else {
    library.favorites.splice(index, 1);
  }
  afterLibraryChange(id);
  showToast(`${findBook(id).title} ${index === -1 ? 'added to' : 'removed from'} favorites`);
}

function setReadingStatus(id, status) {
  if (status) {
    library.reading[id] = status;
  } else {
    delete library.reading[id];
  }
  afterLibraryChange(id);
  showToast(status
    ? `${findBook(id).title} marked “${STATUSES[status]}”`
    : `${findBook(id).title} removed from your reading list`);
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function closeMenu() {
  $('.menu-toggle').setAttribute('aria-expanded', 'false');
  $('#site-nav').classList.remove('open');
}

function showRoute({ moveFocus = true } = {}) {
  const [path, search] = location.hash.slice(1).split('?');
  const [page, id] = path.split('/');
  const view = ['collection', 'book', 'library'].includes(page) ? page : 'home';

  $$('.view').forEach((section) => { section.hidden = section.id !== `view-${view}`; });

  const navKey = page === 'categories' ? 'categories' : view === 'book' ? 'collection' : view;
  $$('[data-nav]').forEach((link) => {
    if (link.dataset.nav === navKey) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  let title = 'VK Online Book Library';
  if (view === 'home') {
    renderSuggestions();
  } else if (view === 'collection') {
    readFilters(new URLSearchParams(search));
    renderCollection();
    title = `Collection | ${title}`;
  } else if (view === 'book') {
    const book = findBook(id);
    renderBook(book);
    title = `${book ? book.title : 'Book not found'} | ${title}`;
  } else {
    renderLibrary();
    title = `My Library | ${title}`;
  }
  document.title = title;
  closeMenu();

  if (page === 'categories') {
    $('#categories').scrollIntoView();
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  if (moveFocus) $('#main').focus({ preventScroll: true });
}

function bindEvents() {
  window.addEventListener('hashchange', () => showRoute());

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;

    const { action, id } = button.dataset;
    const inLibrary = Boolean(button.closest('#library-panel'));

    if (action === 'favorite') toggleFavorite(id);
    if (action === 'add-reading') setReadingStatus(id, 'planned');
    if (action === 'remove-reading') setReadingStatus(id, null);
    if (action === 'clear') clearFilters();

    // The clicked button may have been re-rendered, so keep keyboard users in place
    if (!button.isConnected) {
      const next = inLibrary ? $('#library-panel') : $('#reading-control button, #reading-control select');
      next?.focus({ preventScroll: true });
    }
  });

  document.addEventListener('change', (event) => {
    const { status: id } = event.target.dataset;
    if (!id) return;
    setReadingStatus(id, event.target.value);
    $(`[data-status="${id}"]`)?.focus({ preventScroll: true });
  });

  $('#home-query').addEventListener('input', renderSuggestions);
  $('#home-search').addEventListener('submit', (event) => {
    event.preventDefault();
    const query = $('#home-query').value.trim();
    $('#home-query').value = '';
    location.hash = query ? `collection?q=${encodeURIComponent(query)}` : 'collection';
  });

  $('#filters').addEventListener('input', renderCollection);
  $('#filters').addEventListener('submit', (event) => event.preventDefault());
  $('#category-chips').addEventListener('click', (event) => {
    const chip = event.target.closest('.chip');
    if (!chip) return;
    $$('.chip').forEach((item) => item.setAttribute('aria-pressed', item === chip));
    renderCollection();
  });

  const tabs = $('.tabs');
  tabs.addEventListener('click', (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (!tab) return;
    activeTab = tab.dataset.tab;
    renderLibrary();
  });
  tabs.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    activeTab = activeTab === 'favorites' ? 'reading' : 'favorites';
    renderLibrary();
    $(`#tab-${activeTab}`).focus();
  });

  const shelf = $('#hero-shelf');
  const caption = $('#shelf-caption');
  const defaultCaption = caption.textContent;
  const showCaption = (event) => {
    caption.textContent = event.target.closest('[data-caption]')?.dataset.caption || defaultCaption;
  };
  shelf.addEventListener('mouseover', showCaption);
  shelf.addEventListener('focusin', showCaption);
  shelf.addEventListener('mouseleave', () => { caption.textContent = defaultCaption; });

  $('.menu-toggle').addEventListener('click', (event) => {
    const open = event.currentTarget.getAttribute('aria-expanded') !== 'true';
    event.currentTarget.setAttribute('aria-expanded', open);
    $('#site-nav').classList.toggle('open', open);
  });
  // A link to the current page fires no hashchange, so handle it here
  $('#site-nav').addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link) return;
    closeMenu();
    if (link.getAttribute('href') === location.hash) showRoute();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if ($('#site-nav').classList.contains('open')) {
      closeMenu();
      $('.menu-toggle').focus();
    }
    $('#suggestions').hidden = true;
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('#home-search')) $('#suggestions').hidden = true;
  });
  $('#home-query').addEventListener('focus', renderSuggestions);

  $('.skip-link').addEventListener('click', (event) => {
    event.preventDefault();
    $('#main').focus();
  });

  // Stay in step with changes made in another tab
  window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    Object.assign(library, loadLibrary());
    updateNavCount();
    renderHome();
    showRoute({ moveFocus: false });
  });
}

function init() {
  history.scrollRestoration = 'manual';
  $('#year').textContent = new Date().getFullYear();
  $('#footer-categories').innerHTML = Object.keys(CATEGORIES).map((name) =>
    `<li><a href="#collection?category=${encodeURIComponent(name)}">${name}</a></li>`
  ).join('');

  renderHome();
  updateNavCount();
  bindEvents();
  showRoute({ moveFocus: false });
}

init();
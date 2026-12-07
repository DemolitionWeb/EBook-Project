// ---------- libri in vendita (dati di esempio, finché non c'è un backend) ----------

const books = [
    { id: 1, title: 'Il nome della rosa', author: 'Umberto Eco', genre: 'romanzi', price: 6, condition: 'Buono', city: 'Bologna', color: '#2C3E66' },
    { id: 2, title: 'La coscienza di Zeno', author: 'Italo Svevo', genre: 'classici', price: 4, condition: "Con segni d'uso", city: 'Trieste', color: '#8C2F39' },
    { id: 3, title: 'Il Gattopardo', author: 'Giuseppe Tomasi di Lampedusa', genre: 'classici', price: 8, condition: 'Come nuovo', city: 'Palermo', color: '#D9A521', light: true },
    { id: 4, title: 'Lessico famigliare', author: 'Natalia Ginzburg', genre: 'romanzi', price: 5, condition: 'Buono', city: 'Torino', color: '#4F6D4C' },
    { id: 5, title: 'Il giorno della civetta', author: 'Leonardo Sciascia', genre: 'gialli', price: 5, condition: 'Buono', city: 'Agrigento', color: '#3D5A6C' },
    { id: 6, title: 'Le città invisibili', author: 'Italo Calvino', genre: 'romanzi', price: 5, condition: 'Come nuovo', city: 'Milano', color: '#5B3A5E' },
    { id: 7, title: 'La donna della domenica', author: 'Fruttero & Lucentini', genre: 'gialli', price: 4, condition: "Con segni d'uso", city: 'Torino', color: '#B4532A' },
    { id: 8, title: 'Le avventure di Pinocchio', author: 'Carlo Collodi', genre: 'ragazzi', price: 3, condition: "Con segni d'uso", city: 'Firenze', color: '#E3B448', light: true },
    { id: 9, title: 'Se questo è un uomo', author: 'Primo Levi', genre: 'saggi', price: 6, condition: 'Buono', city: 'Torino', color: '#3A3F44' },
    { id: 10, title: 'I promessi sposi', author: 'Alessandro Manzoni', genre: 'classici', price: 3, condition: "Con segni d'uso", city: 'Lecco', color: '#6B4E2E' },
    { id: 11, title: 'Marcovaldo', author: 'Italo Calvino', genre: 'ragazzi', price: 4, condition: 'Come nuovo', city: 'Genova', color: '#E8A08A', light: true },
    { id: 12, title: 'Gomorra', author: 'Roberto Saviano', genre: 'saggi', price: 5, condition: 'Buono', city: 'Napoli', color: '#7A1F1F' },
    { id: 13, title: 'Il barone rampante', author: 'Italo Calvino', genre: 'ragazzi', price: 4, condition: 'Buono', city: 'Genova', color: '#1D7A44' },
    { id: 14, title: 'Uno, nessuno e centomila', author: 'Luigi Pirandello', genre: 'classici', price: 4, condition: 'Buono', city: 'Roma', color: '#36556B' },
];

const crateLabels = {
    tutti: "Di tutto un po'",
    romanzi: 'Romanzi',
    gialli: 'Gialli',
    classici: 'Classici',
    ragazzi: 'Ragazzi',
    saggi: 'Saggi',
};

const VISIBLE_BEHIND = 5;

const $ = (sel) => document.querySelector(sel);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// ---------- carrello e preferiti, salvati nel browser ----------

function loadIds(key) {
    try {
        return new Set(JSON.parse(localStorage.getItem(key)) || []);
    } catch {
        return new Set();
    }
}

function saveIds(key, set) {
    localStorage.setItem(key, JSON.stringify([...set]));
}

const cart = loadIds('ebook-carrello');
const favs = loadIds('ebook-preferiti');

function updateCounts() {
    for (const [el, set] of [[$('#cart-count'), cart], [$('#fav-count'), favs]]) {
        el.textContent = set.size;
        el.hidden = set.size === 0;
    }
}

let toastTimer;
function toast(message) {
    const el = $('#toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function toggleCart(book) {
    if (cart.has(book.id)) {
        cart.delete(book.id);
        toast(`Tolto dal carrello: ${book.title}`);
    } else {
        cart.add(book.id);
        toast(`Aggiunto al carrello: ${book.title}`);
    }
    saveIds('ebook-carrello', cart);
    updateCounts();
    renderTag();
    renderBench();
}

function toggleFav(book) {
    if (favs.has(book.id)) {
        favs.delete(book.id);
        toast(`Tolto dai preferiti: ${book.title}`);
    } else {
        favs.add(book.id);
        toast(`Salvato nei preferiti: ${book.title}`);
    }
    saveIds('ebook-preferiti', favs);
    updateCounts();
    renderTag();
}

// ---------- copertine ----------

function coverEl(book) {
    const cover = document.createElement('span');
    cover.className = 'cover' + (book.light ? ' light' : '');
    cover.style.setProperty('--c', book.color);

    const title = document.createElement('span');
    title.className = 'cover-title';
    title.textContent = book.title;

    const author = document.createElement('span');
    author.className = 'cover-author';
    author.textContent = book.author;

    cover.append(title, author);
    return cover;
}

// ---------- la cassa ----------

const crate = $('#crate');
const crateBooks = $('#crate-books');
const state = { list: books, index: 0, label: crateLabels.tutti };

function fillCrate(list, label) {
    state.list = list;
    state.index = 0;
    state.label = label;
    $('#crate-label').textContent = label;

    crateBooks.replaceChildren(...list.map((book, i) => {
        const li = document.createElement('li');
        li.className = 'book';
        // piccola inclinazione diversa per ogni libro, sempre uguale
        li.style.setProperty('--tilt', `${((book.id * 37) % 7) - 3}deg`);
        li.dataset.i = i;
        li.append(coverEl(book));
        return li;
    }));

    const empty = list.length === 0;
    $('#crate-empty').hidden = !empty;
    $('.tag-wrap').hidden = empty;
    $('.crate-controls').hidden = empty;
    showBook(0, false);
}

function showBook(index, animate = true) {
    const { list } = state;
    if (!list.length) return;

    state.index = Math.max(0, Math.min(index, list.length - 1));

    crateBooks.querySelectorAll('.book').forEach((li, i) => {
        const d = i - state.index;
        li.style.setProperty('--d', Math.max(d, 0));
        li.dataset.pos = d < 0 ? 'past' : d === 0 ? 'current' : d <= VISIBLE_BEHIND ? 'behind' : 'far';
        li.setAttribute('aria-hidden', 'true');
    });

    $('#crate-prev').disabled = state.index === 0;
    $('#crate-next').disabled = state.index === list.length - 1;
    $('#crate-counter').textContent = `Libro ${state.index + 1} di ${list.length}`;

    renderTag();

    const book = list[state.index];
    $('#crate-live').textContent = `${book.title}, ${book.author}, ${book.price} euro`;

    if (animate && !reduceMotion.matches) {
        const tag = $('#tag');
        tag.classList.remove('swing');
        void tag.offsetWidth;
        tag.classList.add('swing');
    }
}

function currentBook() {
    return state.list[state.index];
}

function renderTag() {
    const book = currentBook();
    if (!book) return;
    $('#tag-price').textContent = `${book.price} €`;
    $('#tag-title').textContent = book.title;
    $('#tag-author').textContent = book.author;
    $('#tag-condition').textContent = book.condition;
    $('#tag-city').textContent = book.city;
    $('#tag-cart').textContent = cart.has(book.id) ? 'Togli dal carrello' : 'Aggiungi al carrello';

    const saved = favs.has(book.id);
    const fav = $('#tag-fav');
    fav.setAttribute('aria-pressed', saved);
    fav.querySelector('span').textContent = saved ? 'Salvato' : 'Salva';
}

function step(dir) {
    showBook(state.index + dir);
}

$('#crate-prev').onclick = () => step(-1);
$('#crate-next').onclick = () => step(1);
$('#tag-cart').onclick = () => toggleCart(currentBook());
$('#tag-fav').onclick = () => toggleFav(currentBook());

crate.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        step(1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        step(-1);
    }
});

// rotella: sfoglia la cassa; ai due estremi lascia scorrere la pagina
let wheelLock = false;
crate.addEventListener('wheel', (e) => {
    const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    const dir = Math.sign(delta);
    if (!dir) return;
    const next = state.index + dir;
    if (next < 0 || next >= state.list.length) return;
    e.preventDefault();
    if (wheelLock) return;
    wheelLock = true;
    setTimeout(() => { wheelLock = false; }, 320);
    showBook(next);
}, { passive: false });

// trascinamento col dito o col mouse
let drag = null;
crate.addEventListener('pointerdown', (e) => {
    drag = { x: e.clientX, y: e.clientY, moved: false };
});

crate.addEventListener('pointermove', (e) => {
    if (!drag) return;
    if (Math.abs(e.clientX - drag.x) > 8) drag.moved = true;
});

crate.addEventListener('pointerup', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    const wasDrag = drag.moved;
    drag = null;

    if (wasDrag && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        step(dx < 0 ? 1 : -1);
        return;
    }

    // tocco su un libro in fondo: lo tira fuori
    if (!wasDrag) {
        const li = e.target.closest('.book[data-pos="behind"]');
        if (li) showBook(Number(li.dataset.i));
    }
});

crate.addEventListener('pointercancel', () => { drag = null; });

// casse per genere
const genreButtons = document.querySelectorAll('.genre');

function pressGenre(genre) {
    genreButtons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.genre === genre));
}

genreButtons.forEach((btn) => {
    btn.onclick = () => {
        const genre = btn.dataset.genre;
        pressGenre(genre);
        fillCrate(genre === 'tutti' ? books : books.filter((b) => b.genre === genre), crateLabels[genre]);
    };
});

$('#crate-reset').onclick = () => {
    pressGenre('tutti');
    fillCrate(books, crateLabels.tutti);
    crate.focus();
};

// ---------- ricerca: i risultati finiscono nella cassa ----------

const searchForm = $('.search-form');
const searchBox = $('#search-box');

searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = searchBox.value.trim();
    pressGenre(q ? null : 'tutti');

    if (!q) {
        fillCrate(books, crateLabels.tutti);
    } else {
        const needle = q.toLowerCase();
        const found = books.filter((b) => `${b.title} ${b.author}`.toLowerCase().includes(needle));
        fillCrate(found, `Risultati per «${q}»`);
        $('#crate-empty-text').textContent = `Nessun libro con «${q}» nelle casse. Prova con il cognome dell'autore o con un'altra parola del titolo.`;
    }

    searchForm.classList.remove('active');
    $('#home').scrollIntoView();
    crate.focus({ preventScroll: true });
});

$('#search-btn').onclick = () => {
    searchForm.classList.toggle('active');
    if (searchForm.classList.contains('active')) searchBox.focus();
};

$('#home-search-btn').onclick = () => {
    searchForm.classList.add('active');
    searchBox.focus();
};

// ---------- il banco: ultimi arrivati ----------

function renderBench() {
    const latest = [...books].sort((a, b) => b.id - a.id).slice(0, 6);
    const focusedId = document.activeElement?.dataset.benchAdd;
    $('#bench').replaceChildren(...latest.map((book) => {
        const li = document.createElement('li');

        const show = document.createElement('a');
        show.href = '#home';
        show.className = 'bench-book';
        show.setAttribute('aria-label', `${book.title}: mostralo nella cassa`);
        show.append(coverEl(book));

        const price = document.createElement('span');
        price.className = 'bench-price';
        price.textContent = `${book.price} €`;
        show.append(price);

        show.onclick = (e) => {
            e.preventDefault();
            pressGenre('tutti');
            fillCrate(books, crateLabels.tutti);
            showBook(books.indexOf(book));
            $('#home').scrollIntoView();
            crate.focus({ preventScroll: true });
        };

        const title = document.createElement('h3');
        title.textContent = book.title;

        const info = document.createElement('p');
        info.className = 'bench-info';
        info.textContent = `${book.author}. ${book.condition}, da ${book.city}`;

        const add = document.createElement('button');
        add.type = 'button';
        add.className = 'btn btn-small btn-outline';
        add.textContent = cart.has(book.id) ? 'Togli dal carrello' : 'Aggiungi al carrello';
        add.dataset.benchAdd = book.id;
        add.onclick = () => toggleCart(book);

        li.append(show, title, info, add);
        return li;
    }));
    if (focusedId) document.querySelector(`[data-bench-add="${focusedId}"]`)?.focus();
}

// ---------- come funziona: comprare o vendere ----------

document.querySelectorAll('.switch button').forEach((btn) => {
    btn.onclick = () => {
        const flow = btn.dataset.flow;
        document.querySelectorAll('.switch button').forEach((b) => b.setAttribute('aria-pressed', b === btn));
        document.querySelectorAll('.steps').forEach((list) => { list.hidden = list.dataset.flow !== flow; });
    };
});

// ---------- accesso ----------

const loginForm = $('.login-form-container');
let lastFocus = null;

function openLogin(reason = '') {
    lastFocus = document.activeElement;
    const reasonEl = $('#login-reason');
    reasonEl.textContent = reason;
    reasonEl.hidden = !reason;
    loginForm.classList.add('active');
    $('#login-email').focus();
}

function closeLogin() {
    loginForm.classList.remove('active');
    if (lastFocus) lastFocus.focus();
}

$('#login-btn').onclick = () => openLogin();
$('#close-login-btn').onclick = closeLogin;
$('#home-sell-btn').onclick = () => openLogin('Accedi per mettere in vendita i tuoi libri.');

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && loginForm.classList.contains('active')) closeLogin();
});

loginForm.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    toast("L'accesso sarà attivo quando il sito avrà un server.");
});

// ---------- vendi ----------

$('#sell-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('#sell-title');
    const title = input.value.trim();
    const error = $('#sell-error');
    error.hidden = Boolean(title);
    input.setAttribute('aria-invalid', !title);
    if (!title) {
        input.focus();
        return;
    }
    openLogin(`Accedi per mettere in vendita «${title}».`);
});

// ---------- header fisso allo scroll ----------

const header2 = $('.header .header-2');

function stickHeader() {
    header2.classList.toggle('active', window.scrollY > 80);
}

window.addEventListener('scroll', () => {
    if (document.activeElement !== searchBox) searchForm.classList.remove('active');
    stickHeader();
}, { passive: true });

// ---------- avvio ----------

fillCrate(books, crateLabels.tutti);
renderBench();
updateCounts();
stickHeader();

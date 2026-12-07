<h1 align="center">📚 EbooK</h1>

<p align="center">
  Il mercato online dove gli appassionati di libri comprano e vendono libri, nuovi e usati.
</p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black">
  <img alt="Licenza GPL-3.0" src="https://img.shields.io/badge/licenza-GPL--3.0-blue">
  <img alt="Stato: in sviluppo" src="https://img.shields.io/badge/stato-in%20sviluppo-orange">
</p>

---

## Indice

- [L'idea](#lidea)
- [Stato del progetto](#stato-del-progetto)
- [Come funziona](#come-funziona)
- [Funzionalità](#funzionalità)
- [Tecnologie](#tecnologie)
- [Struttura del progetto](#struttura-del-progetto)
- [Avvio in locale](#avvio-in-locale)
- [Come è stato sviluppato](#come-è-stato-sviluppato)
- [Roadmap](#roadmap)
- [Contribuire](#contribuire)
- [Autore e licenza](#autore-e-licenza)

---

## L'idea

Chi legge molto ha sempre lo stesso problema: gli scaffali si riempiono di libri già letti, mentre la lista dei libri da leggere continua ad allungarsi.

**EbooK** mette in contatto chi vuole liberare spazio con chi cerca il prossimo libro a un buon prezzo. Un solo posto per:

- **cercare** un titolo, un autore o un genere;
- **comprare** libri nuovi o usati da altri lettori;
- **vendere** i propri libri in pochi passaggi;
- **salvare** nei preferiti i libri che si vogliono comprare più avanti.

Il sito è pensato prima di tutto per il telefono: la maggior parte delle persone fotografa un libro e lo mette in vendita direttamente dallo smartphone.

## Stato del progetto

> 🚧 **In sviluppo.** EbooK è un progetto frontend: oggi è un'interfaccia statica, senza backend né pagamenti reali.

| Parte | Stato |
|---|---|
| Header con logo, ricerca e icone | ✅ Funzionante |
| Barra di navigazione fissa allo scroll | ✅ Funzionante |
| Navigazione mobile in basso | ✅ Funzionante |
| Finestra di accesso (apri e chiudi) | ✅ Funzionante (solo interfaccia) |
| Home con la cassa da sfogliare e il cartellino | ✅ Funzionante |
| Sezioni In evidenza, Come funziona, Recensioni, Vendi, Contatti | ✅ Funzionanti |
| Carrello e preferiti nel browser | ✅ Funzionanti (`localStorage`, senza pagina dedicata) |
| Catalogo completo, pagina del carrello, pubblicazione degli annunci | 🗺️ In roadmap |

## Come funziona

Il percorso che EbooK vuole offrire, dall'arrivo sul sito all'acquisto o alla vendita:

```mermaid
flowchart LR
    A[Arrivo sul sito] --> B{Cosa vuoi fare?}
    B -->|Comprare| C[Cerca un libro]
    C --> D[Scheda del libro]
    D --> E[Aggiungi ai preferiti]
    D --> F[Aggiungi al carrello]
    F --> G[Accesso]
    G --> H[Conferma ordine]
    B -->|Vendere| I[Accesso]
    I --> J[Inserisci titolo, foto, condizioni e prezzo]
    J --> K[Annuncio pubblicato]
```

### La pagina principale: la bancarella

La home riprende le bancarelle di libri usati delle piazze italiane: un tendone verde a strisce, casse di legno e cartellini dei prezzi.

- **La cassa.** In apertura c'è una cassa di legno piena di libri in piedi. Si sfoglia con la rotella del mouse, trascinando col dito o col mouse, con le frecce della tastiera o con i pulsanti Indietro e Avanti. Toccando un libro in fondo alla pila lo tiri fuori. Quando arrivi al primo o all'ultimo libro, la rotella torna a scorrere la pagina.
- **Le casse per genere.** Sopra la cassa scegli Tutti, Romanzi, Gialli, Classici, Ragazzi o Saggi. Il nome della cassa è scritto sul fronte di legno.
- **Il cartellino.** Accanto alla cassa è appeso il cartellino del libro in mano: prezzo, titolo, autore, condizioni e città di chi vende, con "Aggiungi al carrello" e "Salva". Oscilla un poco quando cambi libro.
- **Appena arrivati sul banco.** Gli ultimi sei libri in vendita, in piedi su una mensola. Toccando la copertina il libro si apre nella cassa.
- **Come funziona.** Un interruttore "Voglio comprare / Voglio vendere" mostra i tre passi di ciascun percorso.
- **Recensioni** dei lettori e una fascia **"Hai libri che non rileggerai?"**: scrivi il titolo e si apre l'accesso per metterlo in vendita.

I libri e le recensioni sono dati di esempio scritti in `Js/script.js`, finché non c'è un backend.

### Cosa succede nell'interfaccia oggi

- **Ricerca.** Su desktop la barra di ricerca è sempre visibile nell'header. Su schermi fino a 768px si apre e si chiude con l'icona 🔍 e si richiude da sola quando scorri la pagina. I risultati (per titolo o autore) finiscono nella cassa; se non trova niente lo dice e propone "Mostra tutti i libri".
- **Carrello e preferiti.** "Aggiungi al carrello" e "Salva" aggiornano il numero sulle icone dell'header e restano salvati nel browser con `localStorage`. Un breve avviso conferma ogni azione.
- **Header fisso.** Dopo 80px di scroll la barra verde di navigazione resta agganciata in alto, così i link sono sempre a portata di mano. Lo stesso controllo parte anche al caricamento, nel caso la pagina si apra già scrollata.
- **Navigazione mobile.** Sotto i 768px la barra verde in alto lascia il posto a una barra di icone fissa in basso, comoda da usare con il pollice.
- **Accesso.** L'icona 👤 apre la finestra di accesso a tutto schermo; la ✕ o il tasto Esc la chiudono. Il form è solo grafico: non invia ancora dati a un server.

## Funzionalità

### Già pronte

- Layout responsive con tre punti di rottura: 991px, 768px e 450px.
- Dimensioni in `rem` collegate alla dimensione del testo della pagina: rimpicciolendo la radice si riduce tutta l'interfaccia in proporzione.
- Colori centralizzati in variabili CSS (`--tendone`, `--legno`, `--kraft`, `--inchiostro`, `--rosso`), per cambiare tema in un solo punto.
- Icone di Font Awesome e font Young Serif e Atkinson Hyperlegible da Google Fonts, senza nulla da installare.
- Accessibilità: pulsanti veri al posto dei `div`, `aria-label` sulle icone, focus visibile da tastiera, movimento ridotto rispettato.

### In arrivo

- **Catalogo completo** con una scheda per ogni libro.
- **Pagine del carrello e dei preferiti**, per vedere e togliere i libri salvati.
- **Pagina per vendere** un libro, con anteprima della foto.

## Tecnologie

| Strumento | A cosa serve |
|---|---|
| **HTML5** | Struttura semantica: `header`, `nav`, `form` |
| **CSS3** | Layout con Flexbox, variabili CSS, media query |
| **JavaScript (vanilla)** | Interazioni: cassa da sfogliare, ricerca, carrello e preferiti, header fisso, accesso |
| **Font Awesome 6** | Icone (libro, ricerca, cuore, carrello, utente) |
| **Google Fonts – Young Serif e Atkinson Hyperlegible** | Titoli e prezzi; testo e interfaccia |
| **Playwright** | Verifica del comportamento nel browser |

Non c'è nessun framework e nessun passaggio di build: il sito è HTML, CSS e JavaScript puri, così si apre e si modifica subito.

## Struttura del progetto

```text
EBook-Project/
├── index.html        # pagina principale: header, bancarella, sezioni, navbar mobile, accesso
├── Js/
│   └── script.js     # libri di esempio, cassa, cartellino, ricerca, carrello, preferiti, accesso
├── Stile/
│   └── Style.css     # variabili, tendone, cassa, cartellino, sezioni, media query
├── LICENSE           # GPL-3.0
└── README.md
```

## Avvio in locale

1. Clona il repository:

   ```bash
   git clone https://github.com/DemolitionWeb/EBook-Project.git
   cd EBook-Project
   ```

2. Avvia un piccolo server locale (consigliato, così il browser carica tutto come in produzione):

   ```bash
   python -m http.server 8000
   ```

3. Apri <http://localhost:8000> nel browser.

In alternativa puoi aprire `index.html` con un doppio clic, oppure usare l'estensione **Live Server** di VS Code.

## Come è stato sviluppato

### 1. Progettazione

Prima del codice ho deciso **per chi** è il sito e **cosa** deve fare: lettori che vogliono comprare e vendere velocemente, soprattutto da telefono. Da qui le scelte principali: ricerca sempre a portata di mano, navigazione con il pollice su mobile e un colore verde, rilassante come la carta riciclata.

### 2. Struttura HTML

Ho costruito lo scheletro con tag semantici: `header` diviso in due righe (logo, ricerca e icone sopra; menu sotto), una `nav` separata per il mobile e un contenitore per la finestra di accesso. Ogni elemento interattivo ha un `id` o una classe chiara, così CSS e JavaScript lo trovano facilmente.

### 3. Stile e responsive

Il CSS parte dalle **variabili** in `:root` e da `html { font-size: 62.5% }`, così `1rem = 10px` e i calcoli sono immediati. Il layout è costruito con Flexbox. Le media query cambiano l'interfaccia per tablet e telefono: nascondono il menu in alto, mostrano la barra in basso e trasformano la ricerca in un pannello a comparsa.

### 4. Interazioni in JavaScript

Lo script lavora tutto con le **classi CSS**: JavaScript aggiunge o toglie la classe `active`, mentre il CSS decide come appare l'elemento. In questo modo logica e aspetto restano separati.

```js
document.querySelector('#login-btn').onclick = () => {
    loginForm.classList.add('active');
}
```

### 5. Debug e verifica

Durante la revisione del codice ho trovato e corretto cinque bug che bloccavano la pagina:

| Bug | Effetto | Correzione |
|---|---|---|
| `indow.onscroll` | Errore JavaScript: lo script si fermava | `window.onscroll` |
| Finestra di accesso sempre visibile | Copriva tutta la pagina | Nascosta di default, si apre con `.active` |
| `.bottom-navabar` | Barra mobile senza stile | `.bottom-navbar`, con la regola base spostata prima delle media query |
| `#sarch-btn` | Due lenti su desktop | `#search-btn` |
| `rgba (0, 0, 0, .1)` | Ombre non valide | `rgba(0, 0, 0, .1)` |

Dopo le correzioni ho verificato il comportamento con **Playwright** su un server locale, a 1280px (desktop) e a 400px (mobile): apertura e chiusura dell'accesso, header fisso dopo lo scroll, barra mobile visibile e ricerca che compare sotto l'header.

### 6. Flusso di lavoro con Git

- `main` contiene sempre una versione funzionante.
- Le modifiche nascono su un branch dedicato (ad esempio `fix/header-login`), vengono provate nel browser e arrivano su `main` solo tramite **pull request**.
- Ogni commit descrive cosa cambia e perché.

## Roadmap

- [x] Header responsive con ricerca
- [x] Header fisso allo scroll
- [x] Navigazione mobile in basso
- [x] Finestra di accesso apribile e chiudibile
- [x] Home "bancarella" con la cassa da sfogliare
- [x] Sezioni In evidenza, Come funziona, Recensioni, Vendi e Contatti
- [x] Preferiti e carrello con `localStorage`
- [x] Accessibilità: pulsanti veri al posto dei `div`, `aria-label` sulle icone, focus visibile
- [ ] Catalogo completo con una scheda per ogni libro
- [ ] Pagine del carrello e dei preferiti
- [ ] Pagina per mettere in vendita un libro
- [ ] Backend per account, annunci e ordini

## Contribuire

Suggerimenti e segnalazioni sono benvenuti:

1. Fai un fork del repository.
2. Crea un branch: `git checkout -b feature/nome-funzionalita`.
3. Fai commit delle modifiche con un messaggio chiaro.
4. Apri una pull request verso `main`.

## Autore e licenza

Progettato e sviluppato da **Tommaso Dominici** ([@DemolitionWeb](https://github.com/DemolitionWeb)), sviluppatore frontend.

Distribuito con licenza **GPL-3.0**: trovi il testo completo nel file [LICENSE](LICENSE).

# Angular bokliste

Klassens ferdige torsdagsdemo med standalone-komponenter, signals og en injiserbar boktjeneste. Clickerne har hver sin teller. Boklista og lesesammendraget bruker én felles tjeneste.

Kjør i denne mappen med Node.js 24 LTS (minst 24.15).

```sh
npm ci
npm start
npm test
```

Åpne URL-en Angular CLI skriver ut. Prøv +1, −1 og Nullstill i hver teller. Forelderen registrerer +1-klikk fra begge. Legg til en bok, marker bøker som lest og bytt mellom «Alle», «Uleste» og «Leste». Sammendraget teller alle bøkene mens filteret bare styrer hvilke rader som vises.

- `src/app/clicker.ts` og `clicker.html` viser `signal`, `input.required`, `output` og `(click)`.
- `src/app/app.html` setter label og lytter på `(incremented)`.
- `src/app/book-list.ts` og `book-list.html` viser `inject`, `computed`, `@for`, `@if` og en lokal filterverdi.
- `src/app/books.ts` har bokdata og den rene funksjonen `filterBooks`. Den importerer ingenting fra Angular.
- `src/app/books.service.ts` eier bokdata, endringer og antall leste. `reading-summary.ts` henter samme `BooksService` med `inject` og leser oppsummeringen.

## Min oppgave: alle, uleste eller leste

Torsdagsoppgaven bytter avkrysningsboksen «Vis bare uleste» ut med tre radioknapper.

- Filteret er ett signal, `filter`, med verdien `'all'`, `'unread'` eller `'read'`. Det ligger fortsatt lokalt i `BookList`, og bokdataene blir i `BooksService`.
- `visibleBooks` kaller `filterBooks` i `books.ts`. Radioknappene står i en `fieldset` med `legend`, så en skjermleser leser «Vis» foran hvert valg. Piltastene flytter mellom valgene.
- Hvert valg har sin egen tommelding, for eksempel «Ingen leste bøker.».
- En ny bok er ulest. Legger du til en bok med «Leste» valgt, bytter filteret til «Alle», ellers ville boka blitt lagt til uten å vises.
- Sammendraget leser hele lista fra tjenesten. Velg «Leste» og fjern haken på en bok: raden forsvinner, men sammendraget teller fortsatt alle bøkene.
- Når raden forsvinner, forsvinner også avkrysningsboksen som hadde fokus. Derfor flytter `toggleRead` fokus til sammendraget med `afterNextRender`, altså etter at Angular har oppdatert siden. En skjermleser leser da de nye tallene. Med «Alle» blir raden stående, og fokus blir der det var.
- `test/filterBooks.test.mjs` tester `filterBooks` med `node --test`, uten Angular og uten testbibliotek.

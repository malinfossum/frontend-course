# Angular Clicker og bokliste

Ferdig torsdagsdemo med standalone-komponenter, signals og en injiserbar boktjeneste. Clickerne har hver sin teller. Boklista og lesesammendraget bruker én felles tjeneste.

Kjør i denne mappen med Node.js 24 LTS (minst 24.15).

```sh
npm ci
npm start
```

Åpne URL-en Angular CLI skriver ut. Prøv +1, −1 og Nullstill i hver teller. Forelderen registrerer +1-klikk fra begge. Legg til en bok, marker bøker som lest og bytt filteret «Vis bare uleste». Sammendraget teller alle bøkene mens filteret bare styrer hvilke rader som vises.

- `src/app/clicker.ts` og `clicker.html` viser `signal`, `input.required`, `output` og `(click)`.
- `src/app/app.html` setter label og lytter på `(incremented)`.
- `src/app/book-list.ts` og `book-list.html` viser `inject`, `computed`, `@for`, `@if` og en lokal filterverdi.
- `src/app/books.service.ts` eier bokdata, endringer og antall leste. `reading-summary.ts` henter samme `BooksService` med `inject` og leser oppsummeringen.

For en praktisk Angular-øvelse kan studentene legge til en «Vis bare leste»-modus med et signal og en beregnet liste. Bruk lesesammendraget til å se hva som påvirkes av filteret.

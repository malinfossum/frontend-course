# React bokliste

Mandagsdemoen fra klassen med de samme bøkene som i Vue Router- og Nuxt-eksemplene, pluss mandagens egen oppgave, tirsdagens oppdeling i `BookRow` og onsdagens routing med `useReducer`. Legg til bøker, marker dem som lest, slett dem, filtrer lista og åpne en bok på sin egen side.

Kjør i denne mappen med Node.js 24 LTS (minst 24.15).

```sh
npm ci
npm run dev
npm test
```

Åpne URL-en Vite skriver ut. Lista starter med én av tre bøker lest og to uleste. Legg til en bok og marker den som lest. Begge tellerne endres, og boka forsvinner fra visningen når «Vis bare uleste» er på. Trykk «Fjern filteret» for å se hele lista igjen. Knappen er deaktivert når filteret allerede er av. Trykk «Slett» på en rad, og både lista og tellerne oppdateres. Slett alle bøker, eller marker alle som lest med «Vis bare uleste» på, for å se tommeldingen. Prøv også en tittel med bare mellomrom.

Åpne «Hobbiten». Adressen blir `/books/1`. Trykk «Merk som lest» og gå tilbake med lenken eller tilbakeknappen i nettleseren. Telleren viser nå to av tre, og filteret står som du forlot det. Trykk F5, og alt starter på nytt fra startdataene. Prøv også `/books/99` og en adresse som ikke finnes.

- `src/App.tsx` er nærmeste felles forelder for begge sidene, så den eier boklista og filteret. En `Link` bytter bare siden inni `Routes`, og App blir stående. Derfor overlever lista og filteret navigasjon, men ikke F5.
- `src/books.ts` har bokdata og den rene funksjonen `booksReducer`, med handlingene `add`, `toggleRead` og `delete`. App bruker den med `useReducer`. Funksjonen importerer ingenting fra React. En ukjent ID gir tilbake samme liste, så React kan hoppe over renderingen.
- App lager ID-en til en ny bok før den sender `add`, så reduceren forblir en ren funksjon.
- `src/BooksPage.tsx` eier bare tittelen som skrives i feltet. Antall leste, uleste og synlige bøker beregnes fra lista under rendering.
- Avkrysningsboksen og «Fjern filteret» leser og endrer samme `onlyUnread`, så de kan ikke komme i utakt. Knappen flytter fokus til avkrysningsboksen før den deaktiverer seg selv, ellers mister tastaturbrukere plassen sin.
- `src/BookRow.tsx` får boka inn som prop, lenker til bokas side og sender bokas ID tilbake gjennom `onToggleRead` og `onDelete`. Raden har ingen egen state.
- Når en rad forsvinner (sletting, eller «Lest» med filteret på), flytter listesiden fokus til teksten med antall bøker. Ellers havner tastaturfokus øverst på siden. `flushSync` oppdaterer DOM før fokus flyttes, så en skjermleser leser de nye tallene.
- `src/BookPage.tsx` leser ID-en med `useParams()` og slår opp boka i lista. `/books/99` passer også rutemønsteret, så det er oppslaget som avgjør om boka finnes.
- `src/usePageHeading.ts` flytter fokus til overskriften når en lenke i appen bytter side. Lenken som ble klikket finnes ikke lenger, og uten dette havner tastaturfokus øverst i dokumentet. Ved første lasting, F5 og nettleserens tilbake- og frem-knapper får nettleseren styre fokus og scroll, som på en vanlig nettside. Hver side setter også sin egen fanetittel med React 19s `<title>`.
- `test/booksReducer.test.mjs` tester reduceren med `node --test`, uten React og uten testbibliotek. Én test kjører en hel liste med handlinger gjennom `reduce`, som `actions.reduce(update, 0)` i klassens Clicker.

Sammenlign med boklista i [Nuxt-boklista fra uke 4](../../week-4/nuxt-bokliste/app/pages/books/index.vue), der Vue bruker `v-if` og `v-for` i en template.

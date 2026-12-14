# React bokliste

Ferdig mandagsdemo med de samme bøkene som i Vue Router- og Nuxt-eksemplene. Legg til bøker, marker dem som lest og filtrer lista.

Kjør i denne mappen med Node.js 24 LTS (minst 24.15).

```sh
npm ci
npm run dev
```

Åpne URL-en Vite skriver ut. Lista starter med én av tre bøker lest. Legg til en bok og marker den som lest. Telleren endres, og boka forsvinner fra visningen når «Vis bare uleste» er på. Marker alle bøker som lest for å se tommeldingen. Prøv også en tittel med bare mellomrom.

- `src/App.tsx` eier boklista, tittelfeltet og filteret. Antall leste og synlige bøker beregnes fra disse verdiene under rendering. Submit-handleren oppretter ID før den ber om neste state.
- `src/App.tsx` viser også hver rad med `map` og bruker bok-ID som `key`. På tirsdag trekker vi ut `BookRow` i en kopi under `fra_timen`.
- `src/books.ts` har bokdata og den rene funksjonen `toggleBookRead`, som lager en ny array og et nytt objekt for boka som endres.

Sammenlign med `BookList.vue` i [Vue-referansen](../vue-clicker-bokliste/). Følg samme klikk gjennom `v-model="book.read"` og gjennom `toggleRead(book.id)`.

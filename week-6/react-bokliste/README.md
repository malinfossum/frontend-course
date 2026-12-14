# React bokliste

Mandagsdemoen fra klassen med de samme bøkene som i Vue Router- og Nuxt-eksemplene, pluss mandagens egen oppgave. Legg til bøker, marker dem som lest og filtrer lista.

Kjør i denne mappen med Node.js 24 LTS (minst 24.15).

```sh
npm ci
npm run dev
```

Åpne URL-en Vite skriver ut. Lista starter med én av tre bøker lest og to uleste. Legg til en bok og marker den som lest. Begge tellerne endres, og boka forsvinner fra visningen når «Vis bare uleste» er på. Trykk «Fjern filteret» for å se hele lista igjen. Knappen er deaktivert når filteret allerede er av. Marker alle bøker som lest for å se tommeldingen. Prøv også en tittel med bare mellomrom.

- `src/App.tsx` eier boklista, tittelfeltet og filteret. Antall leste, uleste og synlige bøker beregnes fra disse verdiene under rendering. Submit-handleren oppretter ID før den ber om neste state.
- Avkrysningsboksen og «Fjern filteret» leser og endrer samme `onlyUnread`, så de kan ikke komme i utakt. Knappen flytter fokus til avkrysningsboksen før den deaktiverer seg selv, ellers mister tastaturbrukere plassen sin.
- `src/App.tsx` viser også hver rad med `map` og bruker bok-ID som `key`. På tirsdag trekker jeg ut `BookRow` i denne mappa.
- `src/books.ts` har bokdata og den rene funksjonen `toggleBookRead`, som lager en ny array og et nytt objekt for boka som endres.

Sammenlign med boklista i [Nuxt-boklista fra uke 4](../../week-4/nuxt-bokliste/app/pages/books/index.vue), der Vue bruker `v-if` og `v-for` i en template.

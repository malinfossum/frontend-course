# React bokliste

Mandagsdemoen fra klassen med de samme bøkene som i Vue Router- og Nuxt-eksemplene, pluss mandagens egen oppgave og tirsdagens oppdeling i `BookRow`. Legg til bøker, marker dem som lest, slett dem og filtrer lista.

Kjør i denne mappen med Node.js 24 LTS (minst 24.15).

```sh
npm ci
npm run dev
```

Åpne URL-en Vite skriver ut. Lista starter med én av tre bøker lest og to uleste. Legg til en bok og marker den som lest. Begge tellerne endres, og boka forsvinner fra visningen når «Vis bare uleste» er på. Trykk «Fjern filteret» for å se hele lista igjen. Knappen er deaktivert når filteret allerede er av. Trykk «Slett» på en rad, og både lista og tellerne oppdateres. Slett alle bøker, eller marker alle som lest med «Vis bare uleste» på, for å se tommeldingen. Prøv også en tittel med bare mellomrom.

- `src/App.tsx` eier boklista, tittelfeltet og filteret. Antall leste, uleste og synlige bøker beregnes fra disse verdiene under rendering. Submit-handleren oppretter ID før den ber om neste state.
- Avkrysningsboksen og «Fjern filteret» leser og endrer samme `onlyUnread`, så de kan ikke komme i utakt. Knappen flytter fokus til avkrysningsboksen før den deaktiverer seg selv, ellers mister tastaturbrukere plassen sin.
- `src/App.tsx` viser hver rad med `map` og bruker bok-ID som `key`. `deleteBook` lager en ny liste med `filter` i stedet for å endre den gamle.
- `src/BookRow.tsx` får boka inn som prop og sender bokas ID tilbake gjennom `onToggleRead` og `onDelete`. Raden har ingen egen state, så App er eneste kilde for lista, antallet og filteret.
- Når en rad forsvinner (sletting, eller «Lest» med filteret på), flytter App fokus til teksten med antall bøker. Ellers havner tastaturfokus øverst på siden. `flushSync` oppdaterer DOM før fokus flyttes, så en skjermleser leser de nye tallene.
- `src/books.ts` har bokdata og den rene funksjonen `toggleBookRead`, som lager en ny array og et nytt objekt for boka som endres.

Sammenlign med boklista i [Nuxt-boklista fra uke 4](../../week-4/nuxt-bokliste/app/pages/books/index.vue), der Vue bruker `v-if` og `v-for` i en template.

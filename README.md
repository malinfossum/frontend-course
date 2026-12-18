# Frontend Course

My work for the Vue module (Single Page Applications with Vue) of the Fagskole frontend course, which I took as part of GET Prepared at Fagskolen GET Academy from November to December 2026. Week 1 is a set of small exercises. From week 2 I built my own project, a visual day planner, instead of the shared class app. The drills here are the tasks that stand on their own: Pinia and testing in week 3, Nuxt in week 4, React and Angular in week 6. The module is finished and this repository is archived.

**Stack:** Vue 3 (Composition API, `<script setup>`), Pinia, TypeScript, Vite, Vitest, ESLint + Oxlint. Nuxt, React and Angular in their own folders.

## Setup

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on `localhost:5173` |
| `npm test` | Runs the tests once |
| `npm run lint` | Oxlint + ESLint (fixes files in place) |
| `npm run build` | Type-check and production build |

## Week 1: exercises

| Day | Topic |
| --- | --- |
| Monday | Getting started: `ref`, template syntax, first component (`AppCounter`) |
| Tuesday | Directives and lists: `v-if`, `v-show`, `v-for` with `:key`, `v-model` and its modifiers (`TodoList`) |
| Wednesday | Components and testing: `TodoList` split into `TodoForm`, `TodoItem` and `TodoStats` with props and emits, plus component tests |
| Thursday | Slots and modals: `AppBox` with a default slot, `AppModal` on a native `<dialog>` with named slots, used for the delete confirm |

## Week 3: drills

| Day | Topic |
| --- | --- |
| Monday | Pinia: a working cart whose components all changed one shared `reactive()` object moves into a setup store (`useCartStore`) with state, getters and actions. Components read the store and change it only through actions. Store tests cover the task's check list |
| Tuesday | Testing the cart: store tests call actions and read getters with no component, `CartSummary` is mounted with a real Pinia and follows store changes, and a click on an Add button in `ProductList` is checked in the store |
| Thursday | Swapping a dependency: `useDraft` saves a text draft through a small `DraftStorage` contract instead of calling `localStorage` itself. `DraftNote` hands it the browser's storage, and the tests hand it an in-memory store from a factory, with no DOM needed |

## Week 4: Nuxt

Each project lives in its own folder under `week-4/` with its own `package.json`, so the commands above don't cover it. Run `npm install` and `npm run dev` inside the folder instead.

| Day | Project | Topic |
| --- | --- | --- |
| Monday | `nuxt-bokliste` | From Vue to Nuxt: the week 2 book list rebuilt with file-based routing (`app/pages/books/[id].vue`), auto-imports, and its own API in the same project. `GET /api/books` and `PATCH /api/books/:id` keep the books in the server's memory, and the pages read them with `useFetch()`. `requests.http` holds the API calls, including the 404 and 400 cases |
| Thursday | `nuxt-fullstack` | Fullstack Nuxt, starting from the class project: `POST /api/books` validates the title and saves to SQLite (`node:sqlite`, in the git-ignored `data/` folder), so new books survive a restart. `/books/summary` is a report computed from the list by two pure functions in `shared/utils/` (`bookStatistics` and `unreadBooks`), tested with Vitest (`npm test`) without starting Nuxt. `node:sqlite` needs Node 22.13 or later, and the course uses Node 24 |

## Week 6: React and Angular

Same setup as week 4: each project has its own `package.json` under `week-6/`. Run `npm ci` and `npm run dev` inside the folder (`npm start` for Angular). The React projects use TypeScript 7 and Oxlint, as in the class. The Angular project keeps TypeScript 6, as the Angular CLI set it up in the class.

| Day | Project | Topic |
| --- | --- | --- |
| Monday | `react-bokliste` | From Vue to JSX: the book list in one `App` component, starting from the class project. `useState` holds the books, the title field and the filter. The read and unread counts are computed from that state on every render, with no extra state to keep in sync. A "Fjern filteret" button turns the filter off and is disabled while it is already off, so the checkbox and the button share one piece of state |
| Tuesday | `react-bokliste` | Components and props: each row moves into `BookRow`, which gets its book and its callbacks as props and adds a delete button. When a row disappears, focus moves to the summary after React has updated the page, so a screen reader reads the new counts |
| Wednesday | `react-bokliste` | Routing and shared state: React Router splits the app into a list page and a page per book (`/books/:id`), with a not-found page for unknown addresses. `App` owns the books and the filter, so both survive navigation. The changes go through `booksReducer` with `useReducer`, a pure function tested with `node --test` (`npm test`) |
| Thursday | `angular-bokliste` | The same book list in Angular, starting from the class project: standalone components, signals and a `BooksService` that both the list and the summary get with `inject`. My task replaces the "Vis bare uleste" checkbox with three radio buttons (all, unread, read). The selection is a pure function, `filterBooks`, tested with `node --test` (`npm test`) without Angular. The filter stays local to the list, so the summary still counts every book. When a row leaves the filter, focus moves to the summary once Angular has updated the page |

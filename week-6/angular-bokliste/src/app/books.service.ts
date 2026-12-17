import { computed, Injectable, signal } from '@angular/core';
import { initialBooks } from './books';
import type { Book } from './books';

// Angular oppretter tjenesten ved behov. Med providedIn: 'root' får
// BookList og ReadingSummary samme instans i denne appen.
@Injectable({ providedIn: 'root' })
export class BooksService {
  // Startdataene ligger i books.ts. Bare tjenesten skriver til signalet.
  // Komponentene leser via books(). readCount teller også skjulte bøker.
  private readonly booksState = signal(initialBooks);
  readonly books = this.booksState.asReadonly();
  readonly readCount = computed(() => this.books().filter(book => book.read).length);

  addBook(title: string): boolean {
    const cleanTitle = title.trim();
    if (!cleanTitle) return false;

    const book: Book = { id: crypto.randomUUID(), title: cleanTitle, read: false };
    this.booksState.update(books => [...books, book]);
    return true;
  }

  toggleRead(id: string): void {
    // Samme map og spread som i React. Bare boka med riktig ID får et nytt objekt.
    // Se så i reading-summary.ts hvorfor tallet endres uten et ekstra metodekall.
    this.booksState.update(books =>
      books.map(book => book.id === id ? { ...book, read: !book.read } : book)
    );
  }
}

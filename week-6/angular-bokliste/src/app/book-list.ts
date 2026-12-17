import { Component, ElementRef, Injector, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { type Book, type BookFilter, filterBooks } from './books';
import { BooksService } from './books.service';
import { ReadingSummary } from './reading-summary';

type FilterOption = Readonly<{ value: BookFilter; label: string; empty: string }>;

@Component({
  selector: 'app-book-list',
  imports: [ReadingSummary],
  templateUrl: './book-list.html',
})
export class BookList {
  // inject ber Angular finne BooksService. Se books.service.ts for dataene.
  // BookList bestemmer selv hvilke av disse bøkene som skal vises.
  protected readonly library = inject(BooksService);
  private readonly injector = inject(Injector);
  private readonly summary = viewChild.required('summary', { read: ElementRef<HTMLElement> });

  // One choice out of three, so radio buttons. Each choice has its own empty message.
  protected readonly filterOptions: readonly FilterOption[] = [
    { value: 'all', label: 'Alle', empty: 'Ingen bøker å vise.' },
    { value: 'unread', label: 'Uleste', empty: 'Ingen uleste bøker.' },
    { value: 'read', label: 'Leste', empty: 'Ingen leste bøker.' },
  ];
  protected readonly filter = signal<BookFilter>('all');

  // computed følger signalene vi leser. Både nye bøker og endret filter
  // kan gi en ny visning. Sammenlign med computed i Vue.
  // The selection itself is the pure function filterBooks in books.ts.
  protected readonly visibleBooks = computed(() => filterBooks(this.library.books(), this.filter()));
  protected readonly emptyText = computed(
    () => this.filterOptions.find(option => option.value === this.filter())?.empty ?? '',
  );

  // Se #titleInput i book-list.html. Vi tømmer feltet bare når boka ble lagt til.
  // A new book starts unread, so with «Leste» chosen it would be added out of
  // sight. The filter then switches to «Alle», where the new book shows.
  protected addBook(event: Event, titleInput: HTMLInputElement): void {
    event.preventDefault();
    if (!this.library.addBook(titleInput.value)) return;
    titleInput.value = '';
    if (this.filter() === 'read') this.filter.set('all');
  }

  // With «Uleste» or «Leste» chosen, the row disappears when its read status
  // changes, and the focused checkbox goes with it. Focus then moves to the
  // summary, after Angular has updated the DOM, so a screen reader reads the
  // new counts and keyboard focus is not lost to the top of the document.
  protected toggleRead(book: Book): void {
    this.library.toggleRead(book.id);
    const stillVisible = this.visibleBooks().some(visible => visible.id === book.id);
    if (!stillVisible) {
      afterNextRender({ write: () => this.summary().nativeElement.focus() }, { injector: this.injector });
    }
  }
}

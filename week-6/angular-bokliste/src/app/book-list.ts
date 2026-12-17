import { Component, computed, inject, signal } from '@angular/core';
import { BooksService } from './books.service';
import { ReadingSummary } from './reading-summary';

@Component({
  selector: 'app-book-list',
  imports: [ReadingSummary],
  templateUrl: './book-list.html',
})
export class BookList {
  // inject ber Angular finne BooksService. Se books.service.ts for dataene.
  // BookList bestemmer selv hvilke av disse bøkene som skal vises.
  protected readonly library = inject(BooksService);
  protected readonly onlyUnread = signal(false);
  // computed følger signalene vi leser. Både nye bøker og endret filter
  // kan gi en ny visning. Sammenlign med computed i Vue.
  protected readonly visibleBooks = computed(() => {
    const books = this.library.books();
    return this.onlyUnread() ? books.filter(book => !book.read) : books;
  });

  // Se #titleInput i book-list.html. Vi tømmer feltet bare når boka ble lagt til.
  protected addBook(event: Event, titleInput: HTMLInputElement): void {
    event.preventDefault();
    if (this.library.addBook(titleInput.value)) titleInput.value = '';
  }
}

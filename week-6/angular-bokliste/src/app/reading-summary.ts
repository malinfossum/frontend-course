import { Component, inject } from '@angular/core';
import { BooksService } from './books.service';

// Her står HTML direkte i template. Vi leser samme tjeneste som i book-list.ts.
// Velg «Uleste» eller «Leste». Hvorfor er antall leste bøker fortsatt det samme?
@Component({
  selector: 'app-reading-summary',
  template: '<p>{{ library.readCount() }} av {{ library.books().length }} bøker lest</p>',
})
export class ReadingSummary {
  protected readonly library = inject(BooksService);
}

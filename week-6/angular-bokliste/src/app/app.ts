import { Component, signal } from '@angular/core';
import { BookList } from './book-list';
import { Clicker } from './clicker';

// @Component forteller Angular hvordan klassen skal vises.
// selector kobler App til <app-root> i index.html. Åpne deretter app.html.
@Component({
  selector: 'app-root',
  // Disse to komponentene kan vi bruke som egne tagger i app.html.
  imports: [Clicker, BookList],
  templateUrl: './app.html',
})
export class App {
  // Begge barna varsler samme forelder. Her teller vi alle +1-klikk,
  // også dem som ble gjort før en av tellerne ble nullstilt.
  protected readonly incrementCount = signal(0);

  protected countIncrement(): void {
    this.incrementCount.update(count => count + 1);
  }
}

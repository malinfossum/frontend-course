import { Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-clicker',
  templateUrl: './clicker.html',
})
export class Clicker {
  // Hver instans får en tittel fra app.html. Les den med label().
  readonly label = input.required<string>();
  // Forelderen trenger bare å vite at det ble klikket. Derfor void.
  readonly incremented = output<void>();
  // Hver teller har sitt eget signal. readonly låser referansen til signalet.
  // Vi kan fortsatt endre verdien med set eller update.
  protected readonly count = signal(0);

  protected increment(): void {
    // Først endrer vi denne telleren. Deretter varsler vi forelderen.
    // Finn countIncrement i app.ts. Hvilket annet signal endres der?
    this.count.update(count => count + 1);
    this.incremented.emit();
  }
}

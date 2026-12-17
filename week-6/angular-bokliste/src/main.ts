import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Her starter Angular. App er rotkomponenten, og appConfig gir felles innstillinger.
// Følg importen av App til app/app.ts.
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));

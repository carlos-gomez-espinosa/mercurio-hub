import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideInercyaUi } from '@inercya-internal/ui-angular';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideInercyaUi(),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ]
};

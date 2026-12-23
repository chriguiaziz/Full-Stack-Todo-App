// Configuration globale (remplace app.module.ts dans les applications "standalone")
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),   // active le routage
    provideHttpClient()      // permet d'injecter HttpClient dans les services
  ]
};

import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { ProtheusLibCoreModule } from '@totvs/protheus-lib-core';
import { SharedModule } from './shared/shared-module';

import { provideClientHydration } from '@angular/platform-browser';

import {
  ApplicationConfig,
  importProvidersFrom,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

import { PoHttpRequestModule } from '@po-ui/ng-components';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    importProvidersFrom([PoHttpRequestModule, ProtheusLibCoreModule, SharedModule]),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(withInterceptorsFromDi()),
  ],
};

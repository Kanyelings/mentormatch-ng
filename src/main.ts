import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';

if (environment.production) {
  enableProdMode();
}

async function bootstrap(): Promise<void> {
  if (!environment.production && new URLSearchParams(window.location.search).get('eruda') === '1') {
    try {
      const { default: eruda } = await import('eruda');
      eruda.init({ tool: ['console'] });
    } catch (error) {
      console.warn('Could not load the mobile debug console.', error);
    }
  }

  await platformBrowserDynamic().bootstrapModule(AppModule);
}

bootstrap().catch(error => console.error(error));

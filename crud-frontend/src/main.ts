import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

// Importa los íconos necesarios
import { addIcons } from 'ionicons';
import { add, save, close, create, trash, home, cube, list, mail, folderOpen, call, location, time } from 'ionicons/icons';

// Agrega los íconos
addIcons({ add, save, close, create, trash, home, cube, list, mail, folderOpen, call, location, time });

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    provideHttpClient(),
  ],
});
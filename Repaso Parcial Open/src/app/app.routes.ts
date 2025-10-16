import {Routes} from '@angular/router';
import {Home} from './shared/presentation/views/home/home';

const pageNotFound = () => import('./shared/presentation/views/page-not-found/page-not-found').then(m => m.PageNotFound);
const baseTitle = 'Hartford Intitute for Technology';
export const routes: Routes = [
  { path: 'home',     component:      Home,                         title: `${baseTitle} - Home`  },
  { path: 'nursing', loadChildren:  () => import('./nursing/presentation/views/nursing.routes').then(m => m.nursingRoutes)},
  { path: '',         redirectTo:     '/home',                      pathMatch:            'full'  },
  { path: '**',       loadComponent:  pageNotFound,                 title: `${baseTitle} - Page Not Found`  },
];

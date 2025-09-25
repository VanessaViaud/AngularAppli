import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Contact } from './pages/contact/contact';
import { NotFound } from './pages/not-found/not-found';
import { Profile } from './pages/profile/profile';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { adminGuard } from './guards/admin-guard';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'contact', component: Contact },
  {
    path: 'admin',
    canActivate: [adminGuard],
    //comme on a qu'un seul composant dans le module admin, on pourrait faire un loadComponent
    //mais on utilise loadChildren pour montrer comment charger un module complet
    loadChildren: () => import('./pages/admin/admin.route').then((m) => m.ADMIN_ROUTE),
  },
  { path: 'profile', component: Profile },
  { path: 'profile/:username', component: Profile },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: '**', component: NotFound },
  { path: 'logout', component: Login },

  {
    path: 'heroes',
    loadChildren: () => import('./pages/heroes/heroes.route').then((m) => m.HEROES_ROUTES),
  },
];

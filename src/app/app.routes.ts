import { Routes } from '@angular/router';
import { Layout } from './pages/layout/layout';
import { Dashboard } from './pages/dashboard/dashboard';
import { Booking } from './pages/booking/booking';
import { Login } from './pages/login/login';
import { Site } from './pages/site/site';
import { PropertyType } from './pages/property-type/property-type';
import { Property } from './pages/property/property';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',          // parent compo --> app compo
    component: Login,
  },
  {
    path: '',
    component: Layout,
    children: [
      {          // parent compo --> layout compo
        path: 'dashboard',
        component: Dashboard,
      },
      {
        path: 'booking',
        component: Booking,
        title:'booking'
      },
      {
        path: 'propertytype',
        component: PropertyType,
      },
      {
        path: 'property',
        component: Property,
      },
      {
        path: 'site',
        component: Site,
      },
    ],
  },
];

import { NxWelcome } from './nx-welcome';
import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: 'mf2',
    loadChildren: () => import('mf2/Module').then((m) => m!.RemoteEntryModule),
  },
  {
    path: 'mf1',
    loadChildren: () => import('mf1/Module').then((m) => m!.RemoteEntryModule),
  },
  {
    path: '',
    component: NxWelcome,
  },
];

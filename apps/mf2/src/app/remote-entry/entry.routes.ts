import { Route } from '@angular/router';

export const remoteRoutes: Route[] = [
  {
    path: '',
    loadChildren: () =>
      import('@boilerplate/mf2-lib/routes/profile/profile-routes-module').then(
        (m) => m.ProfileRoutesModule
      ),
  },
];

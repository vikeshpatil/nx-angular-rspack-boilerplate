import { Route } from '@angular/router';

export const remoteRoutes: Route[] = [
  {
    path: '',
    loadChildren: () =>
      import(
        '@boilerplate/mf1-lib/routes/dashboard/dashboard-routes-module'
      ).then((m) => m.DashboardRoutesModule),
  },
];

import { NgModule } from '@angular/core';
import { Route, RouterModule } from '@angular/router';
import { DashboardComponent } from '../../dashboard/dashboard.component';
import { Mf1LibModule } from '../../mf1-lib-module';

const routes: Route[] = [
  {
    path: '',
    component: DashboardComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes), Mf1LibModule],
  exports: [RouterModule],
})
export class DashboardRoutesModule {}

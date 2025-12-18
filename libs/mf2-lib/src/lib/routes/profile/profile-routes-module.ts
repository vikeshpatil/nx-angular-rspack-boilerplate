import { NgModule } from '@angular/core';
import { Route, RouterModule } from '@angular/router';
import { ProfileComponent } from '../../profile/profile.component';
import { Mf2LibModule } from '../../mf2-lib-module';

const routes: Route[] = [
  {
    path: '',
    component: ProfileComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes), Mf2LibModule],
  exports: [RouterModule],
})
export class ProfileRoutesModule {}

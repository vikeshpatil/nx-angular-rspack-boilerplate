import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileComponent } from './profile/profile.component';
import { ButtonComponent } from '@common/ui-lib';
import { NotificationModule } from '@boilerplate/feature/notification';

@NgModule({
  imports: [CommonModule, ButtonComponent, NotificationModule],
  declarations: [ProfileComponent],
  exports: [ProfileComponent],
})
export class Mf2LibModule {}

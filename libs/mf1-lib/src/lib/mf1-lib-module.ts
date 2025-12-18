import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ButtonComponent } from '@common/ui-lib';
import { NotificationModule } from '@boilerplate/feature/notification';

@NgModule({
  imports: [CommonModule, ButtonComponent, NotificationModule],
  declarations: [DashboardComponent],
  exports: [DashboardComponent],
})
export class Mf1LibModule {}

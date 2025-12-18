import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationComponent } from './notification/notification.component';
import { ButtonComponent } from '@common/ui-lib';

@NgModule({
  imports: [CommonModule, ButtonComponent],
  declarations: [NotificationComponent],
  exports: [NotificationComponent],
})
export class NotificationModule {}

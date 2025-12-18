import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '@common/ui-lib';
import { AppService } from '@common/services';
import { APP_NAME } from '@common/constants';
import { formatDate } from '@common/utils';
import { ApiResponse } from '@common/interfaces';

@Component({
  selector: 'lib-notification',
  standalone: false,
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.scss',
})
export class NotificationComponent implements OnInit {
  @Input() title: string = 'Notification';
  @Input() message: string = 'This is a notification message';
  @Input() type: 'info' | 'success' | 'warning' | 'error' = 'info';

  appName = APP_NAME;
  currentDate = formatDate(new Date());
  apiResponse: ApiResponse<string> | null = null;

  constructor(private appService: AppService) {}

  ngOnInit(): void {
    console.log('Notification component initialized');
  }

  onDismiss(): void {
    console.log('Notification dismissed');
  }

  onRefresh(): void {
    this.appService.getData().subscribe({
      next: (data) => {
        this.apiResponse = {
          success: true,
          data,
          message: 'Data refreshed successfully',
          timestamp: new Date(),
        };
      },
    });
  }

  get notificationClass(): string {
    return `notification--${this.type}`;
  }
}

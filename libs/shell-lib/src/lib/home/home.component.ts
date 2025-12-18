import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '@common/ui-lib';
import { AppService } from '@common/services';
import { APP_NAME, API_BASE_URL, APP_VERSION } from '@common/constants';
import { isEmpty } from '@common/utils';
import { ApiResponse } from '@common/interfaces';

@Component({
  selector: 'lib-home',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  appName = APP_NAME;
  apiBaseUrl = API_BASE_URL;
  appVersion = APP_VERSION;
  isLoading = false;
  apiResponse: ApiResponse<string> | null = null;

  constructor(private appService: AppService) {}

  ngOnInit(): void {
    console.log('Home component initialized');
  }

  onExploreClick(): void {
    this.isLoading = true;
    this.appService.getData().subscribe({
      next: (data) => {
        this.apiResponse = {
          success: true,
          data,
          message: 'Data loaded successfully',
          timestamp: new Date(),
        };
        this.isLoading = false;
      },
      error: (error) => {
        this.apiResponse = {
          success: false,
          data: '',
          message: 'Failed to load data',
          timestamp: new Date(),
        };
        this.isLoading = false;
      },
    });
  }

  isEmptyResponse(): boolean {
    return isEmpty(this.apiResponse);
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '@common/ui-lib';
import { AppService, DataService } from '@common/services';
import { APP_NAME, API_VERSION } from '@common/constants';
import { capitalizeFirstLetter, formatDate } from '@common/utils';
import { User } from '@common/interfaces';

@Component({
  selector: 'lib-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  appName = APP_NAME;
  apiVersion = API_VERSION;
  currentDate = formatDate(new Date());
  buttonLabel = 'Click Me';
  user: User | null = null;

  constructor(
    private appService: AppService,
    private dataService: DataService
  ) {}

  ngOnInit(): void {
    this.appService.getData().subscribe((data) => {
      console.log('Dashboard data:', data);
    });

    this.user = {
      id: '1',
      name: capitalizeFirstLetter('john doe'),
      email: 'john.doe@example.com',
      role: 'admin',
      createdAt: new Date(),
    };
  }

  onButtonClick(): void {
    console.log('Button clicked from dashboard');
    this.dataService.addItem({ id: Date.now().toString(), name: 'New Item' });
  }
}

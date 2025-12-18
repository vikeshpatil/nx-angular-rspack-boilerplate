import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '@common/ui-lib';
import { DataService, HttpService } from '@common/services';
import { DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE } from '@common/constants';
import { isValidEmail, generateId } from '@common/utils';
import { User, PaginationParams } from '@common/interfaces';

@Component({
  selector: 'lib-profile',
  standalone: false,
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
})
export class ProfileComponent implements OnInit {
  pageSize = DEFAULT_PAGE_SIZE;
  maxPageSize = MAX_PAGE_SIZE;
  user: User | null = null;
  isValidEmailFormat = false;
  userEmail = '';

  constructor(
    private dataService: DataService,
    private httpService: HttpService
  ) {}

  ngOnInit(): void {
    this.user = {
      id: generateId(),
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      role: 'user',
      createdAt: new Date(),
    };

    this.userEmail = this.user.email;
    this.isValidEmailFormat = isValidEmail(this.userEmail);

    this.dataService.getItems().subscribe((items) => {
      console.log('Profile items:', items);
    });
  }

  onSaveClick(): void {
    if (this.user) {
      this.httpService.put(`/api/users/${this.user.id}`, this.user).subscribe({
        next: () => console.log('User saved successfully'),
        error: (err) => console.error('Error saving user:', err),
      });
    }
  }

  onDeleteClick(): void {
    if (this.user) {
      this.httpService.delete(`/api/users/${this.user.id}`).subscribe({
        next: () => console.log('User deleted successfully'),
        error: (err) => console.error('Error deleting user:', err),
      });
    }
  }
}

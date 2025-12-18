import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private data: any[] = [];

  getItems(): Observable<any[]> {
    return of(this.data);
  }

  addItem(item: any): Observable<boolean> {
    this.data.push(item);
    return of(true);
  }

  removeItem(id: string): Observable<boolean> {
    this.data = this.data.filter((item) => item.id !== id);
    return of(true);
  }
}

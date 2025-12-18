import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HttpService {
  get<T>(url: string): Observable<T> {
    return of({} as T);
  }

  post<T>(url: string, data: any): Observable<T> {
    return of({} as T);
  }

  put<T>(url: string, data: any): Observable<T> {
    return of({} as T);
  }

  delete<T>(url: string): Observable<T> {
    return of({} as T);
  }
}

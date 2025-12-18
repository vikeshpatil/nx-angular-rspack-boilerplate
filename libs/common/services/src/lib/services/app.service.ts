import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AppService {
  private serviceName = 'app-service';

  getServiceName(): string {
    return this.serviceName;
  }

  getData(): Observable<string> {
    return of('Service data loaded');
  }

  processRequest(data: string): Observable<boolean> {
    return of(true);
  }
}

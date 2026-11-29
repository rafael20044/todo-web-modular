import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HttpService {
  private readonly http = inject(HttpClient);

  constructor() {}

  get<T>(
    url: string,
    params?: HttpParams | Record<string, string | number | boolean>,
  ): Observable<T> | null {
    return this.http.get<T>(url, { params });
  }

  post<T>(
    url: string,
    body?: any,
    withCredentials?: boolean,
  ): Observable<T> | null {
    return this.http.post<T>(url, body, { withCredentials });
  }

  put<T>(
    url: string,
    body: any,
  ): Observable<T> | null {
    return null;
  }

  delete(url: string): Observable<void> | null {
    return null;
  }
}

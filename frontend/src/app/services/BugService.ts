import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BugService {
  private apiUrl = 'http://localhost:5000/api/bugs';

  constructor(private http: HttpClient) { }

  getReport(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  getBugsFiltrat(status?: string, severity?: number): Observable<any> {
    let params = '';
    if (status) params += `status=${status}`;
    if (severity) params += (params ? '&' : '') + `severity=${severity}`;
    const url = params ? `${this.apiUrl}/filter?${params}` : `${this.apiUrl}/filter`;
    return this.http.get(url);
  }

  createBug(bug: any): Observable<any> {
    return this.http.post(this.apiUrl, bug);
  }

  updateBug(id: string, status: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${id}/status`, { status });
  }

  deleteBug(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  addComment(id: string, comment: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${id}/comment`, { comment });
  }

  getStats(): Observable<any> {
    return this.http.get(`${this.apiUrl}/stats`);
  }
}

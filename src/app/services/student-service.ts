import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../objects/Student';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private http = inject(HttpClient);
  private baseUrl = "http://localhost:8080";

  getAll(filter: string, sortCol: string, sortDir: string,
    pageNumber: number, pageSize: number): Observable<any> {
    const params = new HttpParams()
      .set('filter', filter ?? '')
      .set('sortCol', sortCol || 'id')
      .set('sortDir', sortDir || 'asc')
      .set('pageNumber', String(pageNumber))
      .set('pageSize', String(pageSize));
    return this.http.get<any>(`${this.baseUrl}/students`, { params });
  }

  create(dto: any): Observable<Student> {
    return this.http.post<Student>(`${this.baseUrl}/admin/students`, dto);
  }

  update(id: number, dto: any): Observable<Student> {
    return this.http.put<Student>(`${this.baseUrl}/students/${id}`, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/students/${id}`);
  }
}
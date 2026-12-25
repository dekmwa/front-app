import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../objects/Student';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080';

  private pageParams(filter: string, sortCol: string, sortDir: string,
    pageNumber: number, pageSize: number): HttpParams {
    return new HttpParams()
      .set('filter', filter ?? '')
      .set('sortCol', sortCol || 'id')
      .set('sortDir', sortDir || 'asc')
      .set('pageNumber', String(pageNumber))
      .set('pageSize', String(pageSize));
  }

  getAll(filter: string, sortCol: string, sortDir: string,
    pageNumber: number, pageSize: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/students/all`, {
      params: this.pageParams(filter, sortCol, sortDir, pageNumber, pageSize)
    });
  }

  getGroupmates(filter: string, sortCol: string, sortDir: string,
    pageNumber: number, pageSize: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/students/by-student-group`, {
      params: this.pageParams(filter, sortCol, sortDir, pageNumber, pageSize)
    });
  }

  getByProfessorGroups(filter: string, sortCol: string, sortDir: string,
    pageNumber: number, pageSize: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/students/by-professor-groups`, {
      params: this.pageParams(filter, sortCol, sortDir, pageNumber, pageSize)
    });
  }

  getById(id: number): Observable<Student> {
    return this.http.get<Student>(`${this.baseUrl}/students/${id}`);
  }

  getByIdInProfessorGroups(id: number): Observable<Student> {
    return this.http.get<Student>(`${this.baseUrl}/students/in-professor-groups/${id}`);
  }

  create(dto: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/auth/sign-up/student`, dto);
  }

  update(id: number, dto: any): Observable<Student> {
    return this.http.put<Student>(`${this.baseUrl}/students/${id}`, dto);
  }

  updateIfInProfessorGroups(id: number, dto: any): Observable<Student> {
    return this.http.put<Student>(`${this.baseUrl}/students/if-in-professor-groups/${id}`, dto);
  }

  updateYourself(id: number, dto: any): Observable<Student> {
    return this.http.put<Student>(`${this.baseUrl}/students/yourself/${id}`, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/students/${id}`);
  }
}
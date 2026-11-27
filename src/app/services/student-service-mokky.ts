import { Service, inject  } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Student } from '../objects/Student'
import { Observable } from 'rxjs';

@Service()
export class StudentServiceMokky {
  baseUrl: string = 'https://708e335a28fbf11c.mokky.dev';
  http = inject(HttpClient);

  constructor() {
    // this.test();
  }

  getAllStudents(filter: string, sortRow: string, sortDir: string, pagPage: number, pagSize: number): Observable<any> {
    console.log(`${this.baseUrl}/students?sortBy=${sortDir == 'asc' ? '' : '-'}${sortRow}&page=${pagPage}&limit=${pagSize}&name=*${filter}`);
    return this.http.get<any>(`${this.baseUrl}/students?sortBy=${sortDir == 'asc' ? '' : '-'}${sortRow}&page=${pagPage}&limit=${pagSize}&name=*${filter}`);
  }

  addStudent(student: Student): Observable<Student> {
    return this.http.post<Student>(`${this.baseUrl}/students`, student);
  }

  updateStudent(student: Student): Observable<Student> {
    return this.http.patch<Student>(`${this.baseUrl}/students/${student.id}`, student);
  }

  removeStudent(id: number): Observable<Student> {
    return this.http.delete<Student>(`${this.baseUrl}/students/${id}`);
  }

  test(): void {
    console.log("test запрос");
    this.http.get<Student[]>(`${this.baseUrl}/students`).subscribe((students) => {
      console.log(students);
    });
  }
}

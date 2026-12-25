import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Group } from '../objects/Group';

@Injectable({ providedIn: 'root' })
export class GroupService {
    private http = inject(HttpClient);
    private baseUrl = 'http://localhost:8080';

    getAll(filter: string, sortCol: string, sortDir: string,
        pageNumber: number, pageSize: number): Observable<any> {
        const params = new HttpParams()
            .set('filter', filter ?? '')
            .set('sortCol', sortCol || 'id')
            .set('sortDir', sortDir || 'asc')
            .set('pageNumber', String(pageNumber))
            .set('pageSize', String(pageSize));
        return this.http.get<any>(`${this.baseUrl}/groups`, { params });
    }

    create(name: string): Observable<Group> {
        return this.http.post<Group>(`${this.baseUrl}/groups`, { name });
    }

    update(id: number, name: string): Observable<Group> {
        return this.http.put<Group>(`${this.baseUrl}/groups/${id}`, { name });
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/groups/${id}`);
    }
}
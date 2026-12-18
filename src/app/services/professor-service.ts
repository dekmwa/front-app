import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Professor } from '../objects/Professor';

@Injectable({ providedIn: 'root' })
export class ProfessorService {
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
        return this.http.get<any>(`${this.baseUrl}/professors`, { params });
    }

    create(dto: any): Observable<Professor> {
        return this.http.post<Professor>(`${this.baseUrl}/admin/professors`, dto);
    }

    update(id: number, dto: any): Observable<Professor> {
        return this.http.put<Professor>(`${this.baseUrl}/professors/${id}`, dto);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/professors/${id}`);
    }

    getGroups(profId: number): Observable<any[]> {
        return this.http.get<any[]>(`${this.baseUrl}/professors/${profId}/groups`);
    }

    assignToGroup(profId: number, groupId: number): Observable<any> {
        return this.http.post<any>(`${this.baseUrl}/professors/${profId}/groups/${groupId}`, {});
    }

    unassignFromGroup(profId: number, groupId: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/professors/${profId}/groups/${groupId}`);
    }
}
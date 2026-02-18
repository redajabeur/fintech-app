import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Card } from '../models/models';

@Injectable({ providedIn: 'root' })
export class CardService {
    private apiUrl = 'http://localhost:8080/api/cards';

    constructor(private http: HttpClient) { }

    getAll(): Observable<Card[]> {
        return this.http.get<Card[]>(this.apiUrl);
    }

    toggleFreeze(id: number): Observable<Card> {
        return this.http.patch<Card>(`${this.apiUrl}/${id}/toggle-freeze`, {});
    }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Account } from '../models/models';

@Injectable({ providedIn: 'root' })
export class AccountService {
    private apiUrl = 'http://localhost:8080/api/accounts';

    constructor(private http: HttpClient) { }

    getAll(): Observable<Account[]> {
        return this.http.get<Account[]>(this.apiUrl);
    }

    getById(id: number): Observable<Account> {
        return this.http.get<Account>(`${this.apiUrl}/${id}`);
    }
}

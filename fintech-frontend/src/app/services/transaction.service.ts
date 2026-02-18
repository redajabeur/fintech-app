import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Transaction } from '../models/models';

@Injectable({ providedIn: 'root' })
export class TransactionService {
    private apiUrl = 'http://localhost:8080/api/transactions';

    constructor(private http: HttpClient) { }

    getAll(): Observable<Transaction[]> {
        return this.http.get<Transaction[]>(this.apiUrl);
    }

    getByAccount(accountId: number): Observable<Transaction[]> {
        return this.http.get<Transaction[]>(`${this.apiUrl}/account/${accountId}`);
    }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AnalyticsData, TransferRequest } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ApiService {
    private base = 'http://localhost:8080/api';

    constructor(private http: HttpClient) { }

    getAnalytics(): Observable<AnalyticsData> {
        return this.http.get<AnalyticsData>(`${this.base}/analytics/spending`);
    }

    transfer(req: TransferRequest): Observable<any> {
        return this.http.post(`${this.base}/transfers`, req);
    }

    getUser(id: number): Observable<any> {
        return this.http.get(`${this.base}/users/${id}`);
    }
}

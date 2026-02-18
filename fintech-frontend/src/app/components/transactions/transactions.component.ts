import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TransactionService } from '../../services/transaction.service';
import { Transaction } from '../../models/models';

@Component({
    selector: 'app-transactions',
    standalone: true,
    imports: [CommonModule, CurrencyPipe, DatePipe, FormsModule],
    template: `
    <div class="fade-in">
      <div class="page-header">
        <h1>Transactions</h1>
        <p>Historique complet de vos opérations bancaires</p>
      </div>

      <!-- Filters -->
      <div class="card" style="margin-bottom: 24px;">
        <div class="filters">
          <div class="form-group" style="margin-bottom:0; flex:1;">
            <input type="text" class="form-control" placeholder="🔍 Rechercher une transaction..." [(ngModel)]="searchTerm" (input)="applyFilter()" />
          </div>
          <div class="form-group" style="margin-bottom:0;">
            <select class="form-control" [(ngModel)]="filterType" (change)="applyFilter()">
              <option value="">Tous les types</option>
              <option value="CREDIT">Crédits</option>
              <option value="DEBIT">Débits</option>
            </select>
          </div>
          <div class="form-group" style="margin-bottom:0;">
            <select class="form-control" [(ngModel)]="filterStatus" (change)="applyFilter()">
              <option value="">Tous les statuts</option>
              <option value="COMPLETED">Complété</option>
              <option value="PENDING">En attente</option>
              <option value="FAILED">Échoué</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Summary -->
      <div class="grid-3" style="margin-bottom: 24px;">
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(16,185,129,0.15);">↓</div>
          <div class="stat-info">
            <div class="stat-label">Total Crédits</div>
            <div class="stat-value" style="font-size:20px;">{{ totalCredits | currency:'EUR':'symbol':'1.2-2' }}</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(239,68,68,0.15);">↑</div>
          <div class="stat-info">
            <div class="stat-label">Total Débits</div>
            <div class="stat-value" style="font-size:20px;">{{ totalDebits | currency:'EUR':'symbol':'1.2-2' }}</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(59,130,246,0.15);">📋</div>
          <div class="stat-info">
            <div class="stat-label">Nb. Transactions</div>
            <div class="stat-value" style="font-size:20px;">{{ filtered.length }}</div>
          </div>
        </div>
      </div>

      <!-- Table -->
      <div class="card">
        <div *ngIf="loading" class="loading"><div class="spinner"></div> Chargement...</div>
        <table class="tx-table" *ngIf="!loading">
          <thead>
            <tr>
              <th>Transaction</th>
              <th>Catégorie</th>
              <th>Date</th>
              <th>Statut</th>
              <th>Montant</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let tx of filtered" class="tx-row">
              <td>
                <div class="tx-cell">
                  <div class="tx-type-icon" [class.credit]="tx.type==='CREDIT'" [class.debit]="tx.type==='DEBIT'">
                    {{ tx.type === 'CREDIT' ? '↓' : '↑' }}
                  </div>
                  <div>
                    <div class="tx-desc">{{ tx.description }}</div>
                    <div class="tx-ref">{{ tx.reference }}</div>
                  </div>
                </div>
              </td>
              <td><span class="badge badge-info">{{ tx.category }}</span></td>
              <td class="tx-date">{{ tx.date | date:'dd/MM/yyyy HH:mm' }}</td>
              <td>
                <span class="badge" [class]="getStatusClass(tx.status)">{{ getStatusLabel(tx.status) }}</span>
              </td>
              <td class="tx-amount" [class.credit]="tx.type==='CREDIT'" [class.debit]="tx.type==='DEBIT'">
                {{ tx.type === 'CREDIT' ? '+' : '-' }}{{ tx.amount | currency:'EUR':'symbol':'1.2-2' }}
              </td>
            </tr>
          </tbody>
        </table>
        <div *ngIf="!loading && filtered.length === 0" style="text-align:center; padding: 40px; color: var(--text-muted);">
          Aucune transaction trouvée
        </div>
      </div>
    </div>
  `,
    styles: [`
    .filters { display: flex; gap: 16px; align-items: flex-end; flex-wrap: wrap; }

    .tx-table { width: 100%; border-collapse: collapse; }
    .tx-table th {
      text-align: left; padding: 12px 16px;
      font-size: 11px; font-weight: 700; color: var(--text-muted);
      text-transform: uppercase; letter-spacing: 1px;
      border-bottom: 1px solid var(--border);
    }

    .tx-row { transition: background 0.15s; }
    .tx-row:hover { background: rgba(255,255,255,0.03); }
    .tx-row td { padding: 14px 16px; border-bottom: 1px solid rgba(255,255,255,0.04); }

    .tx-cell { display: flex; align-items: center; gap: 12px; }

    .tx-type-icon {
      width: 36px; height: 36px; border-radius: 10px;
      display: flex; align-items: center; justify-content: center;
      font-size: 16px; font-weight: 700; flex-shrink: 0;
    }
    .tx-type-icon.credit { background: rgba(16,185,129,0.15); color: var(--accent-green); }
    .tx-type-icon.debit  { background: rgba(239,68,68,0.15);  color: var(--accent-red); }

    .tx-desc { font-size: 14px; font-weight: 500; color: var(--text-primary); }
    .tx-ref  { font-size: 11px; color: var(--text-muted); margin-top: 2px; font-family: monospace; }
    .tx-date { font-size: 13px; color: var(--text-secondary); }

    .tx-amount { font-size: 15px; font-weight: 700; text-align: right; }
    .tx-amount.credit { color: var(--accent-green); }
    .tx-amount.debit  { color: var(--accent-red); }
  `]
})
export class TransactionsComponent implements OnInit {
    transactions: Transaction[] = [];
    filtered: Transaction[] = [];
    loading = true;
    searchTerm = '';
    filterType = '';
    filterStatus = '';
    totalCredits = 0;
    totalDebits = 0;

    constructor(private transactionService: TransactionService) { }

    ngOnInit() {
        this.transactionService.getAll().subscribe(data => {
            this.transactions = data;
            this.filtered = data;
            this.calcTotals(data);
            this.loading = false;
        });
    }

    applyFilter() {
        this.filtered = this.transactions.filter(tx => {
            const matchSearch = !this.searchTerm ||
                tx.description.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                tx.category.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                tx.reference.toLowerCase().includes(this.searchTerm.toLowerCase());
            const matchType = !this.filterType || tx.type === this.filterType;
            const matchStatus = !this.filterStatus || tx.status === this.filterStatus;
            return matchSearch && matchType && matchStatus;
        });
        this.calcTotals(this.filtered);
    }

    calcTotals(txs: Transaction[]) {
        this.totalCredits = txs.filter(t => t.type === 'CREDIT').reduce((s, t) => s + t.amount, 0);
        this.totalDebits = txs.filter(t => t.type === 'DEBIT').reduce((s, t) => s + t.amount, 0);
    }

    getStatusClass(status: string): string {
        const map: any = { COMPLETED: 'badge-success', PENDING: 'badge-warning', FAILED: 'badge-danger' };
        return map[status] || 'badge-info';
    }

    getStatusLabel(status: string): string {
        const map: any = { COMPLETED: '✓ Complété', PENDING: '⏳ En attente', FAILED: '✗ Échoué' };
        return map[status] || status;
    }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AccountService } from '../../services/account.service';
import { TransactionService } from '../../services/transaction.service';
import { Account, Transaction } from '../../models/models';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, CurrencyPipe, DatePipe, RouterLink],
    template: `
    <div class="fade-in">
      <div class="page-header">
        <h1>Bonjour, Alexandre 👋</h1>
        <p>Voici un aperçu de vos finances — {{ today | date:'EEEE d MMMM yyyy' }}</p>
      </div>

      <!-- Stats -->
      <div class="grid-4" style="margin-bottom: 28px;">
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(124,58,237,0.15);">💰</div>
          <div class="stat-info">
            <div class="stat-label">Solde Total</div>
            <div class="stat-value">{{ totalBalance | currency:'EUR':'symbol':'1.2-2' }}</div>
            <div class="stat-change positive">↑ +2.4% ce mois</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(16,185,129,0.15);">📈</div>
          <div class="stat-info">
            <div class="stat-label">Revenus (Nov)</div>
            <div class="stat-value">{{ 3500 | currency:'EUR':'symbol':'1.0-0' }}</div>
            <div class="stat-change positive">↑ +5.2%</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(239,68,68,0.15);">📉</div>
          <div class="stat-info">
            <div class="stat-label">Dépenses (Nov)</div>
            <div class="stat-value">{{ 2428 | currency:'EUR':'symbol':'1.0-0' }}</div>
            <div class="stat-change negative">↑ +12.1%</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(59,130,246,0.15);">🏦</div>
          <div class="stat-info">
            <div class="stat-label">Comptes actifs</div>
            <div class="stat-value">{{ accounts.length }}</div>
            <div class="stat-change positive">Tous opérationnels</div>
          </div>
        </div>
      </div>

      <div class="grid-2" style="gap: 24px;">
        <!-- Accounts -->
        <div class="card">
          <div class="section-header">
            <h2>Mes Comptes</h2>
            <a routerLink="/accounts" class="btn btn-secondary" style="font-size:13px; padding: 6px 14px;">Voir tout</a>
          </div>
          <div *ngIf="loading" class="loading"><div class="spinner"></div> Chargement...</div>
          <div *ngFor="let acc of accounts" class="account-item">
            <div class="account-icon" [style.background]="getAccountGradient(acc.type)">
              {{ getAccountIcon(acc.type) }}
            </div>
            <div class="account-details">
              <span class="account-type">{{ getAccountLabel(acc.type) }}</span>
              <span class="account-num">{{ acc.iban | slice:0:22 }}...</span>
            </div>
            <div class="account-balance">
              {{ acc.balance | currency:'EUR':'symbol':'1.2-2' }}
            </div>
          </div>
        </div>

        <!-- Recent Transactions -->
        <div class="card">
          <div class="section-header">
            <h2>Transactions récentes</h2>
            <a routerLink="/transactions" class="btn btn-secondary" style="font-size:13px; padding: 6px 14px;">Voir tout</a>
          </div>
          <div *ngIf="loading" class="loading"><div class="spinner"></div> Chargement...</div>
          <div *ngFor="let tx of recentTransactions" class="tx-item">
            <div class="tx-icon" [class.credit]="tx.type === 'CREDIT'" [class.debit]="tx.type === 'DEBIT'">
              {{ tx.type === 'CREDIT' ? '↓' : '↑' }}
            </div>
            <div class="tx-details">
              <span class="tx-desc">{{ tx.description }}</span>
              <span class="tx-date">{{ tx.date | date:'dd MMM yyyy' }}</span>
            </div>
            <div class="tx-amount" [class.credit]="tx.type === 'CREDIT'" [class.debit]="tx.type === 'DEBIT'">
              {{ tx.type === 'CREDIT' ? '+' : '-' }}{{ tx.amount | currency:'EUR':'symbol':'1.2-2' }}
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="card" style="margin-top: 24px;">
        <h2 style="margin-bottom: 20px;">Actions rapides</h2>
        <div class="quick-actions">
          <a routerLink="/transfer" class="quick-action">
            <div class="qa-icon" style="background: rgba(124,58,237,0.15);">↗️</div>
            <span>Virement</span>
          </a>
          <a routerLink="/cards" class="quick-action">
            <div class="qa-icon" style="background: rgba(59,130,246,0.15);">💳</div>
            <span>Cartes</span>
          </a>
          <a routerLink="/analytics" class="quick-action">
            <div class="qa-icon" style="background: rgba(16,185,129,0.15);">📊</div>
            <span>Analytiques</span>
          </a>
          <a routerLink="/accounts" class="quick-action">
            <div class="qa-icon" style="background: rgba(245,158,11,0.15);">🏦</div>
            <span>Comptes</span>
          </a>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .section-header {
      display: flex; align-items: center; justify-content: space-between;
      margin-bottom: 20px;
    }
    .section-header h2 { font-size: 17px; font-weight: 700; }

    .account-item {
      display: flex; align-items: center; gap: 14px;
      padding: 14px 0;
      border-bottom: 1px solid var(--border);
    }
    .account-item:last-child { border-bottom: none; }

    .account-icon {
      width: 44px; height: 44px; border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      font-size: 20px; flex-shrink: 0;
    }

    .account-type { display: block; font-size: 14px; font-weight: 600; color: var(--text-primary); }
    .account-num  { display: block; font-size: 12px; color: var(--text-muted); margin-top: 2px; }
    .account-balance { margin-left: auto; font-size: 16px; font-weight: 700; color: var(--text-primary); }

    .tx-item {
      display: flex; align-items: center; gap: 12px;
      padding: 12px 0;
      border-bottom: 1px solid var(--border);
    }
    .tx-item:last-child { border-bottom: none; }

    .tx-icon {
      width: 36px; height: 36px; border-radius: 10px;
      display: flex; align-items: center; justify-content: center;
      font-size: 16px; font-weight: 700; flex-shrink: 0;
    }
    .tx-icon.credit { background: rgba(16,185,129,0.15); color: var(--accent-green); }
    .tx-icon.debit  { background: rgba(239,68,68,0.15);  color: var(--accent-red); }

    .tx-desc  { display: block; font-size: 14px; font-weight: 500; color: var(--text-primary); }
    .tx-date  { display: block; font-size: 12px; color: var(--text-muted); margin-top: 2px; }
    .tx-amount { margin-left: auto; font-size: 14px; font-weight: 700; }
    .tx-amount.credit { color: var(--accent-green); }
    .tx-amount.debit  { color: var(--accent-red); }

    .quick-actions {
      display: flex; gap: 16px; flex-wrap: wrap;
    }

    .quick-action {
      display: flex; flex-direction: column; align-items: center; gap: 10px;
      padding: 20px 28px;
      border-radius: var(--radius);
      background: rgba(255,255,255,0.04);
      border: 1px solid var(--border);
      text-decoration: none;
      color: var(--text-primary);
      font-size: 13px; font-weight: 600;
      transition: all 0.2s;
      flex: 1; min-width: 120px;
    }

    .quick-action:hover {
      background: rgba(124,58,237,0.1);
      border-color: rgba(124,58,237,0.3);
      transform: translateY(-2px);
    }

    .qa-icon {
      width: 48px; height: 48px; border-radius: 14px;
      display: flex; align-items: center; justify-content: center;
      font-size: 22px;
    }
  `]
})
export class DashboardComponent implements OnInit {
    accounts: Account[] = [];
    recentTransactions: Transaction[] = [];
    loading = true;
    today = new Date();
    totalBalance = 0;

    constructor(
        private accountService: AccountService,
        private transactionService: TransactionService
    ) { }

    ngOnInit() {
        this.accountService.getAll().subscribe(data => {
            this.accounts = data;
            this.totalBalance = data.reduce((sum, a) => sum + a.balance, 0);
            this.loading = false;
        });
        this.transactionService.getAll().subscribe(data => {
            this.recentTransactions = data.slice(0, 6);
        });
    }

    getAccountGradient(type: string): string {
        const map: any = {
            CHECKING: 'rgba(124,58,237,0.15)',
            SAVINGS: 'rgba(16,185,129,0.15)',
            INVESTMENT: 'rgba(245,158,11,0.15)'
        };
        return map[type] || 'rgba(59,130,246,0.15)';
    }

    getAccountIcon(type: string): string {
        const map: any = { CHECKING: '🏦', SAVINGS: '💰', INVESTMENT: '📈' };
        return map[type] || '💳';
    }

    getAccountLabel(type: string): string {
        const map: any = { CHECKING: 'Compte Courant', SAVINGS: 'Livret Épargne', INVESTMENT: 'Compte Investissement' };
        return map[type] || type;
    }
}

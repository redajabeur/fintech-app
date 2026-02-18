import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { AccountService } from '../../services/account.service';
import { Account } from '../../models/models';

@Component({
    selector: 'app-accounts',
    standalone: true,
    imports: [CommonModule, CurrencyPipe],
    template: `
    <div class="fade-in">
      <div class="page-header">
        <h1>Mes Comptes</h1>
        <p>Gérez tous vos comptes bancaires en un seul endroit</p>
      </div>

      <div *ngIf="loading" class="loading"><div class="spinner"></div> Chargement des comptes...</div>

      <div class="accounts-grid" *ngIf="!loading">
        <div *ngFor="let acc of accounts" class="account-card">
          <div class="account-card-header" [style.background]="getGradient(acc.type)">
            <div class="account-card-type">{{ getLabel(acc.type) }}</div>
            <div class="account-card-bank">{{ acc.bankName }}</div>
            <div class="account-card-balance">
              {{ acc.balance | currency:'EUR':'symbol':'1.2-2' }}
            </div>
            <div class="account-card-label">Solde disponible</div>
          </div>
          <div class="account-card-body">
            <div class="account-detail-row">
              <span class="detail-label">IBAN</span>
              <span class="detail-value iban">{{ acc.iban }}</span>
            </div>
            <div class="account-detail-row">
              <span class="detail-label">Devise</span>
              <span class="detail-value">{{ acc.currency }}</span>
            </div>
            <div class="account-detail-row">
              <span class="detail-label">Statut</span>
              <span class="badge" [class]="acc.active ? 'badge-success' : 'badge-danger'">
                {{ acc.active ? '✓ Actif' : '✗ Inactif' }}
              </span>
            </div>
            <div class="account-detail-row">
              <span class="detail-label">Type</span>
              <span class="badge badge-purple">{{ acc.type }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Summary -->
      <div class="card" style="margin-top: 24px;" *ngIf="!loading">
        <h2 style="margin-bottom: 20px; font-size: 17px;">Résumé patrimonial</h2>
        <div class="grid-3">
          <div class="summary-item" *ngFor="let acc of accounts">
            <div class="summary-label">{{ getLabel(acc.type) }}</div>
            <div class="summary-bar-wrap">
              <div class="summary-bar" [style.width]="getPercent(acc.balance) + '%'" [style.background]="getGradient(acc.type)"></div>
            </div>
            <div class="summary-value">{{ acc.balance | currency:'EUR':'symbol':'1.0-0' }}</div>
          </div>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .accounts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
      gap: 24px;
    }

    .account-card {
      border-radius: var(--radius);
      overflow: hidden;
      border: 1px solid var(--border);
      box-shadow: var(--shadow-card);
      transition: all 0.3s;
    }

    .account-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-card), var(--shadow-glow);
    }

    .account-card-header {
      padding: 28px 24px;
      position: relative;
    }

    .account-card-type {
      font-size: 13px; font-weight: 600;
      color: rgba(255,255,255,0.8);
      text-transform: uppercase; letter-spacing: 1px;
      margin-bottom: 4px;
    }

    .account-card-bank {
      font-size: 12px; color: rgba(255,255,255,0.6);
      margin-bottom: 20px;
    }

    .account-card-balance {
      font-size: 32px; font-weight: 800; color: white;
      margin-bottom: 4px;
    }

    .account-card-label {
      font-size: 12px; color: rgba(255,255,255,0.6);
    }

    .account-card-body {
      background: var(--bg-card);
      padding: 20px 24px;
    }

    .account-detail-row {
      display: flex; align-items: center; justify-content: space-between;
      padding: 10px 0;
      border-bottom: 1px solid var(--border);
    }

    .account-detail-row:last-child { border-bottom: none; }

    .detail-label { font-size: 12px; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
    .detail-value { font-size: 13px; color: var(--text-primary); font-weight: 500; }
    .detail-value.iban { font-family: monospace; font-size: 12px; }

    .summary-item { display: flex; flex-direction: column; gap: 8px; }
    .summary-label { font-size: 13px; color: var(--text-secondary); font-weight: 600; }
    .summary-bar-wrap { height: 8px; background: rgba(255,255,255,0.08); border-radius: 4px; overflow: hidden; }
    .summary-bar { height: 100%; border-radius: 4px; transition: width 1s ease; }
    .summary-value { font-size: 16px; font-weight: 700; color: var(--text-primary); }
  `]
})
export class AccountsComponent implements OnInit {
    accounts: Account[] = [];
    loading = true;
    maxBalance = 0;

    constructor(private accountService: AccountService) { }

    ngOnInit() {
        this.accountService.getAll().subscribe(data => {
            this.accounts = data;
            this.maxBalance = Math.max(...data.map(a => a.balance));
            this.loading = false;
        });
    }

    getGradient(type: string): string {
        const map: any = {
            CHECKING: 'linear-gradient(135deg, #7c3aed, #3b82f6)',
            SAVINGS: 'linear-gradient(135deg, #10b981, #06b6d4)',
            INVESTMENT: 'linear-gradient(135deg, #f59e0b, #ef4444)'
        };
        return map[type] || 'linear-gradient(135deg, #7c3aed, #3b82f6)';
    }

    getLabel(type: string): string {
        const map: any = { CHECKING: 'Compte Courant', SAVINGS: 'Livret Épargne', INVESTMENT: 'Investissement' };
        return map[type] || type;
    }

    getPercent(balance: number): number {
        return this.maxBalance > 0 ? Math.round((balance / this.maxBalance) * 100) : 0;
    }
}

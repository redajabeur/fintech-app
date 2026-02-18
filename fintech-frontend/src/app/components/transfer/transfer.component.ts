import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AccountService } from '../../services/account.service';
import { ApiService } from '../../services/api.service';
import { Account } from '../../models/models';

@Component({
    selector: 'app-transfer',
    standalone: true,
    imports: [CommonModule, CurrencyPipe, FormsModule, ReactiveFormsModule],
    template: `
    <div class="fade-in">
      <div class="page-header">
        <h1>Effectuer un Virement</h1>
        <p>Transférez des fonds entre vos comptes ou vers un tiers</p>
      </div>

      <div class="transfer-layout">
        <!-- Form -->
        <div class="card transfer-form-card">
          <h2 style="margin-bottom: 24px; font-size: 18px;">Nouveau virement</h2>

          <div *ngIf="success" class="alert-success">
            ✅ Virement effectué avec succès ! Référence : <strong>{{ successRef }}</strong>
          </div>

          <div *ngIf="error" class="alert-error">
            ❌ {{ error }}
          </div>

          <form [formGroup]="transferForm" (ngSubmit)="onSubmit()">
            <div class="form-group">
              <label>Compte source</label>
              <select class="form-control" formControlName="fromAccountId">
                <option value="">Sélectionner un compte...</option>
                <option *ngFor="let acc of accounts" [value]="acc.id">
                  {{ getLabel(acc.type) }} — {{ acc.balance | currency:'EUR':'symbol':'1.2-2' }}
                </option>
              </select>
            </div>

            <div class="swap-icon">⇅</div>

            <div class="form-group">
              <label>Compte destinataire</label>
              <select class="form-control" formControlName="toAccountId">
                <option value="">Sélectionner un compte...</option>
                <option *ngFor="let acc of accounts" [value]="acc.id">
                  {{ getLabel(acc.type) }} — {{ acc.iban | slice:0:20 }}...
                </option>
              </select>
            </div>

            <div class="form-group">
              <label>Montant (EUR)</label>
              <div class="amount-input-wrap">
                <span class="amount-prefix">€</span>
                <input type="number" class="form-control amount-input" formControlName="amount"
                  placeholder="0.00" min="1" step="0.01" />
              </div>
            </div>

            <div class="form-group">
              <label>Motif du virement</label>
              <input type="text" class="form-control" formControlName="description"
                placeholder="Ex: Remboursement loyer, Épargne mensuelle..." />
            </div>

            <button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center; padding: 14px;"
              [disabled]="transferForm.invalid || submitting">
              <span *ngIf="!submitting">↗️ Effectuer le virement</span>
              <span *ngIf="submitting"><div class="spinner" style="width:18px;height:18px;border-width:2px;"></div> Traitement...</span>
            </button>
          </form>
        </div>

        <!-- Info Panel -->
        <div class="transfer-info">
          <div class="card" style="margin-bottom: 20px;">
            <h3 style="margin-bottom: 16px; font-size: 15px;">💡 Informations</h3>
            <div class="info-list">
              <div class="info-item">
                <span class="info-icon">⚡</span>
                <span>Virements instantanés entre vos comptes</span>
              </div>
              <div class="info-item">
                <span class="info-icon">🔒</span>
                <span>Transactions sécurisées et chiffrées</span>
              </div>
              <div class="info-item">
                <span class="info-icon">📋</span>
                <span>Référence unique générée automatiquement</span>
              </div>
              <div class="info-item">
                <span class="info-icon">✅</span>
                <span>Confirmation immédiate</span>
              </div>
            </div>
          </div>

          <div class="card">
            <h3 style="margin-bottom: 16px; font-size: 15px;">🏦 Vos comptes</h3>
            <div *ngFor="let acc of accounts" class="mini-account">
              <div class="mini-acc-icon" [style.background]="getGradient(acc.type)">
                {{ getIcon(acc.type) }}
              </div>
              <div>
                <div class="mini-acc-name">{{ getLabel(acc.type) }}</div>
                <div class="mini-acc-bal">{{ acc.balance | currency:'EUR':'symbol':'1.2-2' }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .transfer-layout {
      display: grid;
      grid-template-columns: 1fr 340px;
      gap: 24px;
    }

    .transfer-form-card { }

    .swap-icon {
      text-align: center;
      font-size: 28px;
      margin: -8px 0;
      color: var(--accent-purple);
    }

    .amount-input-wrap {
      position: relative;
      display: flex;
      align-items: center;
    }

    .amount-prefix {
      position: absolute;
      left: 16px;
      font-size: 18px;
      font-weight: 700;
      color: var(--accent-purple);
    }

    .amount-input { padding-left: 36px !important; font-size: 20px !important; font-weight: 700; }

    .alert-success {
      background: rgba(16,185,129,0.1);
      border: 1px solid rgba(16,185,129,0.3);
      border-radius: var(--radius-sm);
      padding: 14px 16px;
      color: var(--accent-green);
      margin-bottom: 20px;
      font-size: 14px;
    }

    .alert-error {
      background: rgba(239,68,68,0.1);
      border: 1px solid rgba(239,68,68,0.3);
      border-radius: var(--radius-sm);
      padding: 14px 16px;
      color: var(--accent-red);
      margin-bottom: 20px;
      font-size: 14px;
    }

    .info-list { display: flex; flex-direction: column; gap: 12px; }
    .info-item { display: flex; align-items: center; gap: 10px; font-size: 13px; color: var(--text-secondary); }
    .info-icon { font-size: 16px; }

    .mini-account {
      display: flex; align-items: center; gap: 12px;
      padding: 10px 0;
      border-bottom: 1px solid var(--border);
    }
    .mini-account:last-child { border-bottom: none; }

    .mini-acc-icon {
      width: 36px; height: 36px; border-radius: 10px;
      display: flex; align-items: center; justify-content: center;
      font-size: 16px; flex-shrink: 0;
    }

    .mini-acc-name { font-size: 13px; font-weight: 600; color: var(--text-primary); }
    .mini-acc-bal  { font-size: 12px; color: var(--text-secondary); margin-top: 2px; }
  `]
})
export class TransferComponent implements OnInit {
    accounts: Account[] = [];
    transferForm: FormGroup;
    submitting = false;
    success = false;
    error = '';
    successRef = '';

    constructor(
        private fb: FormBuilder,
        private accountService: AccountService,
        private apiService: ApiService
    ) {
        this.transferForm = this.fb.group({
            fromAccountId: ['', Validators.required],
            toAccountId: ['', Validators.required],
            amount: ['', [Validators.required, Validators.min(1)]],
            description: ['', Validators.required]
        });
    }

    ngOnInit() {
        this.accountService.getAll().subscribe(data => this.accounts = data);
    }

    onSubmit() {
        if (this.transferForm.invalid) return;
        this.submitting = true;
        this.success = false;
        this.error = '';

        const val = this.transferForm.value;
        this.apiService.transfer({
            fromAccountId: +val.fromAccountId,
            toAccountId: +val.toAccountId,
            amount: +val.amount,
            description: val.description
        }).subscribe({
            next: (res: any) => {
                this.success = true;
                this.successRef = res.reference;
                this.submitting = false;
                this.transferForm.reset();
                this.accountService.getAll().subscribe(data => this.accounts = data);
            },
            error: (err) => {
                this.error = err.error?.error || 'Une erreur est survenue';
                this.submitting = false;
            }
        });
    }

    getLabel(type: string): string {
        const map: any = { CHECKING: 'Compte Courant', SAVINGS: 'Livret Épargne', INVESTMENT: 'Investissement' };
        return map[type] || type;
    }

    getGradient(type: string): string {
        const map: any = {
            CHECKING: 'rgba(124,58,237,0.2)',
            SAVINGS: 'rgba(16,185,129,0.2)',
            INVESTMENT: 'rgba(245,158,11,0.2)'
        };
        return map[type] || 'rgba(59,130,246,0.2)';
    }

    getIcon(type: string): string {
        const map: any = { CHECKING: '🏦', SAVINGS: '💰', INVESTMENT: '📈' };
        return map[type] || '💳';
    }
}

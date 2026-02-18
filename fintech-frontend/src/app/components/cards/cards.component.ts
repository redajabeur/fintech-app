import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { CardService } from '../../services/card.service';
import { Card } from '../../models/models';

@Component({
    selector: 'app-cards',
    standalone: true,
    imports: [CommonModule, CurrencyPipe],
    template: `
    <div class="fade-in">
      <div class="page-header">
        <h1>Mes Cartes</h1>
        <p>Gérez vos cartes bancaires et leurs paramètres</p>
      </div>

      <div *ngIf="loading" class="loading"><div class="spinner"></div> Chargement...</div>

      <div class="cards-grid" *ngIf="!loading">
        <div *ngFor="let card of cards" class="bank-card-wrap">
          <!-- Visual Card -->
          <div class="bank-card" [class.frozen]="card.status === 'FROZEN'" [style.background]="getCardGradient(card.type)">
            <div class="card-top">
              <div class="card-chip">💳</div>
              <div class="card-network">{{ card.type }}</div>
            </div>
            <div class="card-number">{{ card.maskedNumber }}</div>
            <div class="card-bottom">
              <div>
                <div class="card-label">Titulaire</div>
                <div class="card-holder">{{ card.cardHolder }}</div>
              </div>
              <div>
                <div class="card-label">Expire</div>
                <div class="card-expiry">{{ card.expiryDate }}</div>
              </div>
              <div *ngIf="card.status === 'FROZEN'" class="frozen-overlay">
                🔒 GELÉE
              </div>
            </div>
          </div>

          <!-- Card Details -->
          <div class="card-details">
            <div class="card-detail-header">
              <div>
                <div class="card-detail-title">{{ card.type }} {{ getCardTypeLabel(card.type) }}</div>
                <div class="card-detail-sub">{{ card.maskedNumber }}</div>
              </div>
              <span class="badge" [class]="card.status === 'ACTIVE' ? 'badge-success' : card.status === 'FROZEN' ? 'badge-info' : 'badge-danger'">
                {{ card.status === 'ACTIVE' ? '✓ Active' : card.status === 'FROZEN' ? '🔒 Gelée' : card.status }}
              </span>
            </div>

            <div class="card-features">
              <div class="feature-item">
                <span class="feature-icon">{{ card.contactless ? '✅' : '❌' }}</span>
                <span>Sans contact</span>
              </div>
              <div class="feature-item">
                <span class="feature-icon">{{ card.onlinePayments ? '✅' : '❌' }}</span>
                <span>Paiements en ligne</span>
              </div>
              <div class="feature-item">
                <span class="feature-icon">💰</span>
                <span>Plafond: {{ card.spendingLimit | currency:'EUR':'symbol':'1.0-0' }}</span>
              </div>
            </div>

            <div class="card-actions">
              <button class="btn" [class]="card.status === 'FROZEN' ? 'btn-success' : 'btn-danger'"
                (click)="toggleFreeze(card)" [disabled]="card.status === 'EXPIRED'">
                {{ card.status === 'FROZEN' ? '🔓 Dégeler' : '🔒 Geler' }}
              </button>
              <button class="btn btn-secondary">⚙️ Paramètres</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
      gap: 28px;
    }

    .bank-card-wrap {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      overflow: hidden;
      transition: all 0.3s;
    }

    .bank-card-wrap:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-card), var(--shadow-glow);
    }

    .bank-card {
      position: relative;
      padding: 28px;
      min-height: 200px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: all 0.3s;
    }

    .bank-card.frozen { filter: grayscale(0.6); }

    .card-top { display: flex; justify-content: space-between; align-items: center; }
    .card-chip { font-size: 28px; }
    .card-network { font-size: 18px; font-weight: 800; color: rgba(255,255,255,0.9); letter-spacing: 2px; }

    .card-number {
      font-size: 20px; font-weight: 600;
      color: rgba(255,255,255,0.9);
      letter-spacing: 3px;
      font-family: monospace;
      text-align: center;
      margin: 16px 0;
    }

    .card-bottom { display: flex; gap: 32px; align-items: flex-end; position: relative; }
    .card-label { font-size: 10px; color: rgba(255,255,255,0.6); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px; }
    .card-holder { font-size: 14px; font-weight: 600; color: white; }
    .card-expiry { font-size: 14px; font-weight: 600; color: white; }

    .frozen-overlay {
      position: absolute;
      right: 0; top: -10px;
      background: rgba(0,0,0,0.5);
      color: white;
      padding: 6px 12px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 700;
      backdrop-filter: blur(4px);
    }

    .card-details { padding: 20px 24px; }

    .card-detail-header {
      display: flex; justify-content: space-between; align-items: flex-start;
      margin-bottom: 16px;
    }

    .card-detail-title { font-size: 16px; font-weight: 700; color: var(--text-primary); }
    .card-detail-sub { font-size: 12px; color: var(--text-muted); margin-top: 2px; font-family: monospace; }

    .card-features {
      display: flex; flex-direction: column; gap: 8px;
      margin-bottom: 20px;
      padding: 16px;
      background: rgba(255,255,255,0.04);
      border-radius: var(--radius-sm);
    }

    .feature-item { display: flex; align-items: center; gap: 10px; font-size: 13px; color: var(--text-secondary); }
    .feature-icon { font-size: 14px; }

    .card-actions { display: flex; gap: 12px; }
    .card-actions .btn { flex: 1; justify-content: center; }
  `]
})
export class CardsComponent implements OnInit {
    cards: Card[] = [];
    loading = true;

    constructor(private cardService: CardService) { }

    ngOnInit() {
        this.cardService.getAll().subscribe(data => {
            this.cards = data;
            this.loading = false;
        });
    }

    toggleFreeze(card: Card) {
        this.cardService.toggleFreeze(card.id).subscribe(updated => {
            const idx = this.cards.findIndex(c => c.id === card.id);
            if (idx !== -1) this.cards[idx] = updated;
        });
    }

    getCardGradient(type: string): string {
        const map: any = {
            VISA: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
            MASTERCARD: 'linear-gradient(135deg, #2d1b69 0%, #11998e 100%)',
            AMEX: 'linear-gradient(135deg, #373b44 0%, #4286f4 100%)'
        };
        return map[type] || 'linear-gradient(135deg, #7c3aed, #3b82f6)';
    }

    getCardTypeLabel(type: string): string {
        const map: any = { VISA: 'Platinum', MASTERCARD: 'World Elite', AMEX: 'Gold' };
        return map[type] || '';
    }
}

import { Component, OnInit, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { AnalyticsData } from '../../models/models';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
    selector: 'app-analytics',
    standalone: true,
    imports: [CommonModule, CurrencyPipe],
    template: `
    <div class="fade-in">
      <div class="page-header">
        <h1>Analytiques</h1>
        <p>Visualisez vos habitudes de dépenses et tendances financières</p>
      </div>

      <div *ngIf="loading" class="loading"><div class="spinner"></div> Chargement des données...</div>

      <div *ngIf="!loading">
        <!-- Summary Stats -->
        <div class="grid-3" style="margin-bottom: 28px;">
          <div class="stat-card">
            <div class="stat-icon" style="background: rgba(239,68,68,0.15);">💸</div>
            <div class="stat-info">
              <div class="stat-label">Total Dépenses</div>
              <div class="stat-value">{{ data?.totalSpent | currency:'EUR':'symbol':'1.0-0' }}</div>
              <div class="stat-change negative">Ce mois</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon" style="background: rgba(16,185,129,0.15);">📊</div>
            <div class="stat-info">
              <div class="stat-label">Catégories</div>
              <div class="stat-value">{{ data?.categories?.length || 0 }}</div>
              <div class="stat-change positive">Analysées</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon" style="background: rgba(124,58,237,0.15);">📈</div>
            <div class="stat-info">
              <div class="stat-label">Moy. mensuelle</div>
              <div class="stat-value">{{ avgMonthly | currency:'EUR':'symbol':'1.0-0' }}</div>
              <div class="stat-change positive">6 derniers mois</div>
            </div>
          </div>
        </div>

        <div class="grid-2" style="gap: 24px;">
          <!-- Doughnut Chart -->
          <div class="card">
            <h2 style="margin-bottom: 20px; font-size: 17px;">Dépenses par catégorie</h2>
            <div class="chart-wrap">
              <canvas #doughnutChart></canvas>
            </div>
            <!-- Legend -->
            <div class="chart-legend">
              <div *ngFor="let cat of data?.categories; let i = index" class="legend-item">
                <div class="legend-dot" [style.background]="chartColors[i % chartColors.length]"></div>
                <span class="legend-label">{{ cat }}</span>
                <span class="legend-value">{{ data?.amounts?.[i] | currency:'EUR':'symbol':'1.0-0' }}</span>
              </div>
            </div>
          </div>

          <!-- Bar Chart -->
          <div class="card">
            <h2 style="margin-bottom: 20px; font-size: 17px;">Évolution mensuelle</h2>
            <div class="chart-wrap">
              <canvas #barChart></canvas>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .chart-wrap {
      position: relative;
      height: 260px;
      margin-bottom: 20px;
    }

    .chart-legend {
      display: flex;
      flex-direction: column;
      gap: 8px;
      max-height: 200px;
      overflow-y: auto;
    }

    .legend-item {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 13px;
    }

    .legend-dot {
      width: 10px; height: 10px;
      border-radius: 50%;
      flex-shrink: 0;
    }

    .legend-label { flex: 1; color: var(--text-secondary); }
    .legend-value { font-weight: 600; color: var(--text-primary); }
  `]
})
export class AnalyticsComponent implements OnInit, AfterViewInit {
    @ViewChild('doughnutChart') doughnutRef!: ElementRef<HTMLCanvasElement>;
    @ViewChild('barChart') barRef!: ElementRef<HTMLCanvasElement>;

    data: AnalyticsData | null = null;
    loading = true;
    avgMonthly = 0;

    chartColors = [
        '#7c3aed', '#3b82f6', '#10b981', '#f59e0b',
        '#ef4444', '#06b6d4', '#8b5cf6', '#ec4899'
    ];

    private chartsReady = false;

    constructor(private apiService: ApiService) { }

    ngOnInit() {
        this.apiService.getAnalytics().subscribe(data => {
            this.data = data;
            this.avgMonthly = data.monthlyTotals.reduce((a, b) => a + b, 0) / data.monthlyTotals.length;
            this.loading = false;
            if (this.chartsReady) this.buildCharts();
        });
    }

    ngAfterViewInit() {
        this.chartsReady = true;
        if (this.data) this.buildCharts();
    }

    buildCharts() {
        if (!this.data) return;

        // Doughnut
        new Chart(this.doughnutRef.nativeElement, {
            type: 'doughnut',
            data: {
                labels: [...this.data.categories],
                datasets: [{
                    data: [...this.data.amounts],
                    backgroundColor: this.chartColors,
                    borderColor: '#1a2235',
                    borderWidth: 3,
                    hoverOffset: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: (ctx) => ` ${ctx.label}: ${ctx.parsed.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}`
                        }
                    }
                },
                cutout: '65%'
            }
        });

        // Bar
        new Chart(this.barRef.nativeElement, {
            type: 'bar',
            data: {
                labels: [...this.data.months],
                datasets: [{
                    label: 'Dépenses (€)',
                    data: [...this.data.monthlyTotals],
                    backgroundColor: this.chartColors.map(c => c + 'cc'),
                    borderColor: this.chartColors,
                    borderWidth: 2,
                    borderRadius: 8,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: (ctx) => ` ${(ctx.parsed.y ?? 0).toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}`
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { color: 'rgba(255,255,255,0.05)' },
                        ticks: { color: '#94a3b8' }
                    },
                    y: {
                        grid: { color: 'rgba(255,255,255,0.05)' },
                        ticks: {
                            color: '#94a3b8',
                            callback: (v) => '€' + Number(v).toLocaleString('fr-FR')
                        }
                    }
                }
            }
        });
    }
}

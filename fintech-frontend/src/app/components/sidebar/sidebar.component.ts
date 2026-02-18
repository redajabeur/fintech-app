import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
    selector: 'app-sidebar',
    standalone: true,
    imports: [RouterLink, RouterLinkActive],
    template: `
    <aside class="sidebar">
      <div class="sidebar-logo">
        <div class="logo-icon">💎</div>
        <div class="logo-text">
          <span class="logo-name">NeoBank</span>
          <span class="logo-sub">FinTech Platform</span>
        </div>
      </div>

      <nav class="sidebar-nav">
        <div class="nav-section-label">PRINCIPAL</div>
        <a routerLink="/dashboard" routerLinkActive="active" class="nav-item">
          <span class="nav-icon">🏠</span>
          <span>Tableau de bord</span>
        </a>
        <a routerLink="/accounts" routerLinkActive="active" class="nav-item">
          <span class="nav-icon">🏦</span>
          <span>Comptes</span>
        </a>
        <a routerLink="/transactions" routerLinkActive="active" class="nav-item">
          <span class="nav-icon">📋</span>
          <span>Transactions</span>
        </a>

        <div class="nav-section-label">SERVICES</div>
        <a routerLink="/cards" routerLinkActive="active" class="nav-item">
          <span class="nav-icon">💳</span>
          <span>Cartes</span>
        </a>
        <a routerLink="/transfer" routerLinkActive="active" class="nav-item">
          <span class="nav-icon">↗️</span>
          <span>Virement</span>
        </a>
        <a routerLink="/analytics" routerLinkActive="active" class="nav-item">
          <span class="nav-icon">📊</span>
          <span>Analytiques</span>
        </a>
      </nav>

      <div class="sidebar-footer">
        <div class="user-mini">
          <div class="user-avatar">AD</div>
          <div class="user-info">
            <span class="user-name">Alexandre Dupont</span>
            <span class="user-role">Premium Client</span>
          </div>
          <span class="user-status">🟢</span>
        </div>
      </div>
    </aside>
  `,
    styles: [`
    .sidebar {
      width: var(--sidebar-width);
      height: 100vh;
      background: var(--bg-secondary);
      border-right: 1px solid var(--border);
      position: fixed;
      left: 0; top: 0;
      display: flex;
      flex-direction: column;
      z-index: 100;
    }

    .sidebar-logo {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 24px 20px;
      border-bottom: 1px solid var(--border);
    }

    .logo-icon {
      width: 42px; height: 42px;
      background: var(--gradient-main);
      border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      font-size: 20px;
    }

    .logo-name {
      display: block;
      font-size: 18px;
      font-weight: 800;
      background: var(--gradient-main);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .logo-sub {
      display: block;
      font-size: 11px;
      color: var(--text-muted);
      font-weight: 500;
    }

    .sidebar-nav {
      flex: 1;
      padding: 20px 12px;
      overflow-y: auto;
    }

    .nav-section-label {
      font-size: 10px;
      font-weight: 700;
      color: var(--text-muted);
      letter-spacing: 1.5px;
      padding: 12px 8px 8px;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 14px;
      border-radius: var(--radius-sm);
      color: var(--text-secondary);
      text-decoration: none;
      font-size: 14px;
      font-weight: 500;
      transition: all 0.2s ease;
      margin-bottom: 2px;
    }

    .nav-item:hover {
      background: rgba(255,255,255,0.06);
      color: var(--text-primary);
    }

    .nav-item.active {
      background: rgba(124, 58, 237, 0.15);
      color: var(--accent-purple);
      border: 1px solid rgba(124, 58, 237, 0.25);
    }

    .nav-icon { font-size: 18px; width: 24px; text-align: center; }

    .sidebar-footer {
      padding: 16px;
      border-top: 1px solid var(--border);
    }

    .user-mini {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px;
      border-radius: var(--radius-sm);
      background: rgba(255,255,255,0.04);
    }

    .user-avatar {
      width: 36px; height: 36px;
      background: var(--gradient-main);
      border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-size: 13px; font-weight: 700; color: white;
      flex-shrink: 0;
    }

    .user-name { display: block; font-size: 13px; font-weight: 600; color: var(--text-primary); }
    .user-role { display: block; font-size: 11px; color: var(--text-muted); }
    .user-status { margin-left: auto; font-size: 10px; }
  `]
})
export class SidebarComponent { }

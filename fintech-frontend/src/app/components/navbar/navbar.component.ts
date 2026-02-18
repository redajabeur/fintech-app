import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [RouterLink],
    template: `
    <header class="navbar">
      <div class="navbar-left">
        <div class="search-box">
          <span class="search-icon">🔍</span>
          <input type="text" placeholder="Rechercher..." class="search-input" />
        </div>
      </div>
      <div class="navbar-right">
        <button class="icon-btn" title="Notifications">
          🔔
          <span class="notif-badge">3</span>
        </button>
        <button class="icon-btn" title="Messages">💬</button>
        <button class="icon-btn" title="Paramètres">⚙️</button>
        <div class="navbar-divider"></div>
        <div class="navbar-user">
          <div class="nav-avatar">AD</div>
          <div class="nav-user-info">
            <span class="nav-user-name">Alexandre D.</span>
            <span class="nav-user-plan">Premium ✨</span>
          </div>
        </div>
      </div>
    </header>
  `,
    styles: [`
    .navbar {
      position: fixed;
      top: 0;
      left: var(--sidebar-width);
      right: 0;
      height: 70px;
      background: rgba(17, 24, 39, 0.85);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 32px;
      z-index: 99;
    }

    .navbar-left { display: flex; align-items: center; gap: 16px; }
    .navbar-right { display: flex; align-items: center; gap: 12px; }

    .search-box {
      display: flex;
      align-items: center;
      gap: 10px;
      background: rgba(255,255,255,0.06);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 8px 16px;
      width: 280px;
    }

    .search-icon { font-size: 14px; }

    .search-input {
      background: none;
      border: none;
      outline: none;
      color: var(--text-primary);
      font-family: 'Inter', sans-serif;
      font-size: 14px;
      width: 100%;
    }

    .search-input::placeholder { color: var(--text-muted); }

    .icon-btn {
      position: relative;
      background: rgba(255,255,255,0.06);
      border: 1px solid var(--border);
      border-radius: 10px;
      width: 40px; height: 40px;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer;
      font-size: 16px;
      transition: all 0.2s;
      color: var(--text-primary);
    }

    .icon-btn:hover {
      background: rgba(255,255,255,0.1);
      border-color: rgba(124,58,237,0.4);
    }

    .notif-badge {
      position: absolute;
      top: -4px; right: -4px;
      background: var(--accent-red);
      color: white;
      font-size: 10px;
      font-weight: 700;
      width: 16px; height: 16px;
      border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
    }

    .navbar-divider {
      width: 1px;
      height: 32px;
      background: var(--border);
      margin: 0 4px;
    }

    .navbar-user {
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      padding: 6px 10px;
      border-radius: 10px;
      transition: background 0.2s;
    }

    .navbar-user:hover { background: rgba(255,255,255,0.06); }

    .nav-avatar {
      width: 36px; height: 36px;
      background: var(--gradient-main);
      border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-size: 13px; font-weight: 700; color: white;
    }

    .nav-user-name { display: block; font-size: 13px; font-weight: 600; color: var(--text-primary); }
    .nav-user-plan { display: block; font-size: 11px; color: var(--accent-purple); }
  `]
})
export class NavbarComponent { }

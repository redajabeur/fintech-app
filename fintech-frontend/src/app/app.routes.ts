import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    {
        path: 'dashboard',
        loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent)
    },
    {
        path: 'accounts',
        loadComponent: () => import('./components/accounts/accounts.component').then(m => m.AccountsComponent)
    },
    {
        path: 'transactions',
        loadComponent: () => import('./components/transactions/transactions.component').then(m => m.TransactionsComponent)
    },
    {
        path: 'cards',
        loadComponent: () => import('./components/cards/cards.component').then(m => m.CardsComponent)
    },
    {
        path: 'transfer',
        loadComponent: () => import('./components/transfer/transfer.component').then(m => m.TransferComponent)
    },
    {
        path: 'analytics',
        loadComponent: () => import('./components/analytics/analytics.component').then(m => m.AnalyticsComponent)
    },
    { path: '**', redirectTo: 'dashboard' }
];

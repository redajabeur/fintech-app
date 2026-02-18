export interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    avatarInitials: string;
    country: string;
    memberSince: string;
}

export interface Account {
    id: number;
    userId: number;
    accountNumber: string;
    type: 'CHECKING' | 'SAVINGS' | 'INVESTMENT';
    balance: number;
    currency: string;
    bankName: string;
    iban: string;
    active: boolean;
}

export interface Transaction {
    id: number;
    accountId: number;
    type: 'CREDIT' | 'DEBIT';
    amount: number;
    description: string;
    category: string;
    merchant: string;
    date: string;
    status: 'COMPLETED' | 'PENDING' | 'FAILED';
    reference: string;
}

export interface Card {
    id: number;
    userId: number;
    accountId: number;
    maskedNumber: string;
    cardHolder: string;
    expiryDate: string;
    cvvHint: string;
    type: 'VISA' | 'MASTERCARD' | 'AMEX';
    status: 'ACTIVE' | 'FROZEN' | 'EXPIRED' | 'BLOCKED';
    contactless: boolean;
    onlinePayments: boolean;
    spendingLimit: number;
}

export interface TransferRequest {
    fromAccountId: number;
    toAccountId: number;
    amount: number;
    description: string;
}

export interface AnalyticsData {
    categories: string[];
    amounts: number[];
    months: string[];
    monthlyTotals: number[];
    totalSpent: number;
}

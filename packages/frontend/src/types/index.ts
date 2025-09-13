export interface User {
  id: number;
  username: string;
  email: string;
  role: 'admin' | 'user';
}

export interface Quote {
  id: number;
  text: string;
  author: string;
  source?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
  createdBy: number;
  isFavorite: boolean;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface QuotesState {
  quotes: Quote[];
  selectedQuote: Quote | null;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials extends LoginCredentials {
  username: string;
}

export interface QuoteFormData {
  text: string;
  author: string;
  source?: string;
  tags?: string[];
}
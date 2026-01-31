const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

class ApiService {
  private getHeaders(includeAuth: boolean = false): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (includeAuth) {
      const token = this.getToken();
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    }

    return headers;
  }

  private getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  }

  setToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
    }
  }

  removeToken(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }

  async register(data: { email: string; password: string; name: string; company?: string }): Promise<ApiResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return response.json();
  }

  async login(data: { email: string; password: string }): Promise<ApiResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return response.json();
  }

  async getDeals(params?: { category?: string; isLocked?: string; search?: string }): Promise<ApiResponse> {
    const queryParams = new URLSearchParams(params as any).toString();
    const url = `${API_BASE_URL}/deals${queryParams ? `?${queryParams}` : ''}`;
    const response = await fetch(url, {
      headers: this.getHeaders(),
    });
    return response.json();
  }

  async getDealById(id: string): Promise<ApiResponse> {
    const response = await fetch(`${API_BASE_URL}/deals/${id}`, {
      headers: this.getHeaders(),
    });
    return response.json();
  }

  async claimDeal(dealId: string): Promise<ApiResponse> {
    const response = await fetch(`${API_BASE_URL}/claims`, {
      method: 'POST',
      headers: this.getHeaders(true),
      body: JSON.stringify({ dealId }),
    });
    return response.json();
  }

  async getMyClaims(): Promise<ApiResponse> {
    const response = await fetch(`${API_BASE_URL}/claims/my-claims`, {
      headers: this.getHeaders(true),
    });
    return response.json();
  }
}

export const api = new ApiService();

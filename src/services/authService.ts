import type {
  LoginCredentials,
  LoginResponse,
  ProfileResponse,
  StudentsResponse,
  NotificationsResponse,
  BillsResponse,
  PaymentRequest,
  PaymentResponse,
  PaymentHistoryResponse,

} from '../types/auth';

import { API_BASE_URL, TOKEN_KEY, TOKEN_EXPIRY_KEY } from '../utils/constants';

export const authService = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/signin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: LoginResponse = await response.json();

      if (data.success && data.content.token) {
        // Simpan token dan expiry time ke localStorage
        const expiryTime = Date.now() + (data.content.expired_time * 1000);
        localStorage.setItem(TOKEN_KEY, data.content.token);
        localStorage.setItem(TOKEN_EXPIRY_KEY, expiryTime.toString());
      }

      return data;
    } catch (error) {
      throw new Error('Login failed: ' + (error instanceof Error ? error.message : 'Unknown error'));
    }
  },

  async getProfile(): Promise<ProfileResponse> {
    try {
      const token = this.getToken();

      if (!token) {
        throw new Error('No token found');
      }

      const response = await fetch(`${API_BASE_URL}/self`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: ProfileResponse = await response.json();
      return data;
    } catch (error) {
      throw new Error('Failed to fetch profile: ' + (error instanceof Error ? error.message : 'Unknown error'));
    }
  },

  async getStudents(): Promise<StudentsResponse> {
    try {
      const token = this.getToken();

      if (!token) {
        throw new Error('No token found');
      }

      const response = await fetch(`${API_BASE_URL}/students/my-students`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: StudentsResponse = await response.json();
      return data;
    } catch (error) {
      throw new Error('Failed to fetch students: ' + (error instanceof Error ? error.message : 'Unknown error'));
    }
  },

  async getNotifications(): Promise<NotificationsResponse> {
    try {
      const token = this.getToken();

      if (!token) {
        throw new Error('No token found');
      }

      const response = await fetch(`${API_BASE_URL}/notifications`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: NotificationsResponse = await response.json();
      return data;
    } catch (error) {
      throw new Error('Failed to fetch notifications: ' + (error instanceof Error ? error.message : 'Unknown error'));
    }
  },

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(TOKEN_EXPIRY_KEY);
  },

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  },

  isTokenValid(): boolean {
    const token = this.getToken();
    const expiry = localStorage.getItem(TOKEN_EXPIRY_KEY);

    if (!token || !expiry) return false;

    return Date.now() < parseInt(expiry);

  },

// Added method to get bills
async getBills(): Promise<BillsResponse> {
    try {
      const token = this.getToken();
      
      if (!token) {
        throw new Error('No token found');
      }

      const response = await fetch(`${API_BASE_URL}/mybills`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: BillsResponse = await response.json();
      return data;
    } catch (error) {
      throw new Error('Failed to fetch bills: ' + (error instanceof Error ? error.message : 'Unknown error'));
    }
  },

   async createPayment(billId: number, paymentData: PaymentRequest): Promise<PaymentResponse> {
    try {
      const token = this.getToken();
      
      if (!token) {
        throw new Error('No token found');
      }

      const response = await fetch(`${API_BASE_URL}/payments/midtrans/${billId}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(paymentData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: PaymentResponse = await response.json();
      return data;
    } catch (error) {
      throw new Error('Failed to create payment: ' + (error instanceof Error ? error.message : 'Unknown error'));
    }
  },

  // Added method to get payment history
  async getPaymentHistory(): Promise<PaymentHistoryResponse> {
    try {
      const token = this.getToken();
      
      if (!token) {
        throw new Error('No token found');
      }

      const response = await fetch(`${API_BASE_URL}/payment-history`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: PaymentHistoryResponse = await response.json();
      return data;
    } catch (error) {
      throw new Error('Failed to fetch payment history: ' + (error instanceof Error ? error.message : 'Unknown error'));
    }
  },
};


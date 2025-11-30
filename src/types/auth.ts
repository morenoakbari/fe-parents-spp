export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  content: {
    token: string;
    expired_time: number;
  };
  error: string | null;
}

export interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
}

export interface UserProfile {
  id: number;
  name: string;
  role: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface ProfileResponse {
  success: boolean;
  message: string;
  content: UserProfile;
  error: string | null;
}

export interface Student {
  id: number;
  name: string;
  nisn: string;
  kelas: string;
  user_id: number;
  created_at: string;
  updated_at: string;
}

export interface StudentsResponse {
  success: boolean;
  message: string;
  content: Student[];
  error: string | null;
}

export interface Bill {
  id: number;
  month_year: string;
  due_date: string;
  amount: string;
  total_paid: string;
  status: string;
  payment_categories_id: number;
  student_id: number;
  academic_years_id: number;
  created_at: string;
  updated_at: string;
}

export interface Notification {
  id: number;
  title: string;
  message: string;
  type: string;
  is_read: boolean;
  created_at: string;
  updated_at: string;
  user_id: number;
  bill_id: number;
  user: UserProfile;
  bill: Bill;
}

export interface NotificationsResponse {
  success: boolean;
  message: string;
  content: {
    current_page: number;
    data: Notification[];
    first_page_url: string;
    from: number;
    last_page: number;
    last_page_url: string;
    links: Array<{
      url: string | null;
      label: string;
      page: number | null;
      active: boolean;
    }>;
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number;
    total: number;
  };
  error: string | null;
}

// untuk Bill dan PaymentCategory
export interface PaymentCategory {
  id: number;
  name: string;
  amount: string;
  frequency: string;
  description: string | null;
  is_active: number;
  created_at: string;
  updated_at: string;
}

export interface AcademicYear {
  id: number;
  school_years: string;
  start_date: string;
  end_date: string;
  is_active: number;
  created_at: string;
  updated_at: string;
}

export interface Bill {
  id: number;
  month_year: string;
  due_date: string;
  amount: string;
  total_paid: string;
  status: string;
  payment_categories_id: number;
  student_id: number;
  academic_years_id: number;
  created_at: string;
  updated_at: string;
  student: Student;
  payment_category: PaymentCategory;
  academic_year: AcademicYear;
}

export interface BillsResponse {
  success: boolean;
  message: string;
  content: {
    current_page: number;
    data: Bill[];
    first_page_url: string;
    from: number;
    last_page: number;
    last_page_url: string;
    links: Array<{
      url: string | null;
      label: string;
      page: number | null;
      active: boolean;
    }>;
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number;
    total: number;
  };
  error: string | null;
}

// Tambahkan interface untuk Payment Response
export interface PaymentRequest {
  amount_paid: number;
}

export interface PaymentResponse {
  success: boolean;
  message: string;
  content: {
    snap_token: string;
    order_id: string;
    redirect_url: string;
  };
  error: string | null;
}

// Tambahkan interface untuk Payment History
export interface PaymentHistory {
  id: number;
  payment_date: string;
  amount_paid: string;
  payment_method: string;
  reference_number: string | null;
  receipt_of_payment: string | null;
  status: string;
  notes: string | null;
  midtrans_order_id: string;
  midtrans_transaction_id: string;
  midtrans_payment_type: string;
  midtrans_va_number: string;
  midtrans_fraud_status: string;
  midtrans_raw_response: any;
  processed_by: number;
  bill_id: number;
  created_at: string;
  updated_at: string;
  bill: {
    id: number;
    month_year: string;
    due_date: string;
    amount: string;
    total_paid: string;
    status: string;
    payment_categories_id: number;
    student_id: number;
    academic_years_id: number;
    created_at: string;
    updated_at: string;
    student: {
      id: number;
      name: string;
      nisn: string;
      kelas: string;
      user_id: number;
    };
    payment_category: {
      id: number;
      name: string;
    };
  };
}

export interface PaymentHistoryResponse {
  success: boolean;
  message: string;
  content: {
    current_page: number;
    data: PaymentHistory[];
    first_page_url: string;
    from: number;
    last_page: number;
    last_page_url: string;
    links: Array<{
      url: string | null;
      label: string;
      page: number | null;
      active: boolean;
    }>;
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number;
    total: number;
  };
  error: string | null;
}
import React, { useState, useEffect } from 'react';
import type { UserProfile, Student, PaymentHistory } from '../types/auth';
import { authService } from '../services/authService';

interface ProfileProps {
  userProfile: UserProfile | null;
  students: Student[];
  profileLoading: boolean;
  studentsLoading: boolean;
  onLogout: () => void;
  onRetryProfile: () => void;
  onRetryStudents: () => void;
}

const Profile: React.FC<ProfileProps> = ({ 
  userProfile, 
  students, 
  profileLoading, 
  studentsLoading, 
  onLogout, 
  onRetryProfile,
  onRetryStudents 
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'history'>('profile');
  const [paymentHistory, setPaymentHistory] = useState<PaymentHistory[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  // Function untuk mendapatkan inisial dari nama
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  // Function untuk format tanggal
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  // Function untuk format currency
  const formatCurrency = (amount: string) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(parseFloat(amount));
  };

  // Fetch payment history
  const fetchPaymentHistory = async () => {
    setHistoryLoading(true);
    try {
      const result = await authService.getPaymentHistory();
      if (result.success) {
        setPaymentHistory(result.content.data);
      }
    } catch (error) {
      console.error('Failed to fetch payment history:', error);
    } finally {
      setHistoryLoading(false);
    }
  };

  // Load history ketika tab history aktif
  useEffect(() => {
    if (activeTab === 'history' && paymentHistory.length === 0) {
      fetchPaymentHistory();
    }
  }, [activeTab]);

  // Function untuk mendapatkan status badge
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'success':
      case 'settlement':
        return {
          text: 'BERHASIL',
          color: 'bg-green-100 text-green-800'
        };
      case 'pending':
        return {
          text: 'MENUNGGU',
          color: 'bg-blue-100 text-blue-800'
        };
      case 'failed':
      case 'cancel':
        return {
          text: 'GAGAL',
          color: 'bg-red-100 text-red-800'
        };
      default:
        return {
          text: status.toUpperCase(),
          color: 'bg-gray-100 text-gray-800'
        };
    }
  };

  // Function untuk mendapatkan payment method badge
  const getPaymentMethodBadge = (method: string) => {
    switch (method) {
      case 'bank_transfer':
        return 'Transfer Bank';
      case 'virtual_account':
        return 'Virtual Account';
      case 'credit_card':
        return 'Kartu Kredit';
      case 'qris':
        return 'QRIS';
      default:
        return method.replace('_', ' ').toUpperCase();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-24">
      {/* Tab Navigation */}
      <div className="bg-white rounded-2xl p-1 mb-6 shadow-sm">
        <div className="flex">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 py-3 text-center font-medium text-sm rounded-xl transition-all ${
              activeTab === 'profile'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Profile
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-3 text-center font-medium text-sm rounded-xl transition-all ${
              activeTab === 'history'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Riwayat
          </button>
        </div>
      </div>

      {/* Profile Tab Content */}
      {activeTab === 'profile' && (
        <>
          <h2 className="text-xl font-bold text-gray-800 mb-6">Profile</h2>
          
          {profileLoading ? (
            <div className="flex justify-center items-center py-12">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <span className="ml-3 text-gray-600">Memuat data...</span>
            </div>
          ) : userProfile ? (
            <>
              {/* Profile Info */}
              <div className="bg-white rounded-2xl shadow-sm p-6 mb-4 border border-blue-100">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-sm">
                    <span className="text-white font-bold text-lg">
                      {getInitials(userProfile.name)}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800 text-lg">{userProfile.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">{userProfile.email}</p>
                    <span className="inline-block bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full font-medium">
                      {userProfile.role === 'parents' ? 'Orang Tua' : userProfile.role}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600">User ID</span>
                    <span className="font-medium text-sm">{userProfile.id}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600">Role</span>
                    <span className="font-medium text-sm capitalize">{userProfile.role}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600">Email</span>
                    <span className="font-medium text-sm">{userProfile.email}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600">Bergabung</span>
                    <span className="font-medium text-sm">{formatDate(userProfile.created_at)}</span>
                  </div>
                </div>
              </div>

              {/* Students Info */}
              <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 border border-blue-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-800">Informasi Siswa</h3>
                  <span className="text-xs text-gray-500 bg-blue-50 px-2 py-1 rounded-full">
                    {students.length} siswa
                  </span>
                </div>
                
                {studentsLoading ? (
                  <div className="flex justify-center items-center py-8">
                    <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    <span className="ml-2 text-gray-600 text-sm">Memuat data siswa...</span>
                  </div>
                ) : students.length > 0 ? (
                  <div className="space-y-4">
                    {students.map((student) => (
                      <div key={student.id} className="border border-blue-100 rounded-xl p-4 bg-blue-50">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-sm">
                            <span className="text-white font-bold text-sm">
                              {getInitials(student.name)}
                            </span>
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-800">{student.name}</h4>
                            <p className="text-gray-600 text-sm">{student.kelas}</p>
                          </div>
                        </div>
                        
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">NISN</span>
                            <span className="font-medium">{student.nisn}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Kelas</span>
                            <span className="font-medium">{student.kelas}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">ID Siswa</span>
                            <span className="font-medium text-xs">{student.id}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
                      <span className="text-blue-600 text-2xl">👨‍🎓</span>
                    </div>
                    <p className="text-gray-500 mb-4">Tidak ada data siswa</p>
                    <button 
                      onClick={onRetryStudents}
                      className="bg-blue-600 text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors active:scale-95"
                    >
                      Coba Lagi
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <span className="text-red-600 text-2xl">⚠️</span>
              </div>
              <p className="text-red-800 mb-4">Gagal memuat data profile</p>
              <button 
                onClick={onRetryProfile}
                className="bg-red-600 text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-red-700 transition-colors active:scale-95"
              >
                Coba Lagi
              </button>
            </div>
          )}

          {/* Logout Button */}
          <button
            onClick={onLogout}
            className="w-full bg-red-600 text-white py-3 px-4 rounded-xl font-semibold hover:bg-red-700 transition-colors active:scale-95 mt-4"
          >
            Logout
          </button>
        </>
      )}

      {/* History Tab Content */}
      {activeTab === 'history' && (
        <>
          <h2 className="text-xl font-bold text-gray-800 mb-6">Riwayat Pembayaran</h2>
          
          {historyLoading ? (
            <div className="flex justify-center items-center py-12">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <span className="ml-3 text-gray-600">Memuat riwayat...</span>
            </div>
          ) : paymentHistory.length > 0 ? (
            <div className="space-y-4">
              {paymentHistory.map((history) => {
                const statusBadge = getStatusBadge(history.status);
                
                return (
                  <div key={history.id} className="bg-white rounded-2xl shadow-sm p-5 border border-blue-100">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800 text-sm">
                          {history.bill.payment_category.name}
                        </h3>
                        <p className="text-gray-600 text-xs mt-1">
                          {history.bill.student.name} - {history.bill.student.kelas}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusBadge.color}`}>
                        {statusBadge.text}
                      </span>
                    </div>

                    {/* Payment Details */}
                    <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                      <div className="space-y-1">
                        <p className="text-gray-500 text-xs">Tanggal Bayar</p>
                        <p className="font-medium">{formatDate(history.payment_date)}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-gray-500 text-xs">Jumlah Bayar</p>
                        <p className="font-medium text-green-600">{formatCurrency(history.amount_paid)}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-gray-500 text-xs">Metode</p>
                        <p className="font-medium">{getPaymentMethodBadge(history.payment_method)}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-gray-500 text-xs">Order ID</p>
                        <p className="font-medium text-xs">{history.midtrans_order_id}</p>
                      </div>
                    </div>

                    {/* Bill Information */}
                    <div className="bg-blue-50 rounded-xl p-4 border border-blue-200 mb-3">
                      <h4 className="font-semibold text-gray-800 text-sm mb-3">Detail Tagihan</h4>
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="space-y-1">
                          <p className="text-gray-600">Periode</p>
                          <p className="font-medium">{history.bill.month_year}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-gray-600">Total Tagihan</p>
                          <p className="font-medium">{formatCurrency(history.bill.amount)}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-gray-600">Jatuh Tempo</p>
                          <p className="font-medium">{formatDate(history.bill.due_date)}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-gray-600">Status Tagihan</p>
                          <span className={`inline-block px-2 py-1 rounded-full text-xs ${
                            history.bill.status === 'paid' 
                              ? 'bg-green-100 text-green-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {history.bill.status === 'paid' ? 'LUNAS' : 'BELUM LUNAS'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Additional Info */}
                    {history.midtrans_va_number && (
                      <div className="mb-3 p-3 bg-blue-50 border border-blue-200 rounded-xl">
                        <p className="text-blue-800 text-xs">
                          <span className="font-semibold">Virtual Account:</span> {history.midtrans_va_number}
                        </p>
                      </div>
                    )}

                    {/* Transaction Time */}
                    <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                      <span className="text-xs text-gray-500">
                        Transaksi: {formatDate(history.created_at)}
                      </span>
                      {history.midtrans_transaction_id && (
                        <span className="text-xs text-gray-500">
                          ID: {history.midtrans_transaction_id.substring(0, 8)}...
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 text-2xl">📄</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Belum ada riwayat pembayaran</h3>
              <p className="text-gray-500 mb-6">Semua pembayaran yang Anda lakukan akan muncul di sini</p>
              <button 
                onClick={fetchPaymentHistory}
                className="bg-blue-600 text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors active:scale-95"
              >
                Muat Ulang
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Profile;
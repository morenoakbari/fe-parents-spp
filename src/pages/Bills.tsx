import React, { useState } from 'react';
import type { Bill } from '../types/auth';
import { authService } from '../services/authService';

interface BillsProps {
  bills: Bill[];
  billsLoading: boolean;
  onRetry: () => void;
}

const Bills: React.FC<BillsProps> = ({ bills, billsLoading, onRetry }) => {
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentError, setPaymentError] = useState('');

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

  // Function untuk mendapatkan status badge
  const getStatusBadge = (status: string, dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    
    if (status === 'paid') {
      return {
        text: 'LUNAS',
        color: 'bg-green-100 text-green-800'
      };
    }
    
    if (status === 'unpaid' && due < today) {
      return {
        text: 'TERLAMBAT',
        color: 'bg-red-100 text-red-800'
      };
    }
    
    if (status === 'unpaid') {
      return {
        text: 'BELUM BAYAR',
        color: 'bg-blue-100 text-blue-800'
      };
    }
    
    return {
      text: 'SEBAGIAN',
      color: 'bg-blue-100 text-blue-800'
    };
  };

  // Handle pembayaran
  const handlePayment = async (bill: Bill) => {
    setSelectedBill(bill);
    setPaymentAmount(bill.amount);
    setShowPaymentModal(true);
    setPaymentError('');
  };

  const processPayment = async () => {
    if (!selectedBill || !paymentAmount) return;

    setPaymentLoading(true);
    setPaymentError('');

    try {
      const paymentData = {
        amount_paid: parseFloat(paymentAmount)
      };

      const result = await authService.createPayment(selectedBill.id, paymentData);
      
      if (result.success) {
        window.open(result.content.redirect_url, '_blank');
        setShowPaymentModal(false);
        setTimeout(() => {
          onRetry();
        }, 3000);
      } else {
        setPaymentError(result.message || 'Gagal membuat pembayaran');
      }
    } catch (error) {
      setPaymentError(error instanceof Error ? error.message : 'Terjadi kesalahan saat memproses pembayaran');
    } finally {
      setPaymentLoading(false);
    }
  };

  const closeModal = () => {
    setShowPaymentModal(false);
    setSelectedBill(null);
    setPaymentAmount('');
    setPaymentError('');
  };

  if (billsLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Tagihan</h2>
        <div className="flex justify-center items-center py-12">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="ml-3 text-gray-600">Memuat tagihan...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-24">
      <h2 className="text-xl font-bold text-gray-800 mb-6">Tagihan</h2>
      
      {bills.length > 0 ? (
        <div className="space-y-4">
          {bills.map((bill) => {
            const statusBadge = getStatusBadge(bill.status, bill.due_date);
            const paidAmount = parseFloat(bill.total_paid);
            const totalAmount = parseFloat(bill.amount);
            const progressPercentage = (paidAmount / totalAmount) * 100;
            const remainingAmount = totalAmount - paidAmount;
            
            return (
              <div key={bill.id} className="bg-white rounded-2xl shadow-sm p-5 border border-blue-100">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                      <span className="text-blue-600 text-lg">📋</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">{bill.payment_category.name}</h3>
                      <p className="text-gray-600 text-sm">{bill.student.name} - {bill.student.kelas}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusBadge.color}`}>
                    {statusBadge.text}
                  </span>
                </div>

                {/* Progress Bar untuk partial payment */}
                {bill.status !== 'paid' && paidAmount > 0 && (
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Progress Pembayaran</span>
                      <span>{Math.round(progressPercentage)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progressPercentage}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-2">
                      <span>Terbayar: {formatCurrency(bill.total_paid)}</span>
                      <span>Sisa: {formatCurrency(remainingAmount.toString())}</span>
                    </div>
                  </div>
                )}

                {/* Bill Details */}
                <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                  <div className="space-y-1">
                    <p className="text-gray-500">Total Tagihan</p>
                    <p className="font-semibold text-gray-800">{formatCurrency(bill.amount)}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-gray-500">Jatuh Tempo</p>
                    <p className="font-semibold text-gray-800">{formatDate(bill.due_date)}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-gray-500">Tahun Ajaran</p>
                    <p className="font-semibold text-gray-800">{bill.academic_year.school_years}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-gray-500">Jenis</p>
                    <p className="font-semibold text-gray-800 capitalize">
                      {bill.payment_category.frequency === 'once' ? 'Sekali Bayar' : 'Bulanan'}
                    </p>
                  </div>
                </div>

                {/* Action Button */}
                {bill.status !== 'paid' && (
                  <div className="flex space-x-3">
                    <button 
                      onClick={() => handlePayment(bill)}
                      className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
                      disabled={paymentLoading}
                    >
                      {paidAmount > 0 ? 'Lanjutkan Bayar' : 'Bayar Sekarang'}
                    </button>
                    <button className="px-4 py-3 border border-gray-300 rounded-xl text-sm text-gray-700 hover:bg-gray-50 transition-colors active:scale-95">
                      Detail
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-blue-600 text-2xl">📄</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Tidak ada tagihan</h3>
          <p className="text-gray-500 mb-6">Semua tagihan akan muncul di sini</p>
          <button 
            onClick={onRetry}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors active:scale-95"
          >
            Muat Ulang
          </button>
        </div>
      )}

      {/* Summary Card */}
      {bills.length > 0 && (
        <div className="mt-6 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-5 text-white">
          <h3 className="font-bold mb-4">Ringkasan Tagihan</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-blue-100 text-sm">Total Tagihan</p>
              <p className="font-bold text-lg">
                {formatCurrency(
                  bills.reduce((total, bill) => total + parseFloat(bill.amount), 0).toString()
                )}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-blue-100 text-sm">Sudah Dibayar</p>
              <p className="font-bold text-lg">
                {formatCurrency(
                  bills.reduce((total, bill) => total + parseFloat(bill.total_paid), 0).toString()
                )}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPaymentModal && selectedBill && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-800">Konfirmasi Pembayaran</h3>
              <button 
                onClick={closeModal}
                className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors"
                disabled={paymentLoading}
              >
                <span className="text-gray-600 text-lg">×</span>
              </button>
            </div>

            <div className="space-y-5">
              {/* Bill Info */}
              <div className="bg-blue-50 rounded-xl p-4">
                <h4 className="font-semibold text-gray-800 mb-3">{selectedBill.payment_category.name}</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="space-y-1">
                    <p className="text-gray-600">Siswa</p>
                    <p className="font-medium">{selectedBill.student.name}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-gray-600">Kelas</p>
                    <p className="font-medium">{selectedBill.student.kelas}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-gray-600">Total Tagihan</p>
                    <p className="font-medium">{formatCurrency(selectedBill.amount)}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-gray-600">Sudah Dibayar</p>
                    <p className="font-medium">{formatCurrency(selectedBill.total_paid)}</p>
                  </div>
                </div>
              </div>

              {/* Amount Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Jumlah Pembayaran
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">Rp</span>
                  <input
                    type="number"
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Masukkan jumlah pembayaran"
                    min="1"
                    max={parseFloat(selectedBill.amount) - parseFloat(selectedBill.total_paid)}
                  />
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Sisa yang harus dibayar: {formatCurrency((parseFloat(selectedBill.amount) - parseFloat(selectedBill.total_paid)).toString())}
                </p>
              </div>

              {/* Error Message */}
              {paymentError && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                  {paymentError}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <button
                  onClick={closeModal}
                  className="flex-1 py-3 px-4 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors disabled:opacity-50 active:scale-95"
                  disabled={paymentLoading}
                >
                  Batal
                </button>
                <button
                  onClick={processPayment}
                  disabled={paymentLoading || !paymentAmount || parseFloat(paymentAmount) <= 0}
                  className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center active:scale-95"
                >
                  {paymentLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Memproses...
                    </>
                  ) : (
                    'Lanjutkan Pembayaran'
                  )}
                </button>
              </div>

              {/* Payment Info */}
              <div className="bg-blue-50 rounded-xl p-3">
                <p className="text-blue-800 text-sm text-center">
                  Anda akan diarahkan ke halaman pembayaran Midtrans
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Bills;
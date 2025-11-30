import React from 'react';
import type { UserProfile, Student, Bill, Notification } from '../types/auth';

interface HomeProps {
  userProfile: UserProfile | null;
  students: Student[];
  bills: Bill[];
  notifications: Notification[];
  onNavigate: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ 
  userProfile, 
  students, 
  bills, 
  notifications,
  onNavigate 
}) => {
  // Function untuk format currency
  const formatCurrency = (amount: string) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(parseFloat(amount));
  };

  // Function untuk format tanggal
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short'
    });
  };

  // Hitung statistik
  const totalBills = bills.length;
  const paidBills = bills.filter(bill => bill.status === 'paid').length;
  const unpaidBills = bills.filter(bill => bill.status === 'unpaid').length;
  const totalAmount = bills.reduce((sum, bill) => sum + parseFloat(bill.amount), 0);

  // Tagihan yang akan datang
  const upcomingBills = bills
    .filter(bill => bill.status === 'unpaid')
    .filter(bill => new Date(bill.due_date) >= new Date())
    .slice(0, 3);

  // Notifikasi terbaru
  const recentNotifications = notifications.slice(0, 3);

  // Function untuk mendapatkan inisial
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-24">
      {/* Welcome Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-white mb-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h1 className="text-2xl font-bold mb-2">
              {userProfile ? `Halo, ${userProfile.name.split(' ')[0]}!` : 'Selamat Datang!'}
            </h1>
            <p className="text-blue-100 text-sm">
              {students.length > 0 
                ? `Anda memiliki ${students.length} siswa terdaftar`
                : 'Selamat datang di aplikasi SPP'
              }
            </p>
          </div>
          <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
            <div className="w-10 h-10 bg-white/30 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">👋</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div 
          className="bg-white rounded-2xl p-4 shadow-sm border border-blue-100 active:scale-95 transition-all cursor-pointer hover:shadow-md"
          onClick={() => onNavigate('bills')}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">Total Tagihan</p>
              <p className="text-lg font-bold text-gray-800">{totalBills}</p>
            </div>
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
              <span className="text-blue-600 text-lg">📄</span>
            </div>
          </div>
        </div>

        <div 
          className="bg-white rounded-2xl p-4 shadow-sm border border-blue-100 active:scale-95 transition-all cursor-pointer hover:shadow-md"
          onClick={() => onNavigate('bills')}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">Lunas</p>
              <p className="text-lg font-bold text-blue-600">{paidBills}</p>
            </div>
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
              <span className="text-blue-600 text-lg">✅</span>
            </div>
          </div>
        </div>

        <div 
          className="bg-white rounded-2xl p-4 shadow-sm border border-blue-100 active:scale-95 transition-all cursor-pointer hover:shadow-md"
          onClick={() => onNavigate('bills')}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">Belum Bayar</p>
              <p className="text-lg font-bold text-blue-600">{unpaidBills}</p>
            </div>
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
              <span className="text-blue-600 text-lg">⏰</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-blue-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">Total Nilai</p>
              <p className="text-sm font-bold text-gray-800">{formatCurrency(totalAmount.toString())}</p>
            </div>
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
              <span className="text-blue-600 text-lg">💰</span>
            </div>
          </div>
        </div>
      </div>

      {/* Students Section */}
      {students.length > 0 && (
        <div className="bg-white rounded-2xl p-5 mb-6 shadow-sm border border-blue-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">Data Siswa</h2>
            <span className="text-xs text-gray-500 bg-blue-50 px-2 py-1 rounded-full">{students.length} siswa</span>
          </div>
          <div className="space-y-3">
            {students.map((student) => (
              <div key={student.id} className="flex items-center space-x-3 p-3 bg-blue-50 rounded-xl">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-sm">
                  <span className="text-white font-bold text-sm">
                    {getInitials(student.name)}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 text-sm">{student.name}</h3>
                  <p className="text-xs text-gray-500">{student.kelas} • NISN: {student.nisn}</p>
                </div>
                <div className="text-right">
                  <div className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                    Aktif
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upcoming Bills */}
      {upcomingBills.length > 0 && (
        <div className="bg-white rounded-2xl p-5 mb-6 shadow-sm border border-blue-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">Tagihan Mendatang</h2>
            <button 
              onClick={() => onNavigate('bills')}
              className="text-blue-600 text-sm font-medium"
            >
              Lihat Semua
            </button>
          </div>
          <div className="space-y-3">
            {upcomingBills.map((bill) => (
              <div key={bill.id} className="flex items-center justify-between p-3 bg-blue-50 rounded-xl border border-blue-200">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <span className="text-blue-600 text-lg">⏳</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 text-sm">{bill.payment_category.name}</h3>
                    <p className="text-xs text-gray-500">Jatuh tempo: {formatDate(bill.due_date)}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-blue-600 text-sm">{formatCurrency(bill.amount)}</p>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
                    Belum Bayar
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Notifications */}
      {recentNotifications.length > 0 && (
        <div className="bg-white rounded-2xl p-5 mb-6 shadow-sm border border-blue-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">Notifikasi</h2>
            <button 
              onClick={() => onNavigate('notifications')}
              className="text-blue-600 text-sm font-medium"
            >
              Lihat Semua
            </button>
          </div>
          <div className="space-y-3">
            {recentNotifications.map((notification) => (
              <div 
                key={notification.id} 
                className={`p-3 rounded-xl border ${
                  notification.is_read 
                    ? 'bg-gray-50 border-gray-200' 
                    : 'bg-blue-50 border-blue-200'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                    notification.is_read ? 'bg-gray-200' : 'bg-blue-100'
                  }`}>
                    <span className={`text-sm ${notification.is_read ? 'text-gray-600' : 'text-blue-600'}`}>
                      💬
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-semibold text-sm ${
                      notification.is_read ? 'text-gray-700' : 'text-gray-900'
                    }`}>
                      {notification.title}
                    </h3>
                    <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                      {notification.message}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      {formatDate(notification.created_at)}
                    </p>
                  </div>
                  {!notification.is_read && (
                    <span className="w-2 h-2 bg-blue-500 rounded-full mt-2"></span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-blue-100">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Akses Cepat</h2>
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => onNavigate('bills')}
            className="p-4 bg-blue-50 rounded-xl text-center active:scale-95 transition-all hover:bg-blue-100"
          >
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-2 shadow-sm">
              <span className="text-blue-600 text-xl">📋</span>
            </div>
            <span className="text-sm font-medium text-gray-800">Tagihan</span>
          </button>

          <button 
            onClick={() => onNavigate('notifications')}
            className="p-4 bg-blue-50 rounded-xl text-center active:scale-95 transition-all hover:bg-blue-100"
          >
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-2 shadow-sm">
              <span className="text-blue-600 text-xl">🔔</span>
            </div>
            <span className="text-sm font-medium text-gray-800">Notifikasi</span>
          </button>

          <button 
            onClick={() => onNavigate('profile')}
            className="p-4 bg-blue-50 rounded-xl text-center active:scale-95 transition-all hover:bg-blue-100"
          >
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-2 shadow-sm">
              <span className="text-blue-600 text-xl">👤</span>
            </div>
            <span className="text-sm font-medium text-gray-800">Profile</span>
          </button>

          <button 
            onClick={() => window.open('https://wa.me/6281234567890', '_blank')}
            className="p-4 bg-blue-50 rounded-xl text-center active:scale-95 transition-all hover:bg-blue-100"
          >
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-2 shadow-sm">
              <span className="text-blue-600 text-xl">💬</span>
            </div>
            <span className="text-sm font-medium text-gray-800">Bantuan</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
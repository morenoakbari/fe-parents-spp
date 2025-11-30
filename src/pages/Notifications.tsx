import React from 'react';
import type { Notification } from '../types/auth';

interface NotificationsProps {
  notifications: Notification[];
  notificationsLoading: boolean;
  onRetry: () => void;
}

const Notifications: React.FC<NotificationsProps> = ({ 
  notifications, 
  notificationsLoading, 
  onRetry 
}) => {
  // Function untuk format tanggal
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Function untuk mendapatkan warna berdasarkan type notifikasi
  const getNotificationColor = (type: string, isRead: boolean) => {
    if (isRead) {
      return 'bg-gray-50 border-gray-200';
    }

    switch (type) {
      case 'payment_success':
        return 'bg-green-50 border-green-200';
      case 'payment_reminder':
        return 'bg-yellow-50 border-yellow-200';
      case 'payment_overdue':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-blue-50 border-blue-200';
    }
  };

  // Function untuk mendapatkan icon berdasarkan type notifikasi
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'payment_success':
        return (
          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        );
      case 'payment_reminder':
        return (
          <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        );
      case 'payment_overdue':
        return (
          <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
        );
      default:
        return (
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        );
    }
  };

  // Function untuk format currency
  const formatCurrency = (amount: string) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(parseFloat(amount));
  };

  if (notificationsLoading) {
    return (
      <div className="p-4">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Notifikasi</h2>
        <div className="flex justify-center items-center py-8">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="ml-2 text-gray-600">Memuat notifikasi...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Notifikasi</h2>
      
      {notifications.length > 0 ? (
        <div className="space-y-3">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`border rounded-lg p-4 ${getNotificationColor(notification.type, notification.is_read)}`}
            >
              <div className="flex items-start space-x-3">
                {getNotificationIcon(notification.type)}
                
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className={`font-semibold ${notification.is_read ? 'text-gray-700' : 'text-gray-900'}`}>
                        {notification.title}
                      </h3>
                      <p className={`text-sm mt-1 ${notification.is_read ? 'text-gray-600' : 'text-gray-700'}`}>
                        {notification.message}
                      </p>
                    </div>
                    {!notification.is_read && (
                      <span className="inline-block w-2 h-2 bg-blue-500 rounded-full ml-2 mt-1"></span>
                    )}
                  </div>

                  {/* Bill Information */}
                  {notification.bill && (
                    <div className="mt-2 p-2 bg-white rounded border border-gray-200">
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-gray-500">Bulan:</span>
                          <p className="font-medium">{notification.bill.month_year}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Jatuh Tempo:</span>
                          <p className="font-medium">{formatDate(notification.bill.due_date)}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Jumlah:</span>
                          <p className="font-medium">{formatCurrency(notification.bill.amount)}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Status:</span>
                          <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                            notification.bill.status === 'paid' 
                              ? 'bg-green-100 text-green-800'
                              : notification.bill.status === 'unpaid'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {notification.bill.status === 'paid' ? 'Lunas' : 
                             notification.bill.status === 'unpaid' ? 'Belum Bayar' : 
                             'Sebagian'}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-gray-500">
                      {formatDate(notification.created_at)}
                    </span>
                    <span className="text-xs text-gray-500 capitalize">
                      {notification.type.replace('_', ' ')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM10.24 8.56a5.97 5.97 0 01-3.79 1.17 5.97 5.97 0 01-3.79-1.17M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Tidak ada notifikasi</h3>
          <p className="text-gray-500 mb-4">Semua notifikasi akan muncul di sini</p>
          <button 
            onClick={onRetry}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors"
          >
            Muat Ulang
          </button>
        </div>
      )}
    </div>
  );
};

export default Notifications;
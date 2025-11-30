import React, { useState } from 'react';
import { authService } from '../services/authService';
import type { LoginCredentials, LoginResponse } from '../types/auth';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Layout from '../components/layout/Layout';

interface LoginProps {
  onLoginSuccess: (token: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [formData, setFormData] = useState<LoginCredentials>({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result: LoginResponse = await authService.login(formData);
      
      if (result.success && result.content.token) {
        console.log('Login successful!', result);
        onLoginSuccess(result.content.token);
      } else {
        setError(result.message || 'Login failed. Please check your credentials.');
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Terjadi kesalahan saat login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          {/* Login Card */}
          <div className="bg-white rounded-3xl shadow-xl border border-blue-200 p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-white text-2xl">SPP</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">
                Login Parents
              </h1>
              <p className="text-gray-600">
                Masuk untuk melihat informasi SPP
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <Input
                  label="Email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Masukkan email Anda"
                  required
                />

                <Input
                  label="Password"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Masukkan password Anda"
                  required
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-red-100 rounded-lg flex items-center justify-center">
                      <span className="text-red-600 text-xs">!</span>
                    </div>
                    <p className="text-red-700 text-sm">{error}</p>
                  </div>
                </div>
              )}

              <Button 
                type="submit" 
                loading={loading}
                disabled={!formData.email || !formData.password}
                className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors"
              >
                {loading ? 'Memproses...' : 'Masuk'}
              </Button>
            </form>

            {/* Footer */}
            <div className="mt-6 pt-6 border-t border-gray-200">
            </div>
          </div>

          {/* Brand Footer */}
          <div className="text-center mt-6">
            <p className="text-gray-500 text-sm">
              Aplikasi Pembayaran SPP Sekolah
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Login;
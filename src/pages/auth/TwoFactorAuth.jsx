import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../../api/axios';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import toast from 'react-hot-toast';

function TwoFactorAuth() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post('/auth/verify-2fa', { email, code });
      console.log('=== 2FA DEBUG ===');
      console.log('Response:', response);
      console.log('Response.data:', response.data);
      console.log('User:', response.data?.user);
      console.log('================');
      
      if (!response.data || !response.data.user) {
        console.error('NO USER IN RESPONSE!');
        toast.error(response.data?.message || 'Login failed');
        return;
      }
      
      // Save user to localStorage
      localStorage.setItem('user', JSON.stringify(response.data.user));
      console.log('User saved:', response.data.user);
      console.log('User role:', response.data.user.role);
      
      toast.success('Login successful!');
      
      // Redirect based on role
      if (response.data.user.role === 'SELLER') {
        console.log('Redirecting to seller dashboard');
        navigate('/seller-dashboard');
      } else {
        console.log('Redirecting to client dashboard');
        navigate('/client-dashboard');
      }
    } catch (error) {
      console.error('2FA Error:', error.response?.data);
      if (error.response?.status === 401) {
        toast.error('Invalid or expired verification code');
      } else {
        toast.error(error.response?.data?.message || 'Verification failed');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a5f3f] to-[#0f3d28] flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Enter Verification Code</h1>
          <p className="text-gray-600 mt-2">
            We sent a 6-digit code to <strong>{email}</strong>
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <Input
            label="Verification Code"
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter 6-digit code"
            required
          />

          <Button type="submit" variant="primary">
            {loading ? 'Verifying...' : 'Verify'}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default TwoFactorAuth;
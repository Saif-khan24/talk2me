import { useState } from 'react';

import AuthService
from '../../features/auth/services/authService';

const useAuth = () => {

  const [loading,setLoading]
  = useState(false);

  const sendOtp = async (
    mobile: string,
  ) => {

    setLoading(true);

    await AuthService.sendOtp(
      mobile,
    );

    setLoading(false);

    return true;
  };

  const verifyOtp =
    async (
      otp: string,
    ) => {

      setLoading(true);

      const success =
        await AuthService.verifyOtp(
          otp,
        );

      setLoading(false);

      return success;
    };

  return {
    loading,
    sendOtp,
    verifyOtp,
  };
};

export default useAuth;
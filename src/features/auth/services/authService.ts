class AuthService {

  async sendOtp(
    mobile: string,
  ) {

    console.log(
      'Sending OTP to',
      mobile,
    );

    return true;
  }

  async verifyOtp(
    otp: string,
  ) {

    return otp === '1234';
  }
}

export default new AuthService();
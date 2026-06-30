import auth
from '@react-native-firebase/auth';

class FirebaseAuthService {

 async sendOtp(
  mobile:string
 ){

  return auth()
   .signInWithPhoneNumber(
     mobile,
   );
 }

 async verifyOtp(
  confirmation:any,
  code:string
 ){

  return confirmation
   .confirm(code);
 }
}

export default
new FirebaseAuthService();
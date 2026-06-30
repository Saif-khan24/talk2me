import React,
{
 useState,
} from 'react';

import {
 View,
 Text,
 Alert,
} from 'react-native';

import AppInput
from '../../../components/AppInput';

import AppButton
from '../../../components/AppButton';

import useAuth
from '../hooks/useAuth';

import styles
from '../styles/otp.styles';

interface Props {

 mobile:string;

 onLogin:()=>void;
}

const OtpScreen = ({
 mobile,
 onLogin,
}:Props) => {

 const [
   otp,
   setOtp,
 ]
 =
 useState('');

 const {
   verifyOtp,
 } =
 useAuth();

 const handleVerify =
 async () => {

   const success =
   await verifyOtp(
     otp,
   );

   if(success){

     onLogin();

   }else{

     Alert.alert(
       'Invalid OTP',
       'Use 1234'
     );
   }
 };

 return (

   <View
     style={
       styles.container
     }
   >

     <Text
       style={
         styles.title
       }
     >
       Verify OTP
     </Text>

     <Text
       style={
         styles.mobile
       }
     >
       {mobile}
     </Text>

     <AppInput
       value={otp}
       placeholder="Enter OTP"
       keyboardType="number-pad"
       onChangeText={
         setOtp
       }
     />

     <View
       style={
         styles.button
       }
     >
       <AppButton
         title="Verify"
         onPress={
           handleVerify
         }
       />
     </View>

   </View>
 );
};

export default OtpScreen;
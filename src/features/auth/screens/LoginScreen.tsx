import React,
{
 useState,
} from 'react';

import {
 View,
 Text,
} from 'react-native';
import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import AppInput
from '../../../components/AppInput';

import AppButton
from '../../../components/AppButton';

import useAuth
from '../hooks/useAuth';

import styles
from '../styles/login.styles';

interface Props {
  onOtpSent: (
    mobile: string,
  ) => void;
}

const LoginScreen = ({
 onOtpSent,
}: Props) => {

 const [
   mobile,
   setMobile,
 ]
 =
 useState('');

 const {
   sendOtp,
 } =
 useAuth();

 const handleSendOtp =
 async () => {

   if(
     mobile.length < 10
   ){
     return;
   }

   await sendOtp(
     mobile,
   );

   onOtpSent(
     mobile,
   );
 };

 return (
   <SafeAreaView
    style={styles.container}
        edges={['top']}
   >

     <Text
       style={
         styles.title
       }
     >
       Talk2Me
     </Text>

     <Text
       style={
         styles.subtitle
       }
     >
       Find who's free
       to talk
     </Text>

     <AppInput
       value={mobile}
       placeholder="Mobile Number"
       keyboardType="phone-pad"
       onChangeText={
         setMobile
       }
     />

     <View
       style={
         styles.button
       }
     >
       <AppButton
         title="Send OTP"
         onPress={
           handleSendOtp
         }
       />
     </View>

   </SafeAreaView>
 );
};

export default LoginScreen;
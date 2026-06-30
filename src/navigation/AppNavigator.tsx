// import React from 'react';

// import {
//  NavigationContainer,
// } from '@react-navigation/native';

// import TabNavigator
// from './TabNavigator';

// import LoginScreen
// from '../features/auth/screens/LoginScreen';

// interface Props {
//   isAuthenticated: boolean;
//   onLogin: () => void;
// }

// const AppNavigator = ({
//   isAuthenticated,
//   onLogin,
// }: Props) => {

//   if (!isAuthenticated) {
//     return (
//       <LoginScreen
//         onLogin={onLogin}
//       />
//     );
//   }

//   return (
//     <NavigationContainer>
//       <TabNavigator />
//     </NavigationContainer>
//   );
// };

// export default AppNavigator;

import React,
{
 useState,
} from 'react';

import {
 NavigationContainer,
}
from '@react-navigation/native';

import LoginScreen
from '../features/auth/screens/LoginScreen';

import OtpScreen
from '../features/auth/screens/OtpScreen';

import TabNavigator
from './TabNavigator';

interface Props {

 isAuthenticated:boolean;

 onLogin:()=>void;
}

const AppNavigator = ({
 isAuthenticated,
 onLogin,
}:Props) => {

 const [
   mobile,
   setMobile,
 ]
 =
 useState('');

 const [
   showOtp,
   setShowOtp,
 ]
 =
 useState(false);

 if(
   !isAuthenticated
 ){

   if(!showOtp){

     return (
       <LoginScreen
         onOtpSent={
           (
             mobile,
           ) => {

             setMobile(
               mobile,
             );

             setShowOtp(
               true,
             );
           }
         }
       />
     );
   }

   return (
     <OtpScreen
       mobile={mobile}
       onLogin={onLogin}
     />
   );
 }

 return (
   <NavigationContainer>
     <TabNavigator />
   </NavigationContainer>
 );
};

export default AppNavigator;
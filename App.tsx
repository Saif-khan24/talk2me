import React,
{
 useState,
} from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AppProvider from './src/app/providers/AppProvider';

import AppNavigator from './src/navigation/AppNavigator';

const App = () => {

 const [
   isAuthenticated,
   setIsAuthenticated,
 ]
 =
 useState(false); // default false

 return (
  <SafeAreaProvider>
  <AppProvider>
    {/* <AppNavigator /> */}
    <AppNavigator
     isAuthenticated={
       isAuthenticated
     }
     onLogin={() =>
       setIsAuthenticated(true)
     }
   />
  </AppProvider>
  </SafeAreaProvider>
 );
};

export default App;
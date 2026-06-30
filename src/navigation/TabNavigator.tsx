import React from 'react';

import { createBottomTabNavigator }
from '@react-navigation/bottom-tabs';

import Ionicons
from 'react-native-vector-icons/Ionicons';

import HomeScreen
from '../features/home/screens/HomeScreen';

import ProfileScreen
from '../features/profile/screens/ProfileScreen';

import Routes
from '../common/constants/Routes';

const Tab =
createBottomTabNavigator();

const TabNavigator = () => {

  return (
    <Tab.Navigator
      screenOptions={({
        route,
      }) => ({
        headerShown: false,

        tabBarActiveTintColor:
          '#4CAF50',

        tabBarInactiveTintColor:
          '#888',

        tabBarIcon: ({
          color,
          size,
        }) => {

          let iconName = '';

          if (
            route.name ===
            Routes.HOME
          ) {
            iconName = 'people';
          }

          if (
            route.name ===
            Routes.PROFILE
          ) {
            iconName = 'person-circle';
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name={Routes.HOME}
        component={HomeScreen}
      />

      <Tab.Screen
        name={Routes.PROFILE}
        component={ProfileScreen}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
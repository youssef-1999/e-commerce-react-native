import React, { useEffect, useState } from 'react';
import { NavigationContainer, createNavigationContainerRef } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import LoginScreen from '../../features/auth/screens/LoginScreen';
import Tabs from './Tabs';
import AsyncStorage from "@react-native-async-storage/async-storage";

import RegisterScreen from '../../features/auth/screens/RegisterScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

// Lets code outside components (e.g. the API client) navigate.
export const navigationRef = createNavigationContainerRef<RootStackParamList>();

export default function RootNavigation() {
   const [initialRoute, setInitialRoute] = useState<'Login' | 'MainTabs' | null>(null);

  useEffect(() => {
    AsyncStorage.getItem('token').then((t) => setInitialRoute(t ? 'MainTabs' : 'Login'));
  }, []);
    if (!initialRoute) return null; // or a splash/loading screen

  return (
    // NavigationContainer must wrap ALL navigators, and only once in the app.
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator
        initialRouteName={initialRoute}
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="MainTabs" component={Tabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

import 'react-native-gesture-handler';
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Dashboard from './screens/Dashboard';
import Orders from './screens/Orders';
import Stock from './screens/Stock';
import Vendors from './screens/Vendors';
import Reviews from './screens/Reviews';
import Analytics from './screens/Analytics';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Dashboard" component={Dashboard} />
        <Tab.Screen name="Orders" component={Orders} />
        <Tab.Screen name="Stock" component={Stock} />
        <Tab.Screen name="Vendors" component={Vendors} />
        <Tab.Screen name="Reviews" component={Reviews} />
        <Tab.Screen name="Analytics" component={Analytics} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

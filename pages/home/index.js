import * as React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

import Home from '../home/components/home'
import Devices from '../home/components/devices'
import Warnnings from '../home/components/warnnings'
import Settings from '../home/components/settings'
import { pTx } from '../../size';

const Tab = createBottomTabNavigator();

function MyTabs() {

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        tabBarStyle: { height: pTx(50) },
      }}
    >
      <Tab.Screen
        name="home"
        options={{
          tabBarLabel: '首页',
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Icon name="home" size={size} color={color} />
          ),
        }}
        component={Home}
      />

      <Tab.Screen
        name="devices"
        options={{
          tabBarLabel: '设备',
          headerShown: false,
          title: '设备',
          tabBarIcon: ({ color, size }) => (
            <Icon name="file-tray-stacked-outline" size={size} color={color} />
          ),
        }}
        component={Devices}
      />

      <Tab.Screen
        name="warnnings"
        options={{
          tabBarLabel: '告警',
          title: '告警',
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Icon name="notifications-outline" size={size} color={color} />
          ),
        }}
        component={Warnnings}
      />

      <Tab.Screen
        name="settings"
        options={{
          tabBarLabel: '设置',
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Icon name="settings-outline" size={size} color={color} />
          ),
        }}
        component={Settings}
      />

    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <MyTabs />
  );
}

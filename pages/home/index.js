import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/Ionicons';
import Home from '../home/components/home'
import Devices from '../home/components/devices'
import Zichan from '../home/components/zichan'
import Warnnings from '../home/components/warnnings'
import Settings from '../home/components/settings'

const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();

const DrawLefts = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#f4511e',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          // fontWeight: 'bold',
        },
        headerTitleAlign: 'center',
      }}
    >

      <Drawer.Screen
        name="首页"
        component={Home}
      />

      <Drawer.Screen
        name="个人中心"
        component={Settings}
        options={{
          // headerShown: false
          headerLeft: () => <></>
        }}
      />

    </Drawer.Navigator>
  )
}

function MyTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
    >
      <Tab.Screen
        name="home"
        component={DrawLefts}
        options={{
          title: '首页',
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Icon name="home" size={size} color={color} />
          ),
          headerStyle: {
            backgroundColor: '#f4511e',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            // fontWeight: 'bold',
          },
          headerTitleAlign: 'center',
        }}
      />

      <Tab.Screen
        name="zichan"
        options={{
          tabBarLabel: '资产',
          headerShown: false,
          title: '资产',
          tabBarIcon: ({ color, size }) => (
            <Icon
              name="layers"
              size={size}
              color={color}
            />
          ),
        }}
        component={Zichan}
      />
      <Tab.Screen
        name="devices"
        options={{
          tabBarLabel: '监测',
          headerShown: false,
          title: '监测',
          tabBarIcon: ({ color, size }) => (
            <Icon
              name="help-buoy"
              size={size}
              color={color}
            />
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
            <Icon
              name="notifications"
              size={size}
              color={color}
            />
          ),
        }}
        component={Warnnings}
      />
    </Tab.Navigator>
  );
}

export default function App(props) {
  return (
    <MyTabs {...props} />
  );
}

import * as React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import { View, StyleSheet, ScrollView, Image } from 'react-native';
import Home from '../home/components/home'
import Devices from '../home/components/devices'
import Zichan from '../home/components/zichan'
import Warnnings from '../home/components/warnnings'
import { pTx } from '../../size';

const Tab = createBottomTabNavigator();



function MyTabs({ navigation }) {

  return (
    <Tab.Navigator
      initialRouteName="Home"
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
      <Tab.Screen
        name="home"
        options={{
          tabBarLabel: '首页',
          title: '首页',
          tabBarIcon: ({ color, size }) => (
            <Icon name="home" size={size} color={color} />
          ),
          headerRight: () => (
            <View style={{ marginRight: 10 }}>
              <Icon
                name="person-outline"
                size={18}
                color='white'
                onPress={() => navigation.navigate('settings')}
              />
            </View>

          )
        }}

        component={Home}
      />

      <Tab.Screen
        name="zichan"
        options={{
          tabBarLabel: '资产',
          headerShown: false,
          title: '资产',
          tabBarIcon: ({ color, size }) => (
            <Icon name="layers" size={size} color={color} />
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
            <Icon name="help-buoy" size={size} color={color} />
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
            <Icon name="notifications" size={size} color={color} />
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

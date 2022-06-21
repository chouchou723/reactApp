import React, { useEffect, useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-community/async-storage';
import { useFocusEffect, CommonActions } from '@react-navigation/native';


import {
  Animated,
  Easing
} from 'react-native';

import Home from '@/home/components/home'
import Devices from '@/home/components/devices'
import Zichan from '@/home/components/zichan'
import Warnnings from '@/home/components/warnnings'
import AnimatedBottomTab from '@/components/Animated/AnimatedBottomTab';

const Tab = createBottomTabNavigator();

function MyTabs({ navigation }) {
  console.log('homeeeeeeeeeeee0')
  let compositeAnim = new Animated.Value(0);
  const [userInfo, setUserInfo] = useState('')
  const { userName = '' } = userInfo



  useEffect(() => {
    const getUserInfo = async () => {
      const res = await AsyncStorage.getItem('userInfo')
      res && setUserInfo(JSON.parse(res))
    }
    getUserInfo()
  }, [])

  return (
    <Tab.Navigator
      initialRouteName="home"
    //   backBehavior={false}
    //   screenOptions={{
    //     headerStyle: {
    //       backgroundColor: colors.headerBg,
    //       borderBottomWidth: 0,
    //       elevation: 0
    //     },
    //     headerTintColor: '#fff',
    //     headerTitleStyle: {
    //       backgroundColor: 'transparent'
    //     },
    //   }}
    >
      <Tab.Screen
        name="home"
        options={{
          tabBarLabel: '首页',
          title: '',
          tabBarIcon: ({ color, size, focused }) => {
            return <AnimatedBottomTab index={1} />
          },

        }}

        component={Home}
      />

      <Tab.Screen
        name="zichan"
        options={{
          tabBarLabel: '资产',
          headerShown: true,
          title: '资产',
          tabBarIcon: ({ color, size, focused }) => {
            return <AnimatedBottomTab index={2} />
          },
        }}
        component={Zichan}
      />

      <Tab.Screen
        name="devices"
        options={{
          tabBarLabel: '监测',
          headerShown: true,
          title: '监测',
          tabBarIcon: ({ color, size, focused }) => {
            return <AnimatedBottomTab index={3} />
          },
        }}
        component={Devices}
      />

      <Tab.Screen
        name="warnnings"
        options={{
          tabBarLabel: '告警',
          title: '告警',
          headerShown: true,
          tabBarIcon: ({ color, size, focused }) => {
            return <AnimatedBottomTab index={4} />
          },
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

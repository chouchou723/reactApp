import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

import {
  Animated,
  Easing
} from 'react-native';
import Lottie from 'lottie-react-native';
import Home from '@/home/components/home'
import Devices from '@/home/components/devices'
import Energy from '@/home/components/energy'
import Zichan from '@/home/components/zichan'
import Warnnings from '@/home/components/warnnings'
import HomeIcon from '@/home/components/lottieHomeIcon/homeIcon'
import MonitorIcon from '@/home/components/lottieHomeIcon/monitorIcon'
import EnergyIcon from '@/home/components/lottieHomeIcon/energyIcon'
import AlarmIcon from '@/home/components/lottieHomeIcon/alarmIcon'
import AssetIcon from '@/home/components/lottieHomeIcon/assetIcon'
import { getFontDp, getHeightDp } from '@size';
import { colors } from '@/config';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDynamicValue } from 'react-native-dynamic';

const Tab = createBottomTabNavigator();

function MyTabs({ navigation }) {
  const { top, bottom } = useSafeAreaInsets();
  const tit = useDynamicValue(colors.grey3, colors.greyOutline)

  let compositeAnim = new Animated.Value(0);

  //   const runDong = () => {
  //     Animated.sequence([
  //       Animated.timing(compositeAnim, {
  //         toValue: -10,
  //         easing: Easing.linear,
  //         useNativeDriver: true
  //       }),

  //       Animated.timing(compositeAnim, {
  //         toValue: 0,
  //         easing: Easing.elastic(2),
  //         useNativeDriver: true
  //       }),
  //     ]).start();
  //   }

  //   const animatedStyles = [{ translateY: compositeAnim }]
  //   const animationRef = React.useRef(null)
  //   const animationProgress =React.useRef(new Animated.Value(1))
  //   const testAni = () => {
  //     Animated.timing(animationProgress.current, {
  //       toValue: 100,
  //       duration: 1000,
  //       easing: Easing.linear,
  //       useNativeDriver: false
  //     }).start();
  //   }


  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: { height: getHeightDp(100) + 0.7 * bottom, paddingTop: getHeightDp(10) },
        tabBarActiveTintColor: colors.feishu1,
        tabBarInactiveTintColor: tit,
      }}
      initialRouteName="home"

    >
      <Tab.Screen
        name="home"
        options={{
          tabBarLabel: '首页',
          tabBarLabelStyle: {
            fontSize: getFontDp(26),
            marginBottom: getHeightDp(10),
            marginTop: -getHeightDp(5),
          },
          //   headerShown: true,

          title: '首页',
          tabBarIcon: ({ color, size, focused }) => {

            //   focused && runDong()
            return focused ? <HomeIcon focused={focused} /> : <Lottie
              source={require('./components/lottieHomeIcon/icon/home11.json')}
              progress={1}
            />
          },

        }}

        component={Home}
      />

      <Tab.Screen
        name="zichan"
        options={{
          tabBarLabel: '设备',
          tabBarLabelStyle: {
            fontSize: getFontDp(26),
            marginBottom: getHeightDp(10),
            marginTop: -getHeightDp(5)


          },
          //   headerShown: true,
          title: '设备',

          tabBarIcon: ({ color, size, focused }) => {
            // focused?testAni():'';
            //   focused && runDong()
            return focused ? <AssetIcon focused={focused} /> : <Lottie
              source={require('./components/lottieHomeIcon/icon/asset11.json')}
              progress={1}
            />


          },
        }}
        component={Zichan}
      />

      <Tab.Screen
        name="devices"
        options={{
          tabBarLabel: '监测',
          tabBarLabelStyle: {
            fontSize: getFontDp(26),
            marginBottom: getHeightDp(10),
            marginTop: -getHeightDp(5)


          },
          //   headerShown: true,
          title: '监测',
          tabBarIconStyle: {
            height: 200
          },
          tabBarIcon: ({ color, size, focused }) => {

            //   focused && runDong()
            return focused ? <MonitorIcon focused={focused} /> : <Lottie
              source={require('./components/lottieHomeIcon/icon/monitor11.json')}
              progress={1}
            />
          },
        }}
        component={Devices}
      />
      <Tab.Screen
        name="enegry"
        options={{
          tabBarLabel: '能耗',
          tabBarLabelStyle: {
            fontSize: getFontDp(26),
            marginBottom: getHeightDp(10),
            marginTop: -getHeightDp(5)
          },
          //   headerShown: true,
          title: '能耗',
          tabBarIconStyle: {
            height: 200
          },
          tabBarIcon: ({ color, size, focused }) => {

            //   focused && runDong()
            return focused ? <EnergyIcon focused={focused} /> : <Lottie
              source={require('./components/lottieHomeIcon/icon/energy11.json')}
              progress={1}
            />
          },
        }}
        component={Energy}
      />
      <Tab.Screen
        name="warnnings"
        options={{
          tabBarLabel: '告警',
          tabBarLabelStyle: {
            fontSize: getFontDp(26),
            marginBottom: getHeightDp(10),
            marginTop: -getHeightDp(5)


          },
          title: '告警',
          //   headerShown: true,
          tabBarIcon: ({ color, size, focused }) => {

            //   focused && runDong()
            return focused ? <AlarmIcon focused={focused} /> : <Lottie
              source={require('./components/lottieHomeIcon/icon/alarm11.json')}
              progress={1}
            />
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

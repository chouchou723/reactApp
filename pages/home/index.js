import React, { useEffect, useState, useContext, useRef } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-community/async-storage';
import Modal from "react-native-modal";
import {
  View,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  Animated,
  Easing
} from 'react-native';
import {
  Text,
  Badge,
  Button,
  ListItem,
  Avatar,
  Image,

} from 'react-native-elements'
import { Link } from '@react-navigation/native';
import Home from '../home/components/home'
import Devices from '../home/components/devices'
import Zichan from '../home/components/zichan'
import Warnnings from '../home/components/warnnings'
import { pTx } from '../../size';
import { getFetch } from '../../utils'
import img1 from '../home/components/home/imgs/1.png'
import scan from '../images/scan.png'
import colors from '../config/colors';
import { GlobalContext } from '../../globalContext'

const { width, height } = Dimensions.get("window"); //第一种写法


const Tab = createBottomTabNavigator();

function MyTabs({ navigation }) {

  const routeName = navigation
  console.log('routeName', routeName)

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


  const runDong = () => {
    Animated.sequence([
      Animated.timing(compositeAnim, {
        toValue: -20,
        easing: Easing.linear,
        useNativeDriver: true
      }),

      Animated.timing(compositeAnim, {
        toValue: 0,
        easing: Easing.elastic(2),
        useNativeDriver: true
      }),
    ]).start();
  }


  const animatedStyles = [
    {
      translateY: compositeAnim
    }
  ];
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        // headerTransparent: true,
        headerStyle: {
          backgroundColor: colors.headerBg,
          borderBottomWidth: 0,
          elevation: 0
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          backgroundColor: 'transparent'
        },
        // headerTitleAlign: 'center',
      }}
    >
      <Tab.Screen
        name="home"
        options={{
          tabBarLabel: '首页',
          title: '',
          tabBarIcon: ({ color, size, focused }) => {
            focused && runDong()
            return <>{
              focused ?
                <Animated.View style={animatedStyles} >
                  <Icon name="home-sharp" size={size} color={color} />
                </Animated.View> :
                <Icon name="home-sharp" size={size} color={color} />
            }</>
          },
          headerRight: () => (
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-around',
              width: '50%'
            }}>
              <TouchableOpacity
                onPress={() => navigation.navigate('ScanQRCode', { fromPath: 'home', fromTo: 'zichan_details' })}
              >
                <Image
                  style={{ width: 30, height: 30 }}
                  source={scan}
                />
              </TouchableOpacity>


              {/* <Icon
                name="person-outline"
                size={25}
                color='black'
                onPress={() => navigation.navigate('settings')}
              /> */}
            </View>

          ),
          headerLeft: () => (
            <View style={{
              flexDirection: 'row',
              alignItems: "center",
              justifyContent: 'space-around',
              width: '50%',
              marginLeft: 10
            }}>
              <Avatar
                titleStyle={{ fontSize: 12 }}
                onPress={() => navigation.openDrawer()}
                rounded
                title={userName}
                containerStyle={{ backgroundColor: colors.feishu12 }}
              />
              <Text h4>首页</Text>
            </View>
          )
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
            focused && runDong()
            return <>{
              focused ?
                <Animated.View style={animatedStyles} >
                  <Icon name="layers-sharp" size={size} color={color} />
                </Animated.View> :
                <Icon name="layers-sharp" size={size} color={color} />
            }</>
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
            focused && runDong()
            return <>{
              focused ?
                <Animated.View style={animatedStyles} >
                  <Icon name="help-buoy-sharp" size={size} color={color} />
                </Animated.View> :
                <Icon name="help-buoy-sharp" size={size} color={color} />
            }</>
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
            focused && runDong()
            return <>{
              focused ?
                <Animated.View style={animatedStyles} >
                  <Icon name="notifications-sharp" size={size} color={color} />
                </Animated.View> :
                <Icon name="notifications-sharp" size={size} color={color} />
            }</>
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

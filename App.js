import * as React from 'react';
import { View, Text, Button, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from './pages/views/login'
import Home from './pages/home'
import deviceDetails from './pages/home/components/devices/deviceDetails'
import warnDetails from './pages/home/components/warnnings/detail'
import ScanQRCode from './pages/components/ScanQRCode'
import Settings from './pages/home/components/settings'
import zichanDetails from './pages/home/components/zichan/deviceDetails'
import ZhiChanAdd from './pages/home/components/zichan/add'
import ZcGj from './pages/pages/zcgj'
import SplashScreen from 'react-native-splash-screen'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const Stack = createNativeStackNavigator();



function App() {

  React.useEffect(() => {
    SplashScreen.hide()
  }, [])

  return (
    <SafeAreaProvider>
      {/* 沉浸式 */}
      <StatusBar barStyle='light-content' backgroundColor='rgba(0,0,0,0)' translucent={true}></StatusBar>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: '#f4511e',
            },
            headerTintColor: '#fff',
            headerTitleAlign: 'center',
          }}
        >
          <Stack.Screen
            name="Home"
            component={Home}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name="Login"
            options={{ headerShown: false }}
            component={Login}
          />


          <Stack.Screen
            name="ScanQRCode"
            options={{ headerShown: false }}
            component={ScanQRCode}
          />

          <Stack.Screen
            name="deviceDetails"
            component={deviceDetails}
            options={{
              title: '监控详情',
            }}
          />

          <Stack.Screen
            name="warnDetails"
            component={warnDetails}
            options={{
              title: '告警详情',
              headerLeft: () => {

              }
            }}
          // options={{ headerShown: false }}
          />

          <Stack.Screen
            name="zichan_details"
            component={zichanDetails}
            options={{
              title: '资产详情',
            }}
          />

          <Stack.Screen
            name="zichan_add"
            component={ZhiChanAdd}
            options={{ headerShown: true, title: '资产新增' }}
          />


          <Stack.Screen
            name="settings"
            component={Settings}
            options={{
              title: '个人信息',
              // gestureDirection: 'horizontal'
            }}
          />

          {/* <Stack.Screen
            name="zcgj"
            component={ZcGj}
            options={{
              title: '资产信息',
              // headerShown: false,
              // gestureDirection: 'horizontal'
            }}
          /> */}

        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
import React, { useEffect, useContext, createContext } from 'react';
import { StatusBar, View, useColorScheme, Appearance } from 'react-native';
import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
} from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import SplashScreen from 'react-native-splash-screen'
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import Login from '@/views/login'
import Home from '@/home'
import deviceDetails from '@/home/components/devices/deviceDetails'
import warnDetails from '@/home/components/warnnings/detail'
import aboutApp from '@/home/components/aboutApp'
import { ScanQRCode } from '@components'
// import Settings from '@/home/components/settings'
import Search from '@/home/components/search';
import zichanDetails from '@/home/components/zichan/deviceDetails'
import ZhiChanAdd from '@/home/components/zichan/add'
import EditPwd from '@/home/components/editPwd'
import { navigationRef } from './RootNavigation';
// import { GlobalContext, GlobalProvider } from './globalContext'
import { AlertModal, ConfirmModal, CustomDrawerContent, MyLoading } from '@components/Modal'
import AsyncStorage from '@react-native-community/async-storage';
import { ColorSchemeProvider, DynamicValue, useDynamicValue,useDarkMode } from 'react-native-dynamic'

// import { defaultTheme } from '@rneui/base';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

// setCustomText();
const RootRouteScreenLogin = () => {
  const [token, setToken] = React.useState('');
  const isDarkMode = useDarkMode()
  const {bottom} = useSafeAreaInsets();
  global.deviceBottom = bottom;
  // console.log( global.token'roooooooooooooooot')
  React.useEffect(() => {
    const getUserInfo = async () => {
      const res = await AsyncStorage.getItem('token')
      res && setToken(res)
    }
    getUserInfo();
    SplashScreen.hide()
  }, [])

  return (
    <SafeAreaProvider initialMetrics={null}>

      {/* 沉浸式 */}
      <StatusBar
        barStyle={isDarkMode?'light-content':'dark-content'}
        backgroundColor={isDarkMode?'rgba(255,255,255,0)':'rgba(0, 0, 0, 0)'}
        translucent={true}
      >
      </StatusBar>

      <Stack.Navigator>

        <Stack.Screen
          name="Login"
          options={{ headerShown: false }}
          component={Login}
        />
 <Stack.Screen
          name="Home"
          //   component={Home}
          component={ Home}

          options={{ headerShown: false }}
        />
      </Stack.Navigator>

    </SafeAreaProvider>
  );
}
const RootRouteScreen = () => {
  const [token, setToken] = React.useState('');
  const isDarkMode = useDarkMode()
  const {bottom} = useSafeAreaInsets();
  global.deviceBottom = bottom;
  // console.log( global.token'roooooooooooooooot')
  React.useEffect(() => {
    const getUserInfo = async () => {
      const res = await AsyncStorage.getItem('token')
      res && setToken(res)
    }
    getUserInfo();
    SplashScreen.hide()
  }, [])

  return (
    <SafeAreaProvider initialMetrics={null}>

      {/* 沉浸式 */}
      <StatusBar
        barStyle={isDarkMode?'light-content':'dark-content'}
        backgroundColor={isDarkMode?'rgba(255,255,255,0)':'rgba(0, 0, 0, 0)'}
        translucent={true}
      >
      </StatusBar>

      <Stack.Navigator
        initialRouteName={'Home'}
      // screenOptions={{
      //   headerStyle: {
      //     backgroundColor: colors.headerBg,
      //     borderBottomWidth: 0,
      //     elevation: 0
      //   },
      //   headerTintColor: 'black',
      //   headerTitleAlign: 'center',
      // }}
      >

        <Stack.Screen
          name="Login"
          options={{ headerShown: false }}
          component={Login}
        />

        <Stack.Screen
          name="Home"
          //   component={Home}
          component={ Home}

          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="ScanQRCode"
          options={{ headerShown: false }}
          //   component={ScanQRCode}
          component={ ScanQRCode}

        />

        <Stack.Screen
          name="deviceDetails"
          //   component={deviceDetails}
          component={deviceDetails}

          options={{
            title: '监控详情'
          }}
        />

        <Stack.Screen
          name="warnDetails"
          //   component={warnDetails}
          component={ warnDetails}

          options={{
            title: '告警详情',

          }}
        // options={{ headerShown: false }}
        />
        <Stack.Screen
          name="search"
          //   component={Search}
          component={ Search}

          options={{
            title: '搜索',
            headerShown: false
          }}
        />

        <Stack.Screen
          name="zichan_details"
          //   component={zichanDetails}
          component={ zichanDetails}

          options={{
            title: '资产详情',
            // headerShown: false
          }}
        />

        <Stack.Screen
          name="zichan_add"
          //   component={ZhiChanAdd}
          component={ ZhiChanAdd}

          options={{ headerShown: true, title: '资产新增' }}
        />
        <Stack.Screen
          name="EditPwd"
          //   component={ZhiChanAdd}
          component={EditPwd}

          options={{ headerShown: true, title: '修改密码' }}
        />
        <Stack.Screen
          name="aboutApp"
          //   component={ZhiChanAdd}
          component={ aboutApp}

          options={{ headerShown: true, title: '关于程序' }}
        />

        {/* <Stack.Screen
          name="settings"
          component={Settings}
          component={React.useMemo(()=>Settings)}

          options={{
            title: '个人信息',
            // gestureDirection: 'horizontal'
          }}
        /> */}
      </Stack.Navigator>

    </SafeAreaProvider>
  );
}




const App = () => {
  const [token, setToken] = React.useState('');
  // console.log( global.token'roooooooooooooooot')
  React.useEffect(() => {
    const getUserInfo = async () => {
      const res = await AsyncStorage.getItem('token')
      res && setToken(res)
    }
    getUserInfo();
  }, [])
  return (
    // <GlobalProvider>
    <View
      style={{
        flex: 1,
      }}
    >
      <NavigationContainer ref={navigationRef} theme={useDynamicValue(DefaultTheme, DarkTheme)} >
        <Drawer.Navigator
          screenOptions={{ swipeEnabled: false }}
          drawerType='slide'
          drawerContent={
            (props) =>
              <CustomDrawerContent {...props} />
          }
        >
          {token?(  <Drawer.Screen name='root'
            options={{ headerShown: false }}
            component={RootRouteScreen} />):(
          <Drawer.Screen name='login'
          options={{ headerShown: false }}
          component={RootRouteScreenLogin} />
        )}
        </Drawer.Navigator>
      </NavigationContainer>
      {<MyLoading
        ref={(ref) => {
          global.mLoadingComponentRef = ref;
        }}
      />}
      {<AlertModal
        ref={(ref) => {
          global.mAlertModalComponentRef = ref;
        }}
      />}
      {
        <ConfirmModal
          ref={(ref) => {
            global.confirmModalComponentRef = ref;
          }}>
        </ConfirmModal>
      }

    </View>
    // </GlobalProvider> 
  );
}
export default App;
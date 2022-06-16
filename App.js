import * as React from 'react';
import { StatusBar, View } from 'react-native';
import { Text } from 'react-native-elements'
import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Login from './pages/views/login'
import Home from './pages/home'
import deviceDetails from './pages/home/components/devices/deviceDetails'
import warnDetails from './pages/home/components/warnnings/detail'
import ScanQRCode from './pages/components/ScanQRCode'
import Settings from './pages/home/components/settings'
import Search from './pages/home/components/search'
import zichanDetails from './pages/home/components/zichan/deviceDetails'
import ZhiChanAdd from './pages/home/components/zichan/add'
import SplashScreen from 'react-native-splash-screen'
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { navigationRef } from './RootNavigation';
import CustomDrawerContent from './pages/components/CustomDrawerContent'
import { GlobalProvider } from './globalContext'
import MyLoading from './pages/components/MyLoading';
import colors from './pages/config/colors';
import {setCustomText} from './utils'
const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

setCustomText();

const RootRouteScreen = () => {

  React.useEffect(() => {
    SplashScreen.hide()
  }, [])

  return (
    <SafeAreaProvider initialMetrics={null}>
      {/* 沉浸式 */}
      <StatusBar
        barStyle='dark-content'
        backgroundColor="rgba(0, 0, 0, 0)"
        translucent={true}
      >
      </StatusBar>

      <Stack.Navigator
        initialRouteName="Login"
<<<<<<< HEAD
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.headerBg,
            borderBottomWidth: 0,
            elevation: 0,
          },
          headerTintColor: 'black',
          headerTitleAlign: 'center',
        }}
=======
        // screenOptions={{
        //   headerStyle: {
        //     backgroundColor: colors.headerBg,
        //     borderBottomWidth: 0,
        //     elevation: 0
        //   },
        //   headerTintColor: 'black',
        //   headerTitleAlign: 'center',
        // }}
>>>>>>> 30463e57889637e5a482f1dc6d0920617dd8fdfc
      >

        <Stack.Screen
          name="Login"
          options={{ headerShown: false }}
          component={Login}
        />

        <Stack.Screen
          name="Home"
          component={Home}
          options={{ headerShown: false }}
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
            title: '监控详情'
          }}
        />

        <Stack.Screen
          name="warnDetails"
          component={warnDetails}
          options={{
            title: '告警详情',

          }}
        // options={{ headerShown: false }}
        />
        <Stack.Screen
          name="search"
          component={Search}
          options={{
            title: '搜索',
            headerShown: false
          }}
        />

        <Stack.Screen
          name="zichan_details"
          component={zichanDetails}
          options={{
            title: '资产详情',
            // headerShown: false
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
      </Stack.Navigator>

    </SafeAreaProvider>
  );
}
const App = () => {
  return (
    <GlobalProvider>
      <View
        style={{
          flex: 1,
        }}
      >
        <NavigationContainer ref={navigationRef}>
          <Drawer.Navigator
            drawerType='slide'
            drawerContent={(props) => <CustomDrawerContent {...props} />}
          >
            <Drawer.Screen name='root'
              options={{ headerShown: false }}
              component={RootRouteScreen} />
            {/* <Drawer.Screen name='Setting' component={<></>} /> */}
          </Drawer.Navigator>
        </NavigationContainer>
        {<MyLoading
          ref={(ref) => {
            global.mLoadingComponentRef = ref;
          }}
        />}
      </View>
    </GlobalProvider>
  );
}
export default App;
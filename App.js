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
import { SafeAreaProvider } from 'react-native-safe-area-context';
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
import { GlobalContext, GlobalProvider } from './globalContext'
import { colors } from '@config';
import { setCustomText } from '@utils'
import { AlertModal, ConfirmModal, CustomDrawerContent, MyLoading } from '@components/Modal'
import { ThemeProvider, createTheme } from '@rneui/themed';
import AsyncStorage from '@react-native-community/async-storage';
import { ColorSchemeProvider, DynamicValue, useDynamicValue } from 'react-native-dynamic'
import { globalThemes } from '@/config/theme';


// import { defaultTheme } from '@rneui/base';



const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

// setCustomText();

const RootRouteScreen = () => {
  const [token, setToken] = React.useState('')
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
        barStyle='dark-content'
        backgroundColor="rgba(0, 0, 0, 0)"
        translucent={true}
      >
      </StatusBar>

      <Stack.Navigator
        initialRouteName={token ? 'Home' : "Login"}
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
          component={React.useMemo(() => Login)}
        />

        <Stack.Screen
          name="Home"
          //   component={Home}
          component={React.useMemo(() => Home)}

          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="ScanQRCode"
          options={{ headerShown: false }}
          //   component={ScanQRCode}
          component={React.useMemo(() => ScanQRCode)}

        />

        <Stack.Screen
          name="deviceDetails"
          //   component={deviceDetails}
          component={React.useMemo(() => deviceDetails)}

          options={{
            title: '监控详情'
          }}
        />

        <Stack.Screen
          name="warnDetails"
          //   component={warnDetails}
          component={React.useMemo(() => warnDetails)}

          options={{
            title: '告警详情',

          }}
        // options={{ headerShown: false }}
        />
        <Stack.Screen
          name="search"
          //   component={Search}
          component={React.useMemo(() => Search)}

          options={{
            title: '搜索',
            headerShown: false
          }}
        />

        <Stack.Screen
          name="zichan_details"
          //   component={zichanDetails}
          component={React.useMemo(() => zichanDetails)}

          options={{
            title: '资产详情',
            // headerShown: false
          }}
        />

        <Stack.Screen
          name="zichan_add"
          //   component={ZhiChanAdd}
          component={React.useMemo(() => ZhiChanAdd)}

          options={{ headerShown: true, title: '资产新增' }}
        />
        <Stack.Screen
          name="EditPwd"
          //   component={ZhiChanAdd}
          component={React.useMemo(() => EditPwd)}

          options={{ headerShown: true, title: '修改密码' }}
        />
        <Stack.Screen
          name="aboutApp"
          //   component={ZhiChanAdd}
          component={React.useMemo(() => aboutApp)}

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


const ColorsView = (props) => {

  const [globalInfo, setGlobalInfo] = useContext(GlobalContext);

  useEffect(() => {
    const handleSetColor = ({ colorScheme }) => {
      setGlobalInfo({ ...globalInfo, colors: globalThemes[colorScheme || 'light'] })
    }
    const appe = Appearance.addChangeListener(
      handleSetColor
    );
    return () => {
      appe.remove();
    };
  }, []);

  return (
    <View
      style={{
        flex: 1,
      }}
    >
      {props.children}
    </View>
  );
}

const App = () => {

  return (
    <GlobalProvider>
      {/* <ThemeProvider theme={theme}> */}
      <ColorsView>
        <NavigationContainer ref={navigationRef} theme={useDynamicValue(DefaultTheme, DarkTheme)} >
          <Drawer.Navigator
            screenOptions={{ swipeEnabled: false }}
            drawerType='slide'
            drawerContent={
              (props) =>
                <CustomDrawerContent {...props} />
            }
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
<<<<<<< HEAD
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
          {<AlertModal
=======
        />}
        {<AlertModal
          ref={(ref) => {
            global.mAlertModalComponentRef = ref;
          }}
        />}
        {
          <ConfirmModal
>>>>>>> 68db65a219229263b43ab2b62dd71814c06b1268
            ref={(ref) => {
              global.confirmModalComponentRef = ref;
            }}>
          </ConfirmModal>
        }

      </ColorsView>
      {/* </ThemeProvider> */}
    </GlobalProvider>
  );
}
export default App;
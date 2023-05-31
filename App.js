import React, { useEffect, useContext, createContext } from 'react';
import { StatusBar, View, useColorScheme, Appearance, Platform, TouchableOpacity } from 'react-native';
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
import energyDetails from '@/home/components/energy/detail.js'
import warnDetails from '@/home/components/warnnings/detail'
import aboutApp from '@/home/components/aboutApp'
import { ScanQRCode } from '@components'
// import Settings from '@/home/components/settings'
import Search from '@/home/components/search';
import zichanDetails from '@/home/components/zichan/deviceDetails'
import ZhiChanAdd from '@/home/components/zichan/add'
import ZiChanUp from '@/home/components/zichan/deviceUp'
import ZiChanProcess from '@/home/components/zichan/deviceProcess'
import EditPwd from '@/home/components/editPwd'
import { navigationRef } from './RootNavigation';
// import { GlobalContext, GlobalProvider } from './globalContext'
import { AlertModal, ConfirmModal, CustomDrawerContent, MyLoading } from '@components/Modal'
// import AsyncStorage from '@react-native-community/async-storage';
import { useDynamicValue, useDarkMode } from 'react-native-dynamic'
import { Image } from "@rneui/themed";
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { colors } from '@/config';
import { getFontDp, getWidthDp } from '@size';
import backImg from './pages/images/back.png'
// import Icon from 'react-native-vector-icons/Ionicons';
// import { getFontDp, getWidthDp } from '@size';
// import { colors } from '@/config';
// import { defaultTheme } from '@rneui/base';
// import Icon from 'react-native-vector-icons/Feather';
const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

// setCustomText();
const RootRouteScreen = () => {
  const isDarkMode = useDarkMode()
  const navigation = useNavigation();
  const { bottom } = useSafeAreaInsets();

  global.deviceBottom = bottom;
  // console.log( global.token'roooooooooooooooot')

  return (
    <SafeAreaProvider initialMetrics={null}>

      {/* 沉浸式 */}
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={isDarkMode ? 'rgba(255,255,255,0)' : 'rgba(0, 0, 0, 0)'}
        translucent={true}
      >
      </StatusBar>

      <Stack.Navigator
        screenOptions={{
          // headerStyle: {
          //   // backgroundColor: colors.headerBg,
          //   // borderBottomWidth: 0,
          //   // elevation: 0
          //   elevation: 0, // remove shadow on Android
          //   shadowOpacity: 0, // remove shadow on iOS
          // },
          // headerTintColor: 'black',
          // headerTitleAlign: 'center',
          headerBackTitleVisible: false,
          //   headerBackVisible:false,
          // headerBackImageSource: require('./imgs/d.png')
          //   headerLeft: () => {

          //     // return (
          //     //   <TouchableOpacity
          //     //     activeOpacity={1}
          //     //     underlayColor="#DDDDDD"
          //     //     onPress={() => navigation.goBack()}
          //     //   >
          //     //     <Image
          //     //       source={backImg}
          //     //       style={{ width: 30, height: 30 }}
          //     //     //PlaceholderContent={<ActivityIndicator />}
          //     //     />
          //     //   </TouchableOpacity>
          //     // )


          //     return <Icon
          //       name="md-chevron-back-sharp"
          //       size={getFontDp(60)}
          //       style={{marginRight:getWidthDp(20)}}
          //       color={colors.feishu1}
          //       onPress={() => navigation.goBack()}
          //     />
          //   }
        }}
      >

        <Stack.Screen
          name="Login"
          options={{ headerShown: false }}
          component={Login}
        />

        <Stack.Screen
          name="Home"
          //   component={Home}
          component={React.useMemo(() => Home)}

          options={{ headerShown: false, gestureEnabled: false }}
        />

        <Stack.Screen
          name="ScanQRCode"
          options={{ headerShown: false }}
          //   component={ScanQRCode}
          component={ScanQRCode}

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
          name="energyDetails"
          //   component={deviceDetails}
          component={energyDetails}

          options={{
            title: '监控详情'
          }}
        />

        <Stack.Screen
          name="warnDetails"
          //   component={warnDetails}
          component={warnDetails}

          options={{
            title: '告警详情',

          }}
        // options={{ headerShown: false }}
        />
        <Stack.Screen
          name="search"
          //   component={Search}
          component={Search}

          options={{
            title: '搜索',
            headerShown: false
          }}
        />

        <Stack.Screen
          name="zichan_details"
          //   component={zichanDetails}
          component={zichanDetails}

          options={{
            title: '资产详情',
            // headerShown: false
          }}
        />

        <Stack.Screen
          name="zichan_add"
          //   component={ZhiChanAdd}
          component={ZhiChanAdd}

          options={{ headerShown: true, title: '资产新增' }}
        />
         <Stack.Screen
          name="deviceUp"
          //   component={ZhiChanAdd}
          component={ZiChanUp}

          options={{ headerShown: true, title: '设备上架' }}
        />
         <Stack.Screen
          name="deviceDown"
          //   component={ZhiChanAdd}
          component={ZiChanProcess}

          options={{ headerShown: true, title: '设备下架' }}
        />
         <Stack.Screen
          name="deviceTrash"
          //   component={ZhiChanAdd}
          component={ZiChanProcess}

          options={{ headerShown: true, title: '设备报废' }}
        />
        <Stack.Screen
          name="EditPwd"
          //   component={ZhiChanAdd}
          component={EditPwd}

          options={{ headerShown: true, title: '修改密码', }}
        />
        <Stack.Screen
          name="aboutApp"
          //   component={ZhiChanAdd}
          component={aboutApp}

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
  React.useEffect(() => {
    global.os = Platform.OS;
    SplashScreen.hide()
  }, [])
  return (
    // <GlobalProvider>
    <View
      style={{
        flex: 1,
      }}
    >
      <NavigationContainer ref={navigationRef} theme={useDynamicValue(DefaultTheme, DarkTheme)}
      >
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
import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ZhiChanSearch from './search'
import ScanQRCode from '../../../components/ScanQRCode'
import zichanDetails from '../../../home/components/zichan/deviceDetails'
import ZhiChanAdd from '../../../home/components/zichan/add'

const Stack = createNativeStackNavigator();

function App() {
  return (

    <Stack.Navigator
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
      <Stack.Screen
        name="zichan_search"
        options={{ headerShown: false, title: '详情', }}
        component={ZhiChanSearch}
      />
      <Stack.Screen
        name="zichan_details"
        component={zichanDetails}
        options={{
          title: '资产详情',
        }}
      // options={{ headerShown: false }}
      />
      {/* <Stack.Screen
        name="zichan_erweima"
        component={ScanQRCode}
        options={{ headerShown: false, title: '扫描二维码' }}
      /> */}
      <Stack.Screen
        name="zichan_add"
        component={ZhiChanAdd}
        options={{ headerShown: true, title: '资产新增' }}
      />
    </Stack.Navigator>

  );
}

export default App;
import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ZhiChanAdd from './add'
import ZhiChanSearch from './search'
import ZichanDetails from './deviceDetails'
import ScanQRCode from '../../../components/ScanQRCode'

const Stack = createNativeStackNavigator();

function App() {
  return (

    <Stack.Navigator>
      <Stack.Screen
        name="zichan_search"
        options={{ headerShown: false, title: '详情', }}
        component={ZhiChanSearch}
      />

      <Stack.Screen
        name="zichan_add"
        component={ZhiChanAdd}
        options={{ headerShown: true, title: '资产新增' }}
      />

      <Stack.Screen
        name="zichan_details"
        component={ZichanDetails}
        options={{ headerShown: true, title: '资产详情' }}
      />

      <Stack.Screen
        name="zichan_erweima"
        component={ScanQRCode}
        options={{ headerShown: false, title: '扫描二维码' }}
      />
    </Stack.Navigator>

  );
}

export default App;
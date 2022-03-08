import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ZhiChanSearch from './search'
import ScanQRCode from '../../../components/ScanQRCode'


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
    </Stack.Navigator>

  );
}

export default App;
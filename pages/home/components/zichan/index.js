import React, { useEffect, useState, useRef } from 'react';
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
        options={{ headerShown: true, title: '资产', }}
        component={ZhiChanSearch}
      />
    </Stack.Navigator>

  );
}

export default App;
import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ZhiChanAdd from './add'
import ZhiChanSearch from './search'

const Stack = createNativeStackNavigator();

function App() {
  return (

    <Stack.Navigator>
      <Stack.Screen
        name="zichan_search"
        options={{ headerShown: false }}
        component={ZhiChanSearch}
      />

      <Stack.Screen
        name="zichan_add"
        component={ZhiChanAdd}
      />

    </Stack.Navigator>

  );
}

export default App;
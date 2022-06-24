import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { ScrollView } from 'react-native-gesture-handler';
import { useCallback } from 'react';

const Tab = createMaterialTopTabNavigator();

const TabNavigator = ({ titleItem, renderItem }) => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          borderBottomWidth: 0,
          elevation: 0
        },
      }}
    >
      {titleItem.map(({ name, data }, index) =>
        <Tab.Screen
          key={index+'tavig'}
          name={name}
          component={useCallback(
            () =>
              <ScrollView
                showsVerticalScrollIndicator={false}
                style={{ flex: 1 }}>
                {renderItem(data)}
              </ScrollView>
            , [data])
          } />
      )}
    </Tab.Navigator>
  )
}

export default TabNavigator

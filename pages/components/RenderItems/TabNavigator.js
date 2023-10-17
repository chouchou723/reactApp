import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { ScrollView } from 'react-native-gesture-handler';
import {
  View, StyleSheet
} from 'react-native';
import { useCallback } from 'react';
import { getHeightDp, getWidthDp } from '@size';
import { WaterMarkViewCom } from '@components'
import { colors } from '@config'
import {  useDarkMode } from 'react-native-dynamic';

const Tab = createMaterialTopTabNavigator();

const TabNavigator = ({ titleItem, renderItem }) => {
  const isDarkMode = useDarkMode()

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarPressColor: isDarkMode?colors.dkGreyBgno:colors.grey50,
        tabBarStyle: {
          borderBottomWidth: 0,
          elevation: 0,
        },
        tabBarItemStyle: {
          width: titleItem.length === 1 ? getWidthDp(300) :titleItem.length === 2 ? getWidthDp(375) : (titleItem.length === 3||titleItem.length === 7) ? getWidthDp(250) : getWidthDp(220),
        },
        tabBarScrollEnabled: true
      }}
    >

      {titleItem.map(({ name, data, key, type = '' }, index) =>
        <Tab.Screen
          key={index + type + 'tavig'}
          name={name}
          component={useCallback(
            () => type ?
              <View style={styles.container}>
                {renderItem(data, key)}
              </View> : <WaterMarkViewCom><ScrollView
                showsVerticalScrollIndicator={false}
                style={{ flex: 1 }}>
                {renderItem(data)}
              </ScrollView></WaterMarkViewCom>
            , [data, type])
          } />
      )}
    </Tab.Navigator>
  )
}

export default TabNavigator
const styles = StyleSheet.create({
  container: {
    paddingLeft: getWidthDp(40),
    paddingRight: getWidthDp(40),
    paddingTop: getHeightDp(40),
    height: '98%'
  }
})
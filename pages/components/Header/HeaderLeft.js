import React, { useEffect, useState } from 'react';
import {
  View,
} from 'react-native';
import {
  Text,
  Avatar
} from 'react-native-elements'
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-community/async-storage';
import { colors } from '@config';
import { getWidthDp,getFontDp,getHeightDp } from '@size';

export default ({ title = '' }) => {

  const navigation = useNavigation();

  const [userInfo, setUserInfo] = useState('')
  const { userName = '' } = userInfo

  useEffect(() => {
    const getUserInfo = async () => {
      const res = await AsyncStorage.getItem('userInfo')
      console.log('res**', res)
      res && setUserInfo(JSON.parse(res))
    }
    getUserInfo()
  }, [])

  return (
    <View style={{
      flexDirection: 'row',
      alignItems: "center",
      justifyContent: 'space-around',
      // width: '50%',
      // marginLeft: 10
    }}>
      <Avatar
        titleStyle={{ fontSize: getFontDp(50),marginTop:-getHeightDp(10) }}
        onPress={() => navigation.openDrawer()}
        rounded
        title={userName.slice(0,1)}
        containerStyle={{ backgroundColor: colors[userInfo.color] }}
      />
      <Text h4 style={{ marginLeft: getWidthDp(20) }}>{title}</Text>
    </View>
  )
}
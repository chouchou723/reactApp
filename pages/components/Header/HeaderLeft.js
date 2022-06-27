import React, { useEffect, useState } from 'react';
import {
  View,
} from 'react-native';
import {
  Text,
  Avatar
} from 'react-native-elements'
import { useNavigation } from '@react-navigation/native';
import { colors } from '@config';
import { getWidthDp, getFontDp, getHeightDp } from '@size';
import { userInfohooks } from '@usehooks';

export default ({ title = '' }) => {

  const navigation = useNavigation();

  const userInfo = userInfohooks()
  const { userName = '' } = userInfo

  return (
    <View style={{
      flexDirection: 'row',
      alignItems: "center",
      justifyContent: 'space-around',
      // width: '50%',
      // marginLeft: 10
    }}>
      <Avatar
        titleStyle={{ fontSize: getFontDp(50), marginTop: -getHeightDp(10) }}
        onPress={() => navigation.openDrawer()}
        rounded
        title={userName.slice(0, 1)}
        containerStyle={{ backgroundColor: colors[userInfo.color] }}
      />
      <Text h4 style={{ marginLeft: getWidthDp(20) }}>{title}</Text>
    </View>
  )
}
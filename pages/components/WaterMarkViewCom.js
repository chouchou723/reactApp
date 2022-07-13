import React from 'react';
import { WatermarkView } from 'react-native-watermark-component';
import { colors } from '@config';
import { useState, useEffect } from 'react';
import { userInfohooks } from '@usehooks';
import AsyncStorage from '@react-native-community/async-storage';
import {
  StyleSheet
} from 'react-native';
import { DynamicValue, useDarkMode } from 'react-native-dynamic';
import { getFontDp } from '@size';

const WaterMarkViewCom = ({ children }) => {
  const isDarkMode = useDarkMode()

  // useEffect(() => {
  //   const getUserInfo = async () => {
  //     const res = await AsyncStorage.getItem('userInfo')
  //     res && setUserInfo(JSON.parse(res))
  //   }
  //   getUserInfo();
  // }, [])
  // const { userName = '' } = userInfohooks()

  return (
    <WatermarkView
      foreground={false}
      watermark={global.userName}
      itemWidth={160}
      itemHeight={100}
      rotateZ={-30}
      watermarkTextStyle={{
        fontSize: getFontDp(30),
        color: isDarkMode ? colors.waterText : colors.grey5,
      }}
    >
      {children}
    </WatermarkView>
  )
}

export default WaterMarkViewCom

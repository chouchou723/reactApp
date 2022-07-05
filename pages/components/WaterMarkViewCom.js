import React from 'react';
import { WatermarkView } from 'react-native-watermark-component';
import { colors } from '@config';
import { userInfohooks } from '@usehooks';
import {
  StyleSheet
} from 'react-native';
import { DynamicValue,useDarkMode } from 'react-native-dynamic';
import { getFontDp } from '@size';

const WaterMarkViewCom = ({ children }) => {
    const isDarkMode = useDarkMode()

  const { userName = '' } = userInfohooks()

  return (
    <WatermarkView
      foreground={false}
      watermark={userName}
      itemWidth={160}
      itemHeight={100}
      rotateZ={-30}
      watermarkTextStyle={{
        fontSize: getFontDp(30),
        color: isDarkMode?colors.waterText:colors.grey5,
      }}
    >
      {children}
    </WatermarkView>
  )
}

export default WaterMarkViewCom

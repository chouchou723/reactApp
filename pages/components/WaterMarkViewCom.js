import React from 'react';
import { WatermarkView } from 'react-native-watermark-component';
import { colors } from '@config';
import { userInfohooks } from '@usehooks';
import {
  StyleSheet
} from 'react-native';

const WaterMarkViewCom = ({ children }) => {

  const { userName = '' } = userInfohooks()

  return (
    <WatermarkView
      foreground={false}
      watermark={userName}
      itemWidth={160}
      itemHeight={100}
      rotateZ={-30}

      watermarkTextStyle={styles.watermarkTextStyle}
    >
      {children}
    </WatermarkView>
  )
}

export default WaterMarkViewCom

const styles = StyleSheet.create({
  watermarkTextStyle: {
    fontSize: 16,
    color: colors.grey5,
  }
})
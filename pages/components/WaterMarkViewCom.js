import React from 'react';
import { WatermarkView } from 'react-native-watermark-component';
import { colors } from '@config';
import { userInfohooks } from '@usehooks';


const WaterMarkViewCom = ({ children }) => {

  const { userName = '' } = userInfohooks()

  return (
    <WatermarkView
      watermark={userName}
      itemWidth={160}
      itemHeight={100}
      rotateZ={-45}
      watermarkTextStyle={{
        fontSize: 12,
        color: colors.grey5,
      }}
    >
      {children}
    </WatermarkView>
  )
}

export default WaterMarkViewCom
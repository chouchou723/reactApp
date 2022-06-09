import React, { useEffect, useState, useRef } from 'react';
import { WatermarkView } from 'react-native-watermark-component';
import colors from '../config/colors';
import UserInfoHooks from '../usehooks/userInfohooks';

const Watermark = ({ children }) => {
  const { userName = '' } = UserInfoHooks()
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

export default Watermark
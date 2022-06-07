import React, { useEffect, useState, useRef } from 'react';
import { WatermarkView } from 'react-native-watermark-component';


const Watermark = ({ children }) => {
  return (
    <WatermarkView
      watermark='朋友 · 爱'
      itemWidth={100}
      itemHeight={100}
      rotateZ={-45}
    >
      {children}
    </WatermarkView>
  )
}

export default Watermark
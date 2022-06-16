import React, { useState } from 'react';
import Canvas from 'react-native-canvas';
import Ring from './yuanhuan'
import { Dimensions } from 'react-native';
import { getWidthDp, getHeightDp } from '../../../../../size';

const windowWidth = Dimensions.get('window').width;

export default ({ arrPre, colorList, total,healthCnt }) => {
  // api 之后 true
  // 0: {name: '健康', value: 1}
  // 1: {name: '轻微', value: 0}
  // 2: {name: '警告', value: 0}
  // 3: {name: '严重', value: 1}
  // 4: {name: '未知', value: 0}
console.log(arrPre,'arrPre')
  const handleCanvas = (canvas) => {
    if (canvas?.getContext) {
      canvas.height = getHeightDp(430);
      canvas.width = windowWidth;
      const ctx = canvas.getContext('2d');
      const ring = new Ring(getWidthDp(180), 30, "#ccc", colorList, "round", total,healthCnt);
      ring.drawRing(ctx, 2 * Math.PI / 3, arrPre, windowWidth / 2, getHeightDp(215));//占据的百分比分别是20%，50%，30%
    }
  }

  return (
    <Canvas
      style={{
        // alignSelf: 'center',
        // margin: 'auto',
        // marginBottom:getHeightDp(10),
        height:getHeightDp(430)
      }}
      ref={c => handleCanvas(c)}
    />
  )
}
import React, { useState } from 'react';
import Canvas from 'react-native-canvas';
import { useHeaderHeight } from '@react-navigation/elements';
import Ring from './yuanhuan'
import { Dimensions } from 'react-native';
import { hdp, wdp } from '../../../../../size';

const windowWidth = Dimensions.get('window').width;

export default ({ data = [] }) => {
  console.log('data', data)
  const headerHeight = useHeaderHeight();
  const total = data.reduce((x, y) => {
    x = x + y.value
    return x
  }, 0)

  const arrPre = data.map(item => (item.value / total) * 100)
  console.log('arrPre', arrPre)

  const [isShow, setIsShow] = useState(false)
  // api 之后 true
  // 0: {name: '健康', value: 1}
  // 1: {name: '轻微', value: 0}
  // 2: {name: '警告', value: 0}
  // 3: {name: '严重', value: 1}
  // 4: {name: '未知', value: 0}
  const colorList = [
    "#4169E1",
    "#e7ba21",
    "#FFD700",
    "#e9636a",
    "#808080"
  ]
  const handleCanvas = (canvas) => {
    if (canvas?.getContext) {

      console.log('canvas', canvas.width, canvas.height)
      canvas.height = hdp(330);
      const ctx = canvas.getContext('2d');

      const ring = new Ring(wdp(130), 40, "#ccc", ['red', 'yellow'], "round");
      ring.drawRing(ctx, 2 * Math.PI / 3, [50, 50], windowWidth / 2, hdp(170));//占据的百分比分别是20%，50%，30%
    }


  }

  return (
    <Canvas
      // style={{ backgroundColor: 'red' }}
      ref={c => handleCanvas(c)}
    />
  )

}
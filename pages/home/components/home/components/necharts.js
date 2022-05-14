import React, { useState } from 'react';
import Canvas from 'react-native-canvas';
import Ring from './yuanhuan'
export default () => {

  const [isShow, setIsShow] = useState(false)
  // api 之后 true
  const handleCanvas = (canvas) => {
    if (canvas?.getContext) {
      var ctx = canvas.getContext('2d');
      var ring = new Ring("50", "25", "#ccc", ["#a1b91d", "#e9636a", "#e7ba21"], "round");
      ring.drawRing(ctx, 2 * Math.PI / 3, [20, 50, 30], 100, 80);//占据的百分比分别是20%，50%，30%
    }
  }

  return (
    <Canvas ref={c => handleCanvas(c)} />
  )

}
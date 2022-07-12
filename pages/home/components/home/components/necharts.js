import React, { useState, useEffect, useCallback, useRef } from 'react';
import Canvas from 'react-native-canvas';
import Ring from './yuanhuan'
import { Dimensions } from 'react-native';
import { getHeightDp } from '../../../../../size';
import { useDarkMode } from 'react-native-dynamic';
import { Platform } from 'react-native';

const windowWidth = Dimensions.get('window').width;

export default ({ arrPre = '', colorList, total, healthCnt }) => {
  // const [arrpercent,setArrpercent] = useState([]);
  const canvasRef = useRef(null);
  const isDarkMode = useDarkMode()

  useEffect(() => {
    // console.log(canvasRef.current.getContext,'aaaachildeApp')
    if (arrPre) {
      let arr = arrPre.split(',').map(item => item - 0)
      // setArrpercent(arr);
      handleCanvas(arr)
    }
  }, [arrPre, isDarkMode])
  // api 之后 true
  // 0: {name: '健康', value: 1}
  // 1: {name: '轻微', value: 0}
  // 2: {name: '警告', value: 0}
  // 3: {name: '严重', value: 1}
  // 4: {name: '未知', value: 0}
  // console.log(arrpercent,'childeApp')
  const handleCanvas = (arrpercent) => {
    const elem = canvasRef.current;
    const ctx = elem.getContext('2d');
    //   let cur = canvasRef.current
    // if (cur?.getContext) {
    // console.log(ctx,'into canvas')
    elem.height = getHeightDp(450);
    elem.width = windowWidth;
    //   const ctx = canvas.getContext('2d');
    const ring = new Ring(getHeightDp(180), getHeightDp(60), "#ccc", colorList, "round", total, healthCnt, isDarkMode, Platform.OS);
    ring.drawRing(ctx, 2 * Math.PI / 3, arrpercent, windowWidth / 2, getHeightDp(220));//占据的百分比分别是20%，50%，30%
    // }
  }

  return (
    <Canvas
      style={{
        // alignSelf: 'center',
        // margin: 'auto',
        zIndex: 1,
        marginBottom: getHeightDp(10),
        height: getHeightDp(450)
      }}
      ref={canvasRef}
    />
  )
}
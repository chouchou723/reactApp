import React, { useEffect, useState, useRef } from 'react';
import { ECharts } from "react-native-echarts-wrapper";
import { useDarkMode } from 'react-native-dynamic';
import { colors } from '@config'

const Echarts = ({
  switchFlat = () => { },
  oPosition = 0,
  xaxis = [],
  yaxis1 = [],
  yaxis2 = [],
  color = '',
  legendData = [],
  name = '',
  powStartDateByEchart = '',
  powEndDateByEchart = '',
  tempStartDateByEchart = '',
  tempEndDateByEchart = '',

}) => {

  const isShow = Array.isArray(xaxis) && xaxis.length > 0
  console.log(isShow, 999)
  const echartRef = useRef()
  const isDarkMode = useDarkMode()
  //   const windowWidth = useWindowDimensions().width;
  //   const windowHeight = useWindowDimensions().height;
  const textStyleColor = isDarkMode ? colors.pwhite : colors.pblack

  const option = {
    backgroundColor: isDarkMode ? colors.greytiem : colors.pwhite,
    color: color,
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      show: isShow ? true : false,
      data: legendData,
      top: oPosition === 0 ? 0 : '-2%',
      textStyle: {
        color: textStyleColor
      }
    },
    grid: {
      height: '70%',
      top: oPosition === 0 ? '10%' : '15%',
      left: '5%',
      right: '5%',
      //   bottom: '5%',
      containLabel: true
    },
    xAxis: {
      splitLine: { show: false },
      axisLine: {
        lineStyle: {
          color: colors.greyline
        },
      },
      axisLabel: {
        textStyle: {
          color: textStyleColor,
          fontSize: 10,
          lineHeight: 10,
        },

        margin: 5,
        // formatter: (value, index) => {
        //     let l = xaxis.length - 1;
        //     if (value.length > 10) {
        //       if (index !== 0 && index !== l) {
        //         return value.slice(11, 16)
        //       } else {
        //         return value.split(' ')[1] + '\n' + value.split(' ')[0];
        //       }
        //     } else {
        //       return value;
        //     }
        //   },
        // rotate:oPosition === 0 ?90:0,
        // interval: 10,
      },
      type: 'category',
      boundaryGap: false,
      data: xaxis.map((value, index) => {
        let l = xaxis.length - 1;
        if (value.length > 10) {
          //   if (index !== 0 && index !== l) {
          // return value.slice(11, 16)
          //   } else {
          return value.split(' ')[1] + '\n' + value.split(' ')[0];
          //   }
        } else {
          return value.split('-')[1] + '-' + value.split('-')[2] + '\n' + value.split('-')[0];
        }
      }),

    },
    dataZoom: [
      {
        show: isShow ? true : false,
        type: 'slider',

        realtime: true,
        showDetail: false,
        // height:oPosition === 0 ?30:20,
        bottom: oPosition === 0 ? '10%' : 0,
        start: 0,
        end: 10,
        dataBackground: {
          lineStyle: {
            color: isDarkMode ? colors.pwhite : colors.feishu1
          },
          areaStyle: {
            color: isDarkMode ? colors.pwhite : colors.feishu1
          }
        }
      },
      {
        type: 'inside',
        show: isShow ? true : false,
        realtime: true,
        start: 0,
        end: 10,

      }
    ],
    yAxis: [
      {
        type: 'value',
        name: isShow ? '单位:' + name : '',
        nameTextStyle: {
          color: textStyleColor,
          padding: [0, 30, 0, 0]

        },
        splitLine: {
          show: true,
          lineStyle: {
            color: textStyleColor,
            type: 'dashed'
          }
        },
        axisLabel: {
          show: true,
          // formatter: '{value}',
          textStyle: {
            color: textStyleColor
          }
        },
        axisTick: { //y轴刻度线
          show: false
        },
        axisLine: { //y轴
          show: false
        },
      }
    ],
    series: [
      {
        name: legendData[0],
        type: 'line',
        // stack: 'Total',
        data: yaxis1,
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [{
              offset: 0, color: color[0] // 0% 处的颜色
            }, {
              offset: 1, color: '#ffffff' // 100% 处的颜色
            }],
            globalCoord: false // 缺省为 false
          }
        },
      },
      {
        name: legendData[1],
        type: 'line',
        // stack: 'Total',
        data: yaxis2,
        areaStyle: {
          //   opacity: 0.6,
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [{
              offset: 0, color: color[1] // 0% 处的颜色
            }, {
              offset: 1, color: '#ffffff' // 100% 处的颜色
            }],
            globalCoord: false // 缺省为 false
          }
        },
      }
    ]
  };

  useEffect(() => {
    console.log(name, 120)
    // setTimeout(() => {
    if (echartRef.current?.setOption) {
      echartRef.current.setOption(option);
      // setLoadingText(true)
      // echartRef.current.setBackgroundColor('#ecf542');
    }
    // }, 100)

  }, [
    xaxis,
    yaxis1,
    yaxis2,
    legendData,
    oPosition,
    name,
    // color,
    // name,
    // powStartDateByEchart,
    // powEndDateByEchart,
    // tempStartDateByEchart,
    // tempEndDateByEchart,
    isDarkMode,
  ])

  return <>
    <ECharts
      ref={echartRef}
      option={option}
      backgroundColor={isDarkMode ? colors.greytiem : colors.pwhite}
      onLoadEnd={() => {
        setTimeout(() => {
          switchFlat(1)
        }, 100);
      }}
    // WebView=> style={{ backgroundColor: this.props.backgroundColor }}
    />
  </>

}

export default Echarts
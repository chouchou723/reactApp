import React, { useEffect, useState, useRef } from 'react';
import { ECharts } from "react-native-echarts-wrapper";
import { DynamicStyleSheet, useDynamicValue, useDarkMode } from 'react-native-dynamic';
import { colors } from '@config'
import { Text } from '@rneui/themed'
import {
  useWindowDimensions,
} from 'react-native';
import { getHeightDp, getWidthDp } from '@size';

const Echarts = ({
  oPosition = 0,
  xaxis = [],
  yaxis1 = [],
  yaxis2 = [],
  color = '',
  legendData = [],
  name = '',
  seriesNames = [],
  powStartDateByEchart = '',
  powEndDateByEchart = '',
  tempStartDateByEchart = '',
  tempEndDateByEchart = ''

}) => {

  const isShow = Array.isArray(xaxis) && xaxis.length > 0
  const echartRef = useRef()
  const isDarkMode = useDarkMode()
  const windowWidth = useWindowDimensions().width;
  const windowHeight = useWindowDimensions().height;
  const textStyleColor = isDarkMode ? colors.grey100 : '#000'

  const option = {
    backgroundColor: 'transparent',
    color: color,
    tooltip: {
      trigger: 'axis'
    },
    // legend: {
    //   data: legendData,
    //   textStyle: {
    //     color: textStyleColor
    //   }
    // },
    grid: {
      height: '65%',
      top: oPosition === 0 ? '16%' : '18%',
      left: '5%',
      right: '5%',
      bottom: '5%',
      containLabel: true
    },
    xAxis: {
      splitLine: { show: false },
      axisLabel: {
        textStyle: {
          color: textStyleColor
        },
        interval: 10,
      },
      type: 'category',
      boundaryGap: false,
      data: xaxis,

    },
    dataZoom: isShow ? [
      {
        show: true,
        realtime: true,
        start: 0,
        end: 10
      },
      {
        type: 'inside',
        realtime: true,
        start: 0,
        end: 10
      }
    ] : [],
    yAxis: [
      {
        type: 'value',
        name: isShow ? '单位:' + name : '',
        splitLine: {
          show: true,
          lineStyle: {
            color: [isDarkMode ? colors.grey1 : colors.grey5],
            type: 'solid'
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
        name: seriesNames[0],
        type: 'line',
        stack: 'Total',
        data: yaxis1,
        areaStyle: {
          opacity: 0.6,
        },
      },
      {
        name: seriesNames[1],
        type: 'line',
        stack: 'Total',
        data: yaxis2,
        areaStyle: {
          opacity: 0.6,
        },
      }
    ]
  };

  useEffect(() => {
    setTimeout(() => {
      if (echartRef.current?.setOption) {
        echartRef.current.setOption(option)
        // echartRef.current.setBackgroundColor('#ecf542');
      }
    }, 500)

  }, [
    xaxis,
    yaxis1,
    yaxis2,
    color,
    // ...legendData,
    name,
    seriesNames,
    powStartDateByEchart,
    powEndDateByEchart,
    tempStartDateByEchart,
    tempEndDateByEchart
  ])

  return <>
    {!isShow ? <Text style={{ position: 'absolute', top: oPosition === 0 ? getHeightDp(250) : getHeightDp(100), left: windowWidth * 0.5 - getWidthDp(80) }}>暂无数据</Text> : null}
    <ECharts
      ref={echartRef}
      option={{}}
      onData={param => { }}
    // WebView=> style={{ backgroundColor: this.props.backgroundColor }}
    />
  </>

}

export default Echarts
import React, { Component } from 'react';
import {
  View
} from 'react-native';

import { Echarts, echarts } from 'react-native-secharts';


export default () => {

  const option = {
    // backgroundColor: 'red',
    title: {
      text: '销量统计表'
    },
    legend: {
      data: ['销量']
    },
    xAxis: {
      data: ["衬衫", "羊毛衫", "雪纺衫", "裤子", "高跟鞋", "袜子"]
    },
    yAxis: {},
    series: [{
      name: '销量',
      type: 'bar',
      data: [5, 20, 36, 10, 10, 20]
    }]
  };


  return (
    <Echarts option={option} height={200} width={300} />
  );
}



import React from 'react';
// import { Echarts, echarts } from 'react-native-secharts';
import { pTx } from '../../../../../size';

import { Echarts } from 'react-native-secharts';

// 继承图表组件并覆盖 _handleMessage 方法
class MyEcharts extends Echarts {
  constructor(props) {
    super(props)

    const super_handleMessage = this._handleMessage

    this._handleMessage = (event) => {
      // 伪造 persist 并转发给父类方法  防止手机端报错
      event.persist = () => { }
      super_handleMessage(event)
    }
  }
}

export default ({ data }) => {
  console.log('data', data)
  const option = {
    title: {
      text: '设备状态',
      left: 'center',
      textStyle: {
        fontSize: 15,
        fontWeight: 600,
        color: '#969696'
      },
    },
    legend: {
      orient: 'vertical',
      left: 'bottom',
      selectedMode: false
    },
    series: [
      {
        type: 'pie',
        label: {
          formatter: function (item) {
            return item.name + item.value;
          }
        },
        radius: ['30%', '50%'],
        data: data
      }
    ]
  };


  return (
    <MyEcharts option={option} height={pTx(220)} width={pTx(400)} />
  );
}



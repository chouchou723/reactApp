import React from 'react';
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
  const option = {
    grid: {
      bottom: '1%',
      left: '1%',
      right: '1%',
      top: '1%'
    },
    legend: {
      show: false,
      orient: 'vertical',
      top: "middle",
      right: "15%",
      icon: 'roundRect'
    },
    series: [
      {
        radius: ['25%', '51%'],
        center: ['50%', '50%'],
        type: 'pie',
        labelLine: {
          normal: {
            show: true,
            length: 5,
            length2: 20,
            align: 'right'
          },
          color: "#000",
          emphasis: {
            show: true
          }
        },
        itemStyle: {
          emphasis: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          },
          normal: {
            color: function (params) {
              //自定义颜色
              const colorList = [
                '#00BFFF', // 健康
                '#D87093',// 轻微
                '#BDB76B', // 告警
                'red', // 严重
                '#A9A9A9'// 未知
              ];
              return colorList[params.dataIndex]
            }
          }
        },
        label: {
          normal: {
            formatter: function (params) {
              return params.name + '' + params.value
            },
          }
        },
        radius: ['40%', '60%'],
        data: data,
      },
      {
        radius: ['57%', '61%'],
        center: ['50%', '50%'],
        type: 'pie',
        label: {
          normal: {
            show: false
          },
          emphasis: {
            show: false
          }
        },
        labelLine: {
          normal: {
            show: false
          },
          emphasis: {
            show: false
          }
        },
        animation: false,
        tooltip: {
          show: false
        },
        itemStyle: {
          normal: {
            color: 'rgba(250,250,250,0.5)'
          }
        },
        data: [{
          value: 1,
        }],
      }
    ]
  };


  return (
    <MyEcharts option={option} height={pTx(190)} width={pTx(400)} />
  );
}



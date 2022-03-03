import React from 'react';
import { pTx } from '../../../../../size';
import { Echarts } from 'react-native-secharts';


const img1 = 'data:image/png;base64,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'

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
      bottom: '2%',
      left: '2%',
      right: '2%'
    },
    legend: {
      show: false,
      orient: 'vertical',
      top: "middle",
      right: "15%",
      // textStyle: {
      //   color: '#f2f2f2',
      //   fontSize: 16,
      // },
      icon: 'roundRect'
    },
    series: [
      {
        radius: ['25%', '51%'],
        center: ['50%', '50%'],
        type: 'pie',
        // itemStyle: {
        //   normal: {
        //     color: function (params) {
        //       console.log('params', params)
        //       return colorList[params.dataIndex]
        //     }
        //   }
        // },
        labelLine: {
          normal: {
            show: true,
            length: 5,
            length2: 20,
            // lineStyle: {
            //   color: '#d3d3d3'
            // },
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
              var str = '';
              switch (params.name) {
                case '未知': str = '{a|}\n{nameStyle|未知 }' + '{rate|' + params.value + '}'; break;
                case '健康': str = '{b|}\n{nameStyle|健康 }' + '{rate|' + params.value + '}'; break;
                case '轻微': str = '{c|}\n{nameStyle|轻微 }' + '{rate|' + params.value + '}'; break;
                case '警告': str = '{d|}\n{nameStyle|警告 }' + '{rate|' + params.value + '}'; break;
                case '严重': str = '{e|}\n{nameStyle|严重 }' + '{rate|' + params.value + '}'; break;
              }
              return str
            },
            rich: {
              a: {
                width: 15,
                height: 15,
                lineHeight: 20,
                backgroundColor: {
                  image: img1
                },
                align: 'left'
              },
              b: {
                width: 15,
                height: 15,
                lineHeight: 20,
                backgroundColor: {
                  image: img1
                },
                align: 'left'
              },
              c: {
                width: 15,
                height: 15,
                lineHeight: 20,
                backgroundColor: {
                  image: img1
                },
                align: 'left'
              },
              d: {
                width: 15,
                height: 15,
                lineHeight: 20,
                backgroundColor: {
                  image: img1
                },
                align: 'left'
              },
              e: {
                width: 15,
                height: 15,
                lineHeight: 20,
                backgroundColor: {
                  image: img1
                },
                align: 'left'
              },
              // nameStyle: {
              //   fontSize: 12,
              //   color: "#555",
              //   align: 'left'
              // },
              rate: {
                fontSize: 12,
                color: "#1ab4b8",
                align: 'left'
              }
            }
          }
        },
        radius: ['30%', '50%'],
        data: data,
      },
      {
        radius: ['47%', '51%'],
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
    <MyEcharts option={option} height={pTx(180)} width={pTx(400)} />
  );
}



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
  // const option = {
  //   grid: {
  //     bottom: '1%',
  //     left: '1%',
  //     right: '1%',
  //     top: '1%'
  //   },
  //   legend: {
  //     show: false,
  //     orient: 'vertical',
  //     top: "middle",
  //     right: "15%",
  //     icon: 'roundRect'
  //   },
  //   series: [
  //     {
  //       roundCap: true,
  //       radius: ['25%', '51%'],
  //       center: ['50%', '50%'],
  //       type: 'pie',
  //       labelLine: {
  //         normal: {
  //           show: true,
  //           length: 5,
  //           length2: 20,
  //           align: 'right'
  //         },
  //         color: "#000",
  //         emphasis: {
  //           show: true
  //         }
  //       },
  //       itemStyle: {
  //         emphasis: {
  //           shadowBlur: 10,
  //           shadowOffsetX: 0,
  //           shadowColor: 'rgba(0, 0, 0, 0.5)'
  //         },
  //         normal: {
  //           color: function (params) {
  //             //自定义颜色
  //             const colorList = [
  //               '#00BFFF', // 健康
  //               '#D87093',// 轻微
  //               '#BDB76B', // 告警
  //               'red', // 严重
  //               '#A9A9A9'// 未知
  //             ];
  //             return colorList[params.dataIndex]
  //           }
  //         }
  //       },
  //       label: {
  //         normal: {
  //           formatter: function (params) {
  //             return params.name + '' + params.value
  //           },
  //         }
  //       },
  //       radius: ['40%', '60%'],
  //       data: data,
  //     },
  //     {
  //       roundCap: true,
  //       radius: ['57%', '61%'],
  //       center: ['50%', '50%'],
  //       type: 'pie',
  //       label: {
  //         normal: {
  //           show: false
  //         },
  //         emphasis: {
  //           show: false
  //         }
  //       },
  //       labelLine: {
  //         normal: {
  //           show: false
  //         },
  //         emphasis: {
  //           show: false
  //         }
  //       },
  //       animation: false,
  //       tooltip: {
  //         show: false
  //       },
  //       itemStyle: {
  //         normal: {
  //           color: 'rgba(250,250,250,0.5)'
  //         }
  //       },
  //       data: [{
  //         value: 1,
  //       }],
  //     }
  //   ]
  // };
  var data = [
    {
      value: 200,
      name: '业务车辆',
    },
    {
      value: 110,
      name: '施工车辆',
    },
    {
      value: 150,
      name: '参观车辆',
    },
    {
      value: 180,
      name: '其他车辆',
    },
  ];
  let datum = data.map((v) => v.value);
  let color = ['#27D099', '#B458F5', '#FCD54B', '#5684F4'];
  let data1 = data[0].value + data[1].value + data[2].value + data[3].value;
  let baseData = [];
  for (var i = 0; i < data.length; i++) {
    baseData.push({
      value: data[i].value,
      name: data[i].name,
      itemStyle: {
        normal: {
          borderWidth: 12,
          shadowBlur: 8,
          borderColor: color[i],
          borderRadius: 8,
        },
      },
    });
  }
  option = {
    color: color,
    series: [
      {
        zlevel: 1,
        name: '外来车辆分类统计',
        type: 'pie',
        selectedMode: 'single',
        radius: [100, 120],
        center: ['50%', '50%'],
        startAngle: 60,

        itemStyle: {
          normal: {
            shadowColor: 'rgba(0, 0, 0, 0.2)',
            shadowBlur: 10,
          },
        },
        data: baseData,
      },
      {
        name: '',
        type: 'pie',
        radius: [100, 120],
        center: ['50%', '50%'],
        data: [
          {
            value: data1,
            name: '',
            label: {
              normal: {
                show: true,
                formatter: '{c|{c}辆} \n {a|本日外来\n车辆总数}',
                rich: {
                  c: {
                    color: '#000',
                    fontSize: 20,
                    fontWeight: 'bold',
                    lineHeight: 2,
                    align: 'center',
                    //  padding: [30, 0, 30, 0],
                  },
                  a: {
                    align: 'center',
                    color: 'rgb(98,137,169)',
                    fontSize: 12,
                    // padding: [16, 0, -10, -10],
                  },
                },
                position: 'center',
              },
            },
          },
        ],
      },
    ],
  };

  return (
    <MyEcharts option={option} height={pTx(450)} width={pTx(300)} />
  );
}



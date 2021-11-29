import React from 'react';
import { Echarts, echarts } from 'react-native-secharts';

export default ({ data }) => {
  console.log('data', data)
  const option = {
    legend: {
      orient: 'vertical',
      left: 'bottom'
    },
    series: [
      {
        type: 'pie',
        label: {
          formatter: function (item) {
            return item.name + item.value;
          }
        },
        radius: ['20%', '40%'],
        data: data
      }
    ]
  };


  return (
    <Echarts option={option} height={200} width={400} />
  );
}



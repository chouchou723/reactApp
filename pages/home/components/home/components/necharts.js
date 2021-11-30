import React from 'react';
import { Echarts, echarts } from 'react-native-secharts';
import { pTx } from '../../../../../size';
export default ({ data }) => {
  console.log('data', data)
  const option = {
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
    <Echarts option={option} height={pTx(270)} width={pTx(400)} />
  );
}



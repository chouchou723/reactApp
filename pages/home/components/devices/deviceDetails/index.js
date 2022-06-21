import React from 'react';
import {
  View,
  ScrollView,
} from 'react-native';
import { WarnningsColors } from '@utils'
import { TabNavigator, DetailRenderItem } from '@components/RenderItems';
import { useFetchHooks, useCapsuleButton } from '@usehooks';
import { getWidthDp, getHeightDp } from '@size';
import Card from './Card'

export default (props) => {
  const { route } = props
  const id = route.params.id

  const index = useCapsuleButton([
    '基础信息',
    '监控信息',
  ])

  const info_res = useFetchHooks(`/assetManagement/queryAssetsByCondition?guid=${id}`)
  const info = Array.isArray(info_res?.data) ? info_res.data[0] : {}

  const warningInfo = { critical: 1, warning: 2, minor: 3 }// useFetchHooks(`/warning/countWarningBySerialNum?guid=${id}`)

  const partsLista = useFetchHooks(`/inventory/queryAllPartsListByGuid?deviceGuid=${id}`)
  const partsList = Object.prototype.toString.call(partsLista) === '[object Object]' ? partsLista : {}
  const [loaction1 = '', loaction2 = '', loaction3 = ''] = (info?.joinDataCenter || '')?.split('-')

  const data1 = [
    { name: '设备名称', value: info?.deviceName },
    { name: '设备厂商', value: info?.manufacturer },
    { name: '设备型号', value: info?.productName },
    { name: '设备IP', value: info?.ip },
    { name: '设备序列号', value: info?.serialNum },
  ]

  const data2 = [
    { name: '所在数据中心', value: loaction1 },
    { name: '所在机房', value: loaction2 },
    { name: '所在机柜', value: loaction3 },
    { name: '所在U位', value: `${info?.startU}~${info?.endU}` },
  ]

  const data3 = [
    { name: '严重告警', value: warningInfo.critical, titleColor: WarnningsColors['Critical'] },
    { name: '警告告警', value: warningInfo.warning, titleColor: WarnningsColors['Minor'] },
    { name: '轻微告警', value: warningInfo.minor, titleColor: WarnningsColors['Warning'] },
  ]

  if (index === 0) {
    return <TabNavigator
      titleItem={[
        { name: "设备信息", data: data1 },
        { name: "位置信息", data: data2 },
        { name: "整机状态", data: data3 }
      ]}
      renderItem={data => <DetailRenderItem data={data} />}
    />
  }

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={{ flex: 1 }}>

      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-around',
        flexWrap: 'wrap',
        marginHorizontal: getWidthDp(20),
        marginTop: getHeightDp(30),
      }}>
        {Object.entries(partsList)
          .filter(item => Array.isArray(item[1]))
          .map((item, index) =>
            <Card key={index} item={item} />
          )}

        {partsList.length % 2 !== 0 ?
          <View style={{
            marginBottom: '4%',
            width: "45%",
            height: getHeightDp(150),
          }}>
          </View>
          : null}

      </View>
    </ScrollView>
  )
}


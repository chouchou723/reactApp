import React from 'react';
import {
  View,
  ScrollView,
} from 'react-native';
import { colors, Text } from 'react-native-elements'
import Icon from 'react-native-vector-icons/Ionicons';
import { isType, WarnningsColors } from '@utils'
import { TabNavigator, DetailRenderItem } from '@components/RenderItems';
import { useFetchHooks, useCapsuleButton } from '@usehooks';
import { getWidthDp, getHeightDp, getFontDp } from '@size';
import Card from './Card'
import { Empty } from '@/components';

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

  const partsObj = useFetchHooks(`/inventory/queryAllPartsListByGuid?deviceGuid=${id}`)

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
    { name: '网络状态', value: info?.monitState === '0' ? '离线' : '在线', color: info.monitState === '0' ? WarnningsColors['Critical'] : WarnningsColors['OK'] },
    { name: '电源状态', value: info.powerState === 'On' ? '已上电' : '已下电', color: info.powerState !== 'On' ? WarnningsColors['Critical'] : WarnningsColors['OK'] },
    { name: '严重告警', value: warningInfo.critical, titleColor: WarnningsColors['Critical'], color: WarnningsColors['Critical'] },
    { name: '警告告警', value: warningInfo.warning, titleColor: WarnningsColors['Warning'], color: WarnningsColors['Warning'] },
    { name: '轻微告警', value: warningInfo.minor, titleColor: WarnningsColors['Minor'], color: WarnningsColors['Minor'] },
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

  const show = (index, it) => {
    if (index === 2) {
      return Math.ceil(it / 1000 / 1000) + 'M'
    }
    if (index === 3) {
      const names = {
        down: "caret-down",
        up: "caret-up"
      }
      const colors_up_down = {
        down: "green",
        up: "red"
      }
      return <Icon name={names[it]} size={15} color={colors_up_down[it]} />
    }
    return it
  }

  const items_list = () => {

    if (isType(partsObj) !== 'object' || Object.keys(partsObj).length === 0) {
      return <Empty isBottom={false} />
    }
    if (Object.keys(partsObj).length > 1) {
      return <>
        {Object.entries(partsObj)
          .filter(item => Array.isArray(item[1]))
          .map((item, index) =>
            <Card key={index + 'lcard'} item={item} rowIndex={index} length={Object.entries(partsObj)
              .filter(item => Array.isArray(item[1])).length} />
          )
        }
        {/* {
          Object.entries(partsObj)
            .filter(item => Array.isArray(item[1])).length % 2 !== 0 ?
            <View style={{
              marginBottom: '4%',
              width: "45%",
              height: getHeightDp(150),
            }}>
            </View>
            : null
        } */}
      </>
    }
    if (isType(partsObj?.inventory) === 'array') {// 网络
      const w = ['35%', '30%', '15%', '10%']
      const sty = {
        flexDirection: 'row',
        width: '100%',
        marginBottom: getHeightDp(20),
        justifyContent: 'space-between',
        paddingLeft: getWidthDp(20),
        paddingRight: getWidthDp(20),
      }
      return <>
        <View style={{
          width: '100%', backgroundColor: 'white', alignItems: 'center', justifyContent: 'center', paddingBottom: getHeightDp(15),
          marginBottom: getHeightDp(15), borderBottomColor: colors.grey5,
          borderBottomWidth: 1,
        }}>
          <Text style={{ fontSize: getFontDp(32), fontWeight: 'bold' }}>
            网络端口({partsObj?.inventory.length})
          </Text>
        </View>

        <View style={[sty,
          {
            borderBottomColor: colors.grey5,
            borderBottomWidth: 1,
            paddingBottom: getHeightDp(15)
          }]} >
          {['名称', 'MAC地址', '速率', '状态'].map((it, index) =>
            <Text key={index + 'fgh'} style={{ width: w[index] }}>{it}</Text>)}
        </View>
        {
          partsObj.inventory
            .map(({ name, mac, speed, status }, index) =>
              <View key={index + 'abc'} style={sty}>
                {[name, mac, speed, status].map((it, index) =>
                  <Text
                    key={index + 'def'}
                    // numberOfLines={1}
                    style={{
                      width: w[index],
                      // backgroundColor: colors.grey5
                    }}
                  >
                    {show(index, it)}
                  </Text>
                )}
              </View>)}
      </>
    }
  }

  return (
    <>

      {partsObj ?
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{ flex: 1, backgroundColor: '#fff' }}
        >

          <View style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            margin: getWidthDp(25),
            justifyContent: 'space-around'
          }}>
            {items_list()}

          </View>
        </ScrollView> :
        <Empty isBottom={false} />
      }

    </>
  )
}


import React from 'react';
import DetailRenderItem from '../../../components/RenderItems/DetailRenderItem'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { ScrollView } from 'react-native-gesture-handler';
import colors from '../../../config/colors';
import { useCallback } from 'react';

const Tab = createMaterialTopTabNavigator();

const Details = ({ info = {} }) => {

  const {
    manufacturer,
    deviceName,
    ip,
    serialNum,
    joinDeviceType,
    deviceUNumber,
    deviceWeight,
    deviceRatedPower,
    productionDate,
    tag,
    usefulLife,
    description,
    bussinessChinese,
    restfulName
  } = info

  const data1 = [
    { name: '资产名称', value: deviceName },
    { name: '资产厂商', value: manufacturer },
    { name: '资产型号', value: deviceName },
    { name: '资产IP', value: ip },
    { name: '资产序列号', value: serialNum },
    { name: '资产类型', value: joinDeviceType },
    { name: '资产U数', value: deviceUNumber },
    { name: '资产重量(KG)', value: deviceWeight },
    { name: '资产额定功率(W)', value: deviceRatedPower },
    { name: '资产智能标签', value: tag },
    { name: '投入使用日期', value: productionDate },
    { name: '使用年限', value: usefulLife },
    { name: '描述', value: description },
  ]
  const data2 = [
    { name: '关联业务', value: bussinessChinese },
    { name: '资产责任人', value: restfulName },
    {
      name: '资产状态信息', value: [{
        label: '已接收',
        value: 'receive'
      }, {
        label: '已入库',
        value: 'reserve'
      }, {
        label: '已上架',
        value: 'onShelf'
      }, {
        label: '已下架',
        value: 'offShelf'
      }, {
        label: '已迁出',
        value: 'emigrate'
      }].find(item => item.value === info?.assetStatus)?.label
    },
    { name: '业务状态', value: +info?.bussinessStatus == 1 ? '已上线' : '未上线' },
    { name: '资产序列号', value: serialNum },
    { name: '资产类型', value: joinDeviceType },
    { name: '纳管状态', value: +info?.incorporateManagementStatus == 1 ? '已纳管' : '未纳管' },
    { name: '维保信息', value: +info?.maintenanceStatus == 1 ? '已填写' : '未填写' },
    { name: '供电状态', value: +info?.powerSupplyStatus === 1 ? '已上电' : '未上电' },
  ]

  const data3 = [
    { name: '所在数据中心', value: info?.joinDataCenter },
    { name: '所在机房', value: info?.joinDataCenter?.split('-')[1] },
    { name: '所在机柜', value: info?.joinDataCenter?.split('-')[2] },
    { name: '开始U位', value: info?.startU },
    { name: '结束U位', value: info?.endU },

  ]

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarPressColor: colors.primary2,
        tabBarActiveTintColor: colors.primary,
        tabBarStyle: {
          backgroundColor: colors.grey5,
          borderBottomWidth: 0,
          elevation: 0
        },
      }}
    >
      {[
        { name: "资产基本信息", data: data1 },
        { name: "资产状态信息", data: data2 },
        { name: "资产位置信息", data: data3 }
      ].map(({ name, data }) =>
        <Tab.Screen
          key={name}
          name={name}
          component={useCallback(
            () =>
              <ScrollView
                showsVerticalScrollIndicator={false}
                style={{ flex: 1 }}>
                <DetailRenderItem data={data} />
              </ScrollView>
            , [data])
          } />
      )}
    </Tab.Navigator>
  )
}

export default Details

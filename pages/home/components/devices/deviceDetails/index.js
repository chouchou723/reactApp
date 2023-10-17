import React, { useMemo, useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet
} from 'react-native';
import { Text } from '@rneui/themed'
import { colors } from '@config'
import Icon from 'react-native-vector-icons/Ionicons';
import { isType, nameByServer, nameByStorages,nameBlade } from '@utils'
import { TabNavigator, DetailRenderItem } from '@components/RenderItems';
import { useFetchHooks, useCapsuleButton } from '@usehooks';
import { getWidthDp, getHeightDp, getFontDp } from '@size';
import LockTableView from '@components/RenderItems/LockRenderTable';
import Card from './Card'
import { Empty } from '@/components';
import SwipeListViewCom from '@/pages/components/SwipeListView';
import { useDarkMode } from 'react-native-dynamic';
import { color } from 'react-native-reanimated';

export default (props) => {
  const { route, navigation } = props
  const { id, deviceType } = route.params
  const isDarkMode = useDarkMode()

  const index = useCapsuleButton([
    '基础信息',
    '监控信息',
    '告警信息'
  ], navigation)
  const [refreshurl, setRefreshurl] = useState(+(new Date()))

  const info_res = useFetchHooks(`/maintenance/getDeviceMonitorByGuId?guId=${id}`)

  const info =(info_res?.data) ? info_res.data: { policyArray: [],innerDeviceType:'',protocolType:'',redfishVersion:'' }

  const warningInfo = useFetchHooks(`/warning/countWarningBySerialNum?deviceGuid=${id}&${refreshurl}`)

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
    { name: '所在U位', value: info.startU ? info.startU + '~' + info?.endU : '' },
  ]

  const data3 = [
    { name: '网络状态', value: (info.policyArray.length === 0) ? '未知' : info?.monitState === 0 ? '离线' : '在线', color: (info.policyArray.length === 0) ? colors['unknow'] : info.monitState === 0 ? colors['critical'] : colors['ok'] },
    { name: '电源状态', value: (info.policyArray.length === 0) || info.powerState === 'Off' ? '下电' : '上电', color: (info.policyArray.length === 0) || info.powerState === 'Off' ? colors['critical'] : colors['ok'] },
    { name: '严重告警', value: warningInfo.critical, color: colors['critical'] },
    { name: '警告告警', value: warningInfo.warning, color: colors['warning'] },
    { name: '轻微告警', value: warningInfo.minor, color: colors['minor'] },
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
  } else if (index === 2) {
    return <SwipeListViewCom guid={id} setRefreshurl={setRefreshurl} />
  }

  if (isType(partsObj) !== 'object' || Object.keys(partsObj).length === 0) {
    return <Empty isBottom={false} />
  }

  if (index === 1 && Object.keys(partsObj).length > 1) {
    const obj = (info.innerDeviceType.indexOf('1-6')===0?nameBlade:(info.protocolType==='ipmi'||info.redfishVersion||info.innerDeviceType.indexOf('1')===0) ? nameByServer : nameByStorages)

    return <ScrollView
      showsVerticalScrollIndicator={false}
      style={{ flex: 1 }
      }
    >

      <View style={styles.container}>
        {Object.entries(obj).map(([en, zh]) => {
          const item = Object.entries(partsObj)
            .filter(item => Array.isArray(item[1]))
            .find(item => item[0] === en)

          if (!item) {
            return
          }

          return <View style={{ flexBasis: '50%' }} key={en + 'aalcard'}>
            <Card
              key={en + 'lcard'}
              item={{ ...item, zname: zh }}
            />

          </View>

        })}
      </View>
    </ScrollView>
  }

  if (index === 1 && isType(partsObj?.inventory) === 'array') { // 网络

    const titleData = [
      '名称',
      'MAC地址',
      '速率',
      '状态',
      '类型',
      // '流量监控'
    ]

    const data = partsObj.inventory
      .map(({ name, mac, speed, status, typeDesc, monitState }, index) => {
        return [
          name,
          mac,
          Math.ceil(speed / 1000 / 1000) + 'M',
          <Icon
            key={index}
            name={'caret-' + status}
            size={getFontDp(30)}
            color={status === 'down' ? colors.ok : colors.critical}
          />,
          typeDesc,
          //monitState === 0 ? '未启用' : '已启用'
        ]
      })

    return (
      <View
        style={styles.view}>
        <Text
          style={[styles.text, { color: isDarkMode ? colors.pwhite : colors.pblack }]}>
          网络端口({partsObj?.inventory.length})
        </Text>
        <LockTableView
          isLockTable={true}
          textColor={isDarkMode ? colors.grey3 : colors.grey200}
          firstRowBackGroundColor={isDarkMode ? colors.dkGreyBg : colors.grey50}
          firstColumnBackGroundColor={isDarkMode ? colors.dkGreyBg : colors.blue100}
          tableHeadTextColor={isDarkMode ? colors.pwhite : colors.grey500}
          tableData={data}
          textSize={getFontDp(26)}
          //   cellHeight={getHeightDp(80)}
          titleData={titleData}
        // cellMaxWidth={200}
        />
      </View>
    )
  }
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: getWidthDp(25),
    paddingTop: getHeightDp(40),
    justifyContent: 'flex-start'
  },
  view: {
    flex: 1,
    paddingLeft: getWidthDp(40),
    paddingRight: getWidthDp(40),
  },
  text: {
    fontSize: getFontDp(32),
    fontWeight: 'bold',
    alignSelf: 'center',
    marginTop: getHeightDp(20),
    marginBottom: getHeightDp(20),
  }
})
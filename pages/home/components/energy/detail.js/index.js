import React, { useEffect, useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableHighlight
} from 'react-native';
import { Text } from '@rneui/themed'
import moment from 'moment'
import { colors } from '@config'
import Icon from 'react-native-vector-icons/Ionicons';
import { isType, nameByServer, nameByStorages } from '@utils'
import { TabNavigator, DetailRenderItem } from '@components/RenderItems';
import { useFetchHooks, useCapsuleButton } from '@usehooks';
import { getWidthDp, getHeightDp, getFontDp } from '@size';
import LockTableView from '@components/RenderItems/LockRenderTable';
import Card from './Card'
import { Empty } from '@/components';
import SwipeListViewCom from '@/pages/components/SwipeListView';
import { useDarkMode } from 'react-native-dynamic';
import { color } from 'react-native-reanimated';
import DatePicker from 'react-native-date-picker'
import {
  LineChart,
  BarChart,
  PieChart,
  ProgressChart,
  ContributionGraph,
  StackedBarChart
} from "react-native-chart-kit";
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { fetchApi } from '@utils'

const Tab = createMaterialTopTabNavigator();


export default (props) => {
  const { route, navigation } = props
  const { id, deviceType } = route.params
  const isDarkMode = useDarkMode()

  const [powStartDate, setPowStartDate] = useState(new Date())
  const [powStartOpen, setPowStartOpen] = useState(false)

  const [powEndDate, setPowEndDate] = useState(new Date())
  const [powEndOpen, setPowEndOpen] = useState(false)

  const [tempStartDate, setTempStartDate] = useState(new Date())
  const [tempStartOpen, setTempStartOpen] = useState(false)

  const [tempEndDate, setTempEndDate] = useState(new Date())
  const [tempEndOpen, setTempEndOpen] = useState(false)

  const [powObj, setPowObj] = useState({})
  const [tempObj, setTempObj] = useState({})

  const index = useCapsuleButton([
    '基础信息',
    '能耗概况',
    '统计信息'
  ], navigation)
  // const [refreshurl, setRefreshurl] = useState(+(new Date()))

  const info_res = useFetchHooks(`/assetManagement/queryAssetsByCondition?guid=${id}`)

  const info = Array.isArray(info_res?.data) ? info_res.data[0] : { policyArray: [] }

  // const warningInfo = useFetchHooks(`/warning/countWarningBySerialNum?deviceGuid=${id}&${refreshurl}`)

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

  // const data3 = [
  //   { name: '网络状态', value: (info.policyArray.length === 0) ? '未知' : info?.monitState === 0 ? '离线' : '在线', color: (info.policyArray.length === 0) ? colors['unknow'] : info.monitState === 0 ? colors['critical'] : colors['ok'] },
  //   { name: '电源状态', value: (info.policyArray.length === 0) || info.powerState === 'Off' ? '已下电' : '已上电', color: (info.policyArray.length === 0) || info.powerState === 'Off' ? colors['critical'] : colors['ok'] },
  //   { name: '严重告警', value: warningInfo.critical, color: colors['critical'] },
  //   { name: '警告告警', value: warningInfo.warning, color: colors['warning'] },
  //   { name: '轻微告警', value: warningInfo.minor, color: colors['minor'] },
  // ]

  const powerData = useFetchHooks(`/energy/analysis/physical/statPowerConsumptionLineChartData?startDate=2022-08-03&endDate=2022-08-03&deviceLocationType=DEVICE&deviceLocationId=b5001cd0-7ef8-4a9b-9e86-5140503580fd`)
  const TempData = useFetchHooks(`/energy/analysis/physical/statInletAndOutletTempLineChartData?startDate=2022-08-03&endDate=2022-08-03&deviceLocationType=DEVICE&deviceLocationId=b5001cd0-7ef8-4a9b-9e86-5140503580fd`)

  // const powerAndTempData = useFetchHooks(`/energy/analysis/statDeviceEnergyInfoList?multiCondi=${info.serialNum}`, {}, info?.serialNum)

  const powerAndTempData = {}

  const getApi = async (serialNum, startDate, endDate, setSelectObj) => {
    let url = `/energy/analysis/statDeviceEnergyInfoList?pageNum=1&pageSize=10&multiCondi=${serialNum}`
    if (startDate) {
      url += `&startDate=${moment(startDate).format('YYYY-MM-DD')}`
    }
    if (endDate) {
      url += `&endDate=${moment(endDate).format('YYYY-MM-DD')}`
    }
    console.log('url', url)
    const res = await fetchApi({ url });
    const obj = Array.isArray(res?.data?.data) ? res.data.data[0] : {}
    setSelectObj(obj)
  }

  useEffect(() => {
    getApi(info?.serialNum, powStartDate, powEndDate, setPowObj)
  }, [info?.serialNum, powStartDate, powEndDate])

  useEffect(() => {
    getApi(info?.serialNum, tempStartDate, tempEndDate, setTempObj)
  }, [info?.serialNum, tempStartDate, tempEndDate])

  console.log(powStartDate, powEndDate, tempStartDate, tempEndDate)

  if (index === 0) {
    return <TabNavigator
      titleItem={[
        { name: "设备信息", data: data1 },
        { name: "位置信息", data: data2 },
      ]}
      renderItem={data => <DetailRenderItem data={data} />}
    />
  } else if (index === 1) {
    return (<>

      <Tab.Navigator
        screenOptions={{
          tabBarStyle: {
            borderBottomWidth: 0,
            elevation: 0,
          },
          tabBarScrollEnabled: true
        }}
      >
        {[{ name: '功耗', id: 1 }, { name: '温度', id: 2 }].map(({ id, name }) => {

          const setStartOpen = id === 1 ? setPowStartOpen : setTempStartOpen
          const setEndOpen = id === 1 ? setPowEndOpen : setTempEndOpen

          const startOpen = id === 1 ? powStartOpen : tempStartOpen
          const endOpen = id === 1 ? powEndOpen : tempEndOpen

          const setStartDate = id === 1 ? setPowStartDate : setTempStartDate
          const setEndDate = id === 1 ? setPowEndDate : setTempEndDate

          const startDate = id === 1 ? powStartDate : tempStartDate
          const endDate = id === 1 ? powEndDate : tempEndDate

          return <Tab.Screen
            key={id}
            name={name}
            component={() => <>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-around',
                  width: '90%',
                  justifyContent: 'center',
                  marginTop: getHeightDp(10)
                }}>
                <TouchableHighlight
                  onPress={() => {
                    setStartOpen(true)
                  }}
                >
                  <View style={styles.selectItem}>
                    <Text>{moment(startDate).format('YYYY-MM-DD')}</Text>
                  </View>
                </TouchableHighlight>
                <View
                  style={{
                    width: 50,
                    height: 30,
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}>
                  <Text>到</Text>
                </View>
                <TouchableHighlight
                  onPress={() => {
                    setEndOpen(true)
                  }}
                >
                  <View style={styles.selectItem}>
                    <Text>{moment(endDate).format('YYYY-MM-DD')}</Text>
                  </View>
                </TouchableHighlight>
              </View>

              {
                id === 1 ?
                  <>
                    <Text>总值:{powObj.totalPowerConsumption}</Text>
                    <Text>平均:{powObj.avgPowerConsumption}</Text>
                    <Text>最高:{powObj.maxPowerConsumption}</Text>
                  </> : <>
                    <Text>平均:{tempObj.avgTemp}</Text>
                    <Text>最高:{tempObj.avgOutletTemp}</Text>
                    <Text>最低:{tempObj.minOutletTemp}</Text>
                  </>
              }

              <DatePicker
                modal
                mode='date'
                locale='zh-Hans'
                open={startOpen}
                date={startDate}
                onConfirm={(date) => {
                  setStartOpen(false)
                  setStartDate(date)
                }}
                onCancel={() => {
                  setStartOpen(false)
                }}
              />
              <DatePicker
                modal
                mode='date'
                locale='zh-Hans'
                open={endOpen}
                date={endDate}
                onConfirm={(date) => {
                  setEndOpen(false)
                  setEndDate(date)
                }}
                onCancel={() => {
                  setEndOpen(false)
                }}
              />
            </>} />
        })}

      </Tab.Navigator>
    </>)

  } else if (index === 2) {

    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator
      >
        <View>
          {/* <Text>Bezier Line Chart</Text> */}
          <LineChart
            data={{
              labels: TempData.data.xaxis,
              datasets: [
                {
                  data: TempData.data.inletTempYaxis
                },
                {
                  data: TempData.data.outletTempYaxis
                }
              ]
            }}
            width={
              Dimensions.get("window").width * 10
            } // from react-native
            height={500}
            // yAxisLabel='℃'
            yAxisSuffix="℃"
            yAxisInterval={1} // optional, defaults to 1
            chartConfig={{
              backgroundColor: "#e26a00",
              backgroundGradientFrom: "#fb8c00",
              backgroundGradientTo: "#ffa726",
              decimalPlaces: 2, // optional, defaults to 2dp
              color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
              style: {
                borderRadius: 16
              },
              propsForDots: {
                r: "6",
                strokeWidth: "2",
                stroke: "#ffa726"
              }
            }}
            verticalLabelRotation={30}
            bezier
            style={{
              marginVertical: 18,
              borderRadius: 16
            }}
          />
        </View>
      </ScrollView>
    )
  }
  return null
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
  },
  selectItem: {
    width: getWidthDp(200),
    height: getHeightDp(50),
    borderBottomColor: 'black',
    borderBottomWidth: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
})
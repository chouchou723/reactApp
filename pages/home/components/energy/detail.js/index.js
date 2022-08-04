import React, { useEffect, useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableHighlight
} from 'react-native';
import { Text, ButtonGroup } from '@rneui/themed'
import moment from 'moment'
import { colors } from '@config'
import Icon from 'react-native-vector-icons/Ionicons';
import { isType, nameByServer, nameByStorages } from '@utils'
import { TabNavigator, DetailRenderItem } from '@components/RenderItems';
import { useFetchHooks, useCapsuleButton } from '@usehooks';
import { getWidthDp, getHeightDp, getFontDp } from '@size';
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

const selectDate = {
  0: [moment().toDate(), moment().toDate()],
  1: [moment().subtract(6, 'days').toDate(), moment().toDate()],
  2: [moment().subtract(1, 'months').toDate(), moment().toDate()],
  3: [moment().subtract(1, 'years').toDate(), moment().toDate()]
}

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

  const [selectedIndex1, setSelectedIndex1] = useState(0);
  const [selectedIndex2, setSelectedIndex2] = useState(0);

  const index = useCapsuleButton([
    '基础信息',
    '能耗概况',
    '统计信息'
  ], navigation)

  const info_res = useFetchHooks(`/assetManagement/queryAssetsByCondition?guid=${id}`)

  const info = Array.isArray(info_res?.data) ? info_res.data[0] : { policyArray: [] }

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

  const powerData = useFetchHooks(`/energy/analysis/physical/statPowerConsumptionLineChartData?startDate=2022-08-03&endDate=2022-08-03&deviceLocationType=DEVICE&deviceLocationId=b5001cd0-7ef8-4a9b-9e86-5140503580fd`)
  const TempData = useFetchHooks(`/energy/analysis/physical/statInletAndOutletTempLineChartData?startDate=2022-08-03&endDate=2022-08-03&deviceLocationType=DEVICE&deviceLocationId=b5001cd0-7ef8-4a9b-9e86-5140503580fd`)

  const getApi = async (serialNum, startDate, endDate, setSelectObj) => {
    let url = `/energy/analysis/statDeviceEnergyInfoList?pageNum=1&pageSize=10&multiCondi=${serialNum}`
    if (startDate) {
      url += `&startDate=${moment(startDate).format('YYYY-MM-DD')}`
    }
    if (endDate) {
      url += `&endDate=${moment(endDate).format('YYYY-MM-DD')}`
    }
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

  useEffect(() => {
    setPowStartDate(selectDate[selectedIndex1][0])
    setPowEndDate(selectDate[selectedIndex1][1])
  }, [selectedIndex1])

  useEffect(() => {
    setTempStartDate(selectDate[selectedIndex2][0])
    setTempEndDate(selectDate[selectedIndex2][1])
  }, [selectedIndex2])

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
          tabBarItemStyle: {
            width: Dimensions.get("window").width * 0.5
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
              <View>
                <ButtonGroup
                  buttons={['今日', '近一周', '近一个月', '近一年']}
                  selectedIndex={id === 1 ? selectedIndex1 : selectedIndex2}
                  onPress={(value) => {
                    id === 1 ? setSelectedIndex1(value) : setSelectedIndex2(value)
                  }}
                  containerStyle={{ marginBottom: 20 }}
                />
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-around',
                  width: '100%',
                  justifyContent: 'center',
                  // marginTop: getHeightDp(10),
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

              <View style={{ marginTop: getHeightDp(50), alignSelf: 'center' }}>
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
              </View>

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
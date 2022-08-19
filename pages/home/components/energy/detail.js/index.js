import React, { useEffect, useState, useMemo } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableOpacity
} from 'react-native';
import { Echarts, echarts } from 'react-native-secharts';
import { Text, ButtonGroup, Button, Card } from '@rneui/themed'
import LinearGradient from 'react-native-linear-gradient';
import moment from 'moment'
import { colors } from '@config'
import { TabNavigator, DetailRenderItem } from '@components/RenderItems';
import { useFetchHooks, useCapsuleButton } from '@usehooks';
import { getWidthDp, getHeightDp, getFontDp } from '@size';
import { Empty } from '@/components';
import { DynamicStyleSheet, useDynamicValue, useDarkMode } from 'react-native-dynamic';
import DatePicker from 'react-native-date-picker'
import {
  LineChart,
} from "react-native-chart-kit";
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import Orientation from 'react-native-orientation';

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

  //
  const [powStartDateByEchart, setPowStartDateByEchart] = useState(new Date())
  const [powStartOpenByEchart, setPowStartOpenByEchart] = useState(false)

  const [powEndDateByEchart, setPowEndDateByEchart] = useState(new Date())
  const [powEndOpenByEchart, setPowEndOpenByEchart] = useState(false)

  const [tempStartDateByEchart, setTempStartDateByEchart] = useState(new Date())
  const [tempStartOpenByEchart, setTempStartOpenByEchart] = useState(false)

  const [tempEndDateByEchart, setTempEndDateByEchart] = useState(new Date())
  const [tempEndOpenByEchart, setTempEndOpenByEchart] = useState(false)

  const [powObjByEchart, setPowObjByEchart] = useState({})
  const [tempObjByEchart, setTempObjByEchart] = useState({})

  const [selectedIndex3, setSelectedIndex3] = useState(0);
  const [selectedIndex4, setSelectedIndex4] = useState(0);

  const [oPosition, setoPosition] = useState(0);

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


  const getApiByEchart = async (guid, startDate, endDate, setSelectObj, id) => {

    let url = id === 3 ? `/energy/analysis/physical/statPowerConsumptionLineChartData?deviceLocationType=DEVICE&deviceLocationId=${guid}`
      : `/energy/analysis/physical/statInletAndOutletTempLineChartData?deviceLocationType=DEVICE&deviceLocationId=${guid}`
    if (startDate) {
      url += `&startDate=${moment(startDate).format('YYYY-MM-DD')}`
    }
    if (endDate) {
      url += `&endDate=${moment(endDate).format('YYYY-MM-DD')}`
    }
    const res = await fetchApi({ url });
    setSelectObj(res?.data || {})
  }

  useEffect(() => {
    getApiByEchart(info?.guid, powStartDateByEchart, powEndDateByEchart, setPowObjByEchart, 3)
  }, [info?.guid, powStartDateByEchart, powEndDateByEchart])

  useEffect(() => {
    getApiByEchart(info?.guid, tempStartDateByEchart, tempEndDateByEchart, setTempObjByEchart, 4)
  }, [info?.guid, tempStartDateByEchart, tempEndDateByEchart])

  useEffect(() => {
    setPowStartDateByEchart(selectDate[selectedIndex3][0])
    setPowEndDateByEchart(selectDate[selectedIndex3][1])
  }, [selectedIndex3])

  useEffect(() => {
    setTempStartDateByEchart(selectDate[selectedIndex4][0])
    setTempEndDateByEchart(selectDate[selectedIndex4][1])
  }, [selectedIndex4])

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
          tabBarScrollEnabled: true,
          // swipeEnabled: false,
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
            component={() =>
              <View
                style={[{
                  backgroundColor: isDarkMode ? colors.dkGreyBg : colors.bgwhitep9,
                  margin: getHeightDp(30),
                  borderRadius: 10
                }]}>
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
                  <TouchableOpacity
                    onPress={() => {
                      setStartOpen(true)
                    }}
                  >
                    <View style={styles.selectItem}>
                      <Text>{moment(startDate).format('YYYY-MM-DD')}</Text>
                    </View>
                  </TouchableOpacity>
                  <View
                    style={{
                      width: 50,
                      height: 30,
                      justifyContent: 'center',
                      alignItems: 'center'
                    }}>
                    <Text>到</Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => {
                      setEndOpen(true)
                    }}
                  >
                    <View style={styles.selectItem}>
                      <Text>{moment(endDate).format('YYYY-MM-DD')}</Text>
                    </View>
                  </TouchableOpacity>
                </View>

                <View style={{
                  alignSelf: 'center',
                  marginTop: getHeightDp(80)
                }}>

                  <LinearGradient
                    key={1}
                    colors={[useDynamicValue(colors.pwhite, colors.dkGreyBg), colors.unknow]}
                    locations={[0.95, 1]}
                    style={[styles.yy, styles.LinearGradientSty]}>
                    <View style={styles.LinearGradientView}>
                      {

                        <>
                          {(id === 1 ? [
                            { name: '总值', value: powObj.totalPowerConsumption },
                            { name: '平均', value: powObj.avgPowerConsumption },
                            { name: '最高', value: powObj.maxPowerConsumption },
                          ] :
                            [
                              { name: '平均', value: tempObj.avgTemp },
                              { name: '最高', value: tempObj.avgOutletTemp },
                              { name: '最低', value: tempObj.minOutletTemp },
                            ])
                            .map(({ name = '-', value = '-' }, index) =>
                              <View style={{ flexDirection: 'row' }} key={name + index}>
                                <View
                                  style={{
                                    width: getWidthDp(80),
                                  }}>
                                  <Text>{name}:</Text>
                                </View>
                                <View
                                  style={{
                                    width: getWidthDp(200),
                                  }}>
                                  <Text>{(value || '-') + (id === 1 ? ' W' : ' °C')}</Text>
                                </View>
                              </View>
                            )}
                        </>

                      }

                    </View>
                  </LinearGradient>

                </View>

                <DatePicker
                  modal
                  mode='date'
                  locale='zh-Hans'
                  confirmText='确认'
                  cancelText='取消'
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
                  confirmText='确认'
                  cancelText='取消'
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
              </View>} />
        })}

      </Tab.Navigator>
    </>)

  } else if (index === 2) {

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
          tabBarScrollEnabled: true,
          swipeEnabled: false,
        }}
      >
        {[{ name: '功耗', id: 3 }, { name: '温度', id: 4 }].map(({ id, name }) => {

          const setStartOpenByEchart = id === 3 ? setPowStartOpenByEchart : setTempStartOpenByEchart
          const setEndOpenByEchart = id === 3 ? setPowEndOpenByEchart : setTempEndOpenByEchart

          const startOpenByEchart = id === 3 ? powStartOpenByEchart : tempStartOpenByEchart
          const endOpenByEchart = id === 3 ? powEndOpenByEchart : tempEndOpenByEchart

          const setStartDateByEchart = id === 3 ? setPowStartDateByEchart : setTempStartDateByEchart
          const setEndDateByEchart = id === 3 ? setPowEndDateByEchart : setTempEndDateByEchart

          const startDateByEchart = id === 3 ? powStartDateByEchart : tempStartDateByEchart
          const endDateByEchart = id === 3 ? powEndDateByEchart : tempEndDateByEchart
          const xaxis = id === 3 ? powObjByEchart.xaxis : tempObjByEchart.xaxis
          const yaxis1 = id === 3 ? powObjByEchart.avgPcYAxis : tempObjByEchart.inletTempYaxis
          const yaxis2 = id === 3 ? powObjByEchart.maxPcYAxis : tempObjByEchart.outletTempYaxis


          const option = {
            color: id === 3 ? ['#00DDFF', '#FFBF00'] : ['#00DDFF', '#FF0087'],
            tooltip: {
              trigger: 'axis'
            },
            legend: {
              data: id === 3 ? ['平均功耗', '峰值功耗'] : ['设备外温度', '设备内温度']
            },
            grid: {
              left: '3%',
              right: '4%',
              bottom: '3%',
              containLabel: true
            },
            xAxis: {
              axisLabel: {
                rotate: 75, //倾斜角度
                interval: 10
              },
              type: 'category',
              boundaryGap: false,
              data: xaxis
            },
            dataZoom: [
              {
                show: true,
                realtime: true,
                start: 0,
                end: 30
              },
              {
                type: 'inside',
                realtime: true,
                start: 0,
                end: 30
              }
            ],
            yAxis: [
              {
                type: 'value',
                axisLabel: {
                  show: true,
                  formatter: '{value}' + (id === 3 ? 'W' : "℃"),
                },
              }
            ],
            series: id === 3 ? [
              {
                name: '平均功耗',
                type: 'line',
                stack: 'Total',
                data: yaxis1,
                areaStyle: {
                  opacity: 0.6,
                  // color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  //   {
                  //     offset: 0,
                  //     color: 'rgb(128, 255, 165)'
                  //   },
                  //   {
                  //     offset: 1,
                  //     color: 'rgb(1, 191, 236)'
                  //   }
                  // ])
                },
              },
              {
                name: '峰值功耗',
                type: 'line',
                stack: 'Total',
                data: yaxis2,
                areaStyle: {
                  opacity: 0.6,
                  // color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  //   {
                  //     offset: 0,
                  //     color: 'rgb(128, 255, 165)'
                  //   },
                  //   {
                  //     offset: 1,
                  //     color: 'rgb(1, 191, 236)'
                  //   }
                  // ])
                },
              }
            ] :
              [
                {
                  name: '设备外温度',
                  type: 'line',
                  stack: 'Total',
                  data: yaxis1,
                  areaStyle: {
                    opacity: 0.6,
                    // color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    //   {
                    //     offset: 0,
                    //     color: 'rgb(128, 255, 165)'
                    //   },
                    //   {
                    //     offset: 1,
                    //     color: 'rgb(1, 191, 236)'
                    //   }
                    // ])
                  },
                },
                {
                  name: '设备内温度',
                  type: 'line',
                  stack: 'Total',
                  data: yaxis2,
                  areaStyle: {
                    opacity: 0.6,
                    // color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    //   {
                    //     offset: 0,
                    //     color: 'rgb(128, 255, 165)'
                    //   },
                    //   {
                    //     offset: 1,
                    //     color: 'rgb(1, 191, 236)'
                    //   }
                    // ])
                  },
                }
              ]
          };


          return <Tab.Screen
            key={id}
            name={name}
            component={() => <View
              style={[{
                backgroundColor: isDarkMode ? colors.dkGreyBg : colors.bgwhitep9,
                margin: getHeightDp(30),
                borderRadius: 10
              }]}>
              <View>
                <ButtonGroup
                  buttons={['今日', '近一周', '近一个月', '近一年']}
                  selectedIndex={id === 3 ? selectedIndex3 : selectedIndex4}
                  onPress={(value) => {
                    id === 3 ? setSelectedIndex3(value) : setSelectedIndex4(value)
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
                }}>
                <TouchableOpacity
                  onPress={() => {
                    setStartOpenByEchart(true)
                  }}
                >
                  <View style={styles.selectItem}>
                    <Text>{moment(startDateByEchart).format('YYYY-MM-DD')}</Text>
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    width: getWidthDp(80),
                    height: getHeightDp(50),
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}>
                  <Text>到</Text>
                </View>
                <TouchableOpacity
                  onPress={() => {
                    setEndOpenByEchart(true)
                  }}
                >
                  <View style={styles.selectItem}>
                    <Text>{moment(endDateByEchart).format('YYYY-MM-DD')}</Text>
                  </View>
                </TouchableOpacity>

                {oPosition === 0 ? <Button
                  title="lock1"
                  onPress={
                    () => {
                      Orientation.lockToLandscape()
                      navigation.setOptions({ headerShown: false })
                      setoPosition(1)
                    }
                  }
                /> : null}
                {oPosition === 1 ? <Button
                  title="lock2"
                  onPress={
                    () => {
                      Orientation.lockToPortrait()
                      navigation.setOptions({ headerShown: true })
                      setoPosition(0)
                    }
                  }
                /> : null}
              </View>

              <View style={{ marginTop: getHeightDp(50), alignSelf: 'center' }}>
                {/* <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator
                > */}

                <Echarts
                  option={option}
                  height={oPosition === 0 ? getHeightDp(700) : getHeightDp(400)}
                  width={
                    oPosition === 0 ? getWidthDp(700) : getWidthDp(1500)
                    // xaxis.length * 12
                  }
                />


                {/* <View>
                    {xaxis && yaxis1 && yaxis2 ?


                      // <LineChart
                      //   data={{
                      //     labels: xaxis,
                      //     datasets: [{
                      //       data: yaxis1,
                      //       color: (opacity = 1) => `rgba(134, 65, 244, ${opacity})`,
                      //       strokeWidth: 2
                      //     },
                      //     {
                      //       data: yaxis2,
                      //       color: (opacity = 1) => `rgba(134, 65, 244, ${opacity})`,
                      //       strokeWidth: 2
                      //     },
                      //     ]
                      //   }}
                      //   width={
                      //     300//xaxis.length * 20 + 450
                      //   }
                      //   height={getHeightDp(900)}
                      //   verticalLabelRotation={90}
                      //   withInnerLines={false}
                      //   yAxisSuffix={id === 3 ? 'w' : "℃"}

                      //   chartConfig={{
                      //     backgroundGradientFrom: 0,
                      //     backgroundGradientFromOpacity: 0,
                      //     backgroundGradientTo: 0,
                      //     backgroundGradientToOpacity: 0,
                      //     color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                      //     labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                      //     backgroundColor: (opacity = 0) => `rgba(255, 255, 255, ${opacity})`,
                      //     strokeWidth: 2,
                      //   }}
                      //   bezier
                      // />
                      :
                      null


                    }

                  </View> */}
                {/* </ScrollView> */}
              </View>

              <DatePicker
                modal
                mode='date'
                locale='zh-Hans'
                confirmText='确认'
                cancelText='取消'
                open={startOpenByEchart}
                date={startDateByEchart}
                onConfirm={(date) => {
                  setStartOpenByEchart(false)
                  setStartDateByEchart(date)
                }}
                onCancel={() => {
                  setStartOpenByEchart(false)
                }}
              />
              <DatePicker
                modal
                mode='date'
                locale='zh-Hans'
                confirmText='确认'
                cancelText='取消'
                open={endOpenByEchart}
                date={endDateByEchart}
                onConfirm={(date) => {
                  setEndOpenByEchart(false)
                  setEndDateByEchart(date)
                }}
                onCancel={() => {
                  setEndOpenByEchart(false)
                }}
              />
            </View>} />
        })}

      </Tab.Navigator>
    </>)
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
  },
  yy: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 15,
  },
  item: {
    // fontSize: getFontDp(20)
  },
  LinearGradientSty: {
    marginBottom: getHeightDp(30),
    width: "90%",
    paddingTop: getHeightDp(30),
    paddingBottom: getHeightDp(30),
    paddingLeft: getWidthDp(30),
    paddingRight: getWidthDp(30),
    borderRadius: 5,
    alignSelf: 'center'
  },
  LinearGradientView: {
    flexDirection: 'column',
    // backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
  },
  LinearGradientText: {
    //  width: '100%',
    fontSize: getFontDp(30),
    // backgroundColor: 'green',
    fontWeight: '500'
  },
  BadgeView: {
    marginTop: getHeightDp(20),
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around'
  }
})
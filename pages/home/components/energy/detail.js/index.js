import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  useWindowDimensions,
  StatusBar
} from 'react-native';
import { Echarts } from 'react-native-secharts';
import { Text } from '@rneui/themed'
import LinearGradient from 'react-native-linear-gradient';
import moment from 'moment'
import { colors } from '@config'
import { TabNavigator, DetailRenderItem } from '@components/RenderItems';
import { useFetchHooks, useCapsuleButton } from '@usehooks';
import { getWidthDp, getHeightDp, getFontDp } from '@size';
import { DynamicStyleSheet, useDynamicValue, useDarkMode } from 'react-native-dynamic';
import DatePicker from 'react-native-date-picker'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import Orientation from 'react-native-orientation';
import Icon from 'react-native-vector-icons/Ionicons';
import { fetchApi } from '@utils'

const Tab = createMaterialTopTabNavigator();

const selectDate = {
  0: [moment().toDate(), moment().toDate()],
  1: [moment().subtract(6, 'days').toDate(), moment().toDate()],
  2: [moment().subtract(1, 'months').toDate(), moment().toDate()],
  3: [moment().subtract(1, 'years').toDate(), moment().toDate()]
}
const { width, height } = Dimensions.get("window")

const SelectButtonGroup = ({ selectedIndex, setState }) => {
  const isDarkMode = useDarkMode()
  return <View
    style={{
      flexDirection: 'row',
      justifyContent: 'space-between',
      backgroundColor: isDarkMode ? colors.grey1 : colors.grey5,
      borderRadius: 25,
      height: getHeightDp(70),
      margin: getWidthDp(20)
    }}>
    {['今日', '近一周', '近一个月', '近一年'].map((item, index) =>
      <TouchableOpacity
        key={index}
        style={[{
          borderRadius: 25,
          height: getHeightDp(70),
          alignItems: 'center',
          justifyContent: 'center',
          width: '25%'
        }, selectedIndex === index ? { backgroundColor: colors.grey2 } : {}]}
        onPress={() => setState(index)}>
        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
          <Text style={selectedIndex === index ? { color: isDarkMode ? colors.grey100 : '#fff' } : {}}>{item}</Text>
        </View>
      </TouchableOpacity>
    )}
  </View>
}


const TimeSlot = ({ startDate, endDate, setStartOpen, setEndOpen }) => {
  const isDarkMode = useDarkMode()
  const tcolor = isDarkMode ? colors.grey100 : '#000'
  return <View
    style={{
      marginTop: getHeightDp(30),
      flexDirection: 'row',
      justifyContent: 'space-around',
      width: '100%',
      justifyContent: 'center',
    }}>
    <TouchableOpacity
      onPress={() => {
        setStartOpen(true)
      }}
    >
      <View style={styles.selectItem}>
        <Text style={{ color: tcolor }}>{moment(startDate).format('YYYY-MM-DD')}</Text>
      </View>
    </TouchableOpacity>
    <View
      style={{
        width: getWidthDp(80),
        height: getHeightDp(50),
        justifyContent: 'center',
        alignItems: 'center'
      }}>
      <Text style={{ color: tcolor }} >到</Text>
    </View>
    <TouchableOpacity
      onPress={() => {
        setEndOpen(true)
      }}
    >
      <View style={styles.selectItem}>
        <Text style={{ color: tcolor }}>{moment(endDate).format('YYYY-MM-DD')}</Text>
      </View>
    </TouchableOpacity>
  </View>
}


export default (props) => {
  const { route, navigation } = props
  const { id } = route.params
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

  const windowWidth = useWindowDimensions().width;
  const windowHeight = useWindowDimensions().height;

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
            width: width * 0.5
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
                  <SelectButtonGroup
                    selectedIndex={id === 1 ? selectedIndex1 : selectedIndex2}
                    setState={id === 1 ? setSelectedIndex1 : setSelectedIndex2}
                  />
                </View>
                <TimeSlot
                  startDate={startDate}
                  endDate={endDate}
                  setStartOpen={setStartOpen}
                  setEndOpen={setEndOpen}
                />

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
                                  <Text style={{ color: isDarkMode ? colors.grey100 : '#000' }}>{name}:</Text>
                                </View>
                                <View
                                  style={{
                                    width: getWidthDp(200),
                                  }}>
                                  <Text style={{ color: isDarkMode ? colors.grey100 : '#000' }}>{(value || '-') + (id === 1 ? ' W' : ' °C')}</Text>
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
                  title='开始时间'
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
                  title='结束时间'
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

    const dataMap = [{ name: '功耗', id: 3 }, { name: '温度', id: 4 }].map(({ id, name }) => {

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

      console.log('xaxis', xaxis)
      console.log('yaxis1', yaxis1)
      console.log('yaxis2', yaxis2)
      const textStyleColor = isDarkMode ? colors.grey100 : '#000'

      const option = {
        color: id === 3 ? ['#00DDFF', '#FFBF00'] : ['#00DDFF', '#FF0087'],
        tooltip: {
          trigger: 'axis'
        },
        legend: {
          data: oPosition === 0 ? id === 3 ? ['平均功耗', '峰值功耗'] : ['设备外温度', '设备内温度'] : [],
          textStyle: {
            color: textStyleColor
          }
        },
        grid: {
          height: '65%',
          top: '15%',
          left: '3%',
          right: '4%',
          bottom: '5%',
          containLabel: true
        },
        xAxis: {
          splitLine: { show: false },
          axisLabel: {
            textStyle: {
              color: textStyleColor
            },
            // rotate: 75, //倾斜角度 75
            interval: 10,
            formatter: function (value, index) {
              // let l = xaxis?.length - 1;
              // if (value?.length > 10) {
              //   if (index !== 0 && index !== l) {
              //     return value.slice(11, 16)
              //   }
              //   return value // value.split(' ')[1] + '\n' + value.split(' ')[0];
              // }
              return value;
            }
          },
          type: 'category',
          boundaryGap: false,
          data: xaxis,

        },
        dataZoom: [
          {
            show: true,
            realtime: true,
            start: 0,
            end: 10
          },
          {
            type: 'inside',
            realtime: true,
            start: 0,
            end: 10
          }
        ],
        yAxis: [
          {
            type: 'value',
            splitLine: {
              show: true,
              lineStyle: {
                color: [isDarkMode ? colors.grey1 : colors.grey100],
                type: 'solid'
              }
            },
            axisLabel: {
              show: true,
              formatter: '{value}' + (id === 3 ? 'W' : "℃"),
              textStyle: {
                color: textStyleColor
              }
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
            },
          },
          {
            name: '峰值功耗',
            type: 'line',
            stack: 'Total',
            data: yaxis2,
            areaStyle: {
              opacity: 0.6,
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
              },
            },
            {
              name: '设备内温度',
              type: 'line',
              stack: 'Total',
              data: yaxis2,
              areaStyle: {
                opacity: 0.6,
              },
            }
          ]
      };


      const SelectComponent = () => <View
        style={[{
          backgroundColor: isDarkMode ? colors.dkGreyBg : colors.bgwhitep9,
          margin: getHeightDp(30),
          borderRadius: 10
        }]}>
        <View>
          <SelectButtonGroup
            selectedIndex={id === 3 ? selectedIndex3 : selectedIndex4}
            setState={id === 3 ? setSelectedIndex3 : setSelectedIndex4}
          />
        </View>
        {oPosition === 0 ?
          <TimeSlot
            startDate={startDateByEchart}
            endDate={endDateByEchart}
            setStartOpen={setStartOpenByEchart}
            setEndOpen={setEndOpenByEchart}
          />
          : null}

        <View style={[{
          width: '95%', flexWrap: 'wrap-reverse',
          // position: 'relative', top: 20
        },
        oPosition === 0 ? { marginTop: getHeightDp(30) } : {}]}>
          {oPosition === 0 ? <Icon
            size={getFontDp(40)}
            name="expand-outline"
            onPress={
              () => {
                Orientation.lockToLandscape()
                setTimeout(() => {
                  navigation.setOptions({ headerShown: false })
                  setoPosition(1)
                }, 100)
              }
            }
          /> : null}
          {oPosition === 1 ? <Icon
            size={getFontDp(40)}
            name="exit-outline"
            onPress={
              () => {
                Orientation.lockToPortrait()
                setTimeout(() => {
                  navigation.setOptions({ headerShown: true })
                  setoPosition(0)
                }, 100)
              }
            }
          /> : null}
        </View>

        <View style={[{
          alignSelf: 'center'
        },]}>

          <Echarts
            option={option}
            height={oPosition === 0 ? getHeightDp(700) : getHeightDp(350)}
            width={
              oPosition === 0 ? getWidthDp(700) : getWidthDp(1500)
            }
          />

        </View>
        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
          <DatePicker
            modal
            mode='date'
            locale='zh-Hans'
            confirmText='确认'
            cancelText='取消'
            title='开始时间'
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
            title='结束时间'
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
        </View>

      </View >
      //if (oPosition === 0) {
      return <Tab.Screen
        key={id}
        name={name}
        component={SelectComponent}
      />
      // }
      // return <SelectComponent />
    })

    return (<>
      <StatusBar hidden={oPosition === 1} />
      <Tab.Navigator
        //  initialRouteName='温度'
        screenOptions={{
          tabBarStyle: {
            // marginTop: oPosition === 0 ? 0 : getHeightDp(60),
            borderBottomWidth: 0,
            elevation: 0,
          },
          tabBarItemStyle: {
            width: windowWidth * 0.5
          },
          tabBarScrollEnabled: true,
          swipeEnabled: false,
        }}
      >
        {dataMap}
      </Tab.Navigator>


    </>)
  }
  return null
}

const styles = StyleSheet.create({
  selectItem: {
    width: getWidthDp(200),
    height: getHeightDp(50),
    borderBottomColor: colors.grey2,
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
    alignItems: 'center',
  },
})
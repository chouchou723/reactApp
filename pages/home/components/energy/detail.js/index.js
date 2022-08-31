import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  useWindowDimensions,BackHandler,
  StatusBar,
  Platform
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import { Text, Header,Button } from '@rneui/themed'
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
import { useRef } from 'react';
import Echarts from './Echarts';
import { useMemo } from 'react';
import Modal from "react-native-modal";


const Tab = createMaterialTopTabNavigator();

const selectDate = {
  0: [moment().toDate(), moment().toDate()],
  1: [moment().subtract(6, 'days').toDate(), moment().toDate()],
  2: [moment().subtract(1, 'months').toDate(), moment().toDate()],
  3: [moment().subtract(1, 'years').toDate(), moment().toDate()]
}
const { width, height } = Dimensions.get("screen")

const SelectButtonGroup = ({ selectedIndex, setState }) => {
  const isDarkMode = useDarkMode()
  return <View
    style={[styles.fourSelect,{
        backgroundColor: isDarkMode ? colors.grey1 : colors.grey5,
    }]}>
    {['今日', '近一周', '近一个月', '近一年'].map((item, index) =>
      <TouchableOpacity
        key={index}
        style={[styles.oneSelect,  { backgroundColor:selectedIndex === index ? colors.primary2:'' }]}
        onPress={() => setState(index)}>
        <View style={styles.jcalcenter}>
          <Text style={selectedIndex === index ? { color: colors.pwhite  } : {color: isDarkMode ? colors.pwhite : colors.pblack }}>{item}</Text>
        </View>
      </TouchableOpacity>
    )}
  </View>
}


const TimeSlot = ({ startDate, endDate, setStartOpen, setEndOpen,selectedIndex,oPosition }) => {
  const isDarkMode = useDarkMode()
  const tcolor = isDarkMode ? colors.grey100 : '#000'
  return <View
    style={styles.tsView}>
    <TouchableOpacity
      onPress={() => {
        setStartOpen(true)
        if(oPosition===1){
            setTimeout(() => {
                StatusBar.setHidden(true)
            }, 1000);
        }
      }}
    >
      <View style={[styles.selectItem,{borderBottomColor:selectedIndex===5?colors.feishu1:isDarkMode ? colors.greysearch : colors.underlayColor}]}>
        <Text style={{ color: tcolor }}>{moment(startDate).format('YYYY-MM-DD')}</Text>
      </View>
    </TouchableOpacity>
    <View
      style={styles.daoView}>
      <Text style={{ color: tcolor }} >到</Text>
    </View>
    <TouchableOpacity
      onPress={() => {
        setEndOpen(true)
      }}
    >
      <View style={[styles.selectItem,{borderBottomColor:selectedIndex===5?colors.feishu1:isDarkMode ? colors.greysearch : colors.underlayColor}]}>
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

  const [tempStartdate,setTempStartdate] =  useState(new Date());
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

  const [selectId, setSelectId] = useState(3);
    const [overSelectId,setOverSelectId] = useState(1);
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
    if(info?.serialNum){
        getApi(info?.serialNum, powStartDate, powEndDate, setPowObj)
    }
  }, [info?.serialNum, powStartDate, powEndDate])

  useEffect(() => {
    if(info?.serialNum){
    getApi(info?.serialNum, tempStartDate, tempEndDate, setTempObj)
    }
  }, [info?.serialNum, tempStartDate, tempEndDate])

  useEffect(() => {
    if(selectedIndex1<5){
        setPowStartDate(selectDate[selectedIndex1][0])
        setPowEndDate(selectDate[selectedIndex1][1])
    }
  }, [selectedIndex1])

  useEffect(() => {
    if(selectedIndex1<5){
    setTempStartDate(selectDate[selectedIndex2][0])
    setTempEndDate(selectDate[selectedIndex2][1])
    }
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
    if(info?.guid){
    getApiByEchart(info?.guid, powStartDateByEchart, powEndDateByEchart, setPowObjByEchart, 3)
    }
  }, [info?.guid, powStartDateByEchart, powEndDateByEchart])

  useEffect(() => {
    if(info?.guid){
    getApiByEchart(info?.guid, tempStartDateByEchart, tempEndDateByEchart, setTempObjByEchart, 4)
    }
  }, [info?.guid, tempStartDateByEchart, tempEndDateByEchart])

  useEffect(() => {
    if(selectedIndex3<5){
        setPowStartDateByEchart(selectDate[selectedIndex3][0])
        setPowEndDateByEchart(selectDate[selectedIndex3][1])
    }
  }, [selectedIndex3])

  useEffect(() => {
    if(selectedIndex4<5){
        setTempStartDateByEchart(selectDate[selectedIndex4][0])
        setTempEndDateByEchart(selectDate[selectedIndex4][1])
    }
  }, [selectedIndex4])
  useEffect(()=>{
    setSelectId(3);
    setOverSelectId(1)
  },[index])
  useFocusEffect(
    React.useCallback(() => {
    //    console.log(9090)
      const backAction = () => {
        if (oPosition === 1) {
            Orientation.lockToPortrait()
            setTimeout(() => {
              navigation.setOptions({ headerShown: true })
              setoPosition(0)
            }, 100)
        }else{
            navigation.goBack()
        }
        return true;
      };
      const backHandler = BackHandler.addEventListener(
        "hardwareBackPress",
        backAction
      );
      return () => backHandler.remove();
    }, [oPosition])
  );
  
  const windowWidth = useWindowDimensions().width;
//   const windowHeight = useWindowDimensions().height;

  if (index === 0) {
    return <TabNavigator
      titleItem={[
        { name: "设备信息", data: data1 },
        { name: "位置信息", data: data2 },
      ]}
      renderItem={data => <DetailRenderItem data={data}  />}
    />
  } else if (index === 1) {
    const setStartOpen = overSelectId === 1 ? setPowStartOpen : setTempStartOpen
    const setEndOpen = overSelectId === 1 ? setPowEndOpen : setTempEndOpen

    const startOpen = overSelectId === 1 ? powStartOpen : tempStartOpen
    const endOpen = overSelectId === 1 ? powEndOpen : tempEndOpen

    const setStartDate = overSelectId === 1 ? setPowStartDate : setTempStartDate
    const setEndDate = overSelectId === 1 ? setPowEndDate : setTempEndDate

    const startDate = overSelectId === 1 ? powStartDate : tempStartDate
    const endDate = overSelectId === 1 ? powEndDate : tempEndDate;
    const swState = overSelectId === 1 ? selectedIndex1 : selectedIndex2;        
    const setSwState = overSelectId === 1 ? setSelectedIndex1 : setSelectedIndex2
    return (<>
      <Tab.Navigator
        screenOptions={{
            tabBarPressColor: isDarkMode?colors.dkGreyBgno:colors.grey50,
          tabBarStyle: {
            borderBottomWidth: 0,
            elevation: 0,
          },
          tabBarItemStyle: {
            width: windowWidth * 0.5
          },
          tabBarScrollEnabled: true,
          // swipeEnabled: false,
        }}
      >
        {[{ name: '功耗概况', id: 1 }, { name: '温度概况', id: 2 }].map(({ id, name }) => {

       
          const SelectItem = () => <View
            style={[{
              backgroundColor: isDarkMode ? colors.dkGreyBg : colors.bgwhitep9,
              margin: getHeightDp(30),
              borderRadius: 10
            }]}>
            <View>
              <SelectButtonGroup
                selectedIndex={swState}
                setState={setSwState}
              />
            </View>
            <TimeSlot
              startDate={startDate}
              endDate={endDate}
              selectedIndex={swState}
              setStartOpen={setStartOpen}
              setEndOpen={setEndOpen}
            />

            <View style={{
              // alignSelf: 'center',
              marginTop: getHeightDp(40)
            }}>

              <DetailRenderItem data={id === 1 ? [
                { name: '总值(W)', value: powObj.totalPowerConsumption,color:colors.feishu3},
                { name: '平均(W)', value: powObj.avgPowerConsumption,color:colors.fengzhi },
                { name: '最高(W)', value: powObj.maxPowerConsumption ,color:colors.red},
              ] :
                [
                  { name: '平均°C', value: tempObj.avgOutletTemp,color:colors.fengzhi },
                  { name: '最高°C', value: tempObj.maxOutletTemp ,color:colors.red},
                  { name: '最低°C', value: tempObj.minOutletTemp,color:colors.feishu1 },
                ]
              } type='egent'/>

            </View>
            {/* <DatePicker
              modal
              mode='date'
              minimumDate={startDate}
              maximumDate={new Date()}
              textColor={isDarkMode?colors.pwhite:colors.pblack}
              locale='zh-Hans'
              confirmText='确认'
              cancelText='取消'
              title='结束时间'
              open={endOpen}
              date={endDate}
              onConfirm={(date) => {
                setEndOpen(false)
                setEndDate(date)
                setSwState(5)
              }}
              onCancel={() => {
                setEndOpen(false)
              }}
            /> */}
          </View>
          return <Tab.Screen
            key={id}
            name={name}
            component={SelectItem}
            listeners={() => ({
                tabPress: (e) => {
                  setOverSelectId(id)
                },
              })} />
        })}

      </Tab.Navigator>
           <Modal
                key='modalStartOver'
                statusBarTranslucent
                deviceHeight={height}
                isVisible={startOpen}
                onRequestClose={() => {
                    setStartOpen(false)
                }}
              >
        
                <View style={[styles.modalSty, { backgroundColor: isDarkMode ? colors.dkGreyBgno : colors.pwhite }]}>
                <View
                    style={[styles.boxTitle]}
                  >
                    <Text style={{ fontSize: getFontDp(35), color: isDarkMode ? colors.pwhite : colors.pblack }}>开始日期</Text>
                  </View >
                  < View style={{
                    //   width: '100%',
                    height: getHeightDp(280),
                    alignItems:'center',
                    justifyContent:'center'
                  }
                  }>
                    <DatePicker
                    key='darkdtover1'
                    style={styles.DatePickerSty}
                      mode='date'
                      fadeToColor={isDarkMode ? colors.dkGreyBgno : colors.pwhite}
                      textColor={isDarkMode?colors.pwhite:colors.pblack}
                      locale='zh-Hans'
                      maximumDate={endDate}
                      date={startDate}
                      onDateChange={setTempStartdate}
                    />
                    </View>
                  <View
                    style={{
                      height: getHeightDp(80),
                      flexDirection: 'row',
                      justifyContent: 'space-around',
                      backgroundColor: isDarkMode ? colors.dkGreyBg : colors.pwhite,
                      borderRadius: 5
                    }}>
                    <Button
                      type="clear"
                      title="取消"
                      titleStyle={{
                        color: colors.grey100,
                      }}
                      containerStyle={{ flex: 1, justifyContent: 'center' }}
                      onPress={() => {
                        setStartOpen(false)
                      }}
                    />
        
                    <Button
                      title="确定"
                      type="clear"
                      titleStyle={{
                        color: colors.blue,
                        fontWeight: 'bold',
                      }}
                      containerStyle={{ flex: 1, justifyContent: 'center' }}
                      onPress={()=>{
                        setStartOpen(false)
                        setStartDate(tempStartdate)
                        setSwState(5)
                      }}
        
                    />
                  </View>
                  </View>
              </Modal >
              <Modal
                key='modalEndOver'
                statusBarTranslucent
                deviceHeight={height}
                isVisible={endOpen}
                onRequestClose={() => {
                    setEndOpen(false)
                }}
              >
        
                <View style={[styles.modalSty, { backgroundColor: isDarkMode ? colors.dkGreyBgno : colors.pwhite }]}>
                <View
                    style={[styles.boxTitle]}
                  >
                    <Text style={{ fontSize: getFontDp(35), color: isDarkMode ? colors.pwhite : colors.pblack }}>结束日期</Text>
                  </View >
                  < View style={{
                    //   width: '100%',
                    height: getHeightDp(280),
                    alignItems:'center',
                    justifyContent:'center'
                  }
                  }>
                    <DatePicker
                    key='darkdtover2'
                    style={styles.DatePickerSty}
                      mode='date'
                      fadeToColor={isDarkMode ? colors.dkGreyBgno : colors.pwhite}
                      textColor={isDarkMode?colors.pwhite:colors.pblack}
                      locale='zh-Hans'
                      minimumDate={startDate}
                      maximumDate={new Date()}
                      date={endDate}
                      onDateChange={setTempStartdate}
                    />
                    </View>
                  <View
                    style={{
                      height: getHeightDp(80),
                      flexDirection: 'row',
                      justifyContent: 'space-around',
                      backgroundColor: isDarkMode ? colors.dkGreyBg : colors.pwhite,
                      borderRadius: 5
                    }}>
                    <Button
                      type="clear"
                      title="取消"
                      titleStyle={{
                        color: colors.grey100,
                      }}
                      containerStyle={{ flex: 1, justifyContent: 'center' }}
                      onPress={() => {
                        setEndOpen(false)
                      }}
                    />
        
                    <Button
                      title="确定"
                      type="clear"
                      titleStyle={{
                        color: colors.blue,
                        fontWeight: 'bold',
                      }}
                      containerStyle={{ flex: 1, justifyContent: 'center' }}
                      onPress={()=>{
                        setEndOpen(false)
                        setEndDate(tempStartdate)
                        setSwState(5)
                      }}
        
                    />
                  </View>
                  </View>
              </Modal >
    </>)

  } else if (index === 2) {
    const setStartOpenByEchart = selectId === 3 ? setPowStartOpenByEchart : setTempStartOpenByEchart
    const setEndOpenByEchart = selectId === 3 ? setPowEndOpenByEchart : setTempEndOpenByEchart

    const startOpenByEchart = selectId === 3 ? powStartOpenByEchart : tempStartOpenByEchart
    const endOpenByEchart = selectId === 3 ? powEndOpenByEchart : tempEndOpenByEchart

    const setStartDateByEchart = selectId === 3 ? setPowStartDateByEchart : setTempStartDateByEchart
    const setEndDateByEchart = selectId === 3 ? setPowEndDateByEchart : setTempEndDateByEchart

    const startDateByEchart = selectId === 3 ? powStartDateByEchart : tempStartDateByEchart
    const endDateByEchart = selectId === 3 ? powEndDateByEchart : tempEndDateByEchart

    const xaxis = selectId === 3 ? powObjByEchart.xaxis : tempObjByEchart.xaxis
    const yaxis1 = selectId === 3 ? powObjByEchart.avgPcYAxis : tempObjByEchart.inletTempYaxis
    const yaxis2 = selectId === 3 ? powObjByEchart.maxPcYAxis : tempObjByEchart.outletTempYaxis
   
    const swState = selectId === 3 ? selectedIndex3 : selectedIndex4;        
    const setSwState = selectId === 3 ? setSelectedIndex3 : setSelectedIndex4
    
    const dataMap = [{
      name: '功耗统计',
      sId: 3
    },
    {
      name: '温度统计',
      sId: 4
    }
    ].map(({ sId, name }) => {
      

      const SelectComponent = () => <View
        style={[{
          backgroundColor: isDarkMode ? colors.dkGreyBg : colors.pwhite,
          width: oPosition === 0 ? width*0.91 : height,
          height:getHeightDp(200),
          marginTop:oPosition === 0 ?getHeightDp(30):0,
        //   marginVertical: oPosition === 0 ? getHeightDp(30) : getHeightDp(20),
          alignSelf: 'center',
          borderTopLeftRadius: 10,
          borderTopRightRadius: 10,
        }]}>
        {oPosition === 0 ?
         <SelectButtonGroup
         selectedIndex={swState}
         setState={setSwState}
       />
          : null}
   <TimeSlot
    oPosition={oPosition}
            startDate={startDateByEchart}
            endDate={endDateByEchart}
            selectedIndex={swState}
            setStartOpen={setStartOpenByEchart}
            setEndOpen={setEndOpenByEchart}
          />
        {/* <View style={[{
          width: '95%', flexWrap: 'wrap-reverse',
          // position: 'relative', top: 20
        },]}> */}
          {oPosition === 0 ? <Icon
            size={getFontDp(40)}
            color={isDarkMode ? colors.pwhite : colors.pblack}
            style={styles.fullView}
            name="expand-outline"
            onPress={
              () => {
                setTimeout(() => {
                    StatusBar.setHidden(true)
                  Orientation.lockToLandscape()
                  navigation.setOptions({ headerShown: false })
                  setoPosition(1)
                }, 500)
              }
            }
          /> : null}
          {/* {oPosition === 1 ? <Icon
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
          /> : null} */}
        {/* </View> */}


      </View>
      //if (oPosition === 0) {
      return <Tab.Screen
        key={sId}
        name={name}
        component={SelectComponent}
        listeners={() => ({
          tabPress: (e) => {
            setSelectId(sId)
          },
        })}
      />
      // }
      // return <SelectComponent />
    })

    return (<>
      {/* <StatusBar hidden={oPosition === 1} /> */}
      {oPosition === 1 ?
        <Header
          backgroundColor={isDarkMode ? colors.greyheader : colors.pwhite}
          containerStyle={{
            borderBottomColor: isDarkMode ? colors.grey1 : colors.greyOutline,
            borderBottomWidth: 1,
          }}
          leftComponent={
            <View style={styles.leftCC}> 

            <Icon
              size={getFontDp(50)}
              name="arrow-back"
              color={isDarkMode ? colors.pwhite : colors.pblack}
              onPress={
                () => {
                  Orientation.lockToPortrait()
                  setTimeout(() => {
                    StatusBar.setHidden(false)
                    navigation.setOptions({ headerShown: true })
                    setoPosition(0)
                  }, 100)
                }
              }
            />
            <Text style={[styles.centtitle, { color: isDarkMode ? colors.pwhite : colors.pblack, }]}>
                统计信息
            </Text>
            </View>
          }
        //   centerComponent={{ text: '统计信息', style: { color: isDarkMode ? colors.pwhite : colors.pblack, } }}
        /> : null
      }

      <View style={{ width: '100%', height: oPosition === 0 ? getHeightDp(300) : getHeightDp(200)}}>
        <Tab.Navigator
          // initialRouteName='功耗'
          screenOptions={{
            tabBarPressColor: isDarkMode?colors.dkGreyBgno:colors.grey50,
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
      </View>

      <View style={[{
    //    marginTop: oPosition === 0 ?0:-getHeightDp(30),
        // borderBottomLeftRadius: 10,
        // borderBottomRightRadius: 10,
        // backgroundColor: isDarkMode ? colors.dkGreyBg : colors.bgwhitep9,
        alignSelf: 'center',
        flex:1,
        justifyContent:'center',
        // height: oPosition === 0 ? getHeightDp(650) : getWidthDp(400),
        width:  oPosition === 0 ? width*0.91 : height,
        // paddingBottom: getHeightDp(5)

        //  paddingBottom: getHeightDp(5),
        marginTop: Platform.OS === 'ios' ? oPosition === 0 ? -getHeightDp(4) : 0 :  oPosition === 0 ?0:-getHeightDp(30),
      },]}>
   {xaxis.length===0 ? <View style={{ position: 'absolute', zIndex:1000,alignItems:'center',width:'100%'}}>
    <Text style={{color:colors.greyOutline}}>暂无数据</Text></View> : null}
        <Echarts
          oPosition={oPosition}
          color={selectId === 3 ? ['#379aff', '#fedd44'] : ['#39d5ad', '#ff6302']}
          legendData={selectId === 3 ? ['平均功耗', '峰值功耗'] : ['设备外温度', '设备内温度'] }
          name={selectId === 3 ? 'W' : "℃"}
          xaxis={xaxis}
          yaxis1={yaxis1}
          yaxis2={yaxis2}
          powStartDateByEchart={powStartDateByEchart}
          powEndDateByEchart={powEndDateByEchart}
          tempStartDateByEchart={tempStartDateByEchart}
          tempEndDateByEchart={tempEndDateByEchart}
        />
      </View>
      <Modal
                key='modalChartStart'
                isVisible={startOpenByEchart}
                statusBarTranslucent
                deviceWidth={oPosition === 1 ?height:width}
                deviceHeight={oPosition === 1 ?width:height}
                onRequestClose={() => {
                    setStartOpenByEchart(false)
                }}
                // backdropOpacity={0.8}
                // animationIn="zoomInDown"
                // animationOut="zoomOutUp"
                // animationInTiming={1000}
                // animationOutTiming={1000}
                // backdropTransitionInTiming={1000}
                // backdropTransitionOutTiming={1000}
              >
                <View style={[styles.modalSty, { backgroundColor: isDarkMode ? colors.dkGreyBgno : colors.pwhite }]}>
                <View
                    style={[styles.boxTitle]}
                  >
                    <Text style={{ fontSize: getFontDp(35), color: isDarkMode ? colors.pwhite : colors.pblack }}>开始日期</Text>
                  </View >
                  < View style={{
                    //   width: '100%',
                    height: getHeightDp(280),
                    alignItems:'center',
                    justifyContent:'center'
                  }
                  }>
                    <DatePicker
                    key='darkdtchart1'
                    style={styles.DatePickerSty}
                      mode='date'
                      fadeToColor={isDarkMode ? colors.dkGreyBgno : colors.pwhite}
                      textColor={isDarkMode?colors.pwhite:colors.pblack}
                      locale='zh-Hans'
                      maximumDate={endDateByEchart}
                      date={startDateByEchart}
                      onDateChange={setTempStartdate}
                    />
                    </View>
                  <View
                    style={{
                      height: getHeightDp(80),
                      flexDirection: 'row',
                      justifyContent: 'space-around',
                      backgroundColor: isDarkMode ? colors.dkGreyBg : colors.pwhite,
                      borderRadius: 5
                    }}>
                    <Button
                      type="clear"
                      title="取消"
                      titleStyle={{
                        color: colors.grey100,
                      }}
                      containerStyle={{ flex: 1, justifyContent: 'center' }}
                      onPress={() => {
                        setStartOpenByEchart(false)
                      }}
                    />
        
                    <Button
                      title="确定"
                      type="clear"
                      titleStyle={{
                        color: colors.blue,
                        fontWeight: 'bold',
                      }}
                      containerStyle={{ flex: 1, justifyContent: 'center' }}
                      onPress={()=>{
                        setStartOpenByEchart(false)
                        setStartDateByEchart(tempStartdate)
                        setSwState(5)
                      }}
        
                    />
                  </View>
                  </View>
              </Modal >
              <Modal
                key='modalChartEnd'
                statusBarTranslucent
                deviceHeight={height}
                isVisible={endOpenByEchart}
                onRequestClose={() => {
                    setEndOpenByEchart(false)
                }}
                // backdropOpacity={0.8}
                // animationIn="zoomInDown"
                // animationOut="zoomOutUp"
                // animationInTiming={1000}
                // animationOutTiming={1000}
                // backdropTransitionInTiming={1000}
                // backdropTransitionOutTiming={1000}
              >
        
                <View style={[styles.modalSty, { backgroundColor: isDarkMode ? colors.dkGreyBgno : colors.pwhite }]}>
                <View
                    style={[styles.boxTitle]}
                  >
                    <Text style={{ fontSize: getFontDp(35), color: isDarkMode ? colors.pwhite : colors.pblack }}>结束日期</Text>
                  </View >
                  < View style={{
                    //   width: '100%',
                    height: getHeightDp(280),
                    alignItems:'center',
                    justifyContent:'center'
                  }
                  }>
                    <DatePicker
                    key='darkdtchart2'
                    style={styles.DatePickerSty}
                      mode='date'
                      fadeToColor={isDarkMode ? colors.dkGreyBgno : colors.pwhite}
                      textColor={isDarkMode?colors.pwhite:colors.pblack}
                      locale='zh-Hans'
                      minimumDate={startDateByEchart}
                      maximumDate={new Date()}
                      date={endDateByEchart}
                      onDateChange={setTempStartdate}
                    />
                    </View>
                  <View
                    style={{
                      height: getHeightDp(80),
                      flexDirection: 'row',
                      justifyContent: 'space-around',
                      backgroundColor: isDarkMode ? colors.dkGreyBg : colors.pwhite,
                      borderRadius: 5
                    }}>
                    <Button
                      type="clear"
                      title="取消"
                      titleStyle={{
                        color: colors.grey100,
                      }}
                      containerStyle={{ flex: 1, justifyContent: 'center' }}
                      onPress={() => {
                        setEndOpenByEchart(false)
                      }}
                    />
        
                    <Button
                      title="确定"
                      type="clear"
                      titleStyle={{
                        color: colors.blue,
                        fontWeight: 'bold',
                      }}
                      containerStyle={{ flex: 1, justifyContent: 'center' }}
                      onPress={()=>{
                        setEndOpenByEchart(false)
                        setEndDateByEchart(tempStartdate)
                        setSwState(5)
                      }}
        
                    />
                  </View>
                  </View>
              </Modal >
        {/* <DatePicker
          modal
          mode='date'
          maximumDate={endDateByEchart}
          locale='zh-Hans'
          confirmText='确认'
          cancelText='取消'
          title='开始时间'
          open={startOpenByEchart}
          date={startDateByEchart}
          onConfirm={(date) => {
              setStartOpenByEchart(false)
            setStartDateByEchart(date)
            setSwState(5)
          }}
          onCancel={() => {
            setStartOpenByEchart(false)
          }}
        /> */}
        {/* <DatePicker
          modal
          mode='date'
          locale='zh-Hans'
          minimumDate={startDateByEchart}
          maximumDate={new Date()}
          confirmText='确认'
          cancelText='取消'
          title='结束时间'
          open={endOpenByEchart}
          date={endDateByEchart}
          onConfirm={(date) => {

              setEndOpenByEchart(false)
            setEndDateByEchart(date)
            setSwState(5)
          }}
          onCancel={() => {
            setEndOpenByEchart(false)
          }}
        /> */}
    </>)
  }
  return null
}

const styles = StyleSheet.create({
  selectItem: {
    width: getWidthDp(200),
    height: getHeightDp(50),
    // borderBottomColor: colors.grey2,
    borderBottomWidth: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  fourSelect:{ 
     flexDirection: 'row',
  justifyContent: 'space-between',
  borderRadius: 15,
  height: getHeightDp(60),
  margin: getWidthDp(20),
  width:getWidthDp(560),
  alignSelf:'center'
},
  oneSelect:{
    borderRadius: 15,
    height: getHeightDp(60),
    alignItems: 'center',
    justifyContent: 'center',
    width: '25%'
  },
  jcalcenter:{ justifyContent: 'center', alignItems: 'center' },
  modalSty: {
    // margin: 5,
    alignSelf:'center',
    width:getWidthDp(700),
    justifyContent: 'center',
    alignContent: 'center',
    borderRadius: 5
  },
  tsView:{
    marginTop: getHeightDp(20),
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    justifyContent: 'center',
  },
  daoView:{
    width: getWidthDp(80),
    height: getHeightDp(50),
    justifyContent: 'center',
    alignItems: 'center'
  },
  fullView:{position:'absolute',right:getWidthDp(20),top:getHeightDp(125)},
  boxTitle: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: getHeightDp(20),
    marginBottom: getHeightDp(20),
  },
  DatePickerSty: {
    width:getWidthDp(700),
    // height: getHeightDp(300),
    // width: getWidthDp(470),
    // marginTop: -getHeightDp(20),
    transform: [{ scale: 0.90 }],
  },
  leftCC:{
    flexDirection:'row',
    alignItems:'center'
  },
  centtitle:{
    fontSize:getFontDp(30),
    marginLeft:getWidthDp(10)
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
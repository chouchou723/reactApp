

import React, { useEffect, useState, useRef } from 'react';
import {
  SafeAreaView,
  View,
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  Animated,
  ScrollView,
  TouchableHighlight,

} from 'react-native';
import { Text, Chip, Button, Card } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import colors from '../../../config/colors'
const { width, height } = Dimensions.get('window')
import { wdp, hdp } from '../../../../size'
import AnimatedBaseView from '../../../components/AnimatedBaseView';
import commonSty from '../../../config/commonSty';
import DatePicker from 'react-native-date-picker'
import moment from 'moment'


const DatePickerInput = ({ date, setDate, curDate, isShowDateSelect, setIsShowDateSelect }) => {
  return (
    <TouchableHighlight
      style={{ width: '45%' }}
      activeOpacity={0.6}
      underlayColor="#DDDDDD"
      onPress={() => {
        setIsShowDateSelect(true)
        setDate(curDate)
      }}
    >
      <View
        style={{
          width: '100%',
          height: 30,
          borderBottomColor: isShowDateSelect ? colors.primary : colors.grey5,
          borderBottomWidth: 1,
          justifyContent: 'center',
          alignItems: 'center'
        }}>
        <Text style={{
          fontSize: 12,
          color: colors.primary
        }}>
          {date ? moment(date).format('YYYY-MM-DD') : null}
        </Text>
      </View>
    </TouchableHighlight>
  )
}

const DatePickerSelect = ({ date, setDate, maximumDate = new Date(), minimumDate = new Date("1900-01-01") }) => {
  return (
    <View
      style={{
        transform: [{ scale: 0.65 }],
        alignSelf: 'center'
      }}>
      <DatePicker
        date={date}
        onDateChange={setDate}
        mode='date'
        locale='zh-Hans'
        maximumDate={maximumDate}
        minimumDate={minimumDate}
        style={{ height: hdp(150), width: wdp(230) }}
      />
    </View>
  )
}
export default ({
  isOpen,
  setIsOpen4,
  label = 'label',
  value = 'value',
  children = 'children',
  options,
  fadeAnim,
  handleSubmitSearch,
  handleSubmitReset
}) => {
  const baseRef = useRef();
  const deviceType = useRef(null)
  const [gjType, setgjType] = useState(null)

  const [date1, setDate1] = useState(new Date())
  const [date2, setDate2] = useState(new Date())

  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [isShowDateSelect, setIsShowDateSelect] = useState(false)

  useEffect(() => {
    setTimeout(() => {
      setStartDate('')
      setEndDate('')
    }, 100)
  }, [])

  useEffect(() => {
    const fade = (v, t) => {
      Animated.timing(fadeAnim, {
        toValue: v,
        duration: t,
        useNativeDriver: false
      }).start();
    }

    if (isOpen) {
      fade(0, 500)
    } else {
      fade(-height, 0)
      //  handleReset()
    }
  }, [isOpen])

  useEffect(() => {
    setStartDate(date1)
  }, [date1])

  useEffect(() => {
    setEndDate(date2)
  }, [date2])

  const handleClickBySelectSubmit = (obj) => {
    deviceType.current = obj
  }

  const handleSubmit = () => {
    const start_Date = startDate ? moment(startDate).format('YYYY-MM-DD') : '';
    const end_Date = endDate ? moment(endDate).format('YYYY-MM-DD') : '';
    handleSubmitSearch(gjType, deviceType.current, start_Date, end_Date)
  }

  const handleReset = () => {
    setIsShowDateSelect(false)
    setgjType(null)
    setStartDate('')
    setEndDate('')
    baseRef.current.handleClear()
    deviceType.current = null
    handleSubmitReset()
  }

  return (
    <>
      <Animated.View
        style={[
          styles.selectView,
          { height: isOpen ? height * 0.68 : 0 },
          { top: fadeAnim }
        ]}
      >
        <View style={{ height: height * 0.68, width: '100%' }}>
          <View style={{ marginHorizontal: wdp(16), marginTop: hdp(15), flex: 10 }}>
            <Text style={[styles.title, {}]}>告警级别</Text>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: hdp(15)
              }}>
              {[{ name: "严重", id: 'Critical' },
              { name: "警告", id: 'Warning' },
              { name: "轻微", id: 'Minor' }]
                .map(({ name, id }) =>
                  <TouchableOpacity key={id} onPress={() => {
                    if (id === gjType) {
                      setgjType(null)
                    } else {
                      setgjType(id)
                    }
                  }}>
                    <View style={[
                      gjType === id ?
                        commonSty.gjcascadeselectbydiv : commonSty.gjcascadenoselectbydiv,
                      {
                        width: wdp(100),
                        height: hdp(30),
                        //  borderRadius: 10,
                        justifyContent: 'center',
                        alignItems: 'center',
                        //    backgroundColor: 'rgba(22,18,48,0.1)'
                      }]}>
                      <Text
                        style={gjType === id ?
                          commonSty.cascadeselectbyText : commonSty.cascadenoselectbyText}
                      >
                        {name}</Text>
                    </View>
                  </TouchableOpacity>
                )}
            </View>


            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: hdp(30),
            }}>
              <Text style={[styles.title]}>设备类型</Text>
              <Icon
                style={{ color: 'black' }}
                onPress={() => {
                  baseRef.current.handleClear()
                  deviceType.current = null
                }}
                size={15}
                name="trash-outline"
              />
            </View>

            <View style={{
              flexDirection: 'row',
              marginTop: 15,
              borderColor: colors.grey5,
              borderWidth: 1,
            }}>
              <AnimatedBaseView
                screenStyle={true}
                ref={baseRef}
                height={hdp(90)}
                isOpen={isOpen}
                selectColor={''}
                options={options}
                handleClickBySelectSubmit={handleClickBySelectSubmit}
              />
            </View>

            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: hdp(30),
            }}>
              <Text style={[styles.title]}>发生时间</Text>
              <Icon
                style={{ color: 'black' }}
                onPress={() => {
                  setIsShowDateSelect(false)
                  setStartDate(null)
                  setEndDate(null)
                  // setDate1(new Date())
                  // setDate2(new Date())
                }}
                size={15}
                name="trash-outline"
              />
            </View>

            <View
              style={{
                marginTop: hdp(10),
                height: 30,
                flexDirection: 'row',
                justifyContent: 'space-around',
                alignItems: 'center'
              }}>

              <DatePickerInput
                curDate={date1}
                date={startDate}
                setDate={setStartDate}
                setIsShowDateSelect={setIsShowDateSelect}
                isShowDateSelect={isShowDateSelect}
              />

              <Text style={{ fontSize: 12 }}>到</Text>

              <DatePickerInput
                curDate={date2}
                date={endDate}
                setDate={setEndDate}
                setIsShowDateSelect={setIsShowDateSelect}
                isShowDateSelect={isShowDateSelect}
              />
            </View>

            {isShowDateSelect ?
              <View style={{
                marginTop: 10,
                flexDirection: 'row',
                justifyContent: 'space-evenly',
                height: hdp(150) * 0.7
              }}>

                <DatePickerSelect
                  date={date1}
                  setDate={setDate1}
                  maximumDate={new Date(moment(date2).format('YYYY-MM-DD'))}
                />

                <View
                  style={{
                    height: hdp(150 * 0.65),
                    width: wdp(20),
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}
                >
                  <Icon
                    style={{ color: 'black' }}
                    size={15}
                    name="chevron-forward-outline"
                  />
                </View>

                <DatePickerSelect
                  date={date2}
                  setDate={setDate2}
                  minimumDate={new Date(moment(date1).format('YYYY-MM-DD'))}
                />

              </View> : null
            }


          </View>
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            flex: 1
          }}>
            <TouchableOpacity onPress={handleReset} style={{ flex: 1 }}>
              <View style={{
                flex: 1,
                backgroundColor: 'rgba(52,123,255,0.2)',
                justifyContent: 'center',
                alignItems: 'center'
              }}>
                <Text style={{ color: colors.primary }}>重置</Text>
              </View>
            </TouchableOpacity>
            <TouchableHighlight
              activeOpacity={0.6}
              underlayColor="#DDDDDD"
              onPress={handleSubmit}
              style={{ flex: 1 }}
            >
              <View style={{
                flex: 1,
                backgroundColor: colors.primary,
                justifyContent: 'center',
                alignItems: 'center'
              }}>
                <Text style={{ color: '#fff' }}>确定</Text>
              </View>
            </TouchableHighlight>
          </View>
        </View>

      </Animated.View>

      {
        isOpen ?
          <TouchableOpacity
            onPress={() => setIsOpen4(false)}
            style={{
              width: Dimensions.get('screen').width,
              height: Dimensions.get('screen').height,
              position: 'absolute',
              backgroundColor: colors.grey4,
              opacity: 0.8,
              zIndex: 2,
              flex: 1
            }}
          >
            <View>
            </View>
          </TouchableOpacity>
          : null
      }
    </>
  )
}

const styles = StyleSheet.create({
  selectView: {
    position: "absolute",
    width: '100%',
    backgroundColor: 'white',
    zIndex: 9,
    flexDirection: 'row',
    borderTopColor: colors.grey5,
    borderTopWidth: 1
  },
  selectItem: {
    padding: hdp(5)
  },
  selectText: {
    color: colors.feishu7,
    fontSize: 12
  },
  noselectText: {
    color: 'black',
    fontSize: 12
  },
  selectedbg: {
    backgroundColor: '#e0ffff',
    // borderColor: colors.feishu9,
    // borderWidth: 1
  },
  noselectbg: {
    backgroundColor: colors.grey5,
    // borderColor: colors.grey5,
    // borderWidth: 1
  },
  title: {
    // fontWeight: 'bold'
    fontSize: 14
  },
  datepicks: {
    flexDirection: 'row',
    height: hdp(110),
    flex: 5,
    justifyContent: 'space-between'
  }

})
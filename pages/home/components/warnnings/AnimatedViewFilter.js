
import React, { useEffect, useState, useRef, useImperativeHandle, forwardRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
  TouchableHighlight,
} from 'react-native';
import { Text } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import colors from '@config/colors'
const { width, height } = Dimensions.get('window')
import { getWidthDp, getHeightDp, getFontDp } from '@size'
import { AnimatedBaseView } from '@components/Animated';
import { commonSty } from '@config';
import DatePicker from 'react-native-date-picker'
import moment from 'moment'
import { ModalBg } from '@components/Modal';

const DatePickerInput = ({ date, setDate, curDate, isShowDateSelect }) => {
  return (
    <TouchableHighlight
      style={{ width: '45%', zIndex: 99 }}
      activeOpacity={0.6}
      underlayColor="#DDDDDD"
      onPress={() => {
        console.log('curDate', curDate)
        setDate(curDate)
      }}
    >
      <View
        style={{
          width: '100%',
          height: getHeightDp(60),
          borderBottomColor: isShowDateSelect ? colors.primary : colors.grey5,
          borderBottomWidth: 1,
          justifyContent: 'center',
          alignItems: 'center'
        }}>
        <Text style={{
          fontSize: getFontDp(34),
          color: colors.primary
        }}>
          {date ? moment(date).format('YYYY-MM-DD') : ''}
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
        alignSelf: 'center',

      }}>
      <DatePicker
        date={date}
        onDateChange={setDate}
        mode='date'
        locale='zh-Hans'

        // textColor={colors.grey500}
        maximumDate={maximumDate}
        minimumDate={minimumDate}
        style={{ height: getHeightDp(300), width: getWidthDp(500), marginTop: getHeightDp(120) }}
      />
    </View>
  )
}
export default forwardRef(({
  isOpen,
  setIsOpen,
  options,
  fadeAnim,
  handleSubmitSearch,

}, ref) => {
  const baseRef = useRef();
  const deviceType = useRef(undefined)
  const [gjType, setgjType] = useState(undefined)

  const [date1, setDate1] = useState(new Date())
  const [date2, setDate2] = useState(new Date())

  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [isShowDateSelect, setIsShowDateSelect] = useState(false)

  const searchConditions = useRef({})
  const state = useRef(undefined)
  const select = useRef([])
  const selectStartDate = useRef('')
  const selectEndDate = useRef('')


  useEffect(() => {
    setTimeout(() => {
      setStartDate('')
      setEndDate('')
    }, 100)
  }, [])

  useEffect(() => {
    console.log(isOpen,'fefefeopen')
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
    }
    if (!isOpen) {
      // 还原值
      baseRef.current.handelSetState(searchConditions.current.select || {})
      setgjType(state.current || undefined)

      if (!selectStartDate.current && !selectEndDate.current) {
        setIsShowDateSelect(false)
      }
      if (selectStartDate.current) {
        setDate1(selectStartDate.current)
      }
      if (selectEndDate.current) {
        setDate2(selectEndDate.current)
      }
      setStartDate(selectStartDate.current || '')
      setEndDate(selectEndDate.current || '')
    }
  }, [isOpen])

  useEffect(() => {
    setStartDate(date1)
  }, [date1])

  useEffect(() => {
    setEndDate(date2)
  }, [date2])

  useEffect(() => {
    if (startDate || endDate) {
      setIsShowDateSelect(true)
    } else {
      setIsShowDateSelect(false)
    }
  }, [startDate, endDate])

  const handleClickBySelectSubmit = (obj) => {
    select.current = obj
    deviceType.current = obj
  }

  const handleSubmit = () => {
    handleSubmitSearch(
      gjType,
      deviceType.current?.filter(s => s.name).map(it => it.id).join('-'),
      startDate ? moment(startDate).format('YYYY-MM-DD') : '',
      endDate ? moment(endDate).format('YYYY-MM-DD') : ''
    )

    searchConditions.current.select = select.current
    state.current = gjType
    selectStartDate.current = startDate
    selectEndDate.current = endDate
  }

  const handleReset = () => {
    setIsShowDateSelect(false)
    setgjType(undefined)
    setStartDate('')
    setEndDate('')
    baseRef.current.handleClear()
    deviceType.current = undefined
    //
    searchConditions.current.select = {}
    select.current = {}
    state.current = undefined
    selectStartDate.current = ''
    selectStartDate.current = ''
  }
  useImperativeHandle(ref, () => ({
    handleReset,
  }));
  return (
    <>
      <Animated.View
        style={[
          styles.selectView,
          { height: isOpen ? 'auto' : 0 },
          { top: fadeAnim }
        ]}
      >
        <View>
          <View style={{
            marginHorizontal: getWidthDp(16),
            flex: 10,
            paddingLeft: getWidthDp(20),
            paddingRight: getWidthDp(20),
          }}>
            <Text style={[styles.title1]}>告警级别</Text>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                // marginTop: getHeightDp(30)
              }}>
              {[{ name: "严重", id: 'Critical' },
              { name: "警告", id: 'Warning' },
              { name: "轻微", id: 'Minor' }]
                .map(({ name, id }) =>
                  <TouchableOpacity key={id} onPress={() => {
                    if (id === gjType) {
                      setgjType(undefined)
                    } else {
                      setgjType(id)
                    }
                  }}>
                    <View style={[
                      gjType === id ?
                        commonSty.gjcascadeselectbydiv : commonSty.gjcascadenoselectbydiv,
                      {
                        width: getWidthDp(200),
                        height: getHeightDp(60),
                        //  borderRadius: 10,
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginTop: getHeightDp(30)
                        //    backgroundColor: 'rgba(22,18,48,0.1)'
                      }]}>
                      <Text
                        style={gjType === id ?
                          commonSty.cascadeselectbyText : commonSty.cascadenoselectbyText}
                      >
                        {name}</Text>
                      {gjType === id ? (<Icon name="ios-checkmark-circle" size={getFontDp(30)} style={{ color: colors.feishu7, position: 'absolute', bottom: 0, right: 0 }}></Icon>) :
                        (null)}
                    </View>
                  </TouchableOpacity>
                )}
            </View>


            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: getHeightDp(30),
            }}>
              <Text style={[styles.title]}>设备类型</Text>
              <Icon
                style={{ color: 'black' }}
                onPress={() => {
                  baseRef.current.handleClear()
                  deviceType.current = undefined
                  select.current = {}
                }}
                size={getFontDp(30)}
                name="trash-outline"
              />
            </View>

            <View style={{
              flexDirection: 'row',
              marginTop: getHeightDp(30),
              borderColor: colors.blue100,
              borderWidth: 1,
            }}>
              <AnimatedBaseView
                screenStyle={true}
                ref={baseRef}
                isOpen={isOpen}
                selectColor={''}
                options={options}
                handleClickBySelectSubmit={handleClickBySelectSubmit}
              />
            </View>
            <View style={{ marginTop: getHeightDp(30), height: getHeightDp(360) }}>

              <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
                <Text style={[styles.title]}>发生时间</Text>
                <Icon
                  style={{ color: 'black' }}
                  onPress={() => {
                    setIsShowDateSelect(false)
                    setStartDate(undefined)
                    setEndDate(undefined)
                  }}
                  size={getFontDp(30)}
                  name="trash-outline"
                />
              </View>

              <View
                style={{
                  marginTop: getHeightDp(30),
                  height: getHeightDp(30),
                  flexDirection: 'row',
                  justifyContent: 'space-around',
                  alignItems: 'center'
                }}>

                <DatePickerInput
                  curDate={date1}
                  date={startDate}
                  setDate={setStartDate}
                  isShowDateSelect={isShowDateSelect}
                />

                <Text style={{ fontSize: getFontDp(30) }}>到</Text>

                <DatePickerInput
                  curDate={date2}
                  date={endDate}
                  setDate={setEndDate}
                  isShowDateSelect={isShowDateSelect}
                />
              </View>

              {isShowDateSelect ?
                <View style={{
                  marginTop: getHeightDp(10),
                  flexDirection: 'row',
                  justifyContent: 'space-evenly',
                  height: getHeightDp(150)
                }}>

                  <DatePickerSelect
                    date={date1}
                    setDate={setDate1}
                    maximumDate={new Date(moment(date2).format('YYYY-MM-DD'))}
                  />

                  <View
                    style={{
                      height: getHeightDp(200),
                      width: getWidthDp(20),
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


          </View>
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            flex: 1,
            height: getHeightDp(90)
          }}>
            <TouchableOpacity onPress={handleReset} style={{ flex: 1 }}>
              <View style={{
                flex: 1,
                backgroundColor: colors.blue100,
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
          <ModalBg setIsOpen={setIsOpen} />
          : null
      }
    </>
  )
})

const styles = StyleSheet.create({
  selectView: {
    position: "absolute",
    width: '100%',
    backgroundColor: 'white',
    zIndex: 9,
    flexDirection: 'row',
    borderTopColor: colors.grey5,
    borderTopWidth: 1,
    // paddingLeft: getWidthDp(20),
    // paddingRight: getWidthDp(20),
  },
  selectItem: {
    padding: getHeightDp(5)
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
  },
  noselectbg: {
    backgroundColor: colors.grey5,
  },
  title1: {
    fontSize: getFontDp(32),
    marginTop: getHeightDp(30)
  },
  title: {
    fontSize: getFontDp(32),
  },
  datepicks: {
    flexDirection: 'row',
    height: getHeightDp(110),
    flex: 5,
    justifyContent: 'space-between'
  }

})
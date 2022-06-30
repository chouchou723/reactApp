import React, {
  useEffect,
  useState,
  useRef,
  useImperativeHandle,
  forwardRef
} from 'react';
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
import { ModalBg } from '@components/Modal';
import RadioPicker from '@/components/Select/RadioPicker';
import DatePickers from './components/DatePickers';

export default forwardRef(({
  isOpen,
  setIsOpen,
  options,
  fadeAnim,
  handleSubmitSearch,
  conditions
}, ref) => {

  const deviceTypeRef = useRef()
  const warnLevelRef = useRef()
  const dateRef = useRef()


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
      deviceTypeRef.current.handelSetState(conditions.deviceType || {})
      dateRef.current.handelSetState(conditions.startDate, conditions.endDate)
      warnLevelRef.current.handelSetState(conditions.warnLevel)
    }
  }, [isOpen])


  const handleSubmit = () => {
    conditions.warnLevel = warnLevelRef.current.handleGetState()
    const [start_Date, end_Date] = dateRef.current.handleGetState()
    conditions.startDate = start_Date
    conditions.endDate = end_Date
    conditions.deviceType = deviceTypeRef.current.handleGetState()
    handleSubmitSearch()
  }

  const handleReset = () => {
    warnLevelRef.current.handleClearState()
    dateRef.current.handleClearState()
    deviceTypeRef.current.handleClearState()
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


            <RadioPicker
              ref={warnLevelRef}
              title='告警级别'
              data={[{ name: "严重", id: 'Critical' },
              { name: "警告", id: 'Warning' },
              { name: "轻微", id: 'Minor' }]}
            />

            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: getHeightDp(30),
              paddingRight:getWidthDp(10),
            }}>
              <Text style={[styles.title]}>设备类型</Text>
              <Icon
                style={{ color: 'black', }}
                onPress={() => {
                  deviceTypeRef.current.handleClearState()
                }}
                size={getFontDp(35)}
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
                ref={deviceTypeRef}
                isOpen={isOpen}
                selectColor={''}
                options={options}
              />
            </View>

            <DatePickers ref={dateRef} />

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